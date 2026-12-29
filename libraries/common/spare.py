"""Spare compute: which library a model's unused allowance goes to, by share of spend (owner 2026-12-21).

A model with allowance left shortly before its reset spends it maturing the libraries. This module keeps the list:
    libraries/spare/pins.json      the owner's pins, {"<lib>": <percent>}; a pin always wins
    libraries/<lib>/spare_runs.jsonl   one line per run, kept in the library it worked on (so one ship publishes both):
                                   {date, model, lib, points, minutes, drop, records, result}
    libraries/spare/shares.json    built here: each library's maturity, share, why, spend in the last 30 days, and `next`

Auto shares come from the gaps: need = (1 - maturity) x 1.5 for a focus library, shares in proportion to need,
at least 3 % and at most 40 %; pinned libraries take their pinned share and the rest is scaled to fill what is left.
`next` is the library furthest below its share of the last 30 days' spare spend, counted in run minutes (ties: the
larger share). Maturity = 0.3 x share with the key specs (L1) + 0.2 x full set (L2) + 0.2 x checked + 0.3 x pictured;
the vendor lists use their own steps, with a logo or picture as the fourth (see _vendor_rows).

    python3 libraries/common/spare.py          # rebuild shares.json (dashboard.py also calls it)
"""
import datetime as dt
import json
from pathlib import Path

LIBS = Path(__file__).resolve().parents[1]
DIR = LIBS / "spare"
FLOOR, CAP, FOCUS, WINDOW_DAYS = 3.0, 40.0, 1.5, 30
# libraries a run can mature on its own: its drop lands in the library and tools/ship_library.py publishes it. Motors
# (data is the motor base) and actuators (the build also writes the shared explorer/ folder, which ship_library refuses)
# keep a share on the list but are never picked as `next` until that changes
DROP_DIR = {"arms": "arms/drops", "robots": "robots/drops", "grippers": "grippers/drops", "collectors": "collectors/drops",
            "fans": "fans/drops", "extrusions": "extrusions/drops",
            "gearboxes": "gearboxes/drops", "linear_transmissions": "linear_transmissions/drops",
            "flying": "flying/drops", "encoders": "encoders/drops", "tires": "tires/drops", "gears": "gears/drops", "bearings": "bearings/drops", "hub_motors": "hub_motors/drops", "controllers": "controllers/drops", "printers": "printers/drops", "vendors": "vendors/drops", "shops": "shops/drops"}
GROUPS = {"vendors": ("Vendor lists", ["shops", "vendors"]),
          "products": ("Product libraries", ["robots", "arms", "grippers", "collectors", "actuators", "printers", "flying"]),
          "components": ("Component libraries", ["motors", "hub_motors", "tires", "controllers", "encoders", "fans", "extrusions", "gearboxes", "linear_transmissions", "gears", "bearings"])}
GROUP_OF = {lib: g for g, (_, libs) in GROUPS.items() for lib in libs}


def _pct(k, n):
    return round(100 * k / n, 1) if n else 0.0


def _drop_dates(meta):
    """Dates of the vendor lists' drops, read from their names (<...>_YYYYMMDD)."""
    import re
    out = []
    for d in meta.get("drops") or []:
        m = re.search(r"_(\d{4})(\d{2})(\d{2})$", d if isinstance(d, str) else d.get("drop", ""))
        if m:
            out.append("-".join(m.groups()))
    return out


THUMBS = {"actuators": "explorer/thumbs.json", "motors": "explorer/thumbs_motors.json",
          "shops": "shops/data/thumbs.json"}  # the rest: <lib>/explorer/thumbs.json


def pictures(lib, n):
    return _pct(pictured(lib, n), n) if n else 0.0


def pictured(lib, n):
    """How many records have a picture on the page (owner 2026-12-21: pictures are a key target everywhere; vendor
    lists count a logo). Counted from the thumbnail index each build writes."""
    f = LIBS / THUMBS.get(lib, f"{lib}/explorer/thumbs.json")
    if not n or not f.exists():
        return 0
    d = json.loads(f.read_text())
    if isinstance(d, dict):
        d = d.get("by_id") or d.get("by_key") or d
    return min(len(d), n)


def _vendor_rows():
    """Vendor lists as dashboard-like rows: L1, L2 and checked mean what each list most needs next."""
    out = []
    f = LIBS / "vendors" / "data" / "vendors.json"
    if f.exists():
        d = json.loads(f.read_text())
        vs, meta = [v for v in d["vendors"] if not v.get("hidden")], d.get("meta", {})  # as the page counts them
        n = len(vs)
        out.append({"id": "vendors", "title": "Components, Systems", "page": "vendors/", "focus": False, "records": n,
                    "built": meta.get("built"), "drop_dates": _drop_dates(meta),
                    "first_found": sorted(str(v["first_found"])[:10] for v in vs if v.get("first_found")),
                    "steps": {"website": _pct(sum(bool(v.get("website")) for v in vs), n),
                              "profile": _pct(sum(bool(v.get("blurb") or v.get("profile")) for v in vs), n),
                              "site checked": _pct(sum(v.get("status") == "ok" for v in vs), n),
                              "logo": _pct(sum(bool(v.get("logo")) for v in vs), n)}})
    f = LIBS / "shops" / "data" / "shops.json"
    if f.exists():
        d = json.loads(f.read_text())
        ss, meta = [s for s in d["shops"] if s.get("kind") not in ("closed", "not_shop")], d.get("meta", {})  # as the page counts them
        n = len(ss)
        out.append({"id": "shops", "title": "Manufacturing", "page": "shops/", "focus": False, "records": n,
                    "built": meta.get("built"), "drop_dates": _drop_dates(meta),
                    "steps": {"website and place": _pct(sum(bool(s.get("website") and s.get("lat")) for s in ss), n),
                              "machine list": _pct(sum(s.get("machine_list_status") in ("full", "partial") for s in ss), n),
                              "machine list searched for": _pct(sum(s.get("machine_list_status") != "not_checked" for s in ss), n),
                              "pictured": pictures("shops", n)}})
    return out


def maturity(L):
    """0.3 key specs + 0.2 full set + 0.2 checked + 0.3 pictures (vendor lists: their three steps, then logo or
    picture). Pictures weigh as much as key specs: a record without one is hard to recognise (owner 2026-12-21)."""
    if "steps" in L:
        a, b, c, pic = list(L["steps"].values())
        return round((0.3 * a + 0.2 * b + 0.2 * c + 0.3 * pic) / 100, 3)
    n = L["records"] or 1
    l1, l2 = (L["levels"][1] + L["levels"][2]) / n, L["levels"][2] / n
    return round(0.3 * l1 + 0.2 * l2 + 0.2 * L["checked_pct"] / 100 + 0.3 * _pct(L["pictured"], L["records"]) / 100, 3)


def ledger(days=WINDOW_DAYS):
    since = (dt.date.today() - dt.timedelta(days=days)).isoformat()
    rows = [json.loads(x) for f in sorted(LIBS.glob("*/spare_runs.jsonl")) for x in f.read_text().splitlines() if x.strip()]
    return [r for r in rows if r.get("date", "") >= since]


def shares(libs):
    """libs: dashboard library dicts (common/dashboard.py) plus the vendor lists. Returns the shares.json dict."""
    rows = [L for L in libs if L["id"] in GROUP_OF] + _vendor_rows()
    pins = json.loads((DIR / "pins.json").read_text()) if (DIR / "pins.json").exists() else {}
    pins = {k: float(v) for k, v in pins.items() if not k.startswith("_") and k in GROUP_OF}
    need = {L["id"]: (1 - maturity(L)) * (FOCUS if L.get("focus") else 1) for L in rows}
    free = [k for k in need if k not in pins]
    left = max(0.0, 100 - sum(pins.values()))
    tot = sum(need[k] for k in free) or 1
    auto = {k: min(CAP, max(FLOOR, 100 * need[k] / tot)) for k in free}
    s = sum(auto.values()) or 1
    share = {**{k: round(left * v / s, 1) for k, v in auto.items()}, **pins}
    runs = ledger()
    spent = {}
    for r in runs:
        # minutes of run time: the three models' meters are in different units, so points are kept but not added
        spent[r["lib"]] = spent.get(r["lib"], 0) + float(r.get("minutes") or 0)
    total = sum(spent.values())
    out = []
    for L in rows:
        k, m = L["id"], maturity(L)
        got = round(100 * spent.get(k, 0) / total, 1) if total else 0.0
        miss = (", ".join(x[0] for x in (L.get("missing") or [])[:3]) or
                ", ".join(f"{k2} ({v:g} %)" for k2, v in sorted((L.get("steps") or {}).items(), key=lambda kv: kv[1])[:2]))
        why = (f"pinned by the owner at {pins[k]:g} %" if k in pins else
               f"maturity {round(100 * m)} %" + (f"; most missing: {miss}" if miss else "") + ("; focus library" if L.get("focus") else ""))
        out.append({"id": k, "title": L["title"], "group": GROUP_OF[k], "records": L["records"], "maturity_pct": round(100 * m),
                    "share_pct": share[k], "pinned": k in pins, "why": why, "spent_min_30d": round(spent.get(k, 0)),
                    "spent_points_30d": round(sum(float(r.get("points") or 0) for r in runs if r["lib"] == k), 2),
                    "spent_pct_30d": got, "runs_30d": sum(r["lib"] == k for r in runs), "deficit": round(share[k] - got, 1)})
    out.sort(key=lambda x: -x["share_pct"])
    for x in out:
        x["runnable"] = x["id"] in DROP_DIR
    ok = [x for x in out if x["runnable"]]
    nxt = max(ok, key=lambda x: (x["deficit"], x["share_pct"]))["id"] if ok else None
    return {"built": dt.date.today().isoformat(), "window_days": WINDOW_DAYS,
            "rule": "auto from the gaps (need = 1 - maturity, x1.5 for a focus library; 3-40 %); the owner's pins win",
            "libs": out, "next": nxt, "spent_min_30d": round(total), "runs_30d": len(runs),
            "by_model": {m: sum(r.get("model") == m for r in runs) for m in ("chatgpt", "claude", "gemini")}}


def write(libs):
    DIR.mkdir(exist_ok=True)
    s = shares(libs)
    (DIR / "shares.json").write_text(json.dumps(s, indent=1, ensure_ascii=False))
    return s


if __name__ == "__main__":
    d = json.loads((LIBS / "dashboard" / "data.json").read_text())
    s = write(d["libraries"])
    for x in s["libs"]:
        print(f"{x['id']:22} {x['share_pct']:5}%  maturity {x['maturity_pct']:3}%  {x['why']}")
    print("next:", s["next"])

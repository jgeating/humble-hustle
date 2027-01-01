"""Data for the three group dashboards on the site: Vendor lists, Product libraries, Component libraries (owner 2026-12-21).

Writes libraries/dashboard/groups.json:
    {"generated", "groups": [{"id", "title", "libs": [...], "spare": {...}}]}
Each lib carries what the owner asked the dashboards to lead with:
    size and growth   records, makers, "growth": [[date, records], ...] from history.jsonl
    maturity / gaps   maturity_pct, key-spec / full-set / checked / priced shares, "missing": top gaps
    spare compute     share_pct, why, spent_points_30d, runs_30d (libraries/spare/shares.json)
    recent changes    added_7d (records; None when unknown), drops_7d (records filed by drops; None for the vendor
                      lists), drop_runs_7d (number of drops), last_built
Called by common/dashboard.py after it builds data.json.
"""
import datetime as dt
import json
from pathlib import Path

from common import spare

OUT = Path(__file__).resolve().parents[1] / "dashboard"
BLOCKERS = json.loads((Path(__file__).parent / "blockers.json").read_text())   # one sentence per library (owner, 2026-12-23)


def _growth(hist, lib):
    return [[h["date"], h["libs"][lib]["records"]] for h in hist if lib in h.get("libs", {})]


def _growth_found(found, hist_growth):
    """Cumulative count by first-found date (vendors), then the history's own lines for the days after."""
    g, n = [], 0
    for d in sorted(set(found)):
        n += found.count(d)
        g.append([d, n])
    last = g[-1][0] if g else ""
    return g + [x for x in hist_growth if x[0] > last]


def _added(growth, first_drop, days=7):
    """Records added in the last `days`. With no growth line before the window, a library whose first drop is inside
    the window is new (all its records count); otherwise it counts from its first line (it existed before history)."""
    if not growth:
        return None
    since = (dt.date.today() - dt.timedelta(days=days - 1)).isoformat()  # 7 dates: today minus 6 through today
    before = [r for d, r in growth if d < since]
    if before:
        return growth[-1][1] - before[-1]
    if first_drop and first_drop >= since:   # new this week: every record counts
        return growth[-1][1]
    return None if len(growth) < 2 else growth[-1][1] - growth[0][1]   # older than the history and no earlier line: unknown


def _motor_growth(hist):
    """Motors: the motor base (its date is in the actuator meta's motor_source), then the 1:1 move from the actuators
    (the split rule's date), then the history's own lines."""
    import re
    am = json.loads((OUT.parent / "actuators/data/actuators.json").read_text())["meta"]
    mots = json.loads((OUT.parent / "actuators/data/motors_compact.json").read_text())
    base = re.search(r"\d{4}-\d{2}-\d{2}", am.get("motor_source") or "")
    moved = re.search(r"\d{4}-\d{2}-\d{2}", (am.get("split") or {}).get("rule") or "")
    g = []
    if base:
        g.append([base.group(), sum(not m.get("from_actuators") for m in mots)])
    if moved:
        g.append([moved.group(), len(mots)])
    last = g[-1][0] if g else ""
    return g + [x for x in _growth(hist, "motors") if x[0] > last]


def _new_from_zero(growth, first_drop, built=None):
    """A library first dropped after its history starts gets a [first drop, 0] point, so its line visibly rises."""
    if not (growth and first_drop) or growth[0][1] == 0:
        return growth
    day = first_drop if first_drop < growth[0][0] else (dt.date.fromisoformat(growth[0][0]) - dt.timedelta(days=1)).isoformat()
    mid = [[built, growth[0][1]]] if built and day < built < growth[0][0] else []  # full size at its build, flat after
    return [[day, 0]] + mid + growth


def companies():
    """The row of the actuator companies, a vendor list with its own build (actuators/companies). It takes no share of the spare compute."""
    f = OUT.parent / "actuators/companies/data/index.json"
    if not f.exists():
        return []
    d = json.loads(f.read_text())
    L, n = d["companies"], len(d["companies"])
    has = {"sales figure": sum(bool(r.get("w") or r.get("h") is not None) for r in L), "actuator sales figure": sum(r.get("h") is not None for r in L),
           "customers or suppliers": sum(bool(r.get("nc") or r.get("ns")) for r in L), "factories": sum(bool(r.get("nf")) for r in L), "checked": sum(bool(r.get("ok")) for r in L)}
    built = d["meta"]["built"]
    return [{"id": "companies", "title": "Actuator companies", "page": "actuators/companies/", "records": n, "makers": None, "growth": [["2026-12-31", 0], [built, n]],
             "added_7d": n if built < "2027-01-08" else None, "last_built": built, "drops_7d": None, "drop_runs_7d": 0, "maturity_pct": None, "blocker": BLOCKERS.get("companies"),
             "steps": {k: round(100 * v / n, 1) for k, v in has.items()}, "counts": has, "spare": {}}]


def build(libs, hist, sh):
    by = {L["id"]: L for L in libs}
    vend = {v["id"]: v for v in spare._vendor_rows()}
    share = {x["id"]: x for x in sh["libs"]}
    since = (dt.date.today() - dt.timedelta(days=6)).isoformat()  # 7 dates, today included
    groups = []
    for gid, (title, ids) in spare.GROUPS.items():
        rows = []
        for k in ids:
            L, s = by.get(k) or vend.get(k), share.get(k, {})
            if not L:
                continue
            n = L["records"] or 0
            g = (_motor_growth(hist) if k == "motors" else
                 _growth_found(L["first_found"], _growth(hist, k)) if L.get("first_found") else _growth(hist, k))
            first = min(list(L.get("timeline") or {}) + L.get("drop_dates", []) + L.get("first_found", []), default=None)
            added = _added(g, first)
            if g and added == g[-1][1]:
                g = _new_from_zero(g, first, L.get("built"))
            if "steps" in L:
                mat = {"steps": L["steps"], "counts": {s_: round(v * n / 100) for s_, v in L["steps"].items()}}
            else:
                mat = {"steps": {"key specs": round(100 * (L["levels"][1] + L["levels"][2]) / n, 1) if n else 0,
                                 "full set": round(100 * L["levels"][2] / n, 1) if n else 0,
                                 "checked": L["checked_pct"], "priced": L["price_pct"],
                                 "pictured": round(100 * L["pictured"] / n, 1) if n else 0},
                       "counts": {"key specs": L["levels"][1] + L["levels"][2], "full set": L["levels"][2],
                                  "checked": L["checked"], "priced": L["priced"], "pictured": L["pictured"]},
                       "missing": L.get("missing", [])[:5]}
            rows.append({"id": k, "title": L["title"], "page": L["page"], "records": n, "makers": L.get("makers"),
                         "growth": g, "added_7d": added, "last_built": L.get("built"),
                         # records filed by drops in the last 7 days (None for the vendor lists: their drops carry no
                         # counts); drop_runs_7d counts the drops themselves, for every library
                         "drops_7d": (None if "drop_dates" in L else
                                      sum(sum(v.values()) for d, v in (L.get("timeline") or {}).items() if d >= since)),
                         "drop_runs_7d": sum(d >= since for d in L.get("drop_dates") or L.get("drop_dates_all") or []),
                         "maturity_pct": s.get("maturity_pct"), "blocker": BLOCKERS.get(k), **mat,
                         **({"metrics": L["metrics"]} if L.get("metrics") else {}),   # the owner's seven, for motor-like libraries (common/metrics.py)
                         "spare": {x: s.get(x) for x in ("share_pct", "pinned", "why", "spent_points_30d", "runs_30d")}})
        if gid == "vendors":
            rows += companies()
        groups.append({"id": gid, "title": title, "records": sum(r["records"] for r in rows), "libs": rows,
                       "spare": {"share_pct": round(sum((r["spare"].get("share_pct") or 0) for r in rows), 1),
                                 "spent_points_30d": round(sum((r["spare"].get("spent_points_30d") or 0) for r in rows), 2)}})
    return {"generated": dt.date.today().isoformat(), "spare_next": sh.get("next"), "spare_rule": sh.get("rule"),
            "groups": groups}


def write(libs, hist):
    sh = spare.write(libs)
    data = build(libs, hist, sh)
    (OUT / "groups.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))
    return data

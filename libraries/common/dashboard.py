#!/usr/bin/env python3
"""Library dashboard: one page of health numbers for every benchmark library and the vendor master.

Goal it measures (owner, 2026-12-15): records with a minimum set of plottable fields beat raw count; fill gaps
before adding products. So the headline is records at L1 and L2 (common/levels.py), price is its own column, and
unchecked records are counted, never hidden.

Reads only what the builders already wrote (data/<lib>.json, explorer thumbs, reviews/, the vendor master) and writes
libraries/dashboard/data.json, appends one line per day to dashboard/history.jsonl, and writes
libraries/dashboard/index.html (template.html with the data inlined, so the page works as one file).

    python3 libraries/common/dashboard.py            # rebuild
    python3 libraries/common/dashboard.py --print    # also print the summary table

A new library joins by adding one entry to LIBS and one to levels.LEVELS. Nothing here edits a library.
"""
from __future__ import annotations

import collections
import json
import re
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from common import levels, metrics, spare, groups  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]          # libraries/
OUT = ROOT / "dashboard"
AGENTS = ("claude", "gemini", "chatgpt")

# Focus order (owner 2026-12-15): extrusions, fans, arms; actuators later.
LIBS = [
    {"id": "extrusions", "title": "Extrusions", "what": "closed aluminium profiles", "focus": True,
     "data": "extrusions/data/extrusions.json", "rows": "profiles", "maker": "supplier",
     "page": "extrusions/explorer/", "explorer": "extrusions/explorer", "vendor_cats": ["extrusion_profile"]},
    {"id": "fans", "title": "Fans", "what": "axial fans, blowers and crossflow fans", "focus": True,
     "data": "fans/data/fans.json", "rows": "fans", "maker": "vendor",
     "page": "fans/explorer/", "explorer": "fans/explorer", "vendor_cats": ["fan"]},
    {"id": "arms", "title": "Robot arms", "what": "cobots, industrial, research and hobby arms", "focus": True,
     "data": "arms/data/arms.json", "rows": "arms", "maker": "vendor",
     "page": "arms/explorer/", "explorer": "arms/explorer", "vendor_cats": ["arm"]},
    {"id": "gearboxes", "title": "Rotary transmissions", "what": "gearboxes: planetary, strain-wave, cycloidal and robotics reducers", "focus": True,
     "data": "gearboxes/data/gearboxes.json", "rows": "gearboxes", "maker": "vendor",
     "page": "gearboxes/explorer/", "explorer": "gearboxes/explorer", "vendor_cats": ["gearbox"]},
    {"id": "linear_transmissions", "title": "Linear transmissions", "what": "ballscrews, planetary roller screws and >60% leadscrews", "focus": True,
     "data": "linear_transmissions/data/linear_transmissions.json", "rows": "linear_transmissions", "maker": "vendor",
     "page": "linear_transmissions/explorer/", "explorer": "linear_transmissions/explorer", "vendor_cats": ["linear_motion"]},
    {"id": "actuators", "title": "Actuators", "what": "geared robot joints and frameless motors (later)", "focus": False,
     "data": "actuators/data/actuators.json", "rows": "actuators", "maker": "vendor",
     "page": "explorer/", "explorer": "explorer", "vendor_cats": ["actuator"]},
    {"id": "motors", "title": "Motors", "what": "frameless and housed direct-drive motors (gear ratio 1:1)", "focus": False,
     "data": "actuators/data/motors_compact.json", "rows": None, "maker": "vendor",
     "page": "motors/explorer/", "explorer": "explorer", "vendor_cats": ["motor"]},
    {"id": "printers", "title": "3D printers", "what": "filament, resin, powder and metal machines, the best known first", "focus": True,
     "data": "printers/data/printers.json", "rows": "printers", "maker": "vendor",
     "page": "printers/explorer/", "explorer": "printers/explorer", "vendor_cats": []},
    {"id": "hub_motors", "title": "Hub motors", "what": "motors inside the wheel, air tires up to 10 inch first", "focus": True,
     "data": "hub_motors/data/hub_motors.json", "rows": "hub_motors", "maker": "vendor",
     "page": "hub_motors/explorer/", "explorer": "hub_motors/explorer", "vendor_cats": []},
    {"id": "controllers", "title": "Motor controllers", "what": "drives for robot joints, wheels and hands", "focus": True,
     "data": "controllers/data/controllers.json", "rows": "controllers", "maker": "vendor",
     "page": "controllers/explorer/", "explorer": "controllers/explorer", "vendor_cats": []},
    {"id": "flying", "title": "Flying machines", "what": "light machines that carry one person, and ornithopters of all sizes", "focus": False,
     "data": "flying/data/flying.json", "rows": "flying", "maker": "vendor",
     "page": "flying/explorer/", "explorer": "flying/explorer", "vendor_cats": []},
    {"id": "bearings", "title": "Bearings", "what": "bearings for robot joints: crossed roller, thin section, four-point, matched sets", "focus": True,
     "data": "bearings/data/bearings.json", "rows": "bearings", "maker": "vendor",
     "page": "bearings/explorer/", "explorer": "bearings/explorer", "vendor_cats": []},
    {"id": "gears", "title": "Gears", "what": "bare gears and gearsets: miter, bevel, differential, planetary, spur", "focus": True,
     "data": "gears/data/gears.json", "rows": "gears", "maker": "vendor",
     "page": "gears/explorer/", "explorer": "gears/explorer", "vendor_cats": []},
    {"id": "tires", "title": "Scooter tires", "what": "tires up to 10 inch: tubeless and tubed first, solid last", "focus": True,
     "data": "tires/data/tires.json", "rows": "tires", "maker": "vendor",
     "page": "tires/explorer/", "explorer": "tires/explorer", "vendor_cats": []},
    {"id": "encoders", "title": "Encoders", "what": "position sensors for motors, joints and linear axes", "focus": True,
     "data": "encoders/data/encoders.json", "rows": "encoders", "maker": "vendor",
     "page": "encoders/explorer/", "explorer": "encoders/explorer", "vendor_cats": ["encoder"]},
    {"id": "robots", "title": "Robot systems", "what": "humanoids and mobile robots with arms", "focus": True,
     "data": "robots/data/robots.json", "rows": "robots", "maker": "vendor",
     "page": "robots/explorer/", "explorer": "robots/explorer", "vendor_cats": []},
    {"id": "grippers", "title": "Grippers", "what": "parallel, adaptive, vacuum and dexterous grippers and hands", "focus": True,
     "data": "grippers/data/grippers.json", "rows": "grippers", "maker": "vendor",
     "page": "grippers/explorer/", "explorer": "grippers/explorer", "vendor_cats": ["gripper"]},
    {"id": "collectors", "title": "Data collection devices", "what": "handheld grippers, leader arms, gloves and teleoperation kits", "focus": True,
     "data": "collectors/data/collectors.json", "rows": "collectors", "maker": "vendor",
     "page": "collectors/explorer/", "explorer": "collectors/explorer", "vendor_cats": []},
]

LINK_RE = re.compile(r"Online:\s*(\d+) URLs:([^\n]*)")
FLAG_KINDS = ("implausible", "conflict", "spotcheck", "cited_but_null", "check")


def agent_of(path: str) -> str:
    for a in AGENTS:
        if f"drops/{a}/" in path:
            return a
    return "other"


def linkcheck(lib_dir: Path) -> dict | None:
    f = lib_dir / "reviews" / "linkcheck.md"
    m = LINK_RE.search(f.read_text()) if f.exists() else None
    if not m:
        return None
    out = {"checked": int(m.group(1))}
    out.update({k: int(n) for k, n in re.findall(r"(\w+) (\d+)", m.group(2))})
    return out


def reviews(lib_dir: Path) -> dict:
    d = lib_dir / "reviews"
    files = sorted(p.name for p in d.glob("2*.md")) if d.exists() else []
    last = max((n[:8] for n in files), default=None)
    return {"n": len(files), "last": f"{last[:4]}-{last[4:6]}-{last[6:]}" if last else None}


def vendors() -> dict:
    """Vendor master funnel per category (stage 1 discovery -> 2 evaluate -> 3 deep), read-only."""
    f = ROOT / "vendors" / "data" / "vendors.json"
    if not f.exists():
        return {}
    vs = json.loads(f.read_text())["vendors"]
    out = {}
    for cfg in LIBS:
        mine = [v for v in vs if set(v.get("categories") or []) & set(cfg["vendor_cats"])]
        out[cfg["id"]] = {
            "n": len(mine),
            "makers": sum("maker" in (v.get("roles") or []) for v in mine),
            "resellers": sum(bool(set(v.get("roles") or []) & {"distributor", "marketplace", "robot_reseller"}) and "maker" not in (v.get("roles") or []) for v in mine),
            "role_unknown": sum(not v.get("roles") for v in mine),
            "leads": sum(bool(v.get("lead")) for v in mine),
            "status": dict(collections.Counter(v.get("status") or "listed" for v in mine)),
        }
    return out


def library(cfg: dict) -> dict:
    lib, lib_dir = cfg["id"], ROOT / cfg["id"]
    f = ROOT / cfg["data"]
    d = json.loads(f.read_text()) if f.exists() else {"meta": {}, cfg["rows"]: []}
    if cfg["rows"] is None:  # motors: a bare list written by the actuator build, from the motor base (one drop)
        am = json.loads((ROOT / "actuators/data/actuators.json").read_text())["meta"]
        rows, meta = d, {"built": am.get("built"), "drops": [{"drop": "motor base", "path": "actuators/drops/motors.json",
                                                              "n": am.get("n_motors"), "date": None}]}
    else:
        rows, meta, am = d[cfg["rows"]], d.get("meta", {}), {}
    n = len(rows)
    th = levels.thumbs_of(str(ROOT / cfg["explorer"]))
    rev = levels.reviewed_ids(str(lib_dir / "reviews"))
    lv = [levels.level(lib, r, th) for r in rows]
    chk = [levels.checked(r, rev) for r in rows]
    if cfg["rows"] is None:   # motors: the page's own "Checked" step, written by the actuator build
        det = [r for f in sorted((ROOT / "explorer/motors_detail").glob("*.json")) for r in json.loads(f.read_text())["recs"]]
        chk = [any(s["k"] == "checked" and s["state"] == "done" for s in r.get("progress") or []) for r in det]
    L = levels.LEVELS[lib]
    pct = lambda k: round(100 * k / n, 1) if n else 0.0  # noqa: E731

    def fill(items):
        return [{"label": lab, "pct": pct(sum(t(r, th) for r in rows))} for lab, t in items]

    # Drops: who contributed what, when; and a scorecard from the merged records each agent's drops touched.
    drop_agent = {dr.get("drop"): agent_of(dr.get("path", "")) for dr in meta.get("drops", [])}
    by_agent = collections.defaultdict(lambda: {"drops": 0, "filed": 0, "records": 0, "l1": 0, "checked": 0, "only": 0})
    timeline = collections.defaultdict(collections.Counter)
    for dr in meta.get("drops", []):
        a = agent_of(dr.get("path", ""))
        by_agent[a]["drops"] += 1
        by_agent[a]["filed"] += dr.get("n") or 0
        if dr.get("date"):
            timeline[dr["date"]][a] += dr.get("n") or 0
    for r, l, c in zip(rows, lv, chk):
        ags = {drop_agent.get(x, "other") for x in r.get("drops") or []}
        for a in ags:
            s = by_agent[a]
            s["records"] += 1
            s["l1"] += l >= 1
            s["checked"] += c
            s["only"] += len(ags) == 1
    open_leads = sum(len(dr.get("leads") or []) for dr in meta.get("drops", []))

    flags, flagged = collections.Counter(), 0
    for r in rows:
        kinds = {str(x).split(":")[0] for x in r.get("flags") or []} & set(FLAG_KINDS)
        flagged += bool(kinds)
        flags.update(kinds)

    spaces = [{"space": s["space"], "status": s["status"], "nights": s.get("nights", 0), "last": s.get("last"),
               "records": s.get("records", 0)} for s in meta.get("coverage", {}).get("spaces", [])]
    searchable = [s for s in spaces if s["status"] != "unsearchable"]
    missing = collections.Counter(m for r, l in zip(rows, lv) if l < 2 for m in levels.missing(lib, r, th))
    pictured = sum(r.get("id") in th for r in rows)  # the index can hold other ids (motors, merged records)
    if "image" in missing:  # say the same as the pictured count: every record the page shows without a picture
        missing["image"] = n - pictured

    return {
        "id": lib, "title": cfg["title"], "what": cfg["what"], "page": cfg["page"], "focus": cfg["focus"],
        "built": meta.get("built"), "records": n, "makers": len({r.get(cfg["maker"]) for r in rows}),
        "levels": [lv.count(0), lv.count(1), lv.count(2)], "plottable": n - lv.count(0),
        "checked": sum(chk), "checked_pct": pct(sum(chk)),
        "l1_fields": fill(L["L1"]), "l2_fields": fill(L["L2"]),
        "priced": sum(bool(levels.has_price(lib, r)) for r in rows),
        "price_pct": pct(sum(levels.has_price(lib, r) for r in rows)),
        "missing": missing.most_common(6), "pictured": pictured,
        "metrics": (m := metrics.metrics(lib, rows, th)) and m + [["checked", sum(chk)]], "km_methods": meta.get("km_methods") if lib == "actuators" else am.get("km_methods_motors") if lib == "motors" else None,
        "flagged": flagged, "flags": dict(flags),
        "drops": len(meta.get("drops", [])), "by_agent": dict(by_agent), "open_leads": open_leads,
        "timeline": {k: dict(v) for k, v in sorted(timeline.items())},
        "drop_dates_all": sorted(dr["date"] for dr in meta.get("drops", []) if dr.get("date")),
        "spaces": spaces, "searchable": len(searchable),
        "exhausted": sum(s["status"] == "exhausted" for s in searchable),
        "links": linkcheck(lib_dir), "reviews": reviews(lib_dir),
    }


def history(libs: list, today: str) -> list:
    """One line per day: records, plottable, L2, checked per library. Rewrites today's line on a rebuild."""
    f = OUT / "history.jsonl"
    lines = [json.loads(x) for x in f.read_text().splitlines() if x.strip()] if f.exists() else []
    lines = [x for x in lines if x["date"] != today]
    day = {L["id"]: {"records": L["records"], "plottable": L["plottable"], "l2": L["levels"][2], "checked": L["checked"]}
           for L in libs}
    day.update({v["id"]: {"records": v["records"]} for v in spare._vendor_rows()})  # the vendor lists: size only
    lines.append({"date": today, "libs": day})
    lines.sort(key=lambda x: x["date"])
    f.write_text("".join(json.dumps(x) + "\n" for x in lines))
    return lines


def main() -> int:
    OUT.mkdir(exist_ok=True)
    today = date.today().isoformat()
    libs = [library(c) for c in LIBS]
    data = {"generated": today, "agents": list(AGENTS), "libraries": libs, "vendors": vendors(),
            "history": history(libs, today)}
    (OUT / "data.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))
    groups.write(libs, data["history"])  # the three group dashboards + spare-compute shares (owner 2026-12-21)
    blob = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    (OUT / "index.html").write_text((OUT / "template.html").read_text().replace("/*DATA*/null", blob))
    if "--print" in sys.argv:
        for L in libs:
            print(f"{L['id']:11} {L['records']:6} rec  L0/L1/L2 {L['levels']}  checked {L['checked_pct']:5}%  "
                  f"price {L['price_pct']:5}%  drops {L['drops']:4}  missing {L['missing'][:3]}")
    print(f"wrote {OUT.relative_to(ROOT.parent)}/index.html, data.json, history.jsonl")
    return 0


if __name__ == "__main__":
    sys.exit(main())

"""Data for the three group dashboards on the site: Vendor lists, Product libraries, Component libraries (owner 2026-12-21).

Writes libraries/dashboard/groups.json:
    {"generated", "groups": [{"id", "title", "libs": [...], "spare": {...}}]}
Each lib carries what the owner asked the dashboards to lead with:
    size and growth   records, makers, "growth": [[date, records], ...] from history.jsonl
    maturity / gaps   maturity_pct, key-spec / full-set / checked / priced shares, "missing": top gaps
    spare compute     share_pct, why, spent_points_30d, runs_30d (libraries/spare/shares.json)
    recent changes    added_7d (records), drops_7d (new drops), last_built
Called by common/dashboard.py after it builds data.json.
"""
import datetime as dt
import json
from pathlib import Path

from common import spare

OUT = Path(__file__).resolve().parents[1] / "dashboard"


def _growth(hist, lib):
    return [[h["date"], h["libs"][lib]["records"]] for h in hist if lib in h.get("libs", {})]


def _added(growth, days=7):
    if not growth:
        return None
    since = (dt.date.today() - dt.timedelta(days=days)).isoformat()
    before = [r for d, r in growth if d < since]
    return growth[-1][1] - (before[-1] if before else growth[0][1])


def build(libs, hist, sh):
    by = {L["id"]: L for L in libs}
    vend = {v["id"]: v for v in spare._vendor_rows()}
    share = {x["id"]: x for x in sh["libs"]}
    since = (dt.date.today() - dt.timedelta(days=7)).isoformat()
    groups = []
    for gid, (title, ids) in spare.GROUPS.items():
        rows = []
        for k in ids:
            L, s = by.get(k) or vend.get(k), share.get(k, {})
            if not L:
                continue
            n = L["records"] or 0
            g = _growth(hist, k)
            if "steps" in L:
                mat = {"steps": L["steps"]}
            else:
                mat = {"steps": {"key specs": round(100 * (L["levels"][1] + L["levels"][2]) / n, 1) if n else 0,
                                 "full set": round(100 * L["levels"][2] / n, 1) if n else 0,
                                 "checked": L["checked_pct"], "priced": L["price_pct"]},
                       "missing": L.get("missing", [])[:5]}
            rows.append({"id": k, "title": L["title"], "page": L["page"], "records": n, "makers": L.get("makers"),
                         "growth": g, "added_7d": _added(g), "last_built": L.get("built"),
                         "drops_7d": sum(sum(v.values()) for d, v in (L.get("timeline") or {}).items() if d >= since),
                         "maturity_pct": s.get("maturity_pct"), **mat,
                         "spare": {x: s.get(x) for x in ("share_pct", "pinned", "why", "spent_points_30d", "runs_30d")}})
        groups.append({"id": gid, "title": title, "records": sum(r["records"] for r in rows), "libs": rows,
                       "spare": {"share_pct": round(sum((r["spare"]["share_pct"] or 0) for r in rows), 1),
                                 "spent_points_30d": round(sum((r["spare"]["spent_points_30d"] or 0) for r in rows), 2)}})
    return {"generated": dt.date.today().isoformat(), "spare_next": sh.get("next"), "spare_rule": sh.get("rule"),
            "groups": groups}


def write(libs, hist):
    sh = spare.write(libs)
    data = build(libs, hist, sh)
    (OUT / "groups.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))
    return data

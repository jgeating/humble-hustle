"""Torque-speed curves (owner, 2026-12-26): r["ts_curve"] = [{"V", "kind": peak | continuous | measured | calculated | published, "read": vector | traced | table |
equation, "points": [[rpm, N·m], ...], "eff": [[rpm, N·m, %], ...], "cond", "src"}], at the output of a joint, at the shaft of a motor.
"calculated" is a line the maker simulated or drew straight from no load to stall: published, but nobody measured it. "published" is the maker's chart with no word on whether it was tested or worked out.

settle(drops)  run once after the drops are loaded: each curve carries its own page ("url") instead of an index that moves when records
               merge, points are sorted, and a curve that cannot be drawn stops the build.
count(r)       how many curves a record has, for the charts and filters.
"""
KINDS = ("peak", "continuous", "measured", "calculated", "published")


def settle(drops):
    for d in drops:
        for r in d.get("records") or []:
            for c in r.get("ts_curve") or []:
                where = f"{d.get('drop')}: {r.get('id')}"
                src = c.pop("src", None)
                if isinstance(src, int):
                    s = (r.get("sources") or [])[src]
                    c["url"] = s["url"] if isinstance(s, dict) else str(s)
                assert c.get("url") and c.get("kind") in KINDS, f"torque-speed curve without source or kind: {where}"
                c["points"] = sorted(([float(a), float(b)] for a, b in c["points"]), key=lambda p: (p[0], -p[1]))   # a cut-off at top speed falls
                assert len(c["points"]) >= 3 and all(a >= 0 and b >= 0 for a, b in c["points"]), f"torque-speed curve cannot be drawn: {where}"


def count(r):
    return len(r.get("ts_curve") or [])

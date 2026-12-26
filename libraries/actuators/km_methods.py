"""How many separate ways lead to a product's Km, and do they agree (owner, 2026-12-26).

attach(r, km) needs r["derived"]; km is the Km the page shows, on the page's side (output of a joint, shaft of a motor). It writes
    r["km_ways"]           {"v": {way: Km}, "agree": [ways], "off": [ways], "open": [ways], "ind": n, "load": {way: Km}, "load_high": [ways]}
    derived["km_agree"]    how many ways agree with each other (0 when only one way could be worked out)
    derived["km_off"]      how many ways disagree, absent when none does
All values are on the page's side. A way is worked out only when the sheet states what it needs; nothing is fitted.

    flux     1.5 x pole pairs x flux linkage, per A peak
    kv       speed constant                             emf      line-to-line back-EMF constant
    kt       torque constant, current basis stated      noload   no-load speed at the rated voltage, when no Kv is printed
    maker    the maker's own Km
Agree = within 10 % of each other: the largest such group wins, on a tie the one holding the Km shown.
noload reads high when the drive or the test voltage limits the speed, so above the others it is "open", not "off".
load ways (peak and rated torque over current) carry gear loss, drag and saturation: they belong below the rest, so they never count
as agreeing; more than 10 % above means the current is on another basis than filed ("load_high").

What agreement does not prove: every way but the maker's own uses the same resistance, so they agree whether it was read as
line-to-line or as one phase. "ind" counts the agreeing ways that are not one number printed twice (within 0.5 %: makers often
rescale the speed constant and print it as the torque constant).
"""
import math
import re

import field_weakening
import merit

NEAR, SAME = 0.10, 0.005
LABEL = {"flux": "flux linkage", "kv": "speed constant", "emf": "back-EMF", "kt": "torque constant", "noload": "no-load speed", "maker": "maker's own Km"}
OWN = ("motor_constant_Km", "Km_motor_constant", "motor_constant_20C", "Km_published_20C")
RMS, PEAK = re.compile(r"^(A?rms)\b", re.I), re.compile(r"^(peak|peak_phase)\b", re.I)


def _amps(basis):
    """Factor k in Km = K / sqrt(k R_LL) for a constant per that ampere."""
    b = str(basis or "")
    return 1.5 if RMS.match(b) else 0.75 if PEAK.match(b) else None


def ways(r):
    """{way: Km at the motor} and {load way: Km at the motor}."""
    R, n, v, load = merit.r_ll(r), r.get("ratio") or 1, {}, {}
    own = [e["value"] for e in merit._extra(r, *OWN) if "W" in str(e.get("unit"))]
    if own:
        v["maker"] = own[0]
    if not R:
        return v, load
    root = math.sqrt(R)
    flux = [e["value"] for e in merit._extra(r, "flux_linkage") if e.get("unit") == "Wb"]
    if flux and r.get("pole_pairs"):
        v["flux"] = merit.km_flux(r)
    kv = merit.kv_at_motor(r)
    if kv:
        v["kv"] = merit.RPM / kv / root
    emf = merit.back_emf(r)
    if emf:
        v["emf"] = emf / root
    kt, k = merit.kt_at_motor(r)
    if kt:
        v["kt"] = kt / math.sqrt(k * R)
    V, n0 = r.get("voltage_V"), r.get("speed_noload_rpm")
    if V and n0 and not r.get("Kv_rpm_per_V"):
        v["noload"] = V / (n0 * n / merit.RPM) / root
    dc = field_weakening.brushed(r) and str(r.get("I_basis")).startswith("dc")
    kI = 1 if dc else _amps(r.get("I_basis"))
    if kI:
        for way, t, i in (("peak", "T_peak_Nm", "I_peak_A"), ("rated", "T_rated_Nm", "I_rated_A")):
            if r.get(t) and r.get(i):
                load[way] = r[t] / n / r[i] / math.sqrt(kI * R)
    return v, load


def attach(r, km):
    r.pop("km_ways", None)
    d = r["derived"]
    if not km or merit.doubted(r):
        return
    n = (r.get("ratio") or 1) if r.get("kind") != "motor" else 1
    v, load = ways(r)
    v, load = {k: x * n for k, x in v.items()}, {k: x * n for k, x in load.items()}
    if not v:
        return
    near = lambda a, b: abs(a - b) <= NEAR * min(a, b)   # noqa: E731
    solid = {k: x for k, x in v.items() if k != "noload"} or v
    groups = [[k for k, x in v.items() if near(x, c)] for c in solid.values()]
    best = max(groups, key=lambda g: (len(g), min(abs(v[k] - km) for k in g) <= NEAR * km))
    mid = sorted(v[k] for k in best)[len(best) // 2]
    rest = [k for k in v if k not in best]
    opened = [k for k in rest if k == "noload" and v[k] > mid]
    off = [k for k in rest if k not in opened]
    agree = best if len(best) > 1 else []
    if len(best) == 1 and off:   # two or more ways and no two agree: all of them are in dispute
        off = [k for k in v if k not in opened]
    distinct = []
    for x in sorted(v[k] for k in agree):
        if not distinct or x / distinct[-1] - 1 > SAME:
            distinct.append(x)
    w = {"v": {k: merit._sig(x) for k, x in v.items()}, "agree": agree, "off": off, "open": opened, "ind": len(distinct)}
    if load:
        w["load"] = {k: merit._sig(x) for k, x in load.items()}
        w["load_high"] = [k for k, x in load.items() if x > (1 + NEAR) * mid]
    r["km_ways"] = {k: x for k, x in w.items() if x or k == "v"}
    d["km_agree"] = len(agree)
    if off:
        d["km_off"] = len(off)


def check_mark(m):
    """The motor page's "Km check" mark, from the count, when two ways or more exist (the motor base's own mark covers the rest)."""
    w = m.get("km_ways")
    if not w or len(w["v"]) - len(w.get("open") or []) < 2:
        return
    a, o = w.get("agree") or [], w.get("off") or []
    st, cls = (f"{len(a)} ways agree", "good") if a and not o else (f"{len(a)} agree, {len(o)} off", "warn") if a else ("ways disagree", "bad")
    m["km_check"] = {"status": st, "cls": cls, "badge": ""}
    m["flags"] = [f for f in m["flags"] if not f.startswith("Km check:")]


def summary(rows, km):
    """Counts for meta and the dashboard: how many rows with a Km rest on one way, on agreeing ways, or on ways that disagree.
    not_counted: the Km is on file but the numbers to work it out again are not, or its own record doubts them."""
    have = [r for r in rows if km(r)]
    a = [((r.get("derived") or {}).get("km_agree"), (r.get("derived") or {}).get("km_off") or 0, r) for r in have]
    out = {"with_km": len(have), "r_assumed_LL": sum(r.get("R_basis_how") == "assumed" for r in rows),
           "km_on_assumed_LL": sum(r.get("R_basis_how") == "assumed" for r in have),
           "agree_2_or_more": sum((x or 0) >= 2 for x, _, _ in a), "agree_3_or_more": sum((x or 0) >= 3 for x, _, _ in a),
           "independent_2_or_more": sum((r.get("km_ways") or {}).get("ind", 0) >= 2 for r in have),
           "one_way_only": sum(x == 0 and not o for x, o, _ in a), "not_counted": sum(x is None for x, _, _ in a), "disagree": sum(o > 0 for _, o, _ in a),
           "disagree_and_none_agree": sum(o > 0 and not x for x, o, _ in a), "off_by_way": {}, "load_high": 0}
    for r in have:
        w = r.get("km_ways") or {}
        out["load_high"] += bool(w.get("load_high"))
        for k in w.get("off") or []:
            out["off_by_way"][k] = out["off_by_way"].get(k, 0) + 1
    return out

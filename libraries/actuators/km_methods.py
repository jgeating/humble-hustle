"""How many separate ways lead to a product's Km, and do they agree (owner, 2026-12-26).

attach(r, km) needs r["derived"]; km is the Km the page shows, on the page's side (output of a joint, shaft of a motor). It writes
    r["km_ways"]           {"v": {way: Km}, "agree": [ways], "off": [ways], "open": [ways], "ind": n, "load": {way: Km}, "load_high": [ways]}
    derived["km_agree"]    how many ways agree with each other (0 when only one way could be worked out)
    derived["km_off"]      how many ways disagree
All values are on the page's side. A way is worked out only when the sheet states what it needs; nothing is fitted.

    flux     1.5 x pole pairs x flux linkage, per A peak
    kv       speed constant                             emf      line-to-line back-EMF constant
    kt       torque constant, current basis stated      noload   no-load speed at the rated voltage, when no Kv is printed
    hold     torque held at standstill over the root of its heat (maker's test table); used only when nothing else gives a Km
    slope    speed/torque gradient                      tau      rotor inertia over the mechanical time constant
    maker    the maker's own Km                              listed   the Km shown, when none of the others gives it (never counted)
Agree = within 10 % of each other: the largest such group wins, on a tie the one holding the Km shown. {"why": ...} = nothing on file to work it out from.
A maker's Km that is its torque constant over the root of the resistance is under another definition: also "open".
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
OWN = ("motor_constant_Km", "Km_motor_constant", "motor_constant_20C", "Km_published_20C")
RMS, PEAK = re.compile(r"^(A?rms)\b", re.I), re.compile(r"^(peak|peak_phase)\b", re.I)


def _amps(basis):
    """Factor k in Km = K / sqrt(k R_LL) for a constant per that ampere."""
    b = str(basis or "")
    return 1.5 if RMS.match(b) else 0.75 if PEAK.match(b) else None


def ways(r):
    """{way: Km at the motor} and {load way: Km at the motor}."""
    R, n, v, load = merit.r_ll(r), r.get("ratio") or 1, {}, {}
    own = [e["value"] for e in merit._extra(r, *OWN) if "W" in str(e.get("unit")) and not merit.worked_out(e)]
    if not own:   # printed squared
        own = [math.sqrt(e["value"]) for e in merit._extra(r, "motor_constant_squared") if e["value"] > 0]
    if own:
        v["maker"] = own[0]
    if merit.km_gradient(r):
        v["slope"] = merit.km_gradient(r)
    if merit.km_tau(r):
        v["tau"] = merit.km_tau(r)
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


def other_convention(r, own):
    """The maker's Km is its printed torque constant over the root of the resistance, whatever the ampere: another definition, not another
    measurement (CubeMars, 2026-12-26)."""
    R = r.get("R_ohm")
    n = (r.get("ratio") or 1) if r.get("kind") != "motor" else 1
    return bool(R) and any(kt and abs(kt / math.sqrt(R) / own - 1) < 0.02 for kt in (r.get("Kt_motor_NmA"), r.get("Kt_catalog_NmA"), (r.get("Kt_out_NmA") or 0) / n))


def count(v, load, km, restated=False):
    """The km_ways record for these ways (all on one side) and the Km shown. restated: the maker's Km is under another definition."""
    near = lambda a, b: abs(a - b) <= NEAR * min(a, b)   # noqa: E731
    solid = [k for k in v if k != "noload" and not (k == "maker" and restated)]
    if not any(near(x, km) for x in v.values()):   # the Km shown comes from none of them: it is listed beside them and never counted
        v = {**v, "listed": km}
        if not solid:
            return {"v": {k: float(f"{x:.4g}") for k, x in v.items()}, "open": list(v)}
    solid = solid or list(v)
    ways_ = {k: x for k, x in v.items() if k != "listed"}
    groups = [[k for k, x in ways_.items() if lo <= x <= lo * (1 + NEAR)] for lo in ways_.values()]   # every pair within 10 %
    groups = [g for g in groups if any(k in solid for k in g)]
    best = max(groups, key=lambda g: (len(g), sum(k in solid for k in g), min(abs(v[k] - km) for k in g) <= NEAR * km))
    mid = sorted(v[k] for k in best)[len(best) // 2]
    rest = [k for k in v if k not in best]
    opened = [k for k in rest if k == "listed" or k == "noload" and v[k] > mid or k == "maker" and restated]
    off = [k for k in rest if k not in opened]
    agree = best if len(best) > 1 else []
    if len(best) == 1 and off:   # two or more ways and no two agree: all of them are in dispute
        off = [k for k in v if k not in opened]
    distinct = []
    for x in sorted(v[k] for k in agree):
        if not distinct or x / distinct[-1] - 1 > SAME:
            distinct.append(x)
    w = {"v": {k: float(f"{x:.4g}") for k, x in v.items()}, "agree": agree, "off": off, "open": opened, "ind": len(distinct)}
    if load:
        w["load"] = {k: float(f"{x:.4g}") for k, x in load.items()}
        w["load_high"] = [k for k, x in load.items() if x > (1 + NEAR) * mid]
    return {k: x for k, x in w.items() if x or k == "v"}


def put(r, w):
    d, r["km_ways"] = r["derived"], w
    if "why" not in w:
        d["km_agree"] = len(w.get("agree") or [])
        d["km_off"] = len(w.get("off") or [])


def attach(r, km):
    """Every record with a Km gets km_ways; with nothing to work it out from, {"why": reason} instead of the ways."""
    r.pop("km_ways", None)
    d = r["derived"]
    d.pop("km_agree", None), d.pop("km_off", None)
    if not km:
        return
    kt_only = merit.doubt_only_kt(r)
    if merit.doubted(r) and not kt_only:
        return put(r, {"why": "its own record doubts the resistance or a constant"})
    n = (r.get("ratio") or 1) if r.get("kind") != "motor" else 1
    v, load = ways(r)
    if not v and merit.km_hold(r):
        v["hold"] = merit.km_hold(r) / n
    if kt_only:
        v.pop("kt", None)
        load = {}
    if not v:
        return put(r, {"why": "no resistance is on file" if not r.get("R_ohm") else "no constant with a stated current is on file"})
    put(r, count({k: x * n for k, x in v.items()}, {k: x * n for k, x in load.items()}, km, "maker" in v and other_convention(r, v["maker"])))


def settle(m):
    """A motor's Km that none of its own published numbers gives (the motor base worked nine out from a torque constant whose current is
    not stated) gives way to the one they do give. Returns True when it changed; the figures of merit are then worked out again."""
    v = ways(m)[0] if m.get("Km") and not merit.doubted(m) else {}
    v.pop("noload", None)
    if not v or any(abs(x - m["Km"]) <= NEAR * min(x, m["Km"]) for x in v.values()):
        return False
    km, how = merit.km_motor(m)
    if how == "maker's own figure" and "kv" in v and other_convention(m, v["maker"]):
        km, how = v["kv"], "speed constant and resistance"
    if not km:
        return False
    m.setdefault("superseded", []).append({"field": "Km", "was": m["Km"], "by": "worked out again", "ref": "km_methods.settle"})
    m["Km"], m["derived"]["Km_how"] = merit._sig(km), how
    if m.get("mass_g"):
        m["derived"]["Km_per_kg"] = round(km / (m["mass_g"] / 1000), 3)
    if m.get("T_rated_Nm"):
        m["derived"]["W_at_rated"] = round((m["T_rated_Nm"] / km) ** 2, 2)
    return True


def check_mark(m):
    """The motor page's "Km" mark, from the count alone (the motor base's own marks used other words and a wider limit)."""
    m["flags"] = [f for f in m["flags"] if not f.startswith("Km check:")]
    w = m.get("km_ways")
    a, o = (w or {}).get("agree") or [], (w or {}).get("off") or []
    st, cls = (("", "") if not w else ("not checked", "") if "why" in w else (f"{len(a)} agree, {len(o)} off", "warn") if a and o else
               ("ways disagree", "bad") if o else ("not confirmed", "") if len(w.get("open") or []) == len(w["v"]) else (f"{len(a)} ways agree", "good") if a and w["ind"] > 1 else
               ("ways give the same number", "") if a else ("one way only", ""))
    m["km_check"] = {"status": st or None, "cls": cls}


def summary(rows, km):
    """Counts for meta and the dashboard: how many rows with a Km rest on one way, on agreeing ways, or on ways that disagree.
    not_counted: the Km is on file but the numbers to work it out again are not, or its own record doubts them."""
    have = [r for r in rows if km(r)]
    unit = lambda r: "why" not in (r.get("km_ways") or {"why": 1})   # noqa: E731
    a = [((r.get("derived") or {}).get("km_agree") if unit(r) else None, (r.get("derived") or {}).get("km_off") or 0, r) for r in have]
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

"""Estimated figures of merit (owner 2026-11-26: "estimate the motor performance from similar motors ...
make sure it's apparent in the plots when values are estimated, and how they are estimated").

Every value here is an ESTIMATE, stored in r["est"][field] = {"v", "how", "err_pct"} and never in the
record's own fields. One convention throughout (sinusoidal, star, copper loss only, cold):
    Ke_LL = 60 / (2 pi Kv)  [V_LL,peak per rad/s],   Km_motor = Ke_LL / sqrt(R_LL)  [N.m/sqrt(W)]
(equivalently Kt per A_rms = 1.2247 Ke_LL with P = 1.5 R_LL I_rms^2). Vendors' own "Km" figures use other
conventions (CubeMars: Kt/sqrt(R)), so they are not mixed in.
Route K: published Kv and R. Route S: no Kv/R, but the part number gives stator size D x L (e.g. GIM8108
= 81 x 8 mm); Km from a log fit Km = c D^a L^b over route-K rows with a stator code; err = fit RMS.
Route T: stall or efficiency tests of the whole product (test_km.py); reads low, preferred to route S.
Output side: Km_out = Km_motor * N (ideal gear, no friction), W_rated = (T_rated / Km_out)^2.
"""
import math
import re

import test_km

STATOR = [  # vendor -> regex on the name giving (D, L) in mm
    ("SteadyWin", r"GIM(\d{2})(\d{2})"), ("LKMTECH", r"M[GSF](\d{2,3})(\d{2})"),
    ("DAMIAO", r"DM-J(\d{2,3})(\d{2})"), ("ENCOS", r"EC-A(\d{2,3})(\d{2})"), ("Daran", None),
]


def stator(r):
    for v, rx in STATOR:
        if r["vendor"] == v and rx:
            m = re.search(rx, r["name"])
            if m:
                D, L = float(m.group(1)), float(m.group(2))
                if 25 <= D <= 150 and 3 <= L <= 0.5 * D:  # pancake frames only; 6248-style codes are not D x L
                    return D, L
    return None


VENDOR_SIDE = {}  # vendor -> "out" / "motor", learnt from rows whose no-load speed checks the Kv


def kv_check(r):
    """('motor'|'out'|'bad'|None): which side Kv x V matches the no-load speed on, within -40/+60 %."""
    kv, N, V, n0 = (r.get(k) for k in ("Kv_rpm_per_V", "ratio", "voltage_V", "speed_noload_rpm"))
    if not (kv and V and n0):
        return None
    N = N or 1
    ok = lambda pred, meas: 0.6 <= pred / meas <= 1.6
    if ok(kv * V, n0 * N):
        return "motor"
    if N > 1.5 and ok(kv * V, n0):
        return "out"
    return "bad"


def kv_motor(r):
    """Kv on the motor side, only when it agrees with the published no-load speed (or the maker's habit)."""
    kv, N = r.get("Kv_rpm_per_V"), r.get("ratio") or 1
    if not kv:
        return None, None
    side = kv_check(r)
    if side == "bad":
        return None, None
    if side == "motor":
        return kv, "Kv motor side (matches no-load speed)"
    if side == "out":
        return kv * N, "Kv printed at the output (matches output no-load speed); × ratio"
    kt = r.get("Kt_motor_NmA") or (r["Kt_out_NmA"] / N if r.get("Kt_out_NmA") else None)
    if kt and N > 1.5:   # the record's own torque constant says it before the maker's habit does: Kt x Kv is 1.0 to 1.2 on one side
        on = [(k, t) for k, t in ((kv, "motor side"), (kv * N, "output side; × ratio")) if 0.5 <= kt * k * math.pi / 30 <= 2]
        if len(on) == 1:
            return on[0][0], f"Kv is {on[0][1]} (fits the torque constant)"
        if not on:
            return None, None
    vs = VENDOR_SIDE.get(r["vendor"])
    if vs == "out":
        return kv * N, f"Kv taken as output side like this maker's other rows; × ratio"
    return kv, "Kv taken as motor side (no no-load speed to check)"


def km_route_k(r):
    kv, kvnote = kv_motor(r)
    R = r.get("R_ohm")
    if not kv or not R or not 0.01 <= R <= 30:
        return None
    rb = r.get("R_basis") or "unknown"
    R_ll = 2 * R if rb == "phase" else R
    km = 60 / (2 * math.pi * kv) / math.sqrt(R_ll)
    # validated 2026-11-26 against CubeMars' own Km (26 rows): median ratio 1.00, range 0.42-1.05
    said = r.get("R_basis_how") != "assumed"
    err = 25 if said else 35  # unknown R basis: LL assumed, phase would be 29 % lower
    how = f"from Kv {kv:.4g} rpm/V and R {R:.4g} Ω ({'phase ×2' if rb == 'phase' else 'line-line' if said else 'basis unstated, taken as line-line'}); {kvnote}; Km = 9.55 / (Kv √R_LL)"
    return km, how, err


def fit(points):
    """Least squares log Km = a + b log D + c log L; returns (a, b, c, rms_pct, n)."""
    import numpy as np
    X = np.array([[1, math.log(D), math.log(L)] for D, L, _ in points])
    y = np.array([math.log(k) for _, _, k in points])
    coef, *_ = np.linalg.lstsq(X, y, rcond=None)
    rms = float(np.sqrt(np.mean((X @ coef - y) ** 2)))
    return (*map(float, coef), round(100 * (math.exp(rms) - 1)), len(points))


def attach(acts):
    sides = {}
    for r in acts:
        c = kv_check(r)
        if c in ("motor", "out"):
            sides.setdefault(r["vendor"], []).append(c)
    VENDOR_SIDE.clear()
    VENDOR_SIDE.update({v: max(set(c), key=c.count) for v, c in sides.items()})
    pts = []
    for r in acts:
        r["est"] = {}
        k = km_route_k(r)
        if k:
            r["est"]["Km_motor"] = {"v": round(k[0], 4), "how": k[1], "err_pct": k[2], "route": "K"}
            s = stator(r)
            if s:
                pts.append((*s, k[0]))
    model = None
    if len(pts) >= 8:
        a, b, c, rms, n = fit(pts)
        model = {"a": a, "b": b, "c": c, "rms_pct": rms, "n": n}
        for r in acts:
            s = stator(r)
            if s and "Km_motor" not in r["est"]:
                km = math.exp(a + b * math.log(s[0]) + c * math.log(s[1]))
                r["est"]["Km_motor"] = {"v": round(km, 4), "route": "S", "err_pct": round(math.hypot(rms, 30)),  # fit scatter + input Km uncertainty
                                        "how": f"from stator {s[0]:g} × {s[1]:g} mm in the part number; fit Km = {math.exp(a):.3g}·D^{b:.2f}·L^{c:.2f} over {n} motors with Kv and R (RMS {rms} %)"}
    for r in acts:
        e = r["est"].get("Km_motor")
        N = r.get("ratio")
        t = test_km.whole_product(r) if not (e and e["route"] == "K" and N) else None
        if t:   # measured on the product itself: better than a fit to other motors
            r["est"].pop("Km_motor", None)
            if N:
                r["est"]["Km_motor"] = {"v": round(t[0] / N, 5), "how": f"Km at the output over the ratio {N:g}; a test of the whole product, losses included", "err_pct": 40, "route": "T"}
            r["est"]["Km_out"] = {"v": round(t[0], 4), "how": t[1], "err_pct": 40, "route": "T"}
            if r.get("T_rated_Nm"):
                r["est"]["W_at_rated"] = {"v": round((r["T_rated_Nm"] / t[0]) ** 2, 1), "err_pct": 80, "route": "T", "how": f"(T_rated {r['T_rated_Nm']:g} N·m / Km_out {t[0]:.3g})², all losses at stall"}
        elif e and N:
            kmo = e["v"] * N
            r["est"]["Km_out"] = {"v": round(kmo, 4), "err_pct": e["err_pct"], "route": e["route"],
                                  "how": f"Km_motor {e['v']:.3g} × ratio {N:g} (ideal gear). Km_motor {e['how']}"}
            if r.get("T_rated_Nm"):
                r["est"]["W_at_rated"] = {"v": round((r["T_rated_Nm"] / kmo) ** 2, 1), "err_pct": 2 * e["err_pct"], "route": e["route"],
                                          "how": f"(T_rated {r['T_rated_Nm']:g} N·m / Km_out {kmo:.3g})², copper only, cold"}
    return {"n_route_k": sum(1 for r in acts if r["est"].get("Km_motor", {}).get("route") == "K"),
            "n_route_t": sum(1 for r in acts if r["est"].get("Km_out", {}).get("route") == "T"),
            "n_route_s": sum(1 for r in acts if r["est"].get("Km_motor", {}).get("route") == "S"), "stator_fit": model}

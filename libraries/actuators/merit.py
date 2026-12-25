"""Motor constant and inertia on one footing, and the figures of merit made from them (owner, 2026-12-25).

Only published numbers go in; a value whose basis the maker does not state is left out, not guessed. Conventions:
sinusoidal, star, copper loss only, cold. Km = Ke_LL,peak / sqrt(R_LL), with Ke in V per rad/s, which is the same number as
Kt(A rms) / sqrt(1.5 R_LL). The speed constant gives Ke directly, so it needs no word on rms or peak. Checked 2026-12-25 against
the Km already on file: CubeMars, Allied, Nanotec, maxon, Faulhaber and ODrive each have a median ratio of 0.99 to 1.01 (single
motors 0.86 to 1.12); EMRAX is the exception at 1.18.

Every worked-out value says how in derived["Km_how"] / derived["J_how"].
Actuators: FoM1 = Km_out / (radius sqrt(mass)), FoM2 = Km_out / J at the output, KmJ = Km^2 / J (1/s).
KmJ is the same on either side of an ideal gear, so motors and geared joints can be compared on it.
"""
import math
import re

import estimate

RPM = 60 / (2 * math.pi)
DOUBT = re.compile(r"^(doubt|conflict):\s*(R_ohm|R_basis|Kv_rpm_per_V|Kt(_motor|_out)?(_NmA|_basis|_current_basis)?|Km)\b(?! of winding)")
J_DOUBT = re.compile(r"^(doubt|conflict)[:_ ]*J_", re.I)
KM_KEYS = ("motor_constant_Km", "Km_motor_constant")
J_KEYS = ("motor_side_actuator_inertia_without_brake", "assembled_inertia_motor_side", "assembled_inertia_at_input", "inertia_at_motor")
J_UNIT = {"kg·m²": 1, "kg·cm²": 1e-4, "kg*cm2": 1e-4, "kg cm²": 1e-4, "g·cm²": 1e-7, "g cm²": 1e-7, "kg·mm²": 1e-6}


KMJ_MIN, KMJ_MAX = 5, 5000   # 1/s; outside this one of the two numbers is on another shaft or in another unit, so no figure is shown


def _extra(r, *keys):
    return [e for e in r.get("specs_extra") or [] if e.get("key") in keys and isinstance(e.get("value"), (int, float))]


def r_ll(r):
    R, b = r.get("R_ohm"), r.get("R_basis")
    return None if not R or b not in ("LL", "phase") else 2 * R if b == "phase" else R


def km_motor(r):
    """(Km at the motor, how) from published numbers with a stated basis, or (None, None)."""
    if doubted(r):
        return None, None
    R, kt = r_ll(r), r.get("Kt_motor_NmA")
    if R:
        rms = any(e.get("key") == "motor_torque_constant_current_basis" and str(e.get("value")).upper() == "RMS" for e in r.get("specs_extra") or [])
        if kt and rms:
            return kt / math.sqrt(1.5 * R), "torque constant per A rms and resistance"
        for e in _extra(r, "back_emf_line_line_20C", "line_line_back_emf_constant"):
            if "RMS" in str(e.get("unit")).upper():
                return e["value"] * math.sqrt(2) / 1000 * RPM / math.sqrt(R), "line-to-line back-EMF and resistance"
        n = r.get("ratio") or 1
        side = estimate.kv_check(r)
        if r.get("Kv_rpm_per_V") and (side in ("motor", "out") or (n == 1 and side is None)):
            kv = r["Kv_rpm_per_V"] * (n if side == "out" else 1)
            # a torque constant on the same sheet must fit the speed constant: 1.0 per A peak or DC, 1.22 per A rms
            if not kt or 0.8 <= kt * kv / RPM <= 1.3:
                return RPM / kv / math.sqrt(R), "speed constant and resistance"
    for e in _extra(r, *KM_KEYS):
        if "W" in str(e.get("unit")):
            return e["value"], "maker's own figure"
    return None, None


def j_motor(r):
    """(inertia at the motor shaft in kg·m², how), or (None, None)."""
    if any(J_DOUBT.match(str(f)) for f in r.get("flags") or []):
        return None, None
    if r.get("J_rotor_kgm2"):
        return r["J_rotor_kgm2"], "rotor inertia"
    c = [e for e in _extra(r, *J_KEYS) if e.get("unit") in J_UNIT and not re.search(r"with brake", str(e.get("basis")), re.I)]
    if c:
        return c[0]["value"] * J_UNIT[c[0]["unit"]], "whole drive, seen at the motor"
    if r.get("J_out_kgm2") and r.get("ratio"):
        return r["J_out_kgm2"] / r["ratio"] ** 2, "output inertia over the ratio squared"
    return None, None


def doubted(r):
    """Its own record doubts the resistance, a constant or their basis, so no Km is worked out from them."""
    return any(DOUBT.match(str(f)) and not _harmless(str(f)) for f in r.get("flags") or [])


def _harmless(f):
    """Two sources within 15 % of each other."""
    m = re.match(r"^conflict:\w+:([\d.eE+-]+) vs ([\d.eE+-]+)", f)
    if m:
        a, b = float(m[1]), float(m[2])
        return abs(a - b) <= 0.15 * max(a, b)
    return False


def _sig(x, n=4):
    return float(f"{x:.{n}g}")


def attach_actuator(r, d):
    """Fill derived Km (both sides), inertia at the output and the figures of merit of a geared joint."""
    n = r.get("ratio")
    if not n:
        return
    if d.get("Km_out"):
        d["Km_how"] = "torque constant and resistance"
    else:
        km, how = km_motor(r)
        if km:
            d["Km_motor_side"], d["Km_out"], d["Km_how"] = _sig(km), _sig(km * n), how
            if r.get("T_rated_Nm"):
                d["W_at_rated"] = round((r["T_rated_Nm"] / (km * n)) ** 2, 1)
    j, jhow = j_motor(r)
    if j:
        out, seen = r.get("J_out_kgm2"), j * n * n
        if out and out < 0.05 * seen:   # the printed output inertia leaves out the rotor seen through the gear (35 joints, 2026-12-25)
            out = seen + out
        elif out and out < 0.5 * seen:  # the maker's two inertias contradict each other: neither is used
            return figures(d, d.get("Km_out"), r.get("mass_g"), r.get("OD_mm"), None)
        d["J_motor"], d["J_at_out"], d["J_how"] = _sig(j), _sig(out or seen), jhow
    figures(d, d.get("Km_out"), r.get("mass_g"), r.get("OD_mm"), d.get("J_at_out"))


def plausible(km, j):
    return KMJ_MIN <= km * km / j <= KMJ_MAX


def drop_bad_estimates(r):
    """An estimated Km that cannot belong to the published inertia is not shown."""
    e, j = r["est"].get("Km_motor"), (r.get("derived") or {}).get("J_motor")
    if e and j and not plausible(e["v"], j):
        r["est"] = {}


def figures(d, km, mass_g, od, j):
    if km and mass_g:
        d["Km_per_kg"] = _sig(km / (mass_g / 1000))
        if od:
            d["FoM1"] = _sig(km / (od / 2000 * math.sqrt(mass_g / 1000)))
    if km and j and plausible(km, j):
        d["FoM2"], d["KmJ"] = _sig(km / j), _sig(km * km / j)
        if d.get("FoM1"):
            d["FoM3"] = _sig(d["FoM1"] * d["FoM2"])


def attach_motor(m):
    """Km for a motor without one, then its figures of merit (the motor base has its own; the rest had none until 2026-12-25)."""
    if not m.get("Km"):
        km, how = km_motor(m)
        if km:
            m["Km"] = _sig(km)
            m["derived"]["Km_how"] = how
            if m.get("mass_g"):
                m["derived"]["Km_per_kg"] = round(km / (m["mass_g"] / 1000), 3)
            if m.get("T_rated_Nm"):
                m["derived"]["W_at_rated"] = round((m["T_rated_Nm"] / km) ** 2, 2)
    f = {}
    figures(f, m.get("Km"), m.get("mass_g"), m.get("OD_mm"), j_motor(m)[0])
    for k in ("FoM1", "FoM2", "FoM3"):
        if f.get(k) and (m.get(k) is None or abs(m[k] / f[k] - 1) > 0.01):   # the base's own figure may rest on a weight corrected since
            m[k] = f[k]
    if f.get("KmJ"):
        m["derived"]["KmJ"] = f["KmJ"]
    elif m.get("Km") and m.get("J_rotor_kgm2"):   # doubted or impossible inertia: kept in the record, off the charts
        m["derived"]["J_bad"] = True
        m["FoM2"] = m["FoM3"] = None

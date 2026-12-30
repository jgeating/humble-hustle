"""Motor constant and inertia on one footing, and the figures of merit made from them (owner, 2026-12-25).

Only published numbers go in. A resistance whose basis the maker does not state is read as line to line, the usual meaning for robot
motors and joints (owner, 2026-12-26), and marked: R_basis "LL" with R_basis_how "assumed" (no R_basis_how = the sheet says it). A sheet
that says one phase stays "phase". A torque constant per an unstated ampere is still left out. Conventions:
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
import field_weakening

RPM = 60 / (2 * math.pi)
DOUBT = re.compile(r"^(doubt|conflict):\s*(R_ohm|R_basis|Kv_rpm_per_V|Kt(_motor|_out)?(_NmA|_basis|_current_basis)?|Km)\b(?! of winding)")
J_DOUBT = re.compile(r"^(doubt|conflict)[:_ ]*J_", re.I)
TERMINAL = re.compile(r"terminal[ _]resistance", re.I)
EMF_KEYS = ("back_emf_line_line_20C", "line_line_back_emf_constant", "motor_line_back_emf")
KM_KEYS = ("motor_constant_Km", "Km_motor_constant")
J_KEYS = ("motor_side_actuator_inertia_without_brake", "assembled_inertia_motor_side", "assembled_inertia_at_input", "inertia_at_motor")
J_UNIT = {"kg·m²": 1, "kg·cm²": 1e-4, "kg*cm2": 1e-4, "kg cm²": 1e-4, "g·cm²": 1e-7, "g cm²": 1e-7, "kg·mm²": 1e-6}


ASSUMED = " (the sheet does not say how it is measured; read as line to line)"
KMJ_MIN, KMJ_MAX = 5, 5000   # 1/s; outside this one of the two numbers is on another shaft or in another unit, so no figure is shown


def _extra(r, *keys):
    return [e for e in r.get("specs_extra") or [] if e.get("key") in keys and isinstance(e.get("value"), (int, float))]


def default_basis(r):
    """No stated basis: line to line, marked as assumed (owner, 2026-12-26). Run once, after the drops are merged."""
    if r.get("R_ohm") and r.get("R_basis") not in ("LL", "phase"):
        said = str(r.get("R_basis")) + " ".join(str(f) for f in r.get("flags") or []) + " ".join(str(e.get("key")) for e in r.get("specs_extra") or [])
        r["R_basis"], r["R_basis_how"] = "LL", "terminal" if TERMINAL.search(said) else "assumed"   # between the two terminals: the sheet does say it


def back_emf(r):
    """Line-to-line back-EMF constant in V peak per rad/s, or None."""
    for e in _extra(r, *EMF_KEYS):
        if "RMS" in str(e.get("unit")).upper():
            return e["value"] * math.sqrt(2) / 1000 * RPM
    for e in _extra(r, "motor_back_emf", "back_emf_constant_24V", "back_emf_constant_as_printed"):   # peak volts stated: Spinea; MyActuator by its note
        if "peak" in str(e.get("unit")).lower() or "peak volts line to line" in str(e.get("basis")):
            return e["value"] / 1000 * RPM
    return r["Ke_Vpk_krpm"] / 1000 * RPM if r.get("Ke_Vpk_krpm") else None


def kv_at_motor(r):
    """Speed constant at the motor shaft, or None when nothing says which shaft it is for."""
    kv, n, side = r.get("Kv_rpm_per_V"), r.get("ratio") or 1, estimate.kv_check(r)
    if not kv or side == "bad" and n > 1:
        return None
    if side in ("motor", "out"):
        return kv * (n if side == "out" else 1)
    kt = r.get("Kt_motor_NmA")   # a torque constant at the motor that fits it puts it at the motor too
    return kv if n == 1 or kt and 0.95 <= kt * kv / RPM <= 1.3 else None


def kt_amp(r):
    """'rms', 'peak' or None: which ampere the motor's torque constant is per, only where the record says so: the settled basis,
    the unit or remark printed with the same figure, or a remark about it."""
    kt = r.get("Kt_motor_NmA")
    if not kt:
        return None
    said = set()
    for e in r.get("specs_extra") or []:
        key, v, text = str(e.get("key")), e.get("value"), f"{e.get('unit')} {e.get('basis')}"
        if key == "motor_torque_constant_current_basis":
            return {"RMS": "rms", "PEAK": "peak"}.get(str(v).upper())
        if "torque_constant" in key and isinstance(v, (int, float)) and abs(v / kt - 1) < 0.005:
            if re.search(r"/ ?A ?rms|per (A|ampere) rms", text, re.I):
                said.add("rms")
            elif re.search(r"/ ?A ?(pk|peak)|per (A|ampere) peak", text, re.I):
                said.add("peak")
    for f in r.get("flags") or []:
        if re.match(r"^Kt_is_per_ampere_rms", str(f)):
            said.add("rms")
        elif re.match(r"^Kt_is_(FOC_amplitude_phase_peak|per_phase_peak_current)", str(f)):
            said.add("peak")
    return said.pop() if len(said) == 1 else None


def kt_at_motor(r):
    """(torque constant at the motor, k) with Km = Kt / sqrt(k R_LL), only with a stated ampere; or (None, None)."""
    n, b = r.get("ratio") or 1, r.get("Kt_basis") or ""
    out = r.get("Kt_out_NmA") if not any(str(f).startswith("Kt_out_looks_motor_side") for f in r.get("flags") or []) else None
    if b in ("out_Arms", "out_Apk"):
        kt = out / n if out else r.get("Kt_motor_NmA") if n == 1 else None
        if kt:
            return kt, 1.5 if b == "out_Arms" else 0.75
    amp = kt_amp(r)
    if amp:
        return r["Kt_motor_NmA"], 1.5 if amp == "rms" else 0.75
    if out and field_weakening.brushed(r):   # a brushed motor has one kind of ampere
        return out / n, 1
    return None, None


def km_flux(r):
    """From the flux linkage: Kt per A peak = 1.5 x pole pairs x flux."""
    f = [e["value"] for e in _extra(r, "flux_linkage") if e.get("unit") == "Wb"]
    return 1.5 * r["pole_pairs"] * f[0] / math.sqrt(0.75 * r_ll(r)) if f and r.get("pole_pairs") else None


def r_ll(r):
    R, b = r.get("R_ohm"), r.get("R_basis")
    return None if not R or b not in ("LL", "phase") else 2 * R if b == "phase" else R


def worked_out(e):
    """A Km an agent worked out from other printed numbers and filed under the maker's key: shown, never called the maker's own."""
    b = str(e.get("basis")).lower()
    return b.startswith("worked out") and ("torque constant, rated current and the maker's winding loss chart" if "loss" in b else "back-EMF and resistance")


def km_motor(r):
    """(Km at the motor, how) from published numbers with a stated basis, or (None, None)."""
    if doubted(r):
        return None, None
    R, kt = r_ll(r), r.get("Kt_motor_NmA")
    if R:
        amp = kt_amp(r)
        if amp:
            return kt / math.sqrt((1.5 if amp == "rms" else 0.75) * R), f"torque constant per A {amp} and resistance"
        for e in _extra(r, "back_emf_line_line_20C", "line_line_back_emf_constant"):
            if "RMS" in str(e.get("unit")).upper():
                return e["value"] * math.sqrt(2) / 1000 * RPM / math.sqrt(R), "line-to-line back-EMF and resistance"
        n = r.get("ratio") or 1
        side, kv = estimate.kv_check(r), kv_at_motor(r)
        if kv and side != "bad":
            # a torque constant on the same sheet must fit the speed constant: 1.0 per A peak or DC, 1.22 per A rms
            if not kt or 0.8 <= kt * kv / RPM <= 1.3:
                return RPM / kv / math.sqrt(R), "speed constant and resistance"
        if km_flux(r):
            return km_flux(r), "flux linkage and resistance"
        if n > 1 and field_weakening.brushed(r) and kt_at_motor(r)[0]:
            return kt_at_motor(r)[0] / math.sqrt(R), "torque constant and resistance of a brushed motor"
    for e in _extra(r, *KM_KEYS):
        if "W" in str(e.get("unit")):
            return e["value"], worked_out(e) or "maker's own figure"
    if km_gradient(r):
        return km_gradient(r), "speed/torque gradient"
    if km_tau(r):
        return km_tau(r), "rotor inertia and mechanical time constant"
    return None, None


def km_gradient(r):
    """Km^2 = torque over speed lost to it: the printed speed/torque gradient of the motor."""
    g = [e["value"] for e in _extra(r, "speed_torque_gradient") if re.match(r"rpm ?/ ?\(?mN", str(e.get("unit"))) and e["value"] > 0]
    return math.sqrt(1e-3 * RPM / g[0]) if g else None


def km_tau(r):
    """Km^2 = J / tau, tau the printed mechanical time constant. Harmonic Drive's give the known Km within 2 % at the median (39 joints);
    CubeMars' scatter from 0.6 to 1.9 times it (21 joints), so theirs are not used (2026-12-26)."""
    if str(r.get("vendor")).startswith(("CubeMars", "DJI")):
        return None
    t = [e["value"] for e in _extra(r, "mechanical_time_constant") if e.get("unit") == "ms" and e["value"] > 0]
    return math.sqrt(r["J_rotor_kgm2"] / (t[0] / 1000)) if t and r.get("J_rotor_kgm2") and not any(J_DOUBT.match(str(f)) for f in r.get("flags") or []) else None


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


def doubt_only_kt(r):
    """The doubts are about the torque constant alone: the resistance, speed constant, back-EMF and the maker's own Km still stand."""
    f = [str(x) for x in r.get("flags") or [] if DOUBT.match(str(x)) and not _harmless(str(x))]
    return bool(f) and all(re.match(r"^(doubt|conflict):\s*Kt", x) for x in f)


def at_unknown_ratio(r, d):
    """A brushed servo with its output torque constant and resistance: Km at the output needs no ratio."""
    if not r.get("ratio") and r.get("Kt_out_NmA") and r_ll(r) and field_weakening.brushed(r) and not doubted(r):
        km = r["Kt_out_NmA"] / math.sqrt(r_ll(r))
        d["Km_out"], d["Km_how"] = _sig(km), "torque constant and resistance of a brushed motor" + (ASSUMED if r.get("R_basis_how") == "assumed" else "")
        if r.get("T_rated_Nm"):
            d["W_at_rated"] = round((r["T_rated_Nm"] / km) ** 2, 1)
        figures(d, km, r.get("mass_g"), r.get("OD_mm"), None)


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


def km_hold(r):
    """Km at the output from the maker's own standstill tests: torque held over the root of the heat it makes, less the heat at zero torque.
    The middle of the points between half and one and a half times the rated torque: below that the electronics' own use dominates, above
    it the iron saturates and the winding is hot. maxon HEJ and ENCOS print such tables (2026-12-30). Electronics and gear friction are in
    it, so the motor alone may do a little better or worse. A point whose heat disagrees with its own printed input power is left out."""
    if r.get("gear") in ("strain_wave", "harmonic"):   # its friction holds part of the load: ENCOS's A6013 would come out three times as good as its sisters
        return None
    pts, idle, extra = [], 0.0, {str(e.get("key")): e for e in r.get("specs_extra") or []}
    for k, e in extra.items():
        m = re.match(r"^((?:stall|point)_\d+)_system_loss$", k)
        b = str(e.get("basis"))
        t, w, v = (re.search(p, b) for p in (r"([\d.]+) ?N·m", r"([\d.]+) ?(?:rpm|rad/s)", r"([\d.]+) ?V"))
        if not (m and t and w and float(w[1]) == 0 and isinstance(e.get("value"), (int, float))):
            continue
        amps = extra.get(m[1] + "_input_current") or {}
        if v and amps.get("value") and abs(amps["value"] * float(v[1]) - e["value"]) > max(5, 0.3 * e["value"]):
            continue
        if float(t[1]) == 0:
            idle = e["value"]
        else:
            pts.append((float(t[1]), e["value"]))
    pts = sorted((t, t / math.sqrt(p - idle)) for t, p in pts if p > idle)
    rated = r.get("T_rated_Nm")
    if not pts or not rated:
        return None
    near = sorted(k for t, k in pts if 0.5 * rated <= t <= 1.5 * rated) or [next((k for t, k in pts if t > rated), pts[-1][1])]
    return (near[(len(near) - 1) // 2] + near[len(near) // 2]) / 2


HOLD = "torque held at standstill and the heat it makes, from the maker's test table (electronics and gear friction included; test points that contradict their own input power are left out)"


def attach_actuator(r, d):
    """Fill derived Km (both sides), inertia at the output and the figures of merit of a geared joint."""
    n = r.get("ratio")
    if not d.get("Km_out") and not (n and km_motor(r)[0]) and km_hold(r):
        km = km_hold(r)
        d["Km_out"], d["Km_how"] = _sig(km), HOLD
        if n:
            d["Km_motor_side"] = _sig(km / n)   # no copper loss from it: this heat is the whole drive's
    if not n:   # the ratio is not published, but the maker's inertia at the joint needs none
        if r.get("J_out_kgm2") and not d.get("J_at_out") and not any(J_DOUBT.match(str(f)) for f in r.get("flags") or []):
            d["J_at_out"], d["J_how"] = _sig(r["J_out_kgm2"]), "the maker's own figure at the joint"
        if d.get("Km_out") or d.get("J_at_out"):
            figures(d, d.get("Km_out"), r.get("mass_g"), r.get("OD_mm"), d.get("J_at_out"))
        return
    if d.get("Km_out"):
        d.setdefault("Km_how", "torque constant and resistance")
    else:
        km, how = km_motor(r)
        if km:
            d["Km_motor_side"], d["Km_out"], d["Km_how"] = _sig(km), _sig(km * n), how
            if r.get("T_rated_Nm"):
                d["W_at_rated"] = round((r["T_rated_Nm"] / (km * n)) ** 2, 1)
    if d.get("Km_out") and r.get("R_basis_how") == "assumed" and "maker's own" not in d["Km_how"] and d["Km_how"] != HOLD:
        d["Km_how"] += ASSUMED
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


def km_test(m):
    """Most torque per root watt lost in the maker's own propeller test (prop_test rows: throttle, V, A, N·m, rpm). All the loss counts: copper,
    iron, bearings and the speed controller, on warm windings, so it sits well below the catalogue Km: about half, on 175 motors (2026-12-28)."""
    best = 0
    for x in (m.get("prop_test") or {}).get("rows") or []:
        if len(x) >= 5 and all(isinstance(v, (int, float)) for v in x[1:5]) and x[3] > 0:
            lost = x[1] * x[2] - x[3] * x[4] / RPM
            if lost > 0.05 * x[1] * x[2]:   # under 5 % lost with a speed controller in the loop: a misprint, not a motor
                best = max(best, x[3] / math.sqrt(lost))
    return _sig(best) if best else None


def attach_motor(m):
    """Km for a motor without one, then its figures of merit (the motor base has its own; the rest had none until 2026-12-25)."""
    if not m.get("Km"):
        km, how = km_motor(m)
        if km:
            m["Km"] = _sig(km)
            m["derived"]["Km_how"] = how + (ASSUMED if m.get("R_basis_how") == "assumed" and "maker's own" not in how else "")
            if m.get("mass_g"):
                m["derived"]["Km_per_kg"] = round(km / (m["mass_g"] / 1000), 3)
            if m.get("T_rated_Nm"):
                m["derived"]["W_at_rated"] = round((m["T_rated_Nm"] / km) ** 2, 2)
    t = km_test(m)
    if t and m.get("Km") and t > m["Km"]:   # a motor cannot lose less in a test than its copper alone: the resistance or the test is wrong
        m.setdefault("flags", []).append("doubt:R_ohm the maker's own propeller test loses less heat than this resistance allows, so one of the two is wrong; any motor constant shown is an estimate from size")
        m["Km"] = t = None
        for k in ("Km_how", "Km_per_kg", "W_at_rated"):
            m["derived"].pop(k, None)
    if t:
        m["derived"]["Km_test"] = t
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

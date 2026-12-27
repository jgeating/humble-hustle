"""Km of a whole joint or servo from what was measured on it, for products that print no winding resistance (owner, 2026-12-26: fill Km).

stall_km(r)   at stall every watt drawn from the supply turns into heat, so torque / sqrt(volts x amps) is the motor constant of the whole
              product by definition: gear friction, driver loss and a warm winding included. Needs torque and SUPPLY current at one voltage.
test_km(r)    from a maker's efficiency test (ts_curve "eff"): the best torque / sqrt(watts lost) on the sheet. All losses are in it, iron
              and driver too, so the winding alone is at least this good.
Both read low beside a Km worked out from the winding: over 14 Feetech servos and the DAMIAO joints that have both, the median is 0.75
(0.48 to 1.19) and 0.5. So they are never shown as a published Km: estimate.py takes them as estimates ("T") that say what they are.
"""
import math
import re

import field_weakening

TORQUE = {"n·m": 1, "nm": 1, "n.m": 1, "n m": 1, "mn·m": 1e-3, "kgf·cm": .0980665, "kg.cm": .0980665, "kgf cm": .0980665, "kgf*cm": .0980665,
          "kg·cm": .0980665, "kg-cm": .0980665, "oz-in": .00706155, "oz*in": .00706155, "ozf·in": .00706155}
AMPS = {"a": 1, "ma": 1e-3, "a dc": 1}
NOT = re.compile(r"continuous|motor_|protect|time|imperial|us_|observed|alternate|label|lower_bound|rms|phase|temperature")
SPREAD = 1.4   # Km from the voltages of one sheet must agree this well


def _volts(s):
    m = re.search(r"(\d+)(?:[._p](\d+))?\s*v(\d)?(?![a-z])", str(s), re.I)
    return float(m[1] + "." + (m[2] or m[3] or "0")) if m else None


def stall_points(r):
    """[(volts, N·m, supply amps)] at stall, torque and current of the same voltage only."""
    T, A, v0 = {}, {}, r.get("voltage_V")
    for e in r.get("specs_extra") or []:
        key, v, unit = str(e.get("key")).lower(), e.get("value"), str(e.get("unit")).lower()
        if "stall" not in key or NOT.search(key) or "rms" in unit or "phase" in str(e.get("basis")).lower():
            continue
        volts = None
        if isinstance(v, str):   # "30 kgf·cm at 12.6 V"
            m = re.match(r"\s*([\d.]+)\s*(kgf·cm|kg·cm|N·m|mA|A)\s*(?:(?:at|@)\s*([\d.]+)\s*V)?", v)
            if not m:
                continue
            v, unit, volts = float(m[1]), m[2].lower(), float(m[3]) if m[3] else None
        if not isinstance(v, (int, float)) or v <= 0:
            continue
        volts = volts or _volts(key) or _volts(e.get("basis")) or v0
        if ("torque" in key or "point" in key) and unit in TORQUE:
            T.setdefault(volts, v * TORQUE[unit])
        elif "current" in key and unit in AMPS:
            A.setdefault(volts, v * AMPS[unit])
    if r.get("T_stall_Nm") and v0:
        T[v0] = r["T_stall_Nm"]   # the figure the page shows wins over an extra kept from another sheet
    if r.get("I_basis") == "dc" and r.get("I_peak_A") and v0 and r.get("T_stall_Nm"):
        A.setdefault(v0, r["I_peak_A"])
    return [(v, T[v], A[v]) for v in sorted(x for x in T if x) if A.get(v, 0) > .02]


def stall_km(r):
    """(Km at the output, how) or None. Servos only: joint makers print the phase current at stall, not the supply's."""
    if r.get("gear") in ("planetary", "strain_wave", "strain-wave", "cycloid", "cycloidal", "direct"):
        return None
    p = stall_points(r)
    k = sorted(t / math.sqrt(v * a) for v, t, a in p)
    if not k or k[-1] / k[0] > SPREAD:
        return None
    v, t, a = p[-1]
    if r.get("mass_g") and v * a > 10 * r["mass_g"]:
        return None   # over 10 W per gram: the current is printed in the wrong unit (800 A on a 13 g servo)
    if field_weakening.brushed(r) and r.get("speed_noload_rpm") and t * r["speed_noload_rpm"] * math.pi / 30 > 1.1 * v * a:
        return None   # a brushed motor's stall torque x no-load speed cannot exceed the stall power: one of the numbers is wrong (10 servos)
    return k[len(k) // 2], (f"stall test: {t:.3g} N·m from {v:g} V × {a:.3g} A, all heat; gear and driver loss included, so it reads low")


def test_km(r):
    """(best torque / sqrt(watts lost), how) over the efficiency points of the maker's tests, or None."""
    best = None
    for c in r.get("ts_curve") or []:
        for rpm, t, eta in c.get("eff") or []:
            lost = rpm * math.pi / 30 * t * (100 / eta - 1) if eta and 2 <= eta < 99 and rpm > 0 and t > 0 else 0
            if lost > 1 and (best is None or t / math.sqrt(lost) > best[0]):
                best = t / math.sqrt(lost), t, lost
    return best and (best[0], f"the maker's efficiency test: {best[1]:.3g} N·m with {best[2]:.3g} W lost in all (iron, gear and driver included), so the winding is at least this good")


def whole_product(r):
    """The higher of the two, both being lower bounds: (Km at the output, how) or None."""
    c = [x for x in (stall_km(r), test_km(r)) if x]
    return max(c) if c else None

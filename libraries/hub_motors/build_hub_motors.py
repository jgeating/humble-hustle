#!/usr/bin/env python3
"""Merge hub motors drops into one checked base and the explorer page.

    python3 libraries/hub_motors/build_hub_motors.py            # drops/*.json -> data/hub_motors.json, data/registry.json, explorer/
    python3 libraries/hub_motors/build_hub_motors.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-23. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers. Edit the CAPITALS and derive().
"""
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import curves, records as rec, coverage as cov, pipeline as pl, searchlog  # noqa: E402
sys.path.append(os.path.join(os.path.dirname(HERE), "actuators"))
import test_km  # noqa: E402  (Km of the whole wheel from the maker's efficiency test)
import km_methods  # noqa: E402  (how many ways lead to Km, one count for every motor library)

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84, "SEK": 1 / 10.5, "CHF": 1.15, "NZD": 0.54}
CATEGORIES = {"pneumatic", "bare", "larger_tire", "solid", "unknown"}   # SCHEMA.md `category`; colours in explorer/index.html
DRIVES = {"direct", "geared", "unknown"}
MOUNTS = {"single_sided", "double_sided", "unknown"}
MADE_FOR = {"scooter", "robot", "industrial", "mobility", "other"}
HEAT = {"aluminium_hub", "finned", "vented", "ferrofluid", "liquid", "hollow_axle", "potted"}
NUM_FIELDS = ["ratio", "nominal_in", "OD_mm", "motor_OD_mm", "width_mm", "stator_width_mm", "stator_OD_mm", "rim_in", "axle_mm", "axle_width_mm",
              "V_nom", "P_rated_W", "P_peak_W", "T_rated_Nm", "T_peak_Nm", "rpm_rated", "rpm_noload", "I_rated_A", "I_peak_A", "KV", "Kt_Nm_A",
              "R_ll_mohm", "L_ll_uH", "pole_pairs", "slots", "efficiency_pct", "lamination_mm", "phase_wire_mm2", "load_kg", "mass_kg", "price_usd", "moq"]
TEXT_FIELDS = ["family", "country", "tire", "axle", "Kt_basis", "sensor", "temp_sensor", "cooling", "heat_path", "ip", "brake", "mass_with_tire",
               "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"ratio": (1, 60), "nominal_in": (3, 10), "OD_mm": (75, 275), "motor_OD_mm": (50, 240), "width_mm": (15, 200), "stator_width_mm": (8, 100), "stator_OD_mm": (40, 220),
             "axle_mm": (5, 45), "V_nom": (6, 120), "P_rated_W": (10, 8000), "P_peak_W": (20, 20000), "T_rated_Nm": (0.3, 200), "T_peak_Nm": (0.5, 400), "rpm_rated": (15, 2500),
             "rpm_noload": (20, 3000), "I_rated_A": (0.3, 150), "I_peak_A": (0.5, 400), "KV": (0.5, 80), "Kt_Nm_A": (0.05, 15), "R_ll_mohm": (5, 5000), "L_ll_uH": (10, 20000),
             "pole_pairs": (4, 60), "slots": (6, 90), "efficiency_pct": (40, 96), "lamination_mm": (0.1, 1), "phase_wire_mm2": (0.3, 25), "load_kg": (5, 1000), "mass_kg": (0.3, 30),
             "price_usd": (10, 3000)}   # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("mass_kg", "T_rated_Nm", "R_ll_mohm", "OD_mm")   # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/hub_motors/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    if (r.get("nominal_in") or 0) > 10:   # scope (owner 2026-12-23): 10 inch at most
        return None, probs + [f"nominal {r['nominal_in']:g} inch: out of scope"]
    bad = [h for h in r.get("heat_path") or [] if h not in HEAT]
    r["heat_path"] = [h for h in r.get("heat_path") or [] if h in HEAT] or None
    if r.get("Kt_basis") not in (None, "dc", "peak", "rms"):
        r["Kt_basis"], bad = None, bad + ["Kt_basis"]
    return r, (probs + [f"unknown heat path or basis {b}" for b in bad] + pl.enum(r, "category", CATEGORIES, "unknown") + pl.enum(r, "drive", DRIVES, "unknown")
               + pl.enum(r, "mount", MOUNTS, "unknown") + pl.enum(r, "made_for", MADE_FOR, "other"))


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def motor_constant(r):
    """Km at the wheel, N·m/√W (cold copper), and what it came from. R is phase to phase.

    One six-step (battery) amp makes Kt = 9.55/KV and heats two phases in series: loss = I²R. A sine of peak I heats
    three phases: loss = 0.75 I²R (peak) = 1.5 I²R (rms). All three give the same Km for the same motor.
    """
    bad = {f.split(":", 1)[1] for f in r["flags"] if f.startswith(("implausible:", "conflict:", "doubt:"))}
    if not r.get("R_ll_mohm") or "R_ll_mohm" in bad:
        return None, None
    root = math.sqrt(r["R_ll_mohm"] / 1000)
    if r.get("Kt_Nm_A") and r.get("Kt_basis") and "Kt_Nm_A" not in bad:
        return r["Kt_Nm_A"] / (root * {"dc": 1, "peak": math.sqrt(.75), "rms": math.sqrt(1.5)}[r["Kt_basis"]]), "torque constant"
    if r.get("KV") and "KV" not in bad:
        return 9.55 / r["KV"] / root, "KV"
    return None, None


def km_ways(r, km):
    """Every separate way to the Km at the wheel and how many agree, counted as for motors and joints (actuators/km_methods.py)."""
    bad = {f.split(":", 1)[1] for f in r["flags"] if f.startswith(("implausible:", "conflict:", "doubt:"))}
    root, v, load = math.sqrt(r["R_ll_mohm"] / 1000), {}, {}
    if r.get("KV") and "KV" not in bad:
        v["kv"] = 9.55 / r["KV"] / root
    if r.get("Kt_Nm_A") and r.get("Kt_basis") and "Kt_Nm_A" not in bad:
        v["kt"] = r["Kt_Nm_A"] / (root * {"dc": 1, "peak": math.sqrt(.75), "rms": math.sqrt(1.5)}[r["Kt_basis"]])
    if r.get("rpm_noload") and r.get("V_nom") and not r.get("KV"):
        v["noload"] = 9.55 * r["V_nom"] / r["rpm_noload"] / root
    return km_methods.count(v, load, km)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    km, how = motor_constant(r)
    if km:
        r["km_ways"] = w = km_ways(r, km)
        d["km_agree"], d["km_off"] = len(w.get("agree") or []), len(w.get("off") or [])
        d.update(Km=round(km, 3), Km_from=how, heat_10Nm_W=round((10 / km) ** 2, 1))
        if r.get("mass_kg"):
            d["Km_per_kg"] = round(km / r["mass_kg"], 3)
    t = test_km.test_km(r)
    if t:   # all losses in it: kept beside Km, never as Km
        d["Km_test"], d["Km_test_how"] = round(t[0], 3), t[1]
    j = [e["value"] for e in r.get("specs_extra") or [] if e.get("key") == "rotor_inertia" and e.get("unit") == "kg·m²" and isinstance(e.get("value"), (int, float))]
    if j:
        at = [str(e.get("basis")) for e in r["specs_extra"] if e.get("key") == "rotor_inertia"][0]
        n = (r.get("ratio") or 0) if "motor shaft" in at else 1   # a rotor before the gear is felt at the wheel times the ratio squared
        if n and "wheel and tire included" in at:   # not a rotor's: kept apart
            d["J_drive"] = float(f"{j[0] * n * n:.4g}")
        elif n:
            d["J"] = float(f"{j[0] * n * n:.4g}")
            if km and 5 <= km * km / d["J"] <= 5000:
                d["KmJ"] = float(f"{km * km / d['J']:.4g}")
    if r.get("T_peak_Nm") and r.get("mass_kg"):
        d["Nm_per_kg"] = round(r["T_peak_Nm"] / r["mass_kg"], 2)
    dia = r.get("OD_mm") or (r.get("nominal_in") or 0) * 25.4
    if r.get("T_peak_Nm") and dia:
        d["push_N"] = round(r["T_peak_Nm"] / (dia / 2000))
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    if curves.count(r):
        d["n_curves"] = curves.count(r)
    return d


def build(check=False):
    drops = rec.load_drops(DROP_GLOBS, REPO)
    curves.settle(drops)
    rows, problems = pl.ingest(drops, clean, dup_key, merge_dup)
    pl.unique_ids(rows)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    for r in rows:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        pl.cited_but_null(r)
        r["derived"] = derive(r)
        # air-filled wheels with real torque and winding figures first (owner 2026-12-23), solid tires last
        r["fame_add"] = {"pneumatic": 40, "bare": 20, "larger_tire": 20}.get(r["category"], 0) + (30 if r["derived"].get("Km") else 0) + (round(min(20, 10 * math.log10(max(1, r["T_peak_Nm"])))) if r.get("T_peak_Nm") else 0) - (0 if r.get("images") else 40)
        r["rank"] = {"pneumatic": 0, "bare": 1, "larger_tire": 1, "unknown": 2}.get(r["category"], 3)
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "hub motors")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "hub_motors", "hub_motors", rows, meta, reg, lib="hub_motors")
    return pl.report(f"{len(rows)} hub_motors from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

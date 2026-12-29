#!/usr/bin/env python3
"""Merge linear transmissions drops into one checked base and the explorer page.

    python3 libraries/linear_transmissions/build_linear_transmissions.py            # drops/*.json -> data/linear_transmissions.json, data/registry.json, explorer/
    python3 libraries/linear_transmissions/build_linear_transmissions.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-17. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key, the >60% leadscrew gate, and the derived numbers.
"""
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84, "CHF": 1.12, "TWD": 1 / 32}
CATEGORIES = {"ballscrew", "planetary_roller_screw", "inverted_roller_screw", "high_eff_leadscrew", "other"}
CAT_ALIASES = {
    "ball_screw": "ballscrew", "ballscrews": "ballscrew",
    "roller_screw": "planetary_roller_screw", "planetary_roller": "planetary_roller_screw",
    "inverted_planetary_roller_screw": "inverted_roller_screw", "inverted_roller": "inverted_roller_screw",
    "leadscrew": "leadscrew_check", "lead_screw": "leadscrew_check", "acme": "leadscrew_check",
    "trapezoidal": "leadscrew_check", "high_helix_leadscrew": "leadscrew_check",
}
NUT_STYLES = {"cylindrical", "flanged_round", "flanged_cropped", "inverted_housing", "other"}
NUM_FIELDS = [
    "screw_d_mm", "lead_mm", "pitch_mm", "starts",
    "nut_od_mm", "flange_od_mm", "nut_L_mm", "mass_nut_kg", "mass_shaft_kg_m",
    "Ca_kN", "C0a_kN", "F_rated_kN", "F_peak_kN",
    "efficiency_pct", "backdrive_efficiency_pct",
    "axial_play_mm", "stiffness_N_um", "speed_max_rpm", "drag_torque_Nm", "temp_max_C",
    "price_usd",
]
TEXT_FIELDS = [
    "family", "country", "maker", "vendor_id", "seller_role", "nut_style",
    "accuracy_grade", "preload_type", "price_unit",
    "price_route", "price_date", "price_orig", "price_currency_orig", "buy", "notes",
    "backdrivable",  # yes/no fields merge like text: left out, a later drop without them blanked them
]
PLAUSIBLE = {
    "screw_d_mm": (2, 200), "lead_mm": (0.2, 200), "pitch_mm": (0.2, 100), "starts": (1, 20),
    "nut_od_mm": (4, 400), "flange_od_mm": (6, 500), "nut_L_mm": (4, 500),
    "mass_nut_kg": (0.002, 100), "mass_shaft_kg_m": (0.02, 250),
    "Ca_kN": (0.05, 5000), "C0a_kN": (0.05, 10000), "F_rated_kN": (0.02, 2000), "F_peak_kN": (0.05, 5000),
    "efficiency_pct": (20.0, 99.5), "backdrive_efficiency_pct": (0, 99.5),
    "axial_play_mm": (0, 1.0), "stiffness_N_um": (5, 20000), "speed_max_rpm": (50, 15000),
    "drag_torque_Nm": (0, 50), "temp_max_C": (40, 250), "price_usd": (1, 100000),
}
COMMERCIAL = {"price_usd"}
KEY_FIELDS = ("screw_d_mm", "lead_mm", "nut_od_mm", "Ca_kN")
AGREE = 0.05
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def _convert_field(r, src_key, dst_key, scale):
    v = rec.num(r.pop(src_key, None))
    fs = r.get("field_src") or {}
    if src_key in fs:
        fs.setdefault(dst_key, fs.pop(src_key))
    if v is not None and r.get(dst_key) is None:
        r[dst_key] = round(v * scale, 4)
        r["flags"].append(f"converted_units:{src_key}")


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    for n_key, kn_key in (("Ca_N", "Ca_kN"), ("C0a_N", "C0a_kN"), ("F_rated_N", "F_rated_kN"), ("F_peak_N", "F_peak_kN")):
        _convert_field(r, n_key, kn_key, 1e-3)
    _convert_field(r, "mass_nut_g", "mass_nut_kg", 1e-3)

    cat_raw = (r.get("category") or "").lower().replace("-", "_").replace(" ", "_").replace("/", "_") or "other"
    cat_mapped = CAT_ALIASES.get(cat_raw, cat_raw)
    if cat_mapped in ("leadscrew_check", "high_eff_leadscrew"):
        eff = r.get("efficiency_pct")
        if eff is None or eff <= 60.0:
            return None, [f"out_of_scope: leadscrew efficiency {eff} is not > 60%"]
        r["category"] = "high_eff_leadscrew"
    else:
        probs += pl.enum(r, "category", CATEGORIES, "other", CAT_ALIASES)

    if r.get("nut_style") is not None:
        probs += pl.enum(r, "nut_style", NUT_STYLES, "other")
    else:
        r["nut_style"] = "other"
    return r, probs


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    for f in ("screw_d_mm", "lead_mm", "nut_od_mm", "Ca_kN", "C0a_kN", "efficiency_pct", "mass_nut_kg"):
        if r.get(f) == 0:
            r["flags"].append(f"implausible:{f}:zero")
    if r.get("backdrive_efficiency_pct") is not None and r.get("efficiency_pct") is not None:
        if r["backdrive_efficiency_pct"] > r["efficiency_pct"] + 2.0:
            r["flags"].append("check:backdrive_efficiency_pct:exceeds_forward_efficiency")
    if r.get("lead_mm"):
        ideal = 2.0 * math.pi / (r["lead_mm"] / 1000.0)
        d["ideal_N_per_Nm"] = round(ideal, 1)
        if r.get("efficiency_pct"):
            d["force_per_Nm"] = round(ideal * (r["efficiency_pct"] / 100.0), 1)
    if r.get("Ca_kN") and r.get("mass_nut_kg"):
        d["ca_per_nut_kg"] = round(r["Ca_kN"] / r["mass_nut_kg"], 2)
    if r.get("C0a_kN") and r.get("mass_nut_kg"):
        d["c0a_per_nut_kg"] = round(r["C0a_kN"] / r["mass_nut_kg"], 2)
    if r.get("nut_od_mm") and r.get("screw_d_mm"):
        d["nut_compactness"] = round(r["nut_od_mm"] / r["screw_d_mm"], 2)
    load_kN = r.get("Ca_kN") or r.get("F_rated_kN")
    if r.get("price_usd") and load_kN:
        d["usd_per_kN_Ca"] = round(r["price_usd"] / load_kN, 2)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    return d


def build(check=False):
    drops = rec.load_drops(DROP_GLOBS, REPO)
    rows, problems = pl.ingest(drops, clean, dup_key, merge_dup)
    pl.unique_ids(rows)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    for r in rows:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        pl.cited_but_null(r)
        r["derived"] = derive(r)
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["category"], r.get("screw_d_mm") or 0, r.get("lead_mm") or 0, r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "linear transmissions")
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category", "nut_style"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "linear_transmissions", "linear_transmissions", rows, meta, reg, lib="linear_transmissions",
             detail=("notes", "sources", "field_src", "flags", "images", "drops", "agree", "filled_by",
                     "superseded", "supersedes", "specs_extra", "vendor_id", "maker", "country", "tier",
                     "preload_type", "accuracy_grade", "price_unit",
                     "temp_max_C", "pitch_mm", "starts"))
    return pl.report(f"{len(rows)} linear_transmissions from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

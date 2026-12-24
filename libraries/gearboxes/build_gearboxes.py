#!/usr/bin/env python3
"""Merge gearboxes and reducers drops into one checked base and the explorer page.

    python3 libraries/gearboxes/build_gearboxes.py            # drops/*.json -> data/gearboxes.json, data/registry.json, explorer/
    python3 libraries/gearboxes/build_gearboxes.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-17. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers.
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
CATEGORIES = {"planetary", "strain_wave", "cycloidal", "compound_planetary", "bevel_hypoid", "spur", "worm", "other"}
CAT_ALIASES = {
    "harmonic": "strain_wave", "harmonic_drive": "strain_wave", "strainwave": "strain_wave",
    "cycloid": "cycloidal", "rv": "cycloidal", "rv_reducer": "cycloidal",
    "wolfram": "compound_planetary", "3k": "compound_planetary", "split_ring": "compound_planetary",
    "bevel": "bevel_hypoid", "hypoid": "bevel_hypoid", "right_angle": "bevel_hypoid",
    "spur_gear": "spur", "parallel": "spur",
}
PACKAGING = {"component_set", "housed_unit", "gearhead", "other"}
NUM_FIELDS = [
    "ratio", "stages", "OD_mm", "width_mm", "height_mm", "L_mm", "bore_mm", "mass_kg",
    "T_rated_Nm", "T_peak_Nm", "T_max_Nm", "T_backdrive_Nm",
    "efficiency_pct", "backdrive_efficiency_pct",
    "backlash_arcmin", "lost_motion_arcmin", "stiffness_Nm_per_arcmin",
    "speed_in_rated_rpm", "speed_in_max_rpm", "speed_out_max_rpm",
    "J_in_kgm2", "load_radial_N", "load_axial_N", "load_moment_Nm",
    "life_h", "noise_dBA", "temp_min_C", "temp_max_C", "price_usd",
]
TEXT_FIELDS = [
    "family", "country", "maker", "vendor_id", "seller_role", "packaging", "ip_rating",
    "price_route", "price_date", "price_orig", "price_currency_orig", "buy", "notes",
    "hollow", "backdrivable",  # yes/no fields merge like text: left out, a later drop without them blanked them
]
PLAUSIBLE = {
    "ratio": (1.5, 5000), "stages": (1, 6), "OD_mm": (6, 800), "width_mm": (6, 800), "height_mm": (6, 800),
    "L_mm": (4, 600), "bore_mm": (1, 400), "mass_kg": (0.005, 1000),
    "T_rated_Nm": (0.01, 50000), "T_peak_Nm": (0.02, 100000), "T_max_Nm": (0.02, 200000), "T_backdrive_Nm": (0.0, 5000),
    "efficiency_pct": (10, 99.8), "backdrive_efficiency_pct": (0, 99.8),
    "backlash_arcmin": (0, 120), "lost_motion_arcmin": (0, 60), "stiffness_Nm_per_arcmin": (0.01, 20000),
    "speed_in_rated_rpm": (100, 30000), "speed_in_max_rpm": (100, 40000), "speed_out_max_rpm": (1, 10000),
    "J_in_kgm2": (1e-9, 1.0), "load_radial_N": (1, 500000), "load_axial_N": (1, 500000), "load_moment_Nm": (0.1, 200000),
    "life_h": (100, 500000), "noise_dBA": (15, 105), "temp_min_C": (-60, 40), "temp_max_C": (30, 200),
    "price_usd": (1, 100000),
}
COMMERCIAL = {"price_usd"}
KEY_FIELDS = ("ratio", "OD_mm", "T_peak_Nm", "efficiency_pct")
AGREE = 0.05
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def _convert_field(r, src_key, dst_key, scale):
    v = rec.num(r.pop(src_key, None))
    fs = r.get("field_src") or {}
    if src_key in fs:
        fs.setdefault(dst_key, fs.pop(src_key))
    if v is not None and r.get(dst_key) is None:
        r[dst_key] = round(v * scale, 10) if scale < 1e-3 else round(v * scale, 4)
        r["flags"].append(f"converted_units:{src_key}")


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    _convert_field(r, "mass_g", "mass_kg", 1e-3)
    _convert_field(r, "J_in_kgcm2", "J_in_kgm2", 1e-4)
    _convert_field(r, "T_peak_lbin", "T_peak_Nm", 0.1129848)
    _convert_field(r, "T_rated_lbin", "T_rated_Nm", 0.1129848)
    probs += pl.enum(r, "category", CATEGORIES, "other", CAT_ALIASES)
    if r.get("packaging") is not None:
        probs += pl.enum(r, "packaging", PACKAGING, "other")
    else:
        r["packaging"] = "other"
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
    for f in ("ratio", "OD_mm", "L_mm", "T_rated_Nm", "T_peak_Nm", "efficiency_pct", "mass_kg"):
        if r.get(f) == 0:
            r["flags"].append(f"implausible:{f}:zero")
    tr, tp, tm = r.get("T_rated_Nm"), r.get("T_peak_Nm"), r.get("T_max_Nm")
    if tr is not None and tp is not None and tp < tr:
        r["flags"].append(f"check:T_peak_Nm:below_T_rated_Nm_{tr}")
    if tp is not None and tm is not None and tm < tp:
        r["flags"].append(f"check:T_max_Nm:below_T_peak_Nm_{tp}")
    if r.get("backdrive_efficiency_pct") is not None and r.get("efficiency_pct") is not None:
        if r["backdrive_efficiency_pct"] > r["efficiency_pct"] + 2.0:
            r["flags"].append("check:backdrive_efficiency_pct:exceeds_forward_efficiency")
        if r["efficiency_pct"] > 0:
            d["backdrive_ratio_eff"] = round(r["backdrive_efficiency_pct"] / r["efficiency_pct"], 3)
    if r.get("T_peak_Nm") and r.get("mass_kg"):
        d["torque_density_Nm_kg"] = round(r["T_peak_Nm"] / r["mass_kg"], 2)
    if r.get("T_rated_Nm") and r.get("mass_kg"):
        d["rated_torque_density_Nm_kg"] = round(r["T_rated_Nm"] / r["mass_kg"], 2)
    if r.get("OD_mm"):
        d["size_mm"] = round(r["OD_mm"], 2)
    elif r.get("width_mm") or r.get("height_mm"):
        d["size_mm"] = round(max(r.get("width_mm") or 0, r.get("height_mm") or 0), 2)
    if r.get("T_peak_Nm") and r.get("L_mm"):
        if r.get("OD_mm"):
            vol_l = math.pi * (r["OD_mm"] / 2000.0) ** 2 * (r["L_mm"] / 1000.0) * 1000.0
        elif r.get("width_mm") and r.get("height_mm"):
            vol_l = (r["width_mm"] / 1000.0) * (r["height_mm"] / 1000.0) * (r["L_mm"] / 1000.0) * 1000.0
        else:
            vol_l = 0.0
        if vol_l > 0:
            d["torque_per_L_Nm"] = round(r["T_peak_Nm"] / vol_l, 1)
    if r.get("price_usd") and r.get("T_peak_Nm"):
        d["usd_per_Nm"] = round(r["price_usd"] / r["T_peak_Nm"], 2)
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
    rows.sort(key=lambda r: (r["category"], r.get("OD_mm") or 0, r.get("ratio") or 0, r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "gearboxes and reducers")
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category", "packaging"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "gearboxes", "gearboxes", rows, meta, reg, lib="gearboxes",
             detail=("notes", "sources", "field_src", "flags", "images", "drops", "agree", "filled_by",
                     "superseded", "supersedes", "specs_extra", "vendor_id", "maker", "country", "tier",
                     "ip_rating", "temp_min_C", "temp_max_C", "life_h", "noise_dBA", "J_in_kgm2",
                     "load_moment_Nm", "speed_in_rated_rpm", "speed_out_max_rpm", "lost_motion_arcmin"))
    return pl.report(f"{len(rows)} gearboxes from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

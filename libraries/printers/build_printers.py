#!/usr/bin/env python3
"""Merge 3D printers drops into one checked base and the explorer page.

    python3 libraries/printers/build_printers.py            # drops/*.json -> data/printers.json, data/registry.json, explorer/
    python3 libraries/printers/build_printers.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-22. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers. Edit the CAPITALS and derive().
"""
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84}
CATEGORIES = {"filament", "pellet", "resin", "powder", "metal", "jetting", "other"}   # SCHEMA.md `category`; colours in explorer/index.html
CLASSES = {"desktop", "professional", "industrial", "unknown"}
AVAILABILITY = {"for_sale", "preorder", "announced", "kit", "discontinued", "unknown"}
MOTIONS = {"corexy", "bed_slinger", "cartesian", "delta", "gantry", "idex", "toolchanger", "belt", "other", ""}
NUM_FIELDS = ["build_x_mm", "build_y_mm", "build_z_mm", "layer_min_um", "layer_max_um", "xy_resolution_um", "accuracy_um", "speed_max_mm_s",
              "accel_max_mm_s2", "flow_max_mm3_s", "build_rate_cm3_h", "speed_z_mm_h", "nozzle_temp_max_C", "bed_temp_max_C", "chamber_temp_max_C",
              "n_extruders", "n_materials", "laser_W", "n_lasers", "size_x_mm", "size_y_mm", "size_z_mm", "mass_kg", "power_max_W", "noise_dB", "price_usd"]
TEXT_FIELDS = ["family", "country", "process", "chamber", "enclosed", "multi_material", "materials", "screen_px", "open_source", "works_offline",
               "connectivity", "camera", "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"build_x_mm": (20, 12000), "build_y_mm": (20, 20000), "build_z_mm": (20, 6000), "layer_min_um": (1, 1500), "layer_max_um": (10, 12000),
             "xy_resolution_um": (1, 1000), "accuracy_um": (1, 2000), "speed_max_mm_s": (10, 2000), "accel_max_mm_s2": (100, 100000), "flow_max_mm3_s": (2, 3000),
             "build_rate_cm3_h": (0.5, 100000), "speed_z_mm_h": (3, 2000), "nozzle_temp_max_C": (180, 700), "bed_temp_max_C": (40, 1300), "chamber_temp_max_C": (30, 1200),
             "n_extruders": (1, 12), "n_materials": (1, 64), "laser_W": (0.05, 20000), "n_lasers": (1, 128), "size_x_mm": (100, 30000), "size_y_mm": (100, 30000),
             "size_z_mm": (100, 12000), "mass_kg": (2, 300000), "power_max_W": (20, 300000), "noise_dB": (20, 95), "price_usd": (80, 5_000_000)}   # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("mass_kg", "build_x_mm", "build_z_mm", "speed_max_mm_s")  # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/printers/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    return r, (probs + pl.enum(r, "category", CATEGORIES, "other") + pl.enum(r, "class", CLASSES, "unknown")
               + pl.enum(r, "availability", AVAILABILITY, "unknown") + pl.enum(r, "motion", MOTIONS, ""))


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"]).replace("+", " plus")).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    b, m = [r.get(f"build_{a}_mm") for a in "xyz"], [r.get(f"size_{a}_mm") for a in "xyz"]
    if all(b):
        round_bed = math.pi / 4 if "round_bed" in r["flags"] else 1
        v = b[0] * b[1] * b[2] * round_bed / 1e6
        d["volume_L"] = round(v, 2)
        d["longest_mm"] = max(b)
        if r.get("price_usd"):
            d["usd_per_L"] = round(r["price_usd"] / v, 1)
        if r.get("mass_kg"):
            d["volume_per_kg"] = round(v / r["mass_kg"], 3)
        if all(m):
            d["volume_to_machine"] = round(v / (m[0] * m[1] * m[2] / 1e6), 4)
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
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "3D printers")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_class": {c: sum(r["class"] == c for r in rows) for c in sorted(CLASSES)},
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "printers", "printers", rows, meta, reg, lib="printers")
    return pl.report(f"{len(rows)} printers from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

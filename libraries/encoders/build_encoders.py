#!/usr/bin/env python3
"""Merge encoders drops into one checked base and the explorer page.

    python3 libraries/encoders/build_encoders.py            # drops/*.json -> data/encoders.json, data/registry.json, explorer/
    python3 libraries/encoders/build_encoders.py --check    # exit 1 on any schema problem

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
CATEGORIES = {"chip", "board", "kit", "housed", "linear", "other"}   # SCHEMA.md `category`; colours in explorer/index.html
TECHNOLOGY = {"magnetic", "optical", "inductive", "capacitive", "resolver", "other"}
NUM_FIELDS = ["resolution_bits", "counts_per_rev", "resolution_um", "accuracy_deg", "accuracy_um", "repeatability_deg", "noise_deg",
              "hysteresis_deg", "latency_us", "update_rate_kHz", "speed_max_rpm", "speed_max_mps", "OD_mm", "bore_mm", "thickness_mm",
              "length_mm", "width_mm", "mass_g", "air_gap_mm", "air_gap_tol_mm", "magnet_mm", "voltage_min_V", "voltage_max_V",
              "current_mA", "temp_min_C", "temp_max_C", "price_usd"]
TEXT_FIELDS = ["family", "country", "geometry", "motion", "absolute", "multiturn", "sensing", "stray_field_immune", "interfaces", "ip_rating",
               "safety", "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"resolution_bits": (3, 32), "counts_per_rev": (4, 5e9), "resolution_um": (1e-5, 1000), "accuracy_deg": (1e-5, 15), "accuracy_um": (0.01, 2000),
             "repeatability_deg": (1e-6, 5), "noise_deg": (1e-7, 3), "hysteresis_deg": (1e-6, 5), "latency_us": (0.01, 20000), "update_rate_kHz": (0.01, 50000),
             "speed_max_rpm": (1, 400000), "speed_max_mps": (0.01, 200), "OD_mm": (3, 2500), "bore_mm": (0.5, 2000), "thickness_mm": (0.3, 300),
             "length_mm": (1, 40000), "width_mm": (0.5, 400), "mass_g": (0.01, 60000), "air_gap_mm": (0.01, 20), "air_gap_tol_mm": (0.001, 10),
             "magnet_mm": (1, 100), "voltage_min_V": (1, 60), "voltage_max_V": (1.5, 80), "current_mA": (0.001, 2000), "temp_min_C": (-273, 40),
             "temp_max_C": (30, 260), "price_usd": (0.1, 50000)}   # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("resolution_bits", "accuracy_deg", "OD_mm", "accuracy_um")                  # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/encoders/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    probs += pl.enum(r, "category", CATEGORIES, "other") + pl.enum(r, "technology", TECHNOLOGY, "other")
    r["motion"] = r.get("motion") or ("linear" if r["category"] == "linear" else "rotary")
    if isinstance(r.get("interfaces"), str):
        r["interfaces"] = [x.strip() for x in r["interfaces"].split(",") if x.strip()]
    return r, probs


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d, acc = {}, r.get("accuracy_deg")
    if r.get("resolution_bits"):
        d["step_deg"] = round(360 / 2 ** r["resolution_bits"], 8)
    if acc:
        d["accuracy_arcmin"] = round(acc * 60, 4)
        d["true_bits"] = round(math.log2(360 / (2 * acc)), 1)
        d["tip_error_um"] = round(math.radians(acc) * 500_000, 1)   # at the end of a 0.5 m link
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
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "encoders")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_technology": {t: sum(r["technology"] == t for r in rows) for t in sorted(TECHNOLOGY)},
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "encoders", "encoders", rows, meta, reg, lib="encoders")
    return pl.report(f"{len(rows)} encoders from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

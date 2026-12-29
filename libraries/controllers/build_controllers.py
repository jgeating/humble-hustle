#!/usr/bin/env python3
"""Merge motor controllers drops into one checked base and the explorer page.

    python3 libraries/controllers/build_controllers.py            # drops/*.json -> data/controllers.json, data/registry.json, explorer/
    python3 libraries/controllers/build_controllers.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-23. Shared steps are ../common/pipeline.py; this file holds only the schema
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
CATEGORIES = {"compact_foc", "servo_drive", "vesc", "mobile_base", "multi_axis", "unknown"}   # SCHEMA.md; colours in explorer/index.html
FORMS = {"open_board", "cased", "plug_in", "ring", "unknown"}
AVAILABILITY = {"for_sale", "preorder", "announced", "discontinued", "unknown"}
BASIS = {"peak": 1.0, "rms": 1.4142}   # to amps at the peak of the sine; "dc" and unstated are not converted
NUM_FIELDS = ["n_axes", "V_min", "V_max", "I_cont_A", "I_peak_A", "I_cont_cooled_A", "P_cont_W", "pwm_kHz", "current_loop_kHz", "current_bandwidth_kHz",
              "position_loop_kHz", "n_encoders", "size_x_mm", "size_y_mm", "size_z_mm", "mass_g", "temp_max_C", "price_usd"]
TEXT_FIELDS = ["family", "country", "I_basis", "I_cont_condition", "bus", "protocol", "encoder_onboard", "encoder_inputs", "motor_types", "modes", "sensorless",
               "motor_temp_input", "brake_output", "regen", "safety", "auto_tune", "open_firmware", "open_hardware", "software", "ip",
               "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"n_axes": (1, 16), "V_min": (2, 400), "V_max": (5, 850), "I_cont_A": (0.1, 1000), "I_peak_A": (0.2, 2000), "I_cont_cooled_A": (0.5, 1000), "P_cont_W": (1, 100000),
             "pwm_kHz": (4, 250), "current_loop_kHz": (1, 250), "current_bandwidth_kHz": (0.1, 20), "position_loop_kHz": (0.1, 100), "n_encoders": (1, 6),
             "size_x_mm": (8, 400), "size_y_mm": (8, 400), "size_z_mm": (2, 250), "mass_g": (1, 5000), "temp_max_C": (30, 125), "price_usd": (5, 6000)}   # outside -> implausible:<field>
QUOTE_ONLY = {"Elmo Motion Control", "Copley Controls", "ADVANCED Motion Controls", "Technosoft", "Synapticon", "STXI Motion"}   # list no prices, sell on request
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("mass_g", "I_cont_A", "V_max", "size_x_mm")   # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/controllers/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    if r.get("I_basis") not in (None, "peak", "rms", "dc"):
        r["I_basis"], probs = None, probs + ["unknown I_basis"]
    return r, (probs + pl.enum(r, "category", CATEGORIES, "unknown") + pl.enum(r, "form", FORMS, "unknown")
               + pl.enum(r, "availability", AVAILABILITY, "unknown"))


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d, k, c = {}, BASIS.get(r.get("I_basis")), r.get("I_cont_A")
    if k:
        for f, out in (("I_cont_A", "I_cont_pk_A"), ("I_peak_A", "I_peak_pk_A")):
            if r.get(f):
                d[out] = round(r[f] * k, 1)
    xyz = [r.get(f"size_{a}_mm") for a in "xyz"]
    if all(xyz):
        v = xyz[0] * xyz[1] * xyz[2] / 1000
        d["volume_cm3"] = round(v, 1)
        if c:
            d["A_per_cm3"] = round(c / v, 3)
    if r.get("price_usd") and c:
        d["usd_per_A"] = round(r["price_usd"] / c, 2)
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
        # a maker's picks lead with drives people can see, then with the stronger versions
        r["fame_add"] = (8 if r.get("images") else 0) + round(min(6, 3 * math.log10(1 + (r.get("I_cont_A") or 0))))
        if r.get("price_usd") is None and not r.get("price_route") and r["vendor"] in QUOTE_ONLY:
            r["price_route"] = "rfq"
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "motor controllers")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "controllers", "controllers", rows, meta, reg, lib="controllers")
    return pl.report(f"{len(rows)} controllers from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

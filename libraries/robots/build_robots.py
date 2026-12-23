#!/usr/bin/env python3
"""Merge robot systems drops into one checked base and the explorer page.

    python3 libraries/robots/build_robots.py            # drops/*.json -> data/robots.json, data/registry.json, explorer/
    python3 libraries/robots/build_robots.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-22. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers. What belongs here and what belongs in arms: SCHEMA.md, "Scope"; records that
moved here: moved.json (../common/moved.py).
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog, moved  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84}
CATEGORIES = {"humanoid_legs", "humanoid_wheels", "wheeled_arm", "legged_arm", "other"}
AVAILABILITY = {"for_sale", "preorder", "pilot", "announced", "open_design", "discontinued", "unknown"}
NUM_FIELDS = ["height_mm", "width_mm", "length_mm", "mass_kg", "n_arms", "arm_dof", "dof", "hand_dof", "reach_mm",
              "payload_kg", "payload_total_kg", "reach_height_mm", "speed_mps", "battery_Wh", "runtime_h", "price_usd"]
TEXT_FIELDS = ["family", "country", "availability", "base_type", "hand", "compute", "sensors", "interfaces", "open_source",
               "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"height_mm": (150, 3000), "width_mm": (100, 2500), "length_mm": (100, 3500), "mass_kg": (1, 2500), "n_arms": (1, 4),
             "arm_dof": (2, 9), "dof": (3, 80), "hand_dof": (0, 30), "reach_mm": (100, 3000), "payload_kg": (0.05, 300),
             "payload_total_kg": (0.05, 600), "reach_height_mm": (200, 4500), "speed_mps": (0.05, 12), "battery_Wh": (10, 20000),
             "runtime_h": (0.2, 48), "price_usd": (150, 2_000_000)}   # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("mass_kg", "height_mm", "payload_kg")                  # agreement on one of these from a second website -> tier T4
# notes are read by people: no field names, no remarks about how the record was filled in
NOTE_BAD = re.compile(r"\b(?:[a-z]+_)+[A-Za-z]+\b|\bdof\b|left empty|belongs? to arms|not read\b|picture found|page did not open")
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/robots/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    return r, probs + pl.enum(r, "category", CATEGORIES, "other") + pl.enum(r, "availability", AVAILABILITY, "unknown")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"]).replace("++", " plus plus")).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    m, arms, dof = r.get("mass_kg"), r.get("n_arms"), r.get("dof")
    lift = r.get("payload_total_kg") or (r["payload_kg"] * arms if r.get("payload_kg") and arms else None)
    if m and lift:
        d["payload_to_mass"] = round(lift / m, 4)
    if r.get("battery_Wh") and r.get("runtime_h"):
        d["avg_power_W"] = round(r["battery_Wh"] / r["runtime_h"], 1)
    if r.get("price_usd") and dof:
        d["usd_per_dof"] = round(r["price_usd"] / dof, 1)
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
    problems += [f"{r['id']}: note shows a field name or a filing remark to readers: {m.group(0)!r}" for r in rows
                 if (m := NOTE_BAD.search(r.get("notes") or ""))]
    problems += moved.overlaps(rows)   # a product in two libraries fails --check
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "robot systems")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "by_availability": {a: sum(r.get("availability") == a for r in rows) for a in sorted(AVAILABILITY)},
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "robots", "robots", rows, meta, reg, lib="robots")
    return pl.report(f"{len(rows)} robots from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

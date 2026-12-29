#!/usr/bin/env python3
"""Merge robot data collection devices drops into one checked base and the explorer page.

    python3 libraries/collectors/build_collectors.py            # drops/*.json -> data/collectors.json, data/registry.json, explorer/
    python3 libraries/collectors/build_collectors.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-17. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers. Edit the CAPITALS and derive().
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog, moved  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84}
CATEGORIES = {"handheld_gripper", "leader_arm", "exoskeleton", "glove", "vr_kit", "mocap", "camera_rig", "other"}
NUM_FIELDS = ["dof_captured", "n_cameras", "rate_hz", "latency_ms", "mass_kg", "price_usd"]
TEXT_FIELDS = ["family", "country", "camera", "tracking", "sensors", "output", "robots", "open_source", "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"dof_captured": (1, 200), "n_cameras": (0, 64), "rate_hz": (1, 10000), "latency_ms": (0.1, 2000), "mass_kg": (0.005, 300), "price_usd": (1, 1_000_000)}
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("dof_captured", "mass_kg", "price_usd")
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/collectors/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    return r, probs + pl.enum(r, "category", CATEGORIES, "other")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    if r.get("price_usd") and r.get("mass_kg"):
        d["usd_per_kg"] = round(r["price_usd"] / r["mass_kg"], 2)
    if r.get("price_usd") and r.get("dof_captured"):
        d["usd_per_dof"] = round(r["price_usd"] / r["dof_captured"], 1)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    return d


def build(check=False):
    drops = rec.load_drops(DROP_GLOBS, REPO)
    rows, problems = pl.ingest(drops, clean, dup_key, merge_dup)
    pl.unique_ids(rows)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    rows = moved.leave_out("collectors", rows)   # whole robots live in ../robots (owner 2026-12-22)
    for r in rows:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        pl.cited_but_null(r)
        r["derived"] = derive(r)
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "robot data collection devices")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "collectors", "collectors", rows, meta, reg, lib="collectors")
    return pl.report(f"{len(rows)} collectors from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

#!/usr/bin/env python3
"""Merge robot grippers drops into one checked base and the explorer page.

    python3 libraries/grippers/build_grippers.py            # drops/*.json -> data/grippers.json, data/registry.json, explorer/
    python3 libraries/grippers/build_grippers.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-17. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers. Edit the CAPITALS and derive().
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84}
CATEGORIES = {"parallel_electric", "parallel_pneumatic", "adaptive", "dexterous_hand", "vacuum", "magnetic", "soft", "other"}
NUM_FIELDS = ["n_fingers", "dof", "joints", "stroke_mm", "grip_force_N", "grip_force_peak_N", "payload_kg", "closing_time_s", "mass_kg", "repeatability_mm", "voltage_V", "price_usd"]
TEXT_FIELDS = ["seller_role", "work_notes", "family", "country", "comm", "interface", "sensing", "ip_rating", "open_source", "use",
               "thumb_opposable", "tactile", "backdrivable", "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"n_fingers": (1, 6), "dof": (0, 30), "joints": (0, 40), "stroke_mm": (0.1, 2000), "grip_force_N": (0.1, 50000), "grip_force_peak_N": (0.1, 100000), "payload_kg": (0.001, 1000), "closing_time_s": (0.005, 30), "mass_kg": (0.005, 200), "repeatability_mm": (0.001, 5), "voltage_V": (3, 600), "price_usd": (1, 1_000_000)}
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("stroke_mm", "grip_force_N", "mass_kg")
SAME = {"robotiq:hande": "robotiq:hande50mm"}       # one product under two names
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/grippers/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    return r, probs + pl.enum(r, "category", CATEGORIES, "other")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    name = re.sub(r"\((?!\d+ DoF).*?\)", " ", r["name"])   # "(15 DoF)" and "(20 DoF)" are two hands, other brackets are remarks
    k = v + ":" + rec.slug(name).replace(v, "").replace("_", "")
    return SAME.get(k, k)


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


# Scope (owner 2026-12-21): grippers for robot learning and research (dexterous hands, research parallel jaws), not
# conventional pick-and-place. Industrial kinds stay in the data but the page hides them until asked.
USES = {"research", "hobby", "industrial"}
RESEARCH_MAKERS = {"robotiq", "franka", "weiss", "shadow", "wonik", "allegro", "inspire", "psyonic", "unitree", "tesollo",
                   "seed", "qb", "linkerbot", "linker", "sharpa", "wuji", "trossen", "ufactory", "agilex", "robotis",
                   "kinova", "barrett", "hello", "galaxea", "brainco", "oymotion", "agibot", "dexmate", "leap", "umi",
                   "pollen", "hugging", "orca", "daimon", "ruiyan", "mimic", "clone", "rethink"}
ONLY_LINES = {"weiss": ("WSG",)}   # makers whose research line is one family; the rest of their range is industrial
HOBBY_MAKERS = {"servocity", "pololu", "seeed", "koch", "lerobot"}
KINDS = {  # the page's "Kind" filter, in this order (short: they must fit the filter pane); HIDDEN start unticked
    "hand5": "Five-finger hand", "hand": "3- or 4-finger hand", "research_jaw": "Research jaw", "adaptive": "Adaptive",
    "soft": "Soft", "hobby": "Hobby kit", "industrial_electric": "Industrial jaw", "industrial_pneumatic": "Pneumatic jaw",
    "industrial_other": "Industrial, other", "vacuum": "Vacuum", "magnetic": "Magnetic"}
HIDDEN = ["industrial_electric", "industrial_pneumatic", "industrial_other", "vacuum", "magnetic"]


def use_of(r):
    """research / hobby / industrial: the drop's word wins; else by mechanism, then by maker."""
    if r.get("use") in USES:
        return r["use"]
    if r["category"] in ("dexterous_hand", "soft"):
        return "research"
    if r["category"] in ("vacuum", "magnetic", "parallel_pneumatic"):
        return "industrial"
    w = rec.slug(r["vendor"]).split("_")[0]
    if w in ONLY_LINES and not r["name"].upper().startswith(ONLY_LINES[w]):
        return "industrial"
    return "research" if w in RESEARCH_MAKERS else "hobby" if w in HOBBY_MAKERS else "industrial"


def kind_of(r, use):
    """A hand has independently moving fingers (category dexterous_hand, or an adaptive gripper with 3+ fingers); a
    three-jaw centric gripper is a jaw gripper, not a hand."""
    nf, c = r.get("n_fingers") or 0, r["category"]
    if c == "dexterous_hand" or (c == "adaptive" and nf >= 3):
        return "hand5" if nf >= 5 else "hand"
    if c in ("vacuum", "magnetic"):
        return c
    if use == "industrial":
        return {"parallel_electric": "industrial_electric", "parallel_pneumatic": "industrial_pneumatic"}.get(c, "industrial_other")
    if c in ("adaptive", "soft"):
        return c
    return "hobby" if use == "hobby" else "research_jaw"


def human_like(r):
    """0-5, how close to a human hand: 0 two jaws; 1 three fingers; 2 four; 3 five fingers under 6 actuated joints;
    4 five fingers, 6-15 joints; 5 five fingers, 16 or more. +1 (to 5) for a stated opposable thumb on a 3-4 finger hand."""
    nf, dof = r.get("n_fingers") or 0, r.get("dof") or 0
    if nf < 3:
        return 0 if nf else None
    if nf < 5:
        return min(5, nf - 2 + (r.get("thumb_opposable") is True))
    return 3 if dof < 6 else 4 if dof < 16 else 5


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    if r.get("price_usd") and r.get("mass_kg"):
        d["usd_per_kg"] = round(r["price_usd"] / r["mass_kg"], 2)
    if r.get("grip_force_N") and r.get("mass_kg"):
        d["force_per_kg"] = round(r["grip_force_N"] / r["mass_kg"], 1)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    d["human_like"] = human_like(r)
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
        r["use"] = use_of(r)
        r["kind"] = kind_of(r, r["use"])
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (list(KINDS).index(r["kind"]), r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "robot grippers")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "by_kind": {k: sum(r["kind"] == k for r in rows) for k in KINDS}, "kinds": KINDS, "hidden_kinds": HIDDEN,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "grippers", "grippers", rows, meta, reg, lib="grippers")
    return pl.report(f"{len(rows)} grippers from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

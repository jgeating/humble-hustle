#!/usr/bin/env python3
"""Merge scooter tires drops into one checked base and the explorer page.

    python3 libraries/tires/build_tires.py            # drops/*.json -> data/tires.json, data/registry.json, explorer/
    python3 libraries/tires/build_tires.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-22. Shared steps are ../common/pipeline.py; this file holds only the schema
(fields, ranges, categories), the duplicate key and the derived numbers. Tires of 10 inch nominal or less only.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84, "HUF": 1 / 330, "PLN": 1 / 3.6, "CAD": 0.73, "AUD": 0.66, "NZD": 0.58, "SEK": 0.107, "CHF": 1.25, "TRY": 1 / 42}
CATEGORIES = {"tubeless", "tubed", "either", "solid", "unknown"}   # SCHEMA.md `category`; colours in explorer/index.html
USES = {"racing", "kart", "street_performance", "commuter", "off_road", "winter", "unknown"}
TREADS = {"slick", "semi_slick", "street", "knobby", "studded", "unknown"}
NUM_FIELDS = ["nominal_in", "OD_mm", "width_mm", "rim_in", "rim_width_mm", "tread_depth_mm", "load_kg", "speed_max_kmh", "pressure_max_bar",
              "ply", "hardness_shoreA", "mass_g", "price_usd"]
TEXT_FIELDS = ["family", "country", "size", "size_alt", "construction", "compound", "self_sealing", "road_legal", "fits", "maker",
               "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"nominal_in": (4, 10), "OD_mm": (100, 275), "width_mm": (25, 240), "rim_in": (2, 8), "rim_width_mm": (15, 230), "tread_depth_mm": (0.5, 12),
             "load_kg": (20, 400), "speed_max_kmh": (15, 250), "pressure_max_bar": (1, 7), "ply": (1, 10), "hardness_shoreA": (30, 85),
             "mass_g": (80, 2500), "price_usd": (3, 400)}   # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("mass_g", "OD_mm", "width_mm", "load_kg")             # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/tires/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


BRANDS = {"tuovt": "TUOVT", "yuanxing": "YuanXing", "hota": "HOTA", "aoxin": "AoXin", "ulip": "ULIP"}   # one spelling per brand


def clean(raw, drop):
    raw = dict(raw, vendor=BRANDS.get((raw.get("vendor") or "").lower(), raw.get("vendor")))
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    if (r.get("nominal_in") or 0) > 10:   # scope (owner 2026-12-23): 10 inch at most
        return None, probs + [f"nominal {r['nominal_in']:g} inch: out of scope"]
    return r, probs + pl.enum(r, "category", CATEGORIES, "unknown") + pl.enum(r, "use", USES, "unknown") + pl.enum(r, "tread", TREADS, "unknown")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + re.sub(r"[^a-z0-9.]+", "", r["name"].lower().replace(v, "").replace("×", "x"))   # 10x2.5 and 10x25 differ: keep the point


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


def derive(r):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    m = (r.get("mass_g") or 0) / 1000
    if r.get("price_usd") and m:
        d["usd_per_kg"] = round(r["price_usd"] / m, 1)
    if r.get("load_kg") and m:
        d["load_per_kg"] = round(r["load_kg"] / m, 1)
    if r.get("width_mm") and r.get("OD_mm"):
        d["width_to_OD"] = round(r["width_mm"] / r["OD_mm"], 3)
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
        # high-performance tubeless tires first (owner 2026-12-23), then the best known makers
        fast, tl = r["use"] in ("racing", "street_performance"), r["category"] in ("tubeless", "either")
        r["fame_add"] = 0 if r["category"] == "solid" else 70 if fast and tl else 20 if r["use"] == "kart" else 15 if tl else 0   # kart slicks grip most but fit no scooter rim: after the scooter tires
        r["rank"] = int(r["category"] == "solid")   # listed last (owner 2026-12-23)
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "scooter tires")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_use": {u: sum(r["use"] == u for r in rows) for u in sorted(USES)},
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "tires", "tires", rows, meta, reg, lib="tires")
    return pl.report(f"{len(rows)} tires from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

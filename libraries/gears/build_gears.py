#!/usr/bin/env python3
"""Merge gears and unhoused gearsets drops into one checked base and the explorer page.

    python3 libraries/gears/build_gears.py            # drops/*.json -> data/gears.json, data/registry.json, explorer/
    python3 libraries/gears/build_gears.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-27. Shared steps are ../common/pipeline.py; this file holds only the schema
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
CATEGORIES = {"miter", "bevel", "differential", "planetary", "spur", "helical", "internal", "unknown"}
NUM_FIELDS = ["module_mm", "teeth", "teeth2", "teeth_planet", "n_planets", "ratio", "shaft_angle_deg", "pressure_angle_deg", "helix_deg", "face_mm", "OD_mm", "pitch_d_mm",
              "bore_mm", "hub_d_mm", "L_mm", "mount_dist_mm", "mass_g", "T_bend_Nm", "T_surface_Nm", "T_rated_Nm", "T_max_Nm", "speed_max_rpm", "backlash_mm", "price_usd"]
TEXT_FIELDS = ["family", "country", "tooth", "sold_as", "bores", "bore_kind", "T_basis", "material", "material_class", "hardness", "finish", "grade", "price_unit",
               "stock", "mates_with", "cad_url", "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"module_mm": (0.5, 20), "teeth": (6, 300), "teeth2": (6, 400), "ratio": (0.1, 20), "face_mm": (2, 200), "OD_mm": (8, 900), "bore_mm": (2, 300),
             "mass_g": (1, 150000), "T_bend_Nm": (0.2, 60000), "T_surface_Nm": (0.02, 60000), "T_rated_Nm": (0.2, 60000), "price_usd": (0.5, 20000)}   # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("mass_g", "OD_mm", "T_bend_Nm", "face_mm")   # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
# Every contributor's drops, each in its own folder libraries/gears/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    return r, probs + pl.enum(r, "category", CATEGORIES, "unknown")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)


# allowable bending stress, N/mm2, one direction, long life, by material class: ordinary textbook values, the same for every maker
STRESS = {"case_hardened": 430, "alloy_tempered": 290, "teeth_hardened": 220, "soft_steel": 185, "stainless": 105, "sintered": 80, "cast_iron": 75, "aluminium": 60, "brass": 40, "plastic": 20}


def lewis(z):
    """Lewis form factor for 20 degree full-depth teeth (fit to the standard table, 0.245 at 12 teeth to 0.48 for a rack; within 3 %)."""
    return max(0.484 - 2.87 / z, 0.18)


# Tooth surface limit by material, MPa: torque = K x face x diameter terms. Fitted 2026-12-27 to KHK's printed surface ratings
# (median of 4 to 240 gears each); a material without a rated gear gets no estimate rather than a guess.
K_CYL = {"case_hardened": 8.96, "alloy_tempered": 2.37, "teeth_hardened": 1.82, "soft_steel": 0.38}
K_HELICAL = {"teeth_hardened": 5.6, "soft_steel": 0.65}
K_CONE = {"case_hardened": 2.8, "alloy_tempered": 0.33, "teeth_hardened": 0.81, "soft_steel": 0.19, "stainless": 0.14}
K_SPIRAL = {"case_hardened": 5.0, "teeth_hardened": 1.47, "soft_steel": 0.36}
CONE_BEND = 1 / 2.6   # bevel makers rate bending for load in both directions and long life: median of 576 KHK bevels and miters


def mates(rows):
    """{id: teeth of the gear it runs with} for single bevels. A shop prints one ratio on both gears of a pair, so the mate is looked up:
    by its printed part number, else by the one stock gear of that maker with the same module and ratio. Two answers or none: no estimate."""
    by_name, group = {}, {}
    for r in rows:
        by_name[(r["vendor"], rec.slug(r["name"]))] = r
        if r["category"] == "bevel" and r.get("teeth") and r.get("ratio"):
            group.setdefault((r["vendor"], r.get("module_mm"), r["ratio"], r.get("tooth")), set()).add(r["teeth"])
    out = {}
    for r in rows:
        z, u = r.get("teeth"), r.get("ratio")
        if r["category"] != "bevel" or not z or not u or r.get("teeth2"):
            continue
        m = by_name.get((r["vendor"], rec.slug((r.get("mates_with") or "").split(" (")[0])))
        if m and m.get("teeth"):
            out[r["id"]] = m["teeth"]
            continue
        near = lambda t: any(abs(x - t) < 0.51 for x in group[(r["vendor"], r.get("module_mm"), u, r.get("tooth"))] if x != z)
        up, down = near(z * u), near(z / u)
        if up != down:
            out[r["id"]] = round(z * u if up else z / u)
    return out


def strength_est(r, mate=None):
    """Torque on THIS gear, N.m (on the small one when a pair is sold together): the lower of tooth bending and tooth surface, one method for every maker, on KHK's long-life basis.
    An estimate to compare with, not a rating."""
    mat, m, z, b = r.get("material_class"), r.get("module_mm"), r.get("teeth"), r.get("face_mm")
    if not (mat in STRESS and m and z and b) or r["category"] in ("planetary", "differential", "internal", "unknown"):
        return None
    cone_gear, turned = r["category"] in ("miter", "bevel"), r.get("tooth") in ("spiral", "helical")
    k_surf = ((K_SPIRAL if turned else K_CONE) if cone_gear else (K_HELICAL if turned else K_CYL)).get(mat)
    if k_surf is None and mat != "plastic":
        return None
    if cone_gear:
        z_mate = r.get("teeth2") or mate or (z if r["category"] == "miter" else None)
        if not z_mate:
            return None
        big = z / z_mate if z > z_mate and not r.get("teeth2") else 1   # the large gear of a pair carries more torque at the same tooth force
        z, z2 = sorted((z, z_mate))
        delta = math.atan(z / z2)                      # pitch cone angle at 90 degrees
        cone = m * z / (2 * math.sin(delta))
        if b >= 0.6 * cone:
            return None
        k = 1 - b / (2 * cone)                          # everything at the middle of the face
        dm, u = m * k * z, (z2 / z) ** 2
        bend = STRESS[mat] * b * (m * k) * lewis(z / math.cos(delta)) * dm / 2 / 1000 * CONE_BEND
        surf = k_surf and k_surf * b * dm / math.cos(delta) * u / (u + 1) * dm / 2 / 1000
        bend, surf = bend * big, surf and surf * big
    else:                                               # a mate of the same size
        d = m * z / math.cos(math.radians(r.get("helix_deg") or 0))
        bend = STRESS[mat] * b * m * lewis(z) * d / 2 / 1000
        surf = k_surf and k_surf * b * d * d / 4 / 1000
    return min(bend, surf) if surf else bend


def derive(r, mate=None):
    """Figures of merit for the charts (never entered by a drop)."""
    d = {}
    pub = [r[k] for k in ("T_bend_Nm", "T_surface_Nm", "T_rated_Nm") if r.get(k)]
    if pub:
        d["T_pub"] = round(min(pub), 2)
    e = strength_est(r, mate)
    if e:
        d["T_est"] = d["T_cmp"] = float(f"{e:.3g}")
        n = 2 if r.get("sold_as") == "pair" else 1
        if r.get("price_usd"):
            d["T_per_usd"] = float(f"{e / (r['price_usd'] / n):.3g}")
        if r.get("mass_g"):
            d["T_per_kg"] = float(f"{e / (r['mass_g'] / 1000 / n):.3g}")
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    return d


def build(check=False):
    drops = rec.load_drops(DROP_GLOBS, REPO)
    rows, problems = pl.ingest(drops, clean, dup_key, merge_dup)
    pl.unique_ids(rows)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    mate = mates(rows)
    for r in rows:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        pl.cited_but_null(r)
        r["derived"] = derive(r, mate.get(r["id"]))
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "gears and unhoused gearsets")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "gears", "gears", rows, meta, reg, lib="gears",
             detail=("progress", "notes", "sources", "field_src", "flags", "images", "drops", "agree", "work_notes", "doubts", "T_basis", "filled_by"))
    return pl.report(f"{len(rows)} gears from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

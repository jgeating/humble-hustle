#!/usr/bin/env python3
"""Merge robot bearings drops into one checked base and the explorer page.

    python3 libraries/bearings/build_bearings.py            # drops/*.json -> data/bearings.json, data/registry.json, explorer/
    python3 libraries/bearings/build_bearings.py --check    # exit 1 on any schema problem

Made from common/template on 2026-12-29. Shared steps are ../common/pipeline.py; this file holds only the schema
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
CATEGORIES = {"crossed_roller", "four_point", "thin_radial", "thin_angular", "angular", "angular_set", "angular_double", "axial_radial", "unknown"}
NUM_FIELDS = ["bore_mm", "OD_mm", "width_mm", "width_each_mm", "n_in_set", "n_rows", "corner_r_mm", "pitch_d_mm", "contact_angle_deg", "C_dyn_kN", "C0_stat_kN", "C_dyn_ax_kN", "C0_stat_ax_kN",
              "M0_Nm", "M_dyn_Nm", "moment_stiff_Nm_mrad", "stiff_ax_N_um", "friction_Nm", "speed_grease_rpm", "speed_oil_rpm", "runout_um", "preload_N", "temp_max_C", "mass_g", "price_usd"]
TEXT_FIELDS = ["family", "country", "mount", "ring_split", "arrangement", "load_basis", "precision", "clearance", "seal", "variants", "material", "lubrication", "equivalents", "cad_url",
               "price_unit", "stock", "price_route", "price_date", "price_orig", "price_currency_orig", "notes"]
PLAUSIBLE = {"bore_mm": (1, 420), "OD_mm": (4, 520), "width_mm": (1, 200), "C_dyn_kN": (0.05, 900), "C0_stat_kN": (0.02, 2500), "M0_Nm": (0.05, 200000), "contact_angle_deg": (0, 65),
             "mass_g": (0.2, 90000), "price_usd": (0.5, 30000)}   # outside -> implausible:<field>
COMMERCIAL = {"price_usd"}                           # fields that may differ between sellers without a conflict flag
KEY_FIELDS = ("C_dyn_kN", "C0_stat_kN", "mass_g")    # agreement on one of these from a second website -> tier T4
AGREE = 0.05                                         # relative difference that counts as a conflict
SAME_MM = 0.03                                       # two bearings are one size when bore, outside and width all agree within this
# Every contributor's drops, each in its own folder libraries/bearings/drops/<agent>/ (read here, never edited).
DROP_GLOBS = [os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")]


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    for k in ("mass_g", "C_dyn_kN", "C0_stat_kN", "price_usd"):   # a shop's 0 means "not filled in"
        if r.get(k) == 0:
            r[k] = None
            (r.get("field_src") or {}).pop(k, None)
    for o in r.get("offers") or []:                  # an offer printed in another currency
        if not o.get("price_usd") and rec.num(o.get("price_orig")) and (o.get("price_currency_orig") or "").upper() in FX:
            o["price_usd"] = round(rec.num(o["price_orig"]) * FX[o["price_currency_orig"].upper()], 2)
    r["offers"] = [o for o in r.get("offers") or [] if o.get("price_usd")] or None
    return r, probs + pl.enum(r, "category", CATEGORIES, "unknown")


def dup_key(r):
    """Vendor (first word) + model, punctuation-free: two drops naming one product merge."""
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def merge_dup(base, new):
    offers = (base.get("offers") or []) + (new.get("offers") or [])
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE)
    seen = {}
    for o in offers:                                 # the same shop page read by two agents is one offer
        if isinstance(o, dict) and o.get("price_usd"):
            seen.setdefault((o.get("url"), o["price_usd"]), o)
    if seen:
        base["offers"] = sorted(seen.values(), key=lambda o: o["price_usd"])


def same_sizes(rows, field, kind, dims=("bore_mm", "OD_mm", "width_mm")):
    """Number the groups of records with one outside size and one kind(r), under r[field]; with field "same" also counts the makers. Returns the
    number of groups. Outside size only: corner radius, contact angle, split ring, precision and clearance still have to be checked by the buyer."""
    kinds, n = {}, 0
    for r in rows:
        if r["category"] != "unknown" and all(r.get(k) for k in ("bore_mm", "OD_mm", "width_mm")):
            kinds.setdefault(kind(r), []).append(r)
    for key, rs in sorted(kinds.items(), key=str):
        heads = {}                                   # whole millimetres of the first size -> the first record of each group near it
        for r in sorted(rs, key=lambda r: (*(r[k] for k in dims), r["id"])):
            b = int(r[dims[0]])
            near = [h for i in (b - 1, b, b + 1) for h in heads.get(i, []) if all(abs(h[0][k] - r[k]) <= SAME_MM for k in dims)]
            if near:
                near[0][1].append(r)
            else:
                heads.setdefault(b, []).append((r, [r]))
        for _, members in (h for hs in heads.values() for h in hs):
            n += 1
            makers = len({rec.slug(m["vendor"]).split("_")[0] for m in members})
            for m in members:
                m[field] = n
                if field == "same":
                    m["n_same"] = makers
    return n


LEAD = {"crossed_roller", "four_point", "thin_radial", "thin_angular", "axial_radial"}   # what robot joints use most comes first (owner, 2026-12-29)
# large makers that sell through dealers: without a price on file the answer to "how to buy" is a dealer, not "no route"
BY_DEALERS = {"SKF", "Schaeffler INA", "Schaeffler FAG", "NSK", "NTN", "THK", "IKO", "HIWIN", "JTEKT Koyo", "Nachi", "Timken", "NMB", "Kaydon", "Barden", "RBC Bearings", "NTN-SNR"}


def swap_kind(r):
    """What must match, beside the outside size, for two bearings to stand in for each other."""
    a, arr = r.get("contact_angle_deg"), r.get("arrangement") if r["category"] == "angular_set" else None
    band = None if not r["category"].startswith("angular") else "not stated" if a is None else next(b for b in (20, 35, 50, 90) if a <= b)
    return (r["category"], (r.get("mount") or "plain"), r.get("n_in_set") or 1, r.get("n_rows") or 1, band, arr if arr in ("DF", "DT", "TBT", "TFT") else "")   # a universal pair can also stand back to back


def lowest_offer(r):
    """One price rule for every record: the lowest offer on file for this bearing, in whatever version it is sold (open, shielded, sealed, precision grade)."""
    unit = r.get("price_unit") or "each"
    o = min((o for o in r.get("offers") or [] if o.get("url") and ((o.get("unit") or unit) == unit or {o.get("unit"), unit} == {"pair", "set"})), key=lambda o: o["price_usd"], default=None)
    if o and (not r.get("price_usd") or o["price_usd"] < r["price_usd"]):
        i = next((i for i, s in enumerate(r["sources"]) if s.get("url") == o["url"]), None)
        if i is None:
            r["sources"].append({"url": o["url"], "kind": "store", "accessed": o.get("date") or r.get("price_date")})
            i = len(r["sources"]) - 1
        r["price_usd"], r["price_date"], r["price_unit"] = o["price_usd"], o.get("date") or r.get("price_date"), unit
        r.setdefault("field_src", {})["price_usd"] = i
        r["price_route"] = r.get("price_route") if r.get("price_route") in ("card", "distributor") else "card"
    v = next((x.get("version") or x.get("part_number") or x.get("part") for x in r.get("offers") or [] if x["price_usd"] == r.get("price_usd")), None)
    if v and v != r["name"]:
        r["price_for"] = v


def moment(r, circles=None):
    """(static moment N.m, how): the maker's own, else for one crossed roller bearing C0 x roller circle / 2, the makers' own static load formula with moment alone.
    circles: printed roller circles of interchangeable bearings, used when this maker prints none; else the middle of bore and outer diameter (plain rings only)."""
    if r.get("M0_Nm"):
        return r["M0_Nm"], "printed"
    if r["category"] == "crossed_roller" and r.get("C0_stat_kN") and (r.get("n_in_set") or 1) == 1:
        near = sorted(circles or [])
        d = r.get("pitch_d_mm") or (near[len(near) // 2] if near and near[-1] - near[0] < 0.03 * near[0] else None) or ((r["bore_mm"] + r["OD_mm"]) / 2 if r.get("bore_mm") and r.get("OD_mm") and (r.get("mount") or "plain") == "plain" else None)
        if d:
            return float(f"{r['C0_stat_kN'] * d / 2:.3g}"), "worked out"
    return None, None


def derive(r, circles=None):
    """Figures for the charts (never entered by a drop)."""
    d, sig = {}, lambda v: float(f"{v:.3g}")
    m, how = moment(r, circles)
    if m:
        d["M0_cmp"], d["M0_how"] = m, how
    if r.get("bore_mm") and r.get("OD_mm"):
        d["section_mm"] = round((r["OD_mm"] - r["bore_mm"]) / 2, 3)
    kg, c0 = (r.get("mass_g") or 0) / 1000, r.get("C0_stat_kN")
    if kg and c0:
        d["C0_per_kg"] = sig(c0 / kg)
    if kg and m:
        d["M0_per_kg"] = sig(m / kg)
    if r.get("price_usd") and c0:
        d["usd_per_kN"] = sig(r["price_usd"] / c0)
    d["n_same"] = r.pop("n_same", None)
    if d["n_same"] is None:
        del d["n_same"]
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    return d


def build(check=False):
    drops = rec.load_drops(DROP_GLOBS, REPO)
    rows, problems = pl.ingest(drops, clean, dup_key, merge_dup)
    pl.unique_ids(rows)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    sizes = same_sizes(rows, "same", swap_kind)      # interchangeable
    same_sizes(rows, "env", lambda r: 0, ("OD_mm", "width_mm"))   # the same outer diameter and width whatever the type and bore: one dot on the size chart
    circles = {}
    for r in rows:
        if r.get("pitch_d_mm") and r.get("same"):
            circles.setdefault(r["same"], []).append(r["pitch_d_mm"])
    for r in rows:
        r["rank"] = 0 if r["category"] in LEAD else 1
        if not r.get("price_route") and r["vendor"] in BY_DEALERS:
            r["price_route"] = "distributor"
    for r in rows:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        if r.get("corner_r_mm") and r.get("OD_mm") and r.get("bore_mm") and r["corner_r_mm"] > 0.35 * (r["OD_mm"] - r["bore_mm"]) / 2:
            r["flags"].append("implausible:corner_r_mm")
        pl.cited_but_null(r)
        lowest_offer(r)
        r["derived"] = derive(r, circles.get(r.get("same")))
        r["odd"] = sorted({f.split(" ")[0].split(":")[1] for f in r["flags"] if f.startswith(("doubt:", "implausible:"))} & {"OD_mm", "width_mm", "bore_mm", "mass_g", "C0_stat_kN", "C_dyn_kN", "M0_Nm", "price_usd"}) or None
        r["tier"] = rec.tier(r, KEY_FIELDS)
        r["agree"] = sorted(r.get("agree", []))
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["category"], r["vendor"].lower(), r["name"]))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "robot bearings")  # SEARCHED.md: what was searched so far
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "n_sizes": sizes, "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "category"),
                      "Already ingested. Same vendor + name merges; fill every 'missing' field the maker publishes.")
    pl.write(HERE, "bearings", "bearings", rows, meta, reg, lib="bearings",
             detail=("progress", "notes", "sources", "field_src", "flags", "images", "drops", "agree", "work_notes", "doubts", "load_basis", "variants", "filled_by", "offers", "equivalents", "price_orig", "price_currency_orig"))
    return pl.report(f"{len(rows)} bearings in {sizes} sizes from {len(drops)} drops, {meta['n_vendors']} vendors; by category {meta['by_category']}; "
                     f"{sum(r['tier'] == 'T4' for r in rows)} corroborated (T4); "
                     f"{sum(any(f.startswith('implausible') for f in r['flags']) for r in rows)} with implausible flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

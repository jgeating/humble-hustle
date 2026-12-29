#!/usr/bin/env python3
"""Merge closed-profile drops into one checked base; compute area, mass, stiffness and a to-scale SVG per profile.

    python3 build_extrusions.py            # drops/*.json -> data/extrusions.json, data/registry.json, svg/, explorer/
    python3 build_extrusions.py --check    # exit 1 on any schema error

Format in SCHEMA.md, spaces and stop rule in COVERAGE.md. The shared steps (drop loading, merge, spot-check flags,
plausibility, coverage, writing data and the page) are ../common/; this file holds the schema and the section maths.
Published values are never changed; computed ones carry a `_calc` suffix and say their basis.
"""
import math
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import records as rec, coverage as cov, pipeline as pl, searchlog  # noqa: E402
import section  # noqa: E402
import recad_io  # noqa: E402
import section_svg  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
SVG = os.path.join(HERE, "svg")
DENSITY = {"6061": 2.70, "6063": 2.69, "6060": 2.69, "6082": 2.70, "6005": 2.70}  # g/cm3 (ASM / EN 573 handbook values)
DENSITY_DEFAULT = 2.70
E_GPA = 69.0  # 6xxx wrought alloys, ±1 GPa across 6061/6063
FX = {"USD": 1.0, "CNY": 1 / 7.2, "RMB": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150, "INR": 1 / 84,
      "TRY": 1 / 51.5}  # TRY: Central Bank of Türkiye, 2026-12-24 (51.41 buying, 51.51 selling); the lira moves fast, so renew it with the prices
KINDS = {"cylinder_barrel", "tie_rod_profile", "corner_hole_structural", "other"}
ROUTES = {"credit_card", "rfq", "both", "distributor"}
NUM_FIELDS = ["outer_w_mm", "outer_h_mm", "bore_mm", "inner_w_mm", "inner_h_mm", "wall_mm", "corner_hole_d_mm", "corner_holes",
              "corner_hole_pitch_mm", "area_mm2", "mass_kg_m", "Ix_mm4", "Iy_mm4", "Wx_mm3", "Wy_mm3", "price_usd_m", "moq"]
TEXT_FIELDS = ["maker", "part_number", "country", "standard", "bore_shape", "corner_thread", "corner_hole_type", "alloy", "temper",
               "bore_finish", "lengths_mm", "cut_to_length", "price_orig", "price_currency_orig", "price_unit", "price_date",
               "purchase_route", "moq_unit", "ship_region", "drawing", "section", "notes"]
# plausible ranges: a value outside is flagged "implausible:<field>" for review, never changed
PLAUSIBLE = {"outer_w_mm": (8, 400), "outer_h_mm": (8, 400), "bore_mm": (4, 350), "wall_mm": (0.5, 40), "corner_hole_d_mm": (1.5, 30),
             "corner_hole_pitch_mm": (5, 400), "mass_kg_m": (0.05, 80), "area_mm2": (20, 30000), "price_usd_m": (0.5, 1000)}
AGREE, MASS_TOL = 0.05, 0.10


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["supplier", ("part_number", "name")], ("supplier", ("part_number", "name")),
                             FX, ("price_usd_m", "per_m"))
    if r is None:
        return None, probs
    if r.get("price_usd_m"):   # converted since the drop was filed: its note that the currency has no rate is no longer true
        r["flags"] = [f for f in r["flags"] if not f.startswith("price_currency_not_in_FX")]
    probs += pl.enum(r, "kind", KINDS, "other") + pl.enum(r, "purchase_route", ROUTES, None)
    r["ids"] = [r["id"]]
    return r, probs


def merge_dup(base, new):
    """Common merge (missing fields filled, disagreement > 5 % flagged, sources appended), plus the merged ids."""
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, set(), AGREE)
    base.pop("agree", None)  # no tiers in this library yet
    base["ids"] = sorted(set(base["ids"] + new["ids"]))

def dup_key(r):
    """Supplier + series (the id's letters after the supplier: 'chalco_dnc_125' and 'chalco_dnc125' -> 'dnc') + outer
    and bore. Two drops reading one supplier table merge; a different series of the same size stays separate."""
    sup = rec.slug(r["supplier"]).split("_")[0]
    series = re.sub(r"[^a-z]", "", r["id"].replace(sup, "", 1)) or rec.slug(r["name"])
    geo = "x".join(f"{g:g}" for g in (r.get("outer_w_mm"), r.get("bore_mm")) if g)
    return f"{sup}:{series}:{geo or rec.slug(r.get('part_number') or r['name'])}"


def alloy_group(r):
    if any(f.startswith("spotcheck:differs:alloy") for f in r["flags"]):
        return "6061/6063 (either)"  # the source states the alloy for the whole range only
    a = str(r.get("alloy") or "")
    return "6061" if "6061" in a and "6063" not in a else "6063" if "6063" in a and "6061" not in a else \
        "not stated" if not a else "other" if not re.search(r"6061|6063", a) else "6061/6063 (either)"


def compute(r):
    """Section properties, mass and stiffness from a sourced section (section.gate): maker CAD, dimensioned or traced drawing.
    Published values are kept as filed and checked against the exact section (> 10 % apart: check:* flag)."""
    c = {}
    if r.get("drawing") and (r["drawing"] or {}).get("url"):
        c["drawing_url"] = r["drawing"]["url"]  # the supplier's own drawing, linked as published
    s, why = section.gate(r)
    if s is None:
        c["geometry"] = why
        return c
    p = section.props(s)
    rho = DENSITY.get(alloy_group(r), DENSITY_DEFAULT)
    if alloy_group(r) not in DENSITY:
        r["flags"].append(f"density_assumed:{DENSITY_DEFAULT}")
    c.update({k + "_calc": v for k, v in p.items()})
    c["mass_kg_m_calc"] = round(p["area_mm2"] * rho / 1000, 3)
    c["checked"] = section.checked(s, c["mass_kg_m_calc"], r.get("mass_kg_m"))
    c["geometry"] = f"{s['basis']} by {s['by']}" + (f", checked by {s['checked_by']}" if s.get("checked_by") else "") + \
        ("" if c["checked"] else ", not checked yet")
    if s["basis"] in section.REDRAWN_BASES:
        c.update(recad_calc(r, s, c))
    c["density_g_cm3"] = rho
    for f in ("area_mm2", "mass_kg_m", "Ix_mm4", "Iy_mm4", "Wx_mm3", "Wy_mm3"):
        pub, calc = r.get(f), c.get(f + "_calc")
        if pub and calc and abs(pub - calc) > MASS_TOL * pub:
            r["flags"].append(f"check:{f}:published {pub:g} vs exact section {calc:g}")
    c["EI_x_Nm2"] = round(E_GPA * 1e9 * p["Ix_mm4"] * 1e-12, 1)
    c["EI_per_kg_m"] = round(c["EI_x_Nm2"] / c["mass_kg_m_calc"], 1)
    if r.get("price_usd_m"):
        c["usd_per_kg"] = round(r["price_usd_m"] / c["mass_kg_m_calc"], 2)
    pic = section_svg.house(r, s, c["pic_label"]) if s["basis"] in section.REDRAWN_BASES else section.svg(r, s)
    open(os.path.join(SVG, r["id"] + ".svg"), "w").write(pic)
    c["svg"] = f"svg/{r['id']}.svg"
    return c


def recad_calc(r, s, c):
    """What the re-drawn section says about itself: where it came from, its checks, and the picture's label."""
    ck, pub, ref = s.get("checks") or {}, r.get("mass_kg_m"), s.get("reference") or {}
    if pub:
        st = f"kg/m {c['mass_kg_m_calc'] / pub - 1:+.1%} vs maker's" + ("" if c["checked"] else ", unchecked")
    elif ck.get("mass_vs_reference"):
        st = f"same-die kg/m {ck['mass_vs_reference'].split(' ')[0]}, unchecked"
    else:
        st = "unchecked: maker prints no kg/m"
    ov = ck.get("overlay") or {}
    return {"recad_file": s["file"], "recad_status": st, "recad_checks": ck, "recad_reference": ref.get("id"),
            "approx": bool(s.get("approx")),   # some sizes measured off the drawing, not printed on it
            "pic_label": f"re-drawn from {s.get('maker') or r['supplier'].split(' ')[0]} drawing" + (", approximate" if s.get("approx") else ", to scale"),
            "geometry": f"re-drawn from the {s.get('maker') or 'maker'} drawing by {s['by']} ({s['file']}); {st}"
                        + (f"; overlay on the drawing: {ov['xor_beyond_tol']:.1%} off by more than {ov['tol_mm']} mm" if ov else "")}


def attach_recads(rows):
    """Re-drawn sections replace any section except the maker's own CAD; a file that cannot be used becomes a flag."""
    by_id = {i: r for r in rows for i in r["ids"]}
    for rid, (sec, probs) in recad_io.load(os.path.join(HERE, "recad")).items():
        r = by_id.get(rid)
        if r is None:
            continue
        r["flags"] += probs
        if sec and (r.get("section") or {}).get("basis") != "maker_cad":
            r["section"] = sec


def envelope_check(r):
    """Physical consistency (spot check 2026-12-15): the published kg/m must fit inside the envelope minus the bore."""
    w, h, m, b = r.get("outer_w_mm"), r.get("outer_h_mm") or r.get("outer_w_mm"), r.get("mass_kg_m"), r.get("bore_mm") or 0
    if not (w and m):
        return []
    rho = DENSITY.get(r["alloy_group"], DENSITY_DEFAULT)
    room = w * h - (math.pi * b * b / 4 if r.get("bore_shape", "round") == "round" else 0)
    area = m * 1000 / rho
    return [f"implausible:mass_kg_m:{m:g} kg/m needs {area:.0f} mm2, envelope minus bore leaves {room:.0f}"] if area > 1.02 * room else []


def sourceability(r):
    rt = r.get("purchase_route")
    if rt in ("credit_card", "both") and r.get("price_usd_m"):
        return 3
    if r.get("price_usd_m"):
        return 2
    return 1 if rt in ("rfq", "distributor") else 0


def tidy(r):
    """Reader wording only, no value changes: a series code that opens a name in capitals ("ace cylinder tube" ->
    "ACE cylinder tube", "dnc_b" -> "DNC-B"), a capital first letter, and "unstated" put into words."""
    n = r.get("name")
    if n:
        n = re.sub(r"^([a-z0-9]+(?:_[a-z0-9]+)*)(?= cylinder tube\b)", lambda m: m[1].upper().replace("_", "-"), n)
        r["name"] = n[:1].upper() + n[1:]
    if r.get("notes"):
        t = re.sub(r"\ban unstated (\w+)", r"a \1 it does not state", r["notes"])
        r["notes"] = re.sub(r"\bunstated\b", "not stated", t)


def build(check=False):
    drops = rec.load_drops([os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")], REPO)  # other agents' drops are read, never edited
    rows, problems = pl.ingest(drops, clean, dup_key, merge_dup, fill_by_id=True)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    shutil.rmtree(SVG, ignore_errors=True)
    os.makedirs(SVG, exist_ok=True)
    pl.unique_ids(rows)
    attach_recads(rows)
    for r in rows:
        tidy(r)
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        r["alloy_group"] = alloy_group(r)
        r["flags"] += envelope_check(r)
        r["calc"] = compute(r)
        r["calc"]["sourceability"] = sourceability(r)
        r["flags"] = sorted(set(r["flags"]))
    rows.sort(key=lambda r: (r["supplier"].lower(), r.get("outer_w_mm") or 0))
    searchlog.write(HERE, drops, os.path.join(HERE, "COVERAGE.md"), "closed aluminium profiles")
    meta = {"built": pl.today(), "n": len(rows), "n_suppliers": len({rec.slug(r["supplier"]).split("_")[0] for r in rows}),
            "by_alloy": {g: sum(r["alloy_group"] == g for r in rows) for g in sorted({r["alloy_group"] for r in rows})},
            "by_route": {g: sum(r["purchase_route"] == g for r in rows) for g in sorted({str(r["purchase_route"]) for r in rows})},
            "n_svg": sum(bool(r["calc"].get("svg")) for r in rows), "E_GPa": E_GPA, "density_g_cm3": DENSITY, "fx_to_usd": FX,
            "coverage": cov.summarize(drops, os.path.join(HERE, "COVERAGE.md")), "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "supplier", "name", "part_number"),
                      "Already ingested; same supplier + dimensions merge. Fill 'missing' fields.")
    expl = [dict(r, svg_markup=open(os.path.join(HERE, r["calc"]["svg"])).read()) if r["calc"].get("svg") else r for r in rows]
    pl.write(HERE, "extrusions", "profiles", rows, meta, reg, expl, lib="extrusions", detail=("progress", "notes", "field_src", "images", "work_notes", "drops", "filled_by"))
    return pl.report(f"{len(rows)} profiles from {len(drops)} drops, {meta['n_suppliers']} suppliers; alloy {meta['by_alloy']}; "
                     f"route {meta['by_route']}; {meta['n_svg']} exact sections drawn; "
                     f"{sum(any(f.startswith(('implausible', 'check:', 'geometry:')) for f in r['flags']) for r in rows)} "
                     "with implausible/check/geometry flags", problems, check)


if __name__ == "__main__":
    pl.main(build)

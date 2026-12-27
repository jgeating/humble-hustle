#!/usr/bin/env python3
"""Merge the flying-machine drops into data/ and the explorer page (public since 2026-12-27, owner).

    python3 libraries/flying/build_flying.py [--check]
"""
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import flag_text, records as rec, pipeline as pl  # noqa: E402

REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
FX = {"USD": 1.0, "CNY": 1 / 7.2, "EUR": 1.08, "GBP": 1.27, "JPY": 1 / 150}
CATEGORIES = {"manned", "large_uav", "bird", "small", "insect"}
KINDS = {"ornithopter", "hang_glider", "paraglider", "powered_hang_glider", "paramotor", "ultralight", "gyroplane", "multirotor", "jet_suit", "human_powered", "other"}
DRIVES = {"none", "jet", "human", "engine", "electric", "rubber", "pneumatic", "other"}
FLIGHT = {"sustained", "assisted", "hop", "not_flown", "claimed", "unknown"}
STATUS = {"one_off", "for_sale", "open_design", "discontinued", "research", "in_development", "unknown"}
NUM_FIELDS = ["year", "span_mm", "length_mm", "wing_area_m2", "n_wings", "mass_kg", "empty_mass_kg", "payload_kg", "flap_hz",
              "flap_angle_deg", "power_W", "speed_mps", "endurance_s", "distance_m", "price_usd",
              "seats", "height_mm", "n_rotors", "rotor_diameter_mm", "max_takeoff_kg", "battery_Wh", "fuel_l", "thrust_N", "speed_max_mps",
              "stall_mps", "glide_ratio", "sink_mps", "range_m"]
TEXT_FIELDS = ["kind", "licence", "family", "country", "drive", "flight", "launch", "status", "mechanism", "wing", "control", "videos", "price_route",
               "price_date", "price_orig", "price_currency_orig", "notes", "work_notes"]
PLAUSIBLE = {"year": (1480, 2027), "span_mm": (10, 40000), "length_mm": (5, 20000), "wing_area_m2": (1e-5, 120), "n_wings": (2, 16),
             "mass_kg": (3e-5, 1500), "empty_mass_kg": (3e-5, 1200), "payload_kg": (1e-5, 300), "flap_hz": (0.1, 500),
             "flap_angle_deg": (5, 200), "power_W": (0.001, 800000), "speed_mps": (0.05, 90), "seats": (1, 1), "height_mm": (100, 9000), "n_rotors": (1, 36), "rotor_diameter_mm": (100, 9000), "max_takeoff_kg": (20, 1200),
             "battery_Wh": (100, 80000), "fuel_l": (0.5, 150), "thrust_N": (50, 12000), "speed_max_mps": (3, 130), "stall_mps": (3, 30), "glide_ratio": (1, 60),
             "sink_mps": (0.2, 5), "range_m": (100, 1500000), "endurance_s": (0.1, 40000),
             "distance_m": (0.5, 300000), "price_usd": (5, 1000000)}
KEY_FIELDS = ("span_mm", "mass_kg", "flap_hz", "empty_mass_kg", "max_takeoff_kg")
flag_text.FIELD.update({"span_mm": "wingspan", "length_mm": "length", "wing_area_m2": "wing area", "n_wings": "number of wings", "mass_kg": "flying mass",
                       "empty_mass_kg": "empty mass", "payload_kg": "payload", "flap_hz": "flapping rate", "flap_angle_deg": "flapping angle",
                       "power_W": "power", "speed_mps": "flight speed", "endurance_s": "longest flight", "distance_m": "distance", "year": "year",
                       "kind": "kind", "seats": "seats", "height_mm": "height", "n_rotors": "number of rotors", "rotor_diameter_mm": "rotor diameter", "max_takeoff_kg": "maximum take-off mass",
                       "battery_Wh": "battery", "fuel_l": "fuel", "thrust_N": "thrust", "speed_max_mps": "top speed", "stall_mps": "stall speed", "glide_ratio": "glide ratio",
                       "sink_mps": "sink rate", "range_m": "range", "licence": "licence",
                       "flight": "whether it flew", "images": "picture", "category": "size class", "drive": "drive", "country": "country"})
NOTE_BAD = re.compile(r"\b(?:[a-z]+_)+[A-Za-z]+\b|left empty|picture found|not read\b")   # notes are read by a person


def clean(raw, drop):
    r, probs = pl.clean_base(raw, drop, NUM_FIELDS, ["vendor", "name"], ("vendor", "name"), FX, ("price_usd", None))
    if r is None:
        return None, probs
    for f, ok, dflt in (("kind", KINDS, "ornithopter"), ("category", CATEGORIES, "bird" if (r.get("kind") or "ornithopter") == "ornithopter" else "manned"), ("drive", DRIVES, "other"), ("flight", FLIGHT, "unknown"), ("status", STATUS, "unknown")):
        probs += pl.enum(r, f, ok, dflt)
    return r, probs


def dup_key(r):
    v = rec.slug(r["vendor"]).split("_")[0]
    return v + ":" + rec.slug(re.sub(r"\(.*?\)", " ", r["name"])).replace(v, "").replace("_", "")


def derive(r):
    d, g = {}, r.get
    m = g("mass_kg") or g("max_takeoff_kg")
    if m and g("wing_area_m2"):
        d["wing_loading_Nm2"] = round(m * 9.81 / r["wing_area_m2"], 2)
    if g("span_mm") and g("wing_area_m2") and (g("n_wings") or 2) == 2:
        d["aspect_ratio"] = round((r["span_mm"] / 1000) ** 2 / r["wing_area_m2"], 2)
    if g("power_W") and m:
        d["power_per_kg"] = round(r["power_W"] / m, 2)
    if m and g("n_rotors") and g("rotor_diameter_mm") and g("kind") == "multirotor":
        d["disk_loading_Nm2"] = round(m * 9.81 / (r["n_rotors"] * math.pi / 4 * (r["rotor_diameter_mm"] / 1000) ** 2), 1)
    if g("flap_hz") and g("flap_angle_deg") and g("speed_mps") and g("span_mm"):
        d["strouhal"] = round(r["flap_hz"] * r["span_mm"] / 1000 * math.sin(math.radians(r["flap_angle_deg"] / 2)) / r["speed_mps"], 3)
    d["n_fields"] = sum(g(f) is not None for f in NUM_FIELDS)
    return d


def build(check=False):
    drops = rec.load_drops([os.path.join(HERE, "drops", a, "*.json") for a in ("claude", "gemini", "chatgpt")], REPO)
    rows, problems = pl.ingest(drops, clean, dup_key, lambda b, n: rec.merge(b, n, NUM_FIELDS, TEXT_FIELDS, {"price_usd"}, 0.05))
    pl.unique_ids(rows)
    problems += pl.spotcheck(rows, os.path.join(HERE, "reviews"))
    for r in rows:
        r["flags"] += rec.implausible(r, PLAUSIBLE)
        pl.cited_but_null(r)
        r["derived"], r["tier"] = derive(r), rec.tier(r, KEY_FIELDS)
        r["agree"], r["flags"] = sorted(r.get("agree", [])), sorted(set(r["flags"]))
        s = (r.get("span_mm") or 0) / 1000
        want = "large_uav" if s >= 2 else "bird" if s >= 0.5 else "small" if s >= 0.1 else "insect"
        if r["kind"] != "ornithopter" and r["category"] != "manned":
            problems.append(f"{r['id']}: a {r['kind']} is filed as {r['category']}, should be manned")
        if s and r["category"] not in ("manned", want):
            problems.append(f"{r['id']}: {s} m span is filed as {r['category']}, should be {want}")
        if m := NOTE_BAD.search(r.get("notes") or ""):
            problems.append(f"{r['id']}: note shows a field name or a filing remark: {m.group(0)!r}")
    rows.sort(key=lambda r: -(r.get("span_mm") or 0))   # largest first
    meta = {"built": pl.today(), "n": len(rows), "n_vendors": len({r["vendor"] for r in rows}),
            "by_kind": {k: sum(r["kind"] == k for r in rows) for k in sorted(KINDS)}, "by_category": {c: sum(r["category"] == c for r in rows) for c in sorted(CATEGORIES)}, "fx_to_usd": FX, "drops": pl.drops_meta(drops)}
    reg = pl.registry(rows, NUM_FIELDS, ("id", "vendor", "name", "kind", "category"), "Already ingested. Same builder + name merges; fill the 'missing' fields.")
    pl.write(HERE, "flying", "flying", rows, meta, reg)
    return pl.report(f"{len(rows)} flying devices from {len(drops)} drops; {meta['by_kind']}; "
                     f"{sum(bool(r.get('photos')) for r in rows)} pictured", problems, check)


if __name__ == "__main__":
    pl.main(build)

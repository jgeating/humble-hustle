#!/usr/bin/env python3
"""Merge actuator drops into one checked base, derive the figures of merit, link to motors.

    python3 build_actuators.py            # merge drops/**/*.json -> data/actuators.json + report
    python3 build_actuators.py --check    # exit 1 on any schema error

Inputs: every drop under libraries/actuators/drops/claude/ (Claude sweeps, Codex), gemini/ and libraries/actuators/drops/chatgpt/, and Dot's, format in SCHEMA.md.
Motors: the Gemini motor base v3.1 (482 rows), read as-is, labelled T5 (not re-verified).
Derived numbers only; nothing here invents a measured value.
"""
import argparse
import json
import math
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # libraries/, for common/
from common import levels, curves, records as rec, searchlog, progress, privacy, files, renown, pipeline as pl  # noqa: E402  (shared with the arms library)
from common.records import slug, num  # noqa: E402,F401
from common.countries import codes  # noqa: E402
import lineage  # noqa: E402
import links  # noqa: E402
import estimate  # noqa: E402
import merit  # noqa: E402  (Km, inertia, figures of merit, owner 2026-12-25)
import km_methods  # noqa: E402  (how many ways lead to Km, owner 2026-12-26)
import coverage  # noqa: E402
import motors as motorlib  # noqa: E402
import explorer_data  # noqa: E402
import gear_class  # noqa: E402
import direct  # noqa: E402  (1:1 -> motors, owner 2026-12-18)
import motor_dims  # noqa: E402  (frameless dimensions, drawings, CAD)
import drive_meta  # noqa: E402
import supply_risk  # noqa: E402  (country of manufacture, supply chain risk, owner 2026-12-28)
import robot_fit  # noqa: E402  (does it fit a dexterous robot, owner 2027-01-01)
import field_weakening  # noqa: E402  (can the built-in driver do it, owner 2026-12-25)

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))  # libraries/<lib> -> repository root
DROPS = os.path.join(HERE, "drops", "claude")  # Claude's own drops
# Every place a contributor may leave drops: Claude's own folder, the other agents' workspaces (pushed by
# the overnight runner / Antigravity), and Dot's local hand-off folder (present only on the owner's Mac).
DROP_GLOBS = [os.path.join(DROPS, "**", "*.json"),
              os.path.join(HERE, "drops", "chatgpt", "*.json"),
              os.path.join(HERE, "drops", "gemini", "*.json"),
              os.path.expanduser("~/Documents/ChatGPT/MotorResearch/from-dot/actuators/*.json")]
TO_DOT = os.path.expanduser("~/Documents/ChatGPT/MotorResearch/to-dot")
OUT = os.path.join(HERE, "data")
EXPLORER = os.path.join(HERE, "..", "explorer")  # the page fetches its data from here
MOTORS_SRC = os.path.join(HERE, "drops", "motors.json")
CNY_PER_USD = 7.2
GEARS = {"planetary", "cycloid", "strain_wave", "direct", "spur", "other"}
# every quantitative field in SCHEMA.md "Full quantitative field list" (owner 2026-11-26: completeness)
NUM_FIELDS = ["ratio", "voltage_V", "voltage_min_V", "voltage_max_V", "OD_mm", "L_mm", "width_mm", "height_mm",
              "bore_mm", "mass_g", "T_rated_Nm", "T_peak_Nm", "T_max_Nm", "T_peak_duration_s", "T_stall_Nm", "T_backdrive_Nm",
              "speed_rated_rpm", "speed_noload_rpm", "speed_max_rpm", "efficiency_pct", "backlash_arcmin",
              "stiffness_Nm_per_arcmin", "J_out_kgm2", "J_rotor_kgm2", "load_axial_N", "load_radial_N", "load_moment_Nm",
              "I_rated_A", "I_peak_A", "Kt_out_NmA", "Kt_motor_NmA", "Kv_rpm_per_V", "R_ohm", "L_mH", "pole_pairs",
              "power_rated_W", "power_peak_W", "encoder_motor_bits", "encoder_out_bits", "control_rate_kHz",
              "temp_max_C", "temp_ambient_max_C", "noise_dB", "price_usd", "moq", "lead_time_wk", "warranty_months"]
TEXT_FIELDS = ["integration", "ts_curve", "prop_test", "I_basis", "comm", "ip_rating", "brake", "hollow", "Kt_basis", "R_basis", "vendor_local", "country",
               "price_route", "price_date", "price_orig", "price_currency_orig", "buy", "qty", "notes"]
# plausible ranges: a value outside is flagged "implausible:<field>" for review, never changed (unit slips)
PLAUSIBLE = {"R_ohm": (0.005, 60), "L_mH": (0.001, 100), "Kv_rpm_per_V": (0.05, 2000), "J_out_kgm2": (1e-7, 5),
             "J_rotor_kgm2": (1e-8, 0.1), "mass_g": (20, 40000), "OD_mm": (15, 400), "T_peak_Nm": (0.05, 5000),
             "efficiency_pct": (20, 100), "backlash_arcmin": (0, 300), "I_peak_A": (0.1, 500), "voltage_V": (3, 600),
             "speed_noload_rpm": (1, 20000), "pole_pairs": (1, 60), "temp_max_C": (40, 220), "price_usd": (5, 50000)}
COMMERCIAL = {"price_usd", "lead_time_wk", "moq", "warranty_months"}
AGREE = 0.05  # two drops agree on a number within 5 %

# Optional reference design drawn on the charts (your own target, say), never committed: a JSON file
# {"actuator": {...record fields...}, "motor": {...}} at ACTUATOR_REFERENCE_JSON or ./reference.local.json.
# Absent -> no reference point. Label it as a target in its "status"; it is never validated here.
OWN_WORK = re.compile(os.environ.get("OWN_WORK_VENDORS", r"^$a"))  # vendor names of your own designs, kept out of the library
REF_PATH = os.environ.get("ACTUATOR_REFERENCE_JSON", os.path.join(HERE, "reference.local.json"))


def load_reference():
    try:
        with open(REF_PATH, encoding="utf-8") as f:
            ref = json.load(f)
    except FileNotFoundError:
        return None, None
    return ref.get("actuator"), ref.get("motor")


REFERENCE, REFERENCE_MOTOR = load_reference()


def load_drops():
    return rec.load_drops(DROP_GLOBS, REPO)


def clean(rec_in, drop):
    """Normalise one record; return (record, problems)."""
    probs = []
    r = dict(rec_in)
    for f in NUM_FIELDS:
        if f in r:
            r[f] = num(r[f])
    if not r.get("name") or not r.get("vendor"):
        return None, ["missing name or vendor"]
    r["id"] = slug(r.get("id") or f"{r['vendor']}_{r['name']}")
    stated = bool(r.get("gear"))
    g = (r.get("gear") or "other").lower().replace("-", "_").replace(" ", "_")
    g = {"harmonic": "strain_wave", "strainwave": "strain_wave", "qdd": "planetary",
         "direct_drive": "direct", "dd": "direct"}.get(g, g)
    if g not in GEARS:
        probs.append(f"gear '{g}' -> other")
        g = "other"
    r["gear"] = g if stated else None   # a drop that only fills other fields says nothing about the gear (2026-12-25)
    if r.get("price_usd") is None and num(r.get("price_orig")) and (r.get("price_currency_orig") or "").upper() in ("CNY", "RMB"):
        r["price_usd"] = round(num(r["price_orig"]) / CNY_PER_USD, 2)
        r.setdefault("flags", []).append("price_converted_cny")
    srcs = r.get("sources") or []
    if not srcs:
        probs.append("no sources")
    r["sources"] = [s if isinstance(s, dict) else {"url": str(s)} for s in srcs]
    for s in r["sources"]:
        s.setdefault("drop", drop)
    r.setdefault("flags", [])
    r["drops"] = [drop]
    return r, probs


def sourceability(r):
    buy = (r.get("buy") or "").lower()
    if buy == "discontinued":
        return 0
    if buy == "cc_direct" and r.get("price_usd"):
        return 3
    if r.get("price_usd") and buy in ("cn_only", "cc_direct", ""):
        return 2
    if buy == "rfq" or r.get("price_route") == "rfq":
        return 1
    return 2 if r.get("price_usd") else 1 if buy else 0


# Owner 2026-12-04 (HFB-0267): rank by the repeatable start-stop peak; a one-off instantaneous maximum belongs in
# T_max_Nm. A row whose flags say T_peak_Nm holds the instantaneous maximum is kept but left out of peak rankings.
INSTANT_PEAK = re.compile(r"^T_peak_is_(instant|'maximum_instantaneous')", re.I)


def derive(r):
    d = {}
    m, tp, tr, p, n = (r.get(k) for k in ("mass_g", "T_peak_Nm", "T_rated_Nm", "price_usd", "ratio"))
    if tp and any(INSTANT_PEAK.match(str(f)) for f in r.get("flags", [])):
        r["flags"] = sorted(set(r["flags"] + ["peak_is_instantaneous: not ranked (HFB-0267)"]))
        tp = None
    tmax = r.get("T_max_Nm")
    if tmax and r.get("T_peak_Nm") and tmax < r["T_peak_Nm"]:
        r["flags"] = sorted(set(r["flags"] + ["conflict:T_max_Nm_below_T_peak_Nm"]))
    if m and tp:
        d["Tpk_per_kg"] = round(tp / (m / 1000), 2)
    if m and tr:
        d["Trated_per_kg"] = round(tr / (m / 1000), 2)
    if p and tp:
        d["usd_per_Nm"] = round(p / tp, 2)
    if tp and n:
        d["T_motor_side_Nm"] = round(tp / n, 3)
    kt, R = r.get("Kt_out_NmA"), r.get("R_ohm")
    ktm, I = r.get("Kt_motor_NmA"), r.get("I_rated_A")
    # side check: output Kt must be about ratio x motor Kt, and about rated torque / rated current
    if kt and n and n > 1.5 and ((ktm and abs(kt - ktm) <= 0.1 * ktm) or (tr and I and kt < 0.4 * tr / I)):
        r["flags"] = sorted(set(r["flags"] + ["Kt_out_looks_motor_side: not used for Km_out"]))
        kt = None
    kb, rb = (r.get("Kt_basis") or "unknown"), (r.get("R_basis") or "unknown")
    if any(f.startswith(("conflict:Kt_basis", "conflict:R_basis")) for f in r["flags"]):
        kb = "unknown"  # R-1211-1: two sources state different bases; Km would move by sqrt(2), so none is shown
        if kt and R:
            r["flags"] = sorted(set(r["flags"] + ["basis_conflict: Km_out withheld until a maker sheet settles it"]))
    # Only a stated current basis gives Km (2026-12-14 review: "out_unknown_current_basis" and
    # "output_unverified" start with "out" and were silently treated as A peak).
    if kt and R and rb in ("LL", "phase") and kb in ("out_Arms", "out_Apk") and not merit.doubted(r):
        # Kt per A rms with R line-line in star: P = 1.5 R_LL I_rms^2 ... keep it simple and stated:
        # Km_out = Kt / sqrt(k R_LL), k = 1.5 for A_rms, 0.75 for A_pk (sinusoidal, star, R line-line).
        R_ll = R if rb == "LL" else 2 * R
        k = 1.5 if kb == "out_Arms" else 0.75
        km = kt / math.sqrt(k * R_ll)
        d["Km_out"] = round(km, 4)
        if n:
            d["Km_motor_side"] = round(km / n, 4)
        if tr:
            d["W_at_rated"] = round((tr / km) ** 2, 1)
    if n and n > 1:
        merit.attach_actuator(r, d)   # Km, inertia at the output, figures of merit (2026-12-25)
    elif not n:
        merit.at_unknown_ratio(r, d)
        merit.attach_actuator(r, d)   # the maker's inertia at the joint and its standstill tests need no ratio (2026-12-30)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS) + len(r.get("specs_extra") or [])
    d["n_curves"] = curves.count(r) or None
    d["sourceability"] = sourceability(r)
    gear_class.attach(r, d)  # planetary 1 / 2+ stage, strain-wave, ... (owner 2026-12-16)
    od = r.get("OD_mm")  # unknown OD (box-shaped servos, missing drawings) does not exclude a row
    d["in_focus"] = (od is None or 40 <= od <= 130) and (tp is None or 1 <= tp <= 200)
    return d


def merge(base, new):
    """Fold a duplicate record into base (common/records.merge); Kt and R bases conflict when both stated."""
    if base.get("gear") in (None, "other") and new.get("gear") not in (None, "other") and "gear" not in (base.get("supersedes") or {}):
        base["gear"] = new["gear"]   # "other" says nothing, so a named gear wins whichever drop came first
    rec.merge(base, new, NUM_FIELDS, TEXT_FIELDS, COMMERCIAL, AGREE, basis_fields=("Kt_basis", "R_basis"))


def tier(r):
    """T4 when a drop citing a different website agrees on peak torque or mass; else T5 (protocol TIERS.md)."""
    return rec.tier(r, ("T_peak_Nm", "mass_g"))


DROP_WORDS = r"(joint_motor|micromotor|motor|actuator|joint|module|cycloidal_hollow|cross_roller|hollow|ultra_thin)"


def dup_key(r):
    """Vendor + model core. Strips (notes), CJK text, descriptor words, vendor prefixes (RS, DM-J), -2EC."""
    v = slug(r["vendor"]).split("_")[0]
    n = re.sub(r"\(.*?\)|[\u3000-\u9fff]+", " ", r["name"])
    n = slug(n).replace(v, "")
    n = re.sub(DROP_WORDS, "", n)
    n = re.sub(r"^_*rs_?(?=\d)", "", n)               # RobStride "RS05" == "RobStride 05"
    n = re.sub(r"\bdm_?j?_?(?=\d)", "dm", n)          # DAMIAO "DM-J4340" == "DM4340"
    n = re.sub(r"_?(2ec|v1_\d)(?=_|$)", "", n)
    n = re.sub(r"_?(kv\d+|v\d(_\d)?)$", "", n.strip("_"))
    return v + ":" + n.replace("_", "")


def motors_compact():
    """Motor base rows in the actuator record shape (motors.py), with links, derived values and estimates."""
    ms = [r for r in motorlib.compact(MOTORS_SRC) if not OWN_WORK.search(r.get("vendor") or "")]
    for r in ms:
        r["derived"] = motorlib.derive(r)
        links.attach_links(r)
    return ms


def link_motors(acts, motors):
    ids = {m["id"] for m in motors}
    for r in acts:
        ref = r.get("motor_ref") or {}
        mid = ref.get("motor_id")
        if mid and mid not in ids:
            r["flags"].append(f"motor_ref_unknown:{mid}")
            ref["motor_id"] = None
        r["motor_ref"] = ref or {"motor_id": None, "how": "none"}


def write_registry(acts):
    """Compact list of what is already in the base, so contributors skip it and fill gaps instead."""
    keys = NUM_FIELDS
    reg = {"built": __import__("datetime").date.today().isoformat(), "n": len(acts),
           "note": "Already ingested. Fill every 'missing' field the maker publishes (completeness counts), add cheaper buying routes and conflicts; same vendor + name so the row merges.",
           "records": [{"id": r["id"], "vendor": r["vendor"], "name": r["name"], "gear": r["gear"],
                        "price_usd": r.get("price_usd"), "sources": [x.get("url") for x in r["sources"][:4]],
                        "missing": [k for k in keys if r.get(k) is None]}
                       for r in acts]}
    json.dump(reg, open(os.path.join(OUT, "registry.json"), "w"), ensure_ascii=False, indent=0)
    if os.path.isdir(TO_DOT):
        json.dump(reg, open(os.path.join(TO_DOT, "actuator_registry_latest.json"), "w"), ensure_ascii=False, indent=0)


def build(check=False):
    drops = load_drops()
    curves.settle(drops)   # torque-speed curves carry their own page (owner 2026-12-26)
    acts, problems, by_key = [], [], {}
    for d in drops:
        if "error" in d:
            problems.append(f"{d['path']}: {d['error']}")
            continue
        for rec_in in d.get("records", []):
            r, pr = clean(rec_in, d["drop"])
            problems += [f"{d['path']}: {(rec_in.get('name') or '?')}: {x}" for x in pr]
            if r is None:
                continue
            k = dup_key(r)
            if k in by_key:
                merge(by_key[k], r)
            else:
                by_key[k] = r
                acts.append(r)
    seen = set()
    for r in acts:  # with-driver and bare SKUs can share a vendor id; keep both, distinct
        if r["id"] in seen:
            r["id"] = slug(f"{r['vendor']}_{r['name']}")
        if r["id"] in seen:   # the same maker and model twice: one record
            merge(next(x for x in acts if x["id"] == r["id"]), r)
            r["id"] = None
        seen.add(r["id"])
    same = json.load(open(os.path.join(HERE, "same_product.json"), encoding="utf-8"))
    by_id = {r["id"]: r for r in acts if r["id"]}
    for dbl, keep in same["same"].items():   # two spellings of one product
        if dbl in by_id and keep in by_id:
            merge(by_id[keep], by_id[dbl])
            by_id[dbl]["id"] = None
    acts = [r for r in acts if r["id"] and r["id"] not in same["not_an_actuator"]]
    for r in acts:
        r["gear"] = r.get("gear") or "other"
        if r["gear"] == "direct" and not direct.is_direct(r):
            r["gear"] = "other"   # a ratio above 1:1 is geared, whatever the label says
    motors = motors_compact()
    for r in acts + motors:
        merit.default_basis(r)   # an unstated resistance is line to line (owner 2026-12-26)
    base_fill = direct.fill_base(motors, drops)   # corrections and fills for the motor base (2026-12-24)
    for m in motors:
        merit.attach_motor(m)
    direct.tq_notes(motors)
    acts, d11 = direct.split(acts)  # a motor is 1:1, an actuator is > 1:1 (owner 2026-12-18)
    link_motors(acts, motors)
    for r in acts:
        r["flags"] = sorted(set(r["flags"] + rec.implausible(r, PLAUSIBLE)))
        r["derived"] = derive(r)
        drive_meta.attach(r)  # efficiency / backdrive up from specs_extra, with their conditions (owner 2026-12-16)
        r["tier"] = tier(r)
        r["agree"] = sorted(r.get("agree", []))
    acts.sort(key=lambda r: (r["vendor"].lower(), r.get("T_peak_Nm") or 0))
    links.attach(acts)  # product page, maker shop vs distributors, driver flag
    fits = robot_fit.attach(acts)  # the filter the page opens with (owner 2027-01-01)
    field_weakening.attach(acts)  # can the built-in driver do it (owner 2026-12-25)
    for r in acts:
        km_methods.attach(r, r["derived"].get("Km_out"))   # how many ways to Km, and do they agree (owner 2026-12-26)
    est = estimate.attach(acts)  # estimated Km etc., kept apart in r['est']
    for r in acts:
        merit.drop_bad_estimates(r)
    json.dump([{"id": r["id"], "images": r["images"]} for r in d11 if r.get("images")],   # photos.py: 1:1 records leave actuators.json
              open(os.path.join(OUT, "motor_images.json"), "w"), ensure_ascii=False, indent=0)
    pl.attach_photos(HERE, acts + d11)  # larger and more product photos (owner 2026-12-16; common/tools/photos.py)
    # field-by-field comparisons began on 2026-12-24; earlier spot checks let wrong values through, so they do not count here
    compared = levels.reviewed_ids(os.path.join(HERE, "reviews"), since="20261224")
    for r in acts + d11 + motors:
        if levels.checked(r, compared) and r["id"] in compared:
            r["compared"] = True
    progress.attach("actuators", acts)  # per-record progress chain and blockers (owner 2026-12-16)
    for r in d11:
        r["flags"] = sorted(set(r["flags"] + rec.implausible(r, PLAUSIBLE)))
        r["derived"] = derive(r)
        r["tier"] = tier(r)
        r["agree"] = sorted(r.get("agree", []))
    links.attach(d11)
    moved, dup = direct.as_motors(d11, motors, dup_key)
    base, motors = motors, motors + moved
    motor_dims.correct(motors)
    dims, dp = motor_dims.attach(motors)   # frameless dimensions, drawings, CAD links (owner 2026-12-23)
    problems += dp
    progress.attach("motors", base)
    for m in motors:
        merit.attach_motor(m)
    for m in motors:
        if km_methods.settle(m):
            merit.attach_motor(m)
        km_methods.attach(m, m.get("Km"))
        km_methods.check_mark(m)
    motor_est = motorlib.attach_estimates(motors)
    progress.attach("motors", moved, direct.merged_ledger(files.load("motors"), files.load("actuators")))   # after the CAD links are on
    n_thumb = direct.retag_thumbs(os.path.join(EXPLORER, "thumbs.json"),
                                  {**{r["id"]: m["id"] for r, m in zip([x for x in d11 if x["id"] not in dup], moved)}, **dict.fromkeys(dup)})
    lin = lineage.attach(acts, drops)
    for r in acts:  # one country style for readers, as the motors: ISO codes ("Poland" -> "PL")
        for k in ("made_in", "country"):
            if r.get(k):
                r[k] = codes(r[k])
        if (r.get("maker") or {}).get("hq"):
            r["maker"]["hq"] = codes(r["maker"]["hq"])
    risk = supply_risk.attach(acts, motors)   # country of manufacture as codes, and the supply chain risk (owner 2026-12-28)
    cands = lineage.candidates(acts)
    json.dump(cands, open(os.path.join(OUT, "clone_candidates.json"), "w"), indent=1)
    searchlog.write(HERE, drops, coverage.COVERAGE_MD, "actuators")
    meta = {"built": __import__("datetime").date.today().isoformat(), "n_actuators": len(acts),
            "n_vendors": len({r["vendor"] for r in acts}), "n_motors": len(motors),
            "split": {"rule": "motor = gear ratio 1:1; actuator = gear ratio > 1 (owner 2026-12-18)", "moved_to_motors": len(moved),
                      "already_in_motor_base": dup, "thumbs_moved": n_thumb},
            "risk": risk, "fits": fits, "lineage": lin, "clone_candidates": cands, "estimates": est, "motor_estimates": motor_est, "motor_dims": dims,
            "km_methods": km_methods.summary(acts, lambda r: r["derived"].get("Km_out")), "km_methods_motors": km_methods.summary(motors, lambda m: m.get("Km")), "coverage": coverage.summarize(drops),
            "drops": [{"drop": d.get("drop"), "kind": d.get("kind", "records"), "path": d["path"],
                       "n": len(d.get("records", [])) or len(d.get("links", [])) + len(d.get("vendors", [])),
                       "author": d.get("author"), "date": d.get("date"),
                       "blocked": d.get("blocked", []), "leads": d.get("leads", [])} for d in drops],
            "progress": progress.summary(acts), "progress_motors": progress.summary(motors), "reference": REFERENCE, "reference_motor": REFERENCE_MOTOR, "cny_per_usd": CNY_PER_USD,
            "motor_source": "Most motors have a single source; a record says so when two independent sources agree."}
    os.makedirs(OUT, exist_ok=True)
    meta["companies"], meta["companies_motors"] = renown.stamp("actuators", acts), renown.stamp("motors", motors)   # best known makers first
    privacy.check(acts, "actuators")   # no email that names a person (public repo)
    json.dump({"meta": meta, "actuators": acts}, open(os.path.join(OUT, "actuators.json"), "w"),
              ensure_ascii=False, indent=0)
    json.dump(motors, open(os.path.join(OUT, "motors_compact.json"), "w"), ensure_ascii=False, separators=(",", ":"))
    explorer_data.write(EXPLORER, meta, acts)  # slim copy + detail shards fetched on demand
    explorer_data.write_motors(EXPLORER, os.path.join(EXPLORER, "meta.json"), motors)  # both pages read motors.json + shards
    explorer_data.split_thumbs(EXPLORER)  # the motor page's own thumbnails
    write_registry(acts)
    print(f"{len(acts)} actuators from {len(drops)} drops, {meta['n_vendors']} vendors; "
          f"{sum(r['tier'] == 'T4' for r in acts)} corroborated (T4); {len(motors)} motors; "
          f"lineage {lin}; {len(cands)} clone candidates; motor base: {base_fill[0]} motors, {base_fill[1]} values corrected, {base_fill[2]} filled")
    for p in problems[:40]:
        print("  !", p)
    return 1 if (check and problems) else 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    sys.exit(build(ap.parse_args().check))

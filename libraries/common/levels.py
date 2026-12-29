"""Record levels and the checked mark, the same for every page and the dashboard.

Owner, 2026-12-15: "records with a minimum set of plottable fields beat raw count. Fill gaps before adding
products." Each library names what a record needs to plot (L1) and to be complete for its job (L2). Price is its
own category everywhere and never part of a level, so a missing price never blocks other work.

    level(lib, r, thumbs=())  -> 0, 1 or 2
    missing(lib, r, thumbs)   -> labels of what keeps r from the next level
    checked(r, reviewed)      -> True when a second source, a reviewer or a section check confirmed it
    stamp(lib, rows, reviews_dir, thumbs) writes r["level"], r["missing"], r["checked"] for the explorers

"Plots show everything; unchecked points marked red, never hidden": the explorers draw every record that has the
two plotted numbers, and ring the unchecked ones in red.
"""
from __future__ import annotations

import glob
import json
import os


def _get(r, path):
    v = r
    for k in path.split("."):
        v = v.get(k) if isinstance(v, dict) else None
    return v


def _has(v):
    return v not in (None, "", [], {})


def _f(path):
    return lambda r, th: _has(_get(r, path))


def _image(r, th):
    return _has(r.get("images")) or r.get("id") in th


# lib -> {"L1": [(label, test)], "L2": [(label, test)], "price": field}
LEVELS = {
    "extrusions": {  # cross section is core; wall thickness dropped (owner 2026-12-15)
        "L1": [("outer size", _f("outer_w_mm")),
               ("section image", lambda r, th: _has(r.get("drawing")) or _has(r.get("images")))],
        "L2": [("vector section", _f("calc.svg"))],   # maker CAD, else traced from the datasheet: area, kg/m, stiffness
        "price": "price_usd_m"},
    "fans": {        # plot max airflow vs frame size, coloured by noise
        "L1": [("frame size", _f("size_mm")), ("voltage", _f("voltage_V")), ("noise", lambda r, th: _has(r.get("noise_dBA")) or _has(r.get("noise_LwA_dB"))),  # sound pressure or sound power
               ("max airflow", _f("airflow_max_m3h"))],
        "L2": [("P-Q curve", lambda r, th: len(r.get("pq_curve") or []) >= 3)],
        "price": "price_usd"},
    "arms": {        # grab everything; must-haves reach, payload, image
        "L1": [("reach", _f("reach_mm")), ("payload", _f("payload_kg")), ("image", _image)],
        "L2": [("repeatability", _f("repeatability_mm")), ("mass", _f("mass_kg")), ("axes", _f("dof"))],
        "price": "price_usd"},
    "gearboxes": {   # efficiency vs ratio, peak torque vs diameter, backdrive vs forward
        "L1": [("ratio", _f("ratio")), ("diameter", lambda r, th: _has(r.get("OD_mm")) or _has(r.get("width_mm"))),
               ("torque", lambda r, th: _has(r.get("T_peak_Nm")) or _has(r.get("T_rated_Nm"))),
               ("efficiency", _f("efficiency_pct"))],
        "L2": [("peak torque", _f("T_peak_Nm")), ("mass", _f("mass_kg")), ("length", _f("L_mm")),
               ("backlash", lambda r, th: _has(r.get("backlash_arcmin")) or _has(r.get("lost_motion_arcmin")))],
        "price": "price_usd"},
    "linear_transmissions": {  # ballscrews & planetary roller screws (leadscrews >60% eff only)
        "L1": [("screw dia", _f("screw_d_mm")), ("lead", _f("lead_mm")),
               ("nut OD", _f("nut_od_mm")), ("load rating", lambda r, th: _has(r.get("Ca_kN")) or _has(r.get("F_rated_kN")))],
        "L2": [("static load", _f("C0a_kN")), ("efficiency", _f("efficiency_pct")),
               ("nut length", _f("nut_L_mm")), ("nut mass", _f("mass_nut_kg"))],
        "price": "price_usd"},
    "actuators": {   # later (owner 2026-12-15); provisional
        "L1": [("mass", _f("mass_g")), ("torque", lambda r, th: _has(r.get("T_peak_Nm")) or _has(r.get("T_rated_Nm"))),
               ("ratio", _f("ratio"))],
        "L2": [("diameter", _f("OD_mm")), ("rated torque", _f("T_rated_Nm")), ("peak torque", _f("T_peak_Nm")),
               ("image", _image)],
        "price": "price_usd"},
    "motors": {      # gear ratio 1:1 (owner 2026-12-18); Km is the figure of merit
        "L1": [("diameter", _f("OD_mm")), ("torque", lambda r, th: _has(r.get("T_peak_Nm")) or _has(r.get("T_rated_Nm"))),
               ("mass", _f("mass_g"))],
        "L2": [("Km", lambda r, th: _has(r.get("Km"))), ("length", _f("L_mm")), ("image", _image)],
        "price": "price_usd"},
    "grippers": {    # started 2026-12-17
        "L1": [("stroke or joints", lambda r, th: _has(r.get("stroke_mm")) or _has(r.get("dof"))), ("grip force", _f("grip_force_N")), ("image", _image)],
        "L2": [("mass", _f("mass_kg")), ("closing time", _f("closing_time_s")), ("payload", _f("payload_kg"))],
        "price": "price_usd"},
    "robots": {      # started 2026-12-22
        "L1": [("image", _image), ("mass", _f("mass_kg")), ("payload", lambda r, th: _has(r.get("payload_kg")) or _has(r.get("payload_total_kg")))],
        "L2": [("height", _f("height_mm")), ("degrees of freedom", _f("dof")), ("reach", _f("reach_mm")), ("speed", _f("speed_mps")), ("runtime", _f("runtime_h"))],
        "price": "price_usd"},
    "printers": {    # started 2026-12-23
        "L1": [("build volume", lambda r, th: all(_has(r.get(k)) for k in ("build_x_mm", "build_y_mm", "build_z_mm"))), ("image", _image)],
        "L2": [("machine size", _f("size_x_mm")), ("weight", _f("mass_kg")),
               ("speed", lambda r, th: any(_has(r.get(k)) for k in ("speed_max_mm_s", "build_rate_cm3_h", "speed_z_mm_h"))), ("materials", _f("materials"))],
        "price": "price_usd"},
    "hub_motors": {    # started 2026-12-23
        "L1": [("wheel size", lambda r, th: _has(r.get("nominal_in")) or _has(r.get("OD_mm"))), ("torque", lambda r, th: _has(r.get("T_rated_Nm")) or _has(r.get("T_peak_Nm"))), ("image", _image)],
        "L2": [("motor constant", lambda r, th: _has((r.get("derived") or {}).get("Km"))), ("weight", _f("mass_kg")), ("voltage", _f("V_nom")), ("heat path", lambda r, th: _has(r.get("cooling")) or _has(r.get("heat_path")))],
        "price": "price_usd"},
    "controllers": {    # started 2026-12-23
        "L1": [("continuous current", _f("I_cont_A")), ("voltage", _f("V_max")), ("image", _image)],
        "L2": [("peak current", _f("I_peak_A")), ("size", _f("size_x_mm")), ("weight", _f("mass_g")), ("data bus", _f("bus")), ("encoder inputs", lambda r, th: _has(r.get("encoder_inputs")) or _has(r.get("encoder_onboard")))],
        "price": "price_usd"},
    "flying": {    # public since 2026-12-27
        "L1": [("kind", _f("kind")), ("size", lambda r, th: _has(r.get("span_mm")) or _has(r.get("length_mm")) or _has(r.get("wing_area_m2"))), ("image", _image)],
        "L2": [("mass", lambda r, th: _has(r.get("empty_mass_kg")) or _has(r.get("mass_kg"))), ("speed", lambda r, th: _has(r.get("speed_mps")) or _has(r.get("speed_max_mps"))),
               ("time in the air", _f("endurance_s"))],
        "price": "price_usd"},
    "bearings": {    # started 2026-12-29
        "L1": [("outer diameter", _f("OD_mm")), ("width", _f("width_mm")), ("image", _image)],
        "L2": [("bore", _f("bore_mm")), ("dynamic load", _f("C_dyn_kN")), ("static load", _f("C0_stat_kN")), ("weight", _f("mass_g"))],
        "price": "price_usd"},
    "gears": {    # started 2026-12-27
        "L1": [("teeth", _f("teeth")), ("module", _f("module_mm")), ("image", _image)],
        "L2": [("material", lambda r, th: r.get("material_class") not in (None, "unknown")), ("face width", _f("face_mm")), ("size", _f("OD_mm")), ("weight", _f("mass_g")),
               ("published torque", lambda r, th: _has(r.get("T_bend_Nm")) or _has(r.get("T_rated_Nm")))],
        "price": "price_usd"},
    "tires": {    # started 2026-12-23
        "L1": [("size", _f("size")), ("tubeless or tubed", lambda r, th: r.get("category") not in (None, "unknown")), ("image", _image)],
        "L2": [("measured size", lambda r, th: _has(r.get("OD_mm")) and _has(r.get("width_mm"))), ("weight", _f("mass_g")), ("load", _f("load_kg")),
               ("pressure", _f("pressure_max_bar"))],
        "price": "price_usd"},
    "encoders": {    # started 2026-12-22
        "L1": [("resolution", lambda r, th: _has(r.get("resolution_bits")) or _has(r.get("counts_per_rev")) or _has(r.get("resolution_um"))), ("accuracy", lambda r, th: _has(r.get("accuracy_deg")) or _has(r.get("accuracy_um"))),
               ("image", _image)],
        "L2": [("size", lambda r, th: _has(r.get("OD_mm")) or _has(r.get("length_mm"))), ("speed", lambda r, th: _has(r.get("speed_max_rpm")) or _has(r.get("speed_max_mps"))),
               ("interface", _f("interfaces"))],
        "price": "price_usd"},
    "collectors": {  # started 2026-12-17
        "L1": [("degrees of freedom", _f("dof_captured")), ("image", _image)],
        "L2": [("rate", _f("rate_hz")), ("mass", _f("mass_kg")), ("tracking", _f("tracking"))],
        "price": "price_usd"},
}

OPEN_FLAGS = ("conflict:", "implausible:", "spotcheck:differs", "spotcheck:wrong", "check:")


def missing(lib, r, thumbs=()):
    L = LEVELS[lib]
    m1 = [lab for lab, t in L["L1"] if not t(r, thumbs)]
    return m1 if m1 else [lab for lab, t in L["L2"] if not t(r, thumbs)]


def level(lib, r, thumbs=()):
    L = LEVELS[lib]
    if not all(t(r, thumbs) for _, t in L["L1"]):
        return 0
    return 2 if all(t(r, thumbs) for _, t in L["L2"]) else 1


def has_price(lib, r):
    return _has(r.get(LEVELS[lib]["price"]))


def reviewed_ids(reviews_dir, since=""):
    """Ids a reviewer confirmed: the "checked" list of every reviews/*_spotcheck_flags.json (dated since on or after)."""
    ids = set()
    for f in glob.glob(os.path.join(reviews_dir, "*_spotcheck_flags.json")):
        if os.path.basename(f) < since:
            continue
        j = json.load(open(f, encoding="utf-8"))
        ids.update(j.get("checked", []))
        ids.update("resolved:" + i for i in j.get("resolved", []))
    return ids


def checked(r, reviewed=()):
    """Confirmed by a second source (T4), a reviewer, or the section's own check; and no open problem flag."""
    rev = r.get("id") in reviewed or any(i in reviewed for i in r.get("ids") or [])
    ok = rev or r.get("tier") == "T4" or (r.get("calc") or {}).get("checked") is True
    # a reviewer who compared the record with its source clears implausible: (true but unusual), never the other flags
    res = rev and (("resolved:" + str(r.get("id"))) in reviewed)   # the reviewer settled the conflict against the maker's source
    still = tuple(x for x in OPEN_FLAGS if not (rev and x == "implausible:") and not (res and x == "conflict:"))
    return ok and not any(str(f).startswith(still) for f in r.get("flags") or [])


def thumbs_of(explorer_dir):
    f = os.path.join(explorer_dir, "thumbs.json")
    ids = set(json.load(open(f)).get("by_id", {})) if os.path.exists(f) else set()
    return ids | {k[2:] for k in ids if k.startswith("m:")}  # motors are keyed "m:<id>" in the actuator explorer


def stamp(lib, rows, reviews_dir, thumbs=()):
    rev = reviewed_ids(reviews_dir)
    for r in rows:
        r["level"], r["missing"], r["checked"] = level(lib, r, thumbs), missing(lib, r, thumbs), checked(r, rev)

"""Motors and actuators split by gear ratio (owner 2026-12-18).

    A motor has a gear ratio of 1:1. An actuator has a gear ratio above 1. No other test: a 1:1 product with a
    built-in driver is still a motor, and nothing with a 1:1 ratio is listed as an actuator.

The actuator sweeps also find 1:1 products (direct-drive smart motors, housed torque motors). split() takes them out
of the actuator list and as_motors() turns them into motor records, so they show on the motor page instead:
    split(acts)                 -> (geared, direct); direct = ratio <= 1.01 or gear "direct"
    as_motors(direct, motors)   -> new motor records, skipping any the motor base already has (same vendor + model)
    retag_thumbs(path, ids)     -> the explorer's thumbnails follow the record to the motor tab ("m:<id>")
A record with no ratio stays an actuator only when it is geared: hobby and smart servos (ratio not published,
always geared) do; a record whose gear is "direct" does not.
"""
import json
import os
import re

import motors as motorlib

ONE = 1.01
AXIAL = re.compile(r"axial", re.I)
SLOTLESS = re.compile(r"slotless|no iron in the stator|ironless|\bthingap\b|\balva\b", re.I)   # ThinGap and Alva make only slotless motors
DOUBTED = re.compile(r"doubt(?:ful)?:(?:R_ohm|Kt(?:_motor|_out)?(?:_NmA)?)\b(?! of winding)")   # not a doubt about a winding the record does not use
OUTRUNNER = re.compile(r"outrunner|outer[\s-]*rotor|gimbal|hub", re.I)
# gear-only fields, and the sweep provenance the viewer never shows (explorer_data.UNUSED): the motor page parses its
# whole file before first paint, under the site's JSON budget
SKIP = {"derived", "gear", "ratio", "backlash_arcmin", "motor_ref", "lineage", "lineage_group", "est", "progress",
        "field_src", "filled_by", "drops", "agree", "images", "comm", "buy", "vendor_local"}
DRIVER_TXT = {True: "with driver", False: "no driver", None: "driver not stated"}


def is_direct(r):
    n = r.get("ratio")
    return r.get("gear") == "direct" or (n is not None and n <= ONE)


def split(acts):
    geared, direct = [], []
    for r in acts:
        (direct if is_direct(r) else geared).append(r)
    return geared, direct


def _topology(r):
    t = " ".join(str(r.get(k) or "") for k in ("name", "notes"))
    if AXIAL.search(t):
        return "Axial Flux (Wound / Iron / Yokeless)"
    frameless = motorlib.FRAMELESS.search(t)
    if SLOTLESS.search(t + " " + str(r.get("vendor") or "")):
        return "Radial Slotless Frameless" if frameless else "Radial Slotless Housed"
    if OUTRUNNER.search(t):
        return "Radial Frameless Outrunner" if frameless else "Radial Housed Outrunner"
    if frameless:
        return "Radial Frameless Inrunner"
    return "Radial Housed DDR Torque"


def _km(r):
    """At 1:1 the output Km is the motor Km."""
    d = r.get("derived") or {}
    if any(DOUBTED.match(f) for f in r.get("flags") or []):   # a Km resting on a resistance or torque constant its own record doubts
        return next((e["value"] for e in r.get("specs_extra") or [] if e.get("key") == "motor_constant_Km" and "√W" in str(e.get("unit"))), None)   # the maker's own Km
    return d.get("Km_out") or d.get("Km_motor_side")


def as_motor(r):
    d = r.get("derived") or {}
    m = {k: v for k, v in r.items() if k not in SKIP}
    m["kind"], m["from_actuators"] = "motor", True
    m["topology"] = _topology(r)
    frameless = motorlib.FRAMELESS.search(" ".join(str(r.get(k) or "") for k in ("name", "notes")))
    m["form_factor"] = "Frameless kit (stator + rotor)" if frameless else f"Housed direct-drive motor, {DRIVER_TXT[d.get('driver')]}"
    m["category"] = "Direct-drive (found by the actuator sweeps)"
    m["class_basis"] = f"motor: gear ratio 1:1 ({r.get('class_basis') or 'direct drive'})"
    if m.get("Kt_motor_NmA") is None and r.get("Kt_out_NmA") is not None:
        m["Kt_motor_NmA"] = r["Kt_out_NmA"]
    m["Km"] = _km(r)
    m["url"] = ((r.get("links") or {}).get("product")) or next((s["url"] for s in r.get("sources") or [] if s.get("url")), None)
    m["km_check"], m["tq_ref"] = {"status": None, "cls": ""}, {}
    m["_buy"] = d.get("sourceability", 1)
    nd = motorlib.derive(m)
    for k in ("driver", "hollow", "bore_any_mm", "enc2"):  # the actuator build read these from the record's own text
        if d.get(k) is not None:
            nd[k] = d[k]
    m["derived"] = nd
    return m


def _codes(r):
    """(vendor's first word, model-code tokens): 'MyActuator RMD-FL-70-16-360 Frameless Kit' -> rmdfl7016360."""
    v = (r.get("vendor") or "").split()[0].lower() if r.get("vendor") else ""
    n = (r.get("name") or "").lower().replace(v, "").replace("-", "")
    return v, {w for w in re.findall(r"[a-z]*\d+[a-z0-9]*", n) if len(w) >= 4}


def same_product(a, b):
    (va, ca), (vb, cb) = _codes(a), _codes(b)
    return va == vb and bool(ca & cb)


def as_motors(direct, motors, key):
    """Motor records for the 1:1 products the motor base does not already list (same vendor + model code)."""
    have = {key(x) for x in motors}
    ids = {x["id"] for x in motors}
    out, dup = [], []
    for r in direct:
        if key(r) in have or any(same_product(r, x) for x in motors):
            dup.append(r["id"])
            continue
        m = as_motor(r)
        if m["id"] in ids:
            m["id"] = "a_" + m["id"]
        ids.add(m["id"])
        out.append(m)
    return out, dup


def merged_ledger(*ledgers):
    out = {"entries": [], "by_url": {}, "by_rid": {}}
    for lg in ledgers:
        out["entries"] += lg["entries"]
        for k in ("by_url", "by_rid"):
            for u, es in lg[k].items():
                out[k].setdefault(u, []).extend(es)
    return out


def retag_thumbs(path, moved):
    """{old actuator id: new motor id or None}: point the motor key at the same thumbnail and drop the actuator key."""
    if not os.path.exists(path):
        return 0
    t = json.load(open(path))
    n = 0
    for old, new in moved.items():
        k = t["by_id"].pop(old, None)
        if k is not None and new:
            t["by_id"]["m:" + new] = k
            n += 1
    if n:
        json.dump(t, open(path, "w"), separators=(",", ":"))
    return n

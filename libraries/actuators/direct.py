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
DRONE = {"T-Motor", "Hobbywing", "Scorpion", "KDE Direct", "SunnySky", "MAD Components"}   # makers of propeller motors only
DRIVER_TXT = {True: "with driver", False: "no driver", None: "driver not stated"}


def is_direct(r):
    n = r.get("ratio")
    return n <= ONE if n is not None else r.get("gear") == "direct"   # the ratio decides; the label only when no ratio is known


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
    return d.get("Km_out") or d.get("Km_motor_side") or r.get("Km")   # last, the Km the maker prints


def as_motor(r):
    d = r.get("derived") or {}
    m = {k: v for k, v in r.items() if k not in SKIP}
    m["kind"], m["from_actuators"] = "motor", True
    m["topology"] = _topology(r)
    frameless = motorlib.FRAMELESS.search(" ".join(str(r.get(k) or "") for k in ("name", "notes")))
    m["form_factor"] = "Frameless kit (stator + rotor)" if frameless else f"Housed direct-drive motor, {DRIVER_TXT[d.get('driver')]}"
    air = any(str(x).startswith(("claude_n_mad-", "claude_n_drone-")) for x in r.get("drops") or []) or r.get("vendor") in DRONE
    m["category"] = "Drone, VTOL and light aircraft" if air else "Direct-drive (found by the actuator sweeps)"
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
    if air and r.get("vendor") != "Vertiq":   # a bare propeller motor; its notes name the speed controller it was tested with
        nd["driver"] = False
        m["form_factor"] = "Housed propeller motor, no driver"
    m["derived"] = nd
    return m


def _codes(r):
    """(vendor's first word, model-code tokens): 'MyActuator RMD-FL-70-16-360 Frameless Kit' -> rmdfl7016360."""
    v = (r.get("vendor") or "").split()[0].lower() if r.get("vendor") else ""
    n = (r.get("name") or "").lower().replace(v, "").replace("-", "")
    return v, {w for w in re.findall(r"[a-z]*\d+[a-z0-9]*", n) if len(w) >= 4}


KV = re.compile(r"kv\d+|\d+kv")


def same_product(a, b):
    (va, ca), (vb, cb) = _codes(a), _codes(b)
    ka, kb = a.get("Kv_rpm_per_V"), b.get("Kv_rpm_per_V")
    if ka and kb and abs(ka - kb) > 0.03 * max(ka, kb):   # two windings of one motor are two products
        return False
    if {"ipe", "eee"} <= set(re.findall(r"\b(ipe|eee)\b", f"{a.get('name')} {b.get('name')}".lower())):   # MAD sells the closed and the open build of one motor
        return False
    ca, cb = ({w for w in c if not KV.fullmatch(w)} for c in (ca, cb))   # "100kv" names a winding, never a model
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


BASE_SKIP = {"id", "name", "vendor", "category", "gear", "ratio", "sources", "field_src", "flags", "supersedes", "specs_extra", "drops", "notes",
             "work_notes", "images", "derived", "motor_ref", "agree", "tier", "price_alt", "superseded", "filled_by", "clears", "clears_extra", "settled"}


def fill_base(motors, drops):
    """The motor base (drops/motors.json) takes what later drops say about its motors, matched by id: a corrected value
    ("supersedes" names the review) replaces the old one, a blank is filled, anything else stays. Km and the figures of
    merit follow the corrected numbers. Returns (motors touched, values corrected, values filled)."""
    by, touched, fixed, filled = {m["id"]: m for m in motors}, set(), 0, 0
    for d in drops:
        for r in d.get("records") or []:
            m = by.get(r.get("id"))
            if m is None or not is_direct(r):
                continue
            sup, off = r.get("supersedes") or {}, len(m["sources"])
            srcs = [dict(s, drop=d.get("drop")) if isinstance(s, dict) else {"url": str(s)} for s in r.get("sources") or []]
            new = {}
            for k, v in r.items():
                if k in BASE_SKIP and k not in sup:
                    continue
                if k in sup and m.get(k) != v:
                    m.setdefault("superseded", []).append({"field": k, "was": m.get(k), "by": d.get("drop"), "ref": sup[k]})
                    new[k], fixed = v, fixed + 1
                elif m.get(k) in (None, "", []) and v not in (None, "", []):
                    new[k], filled = v, filled + 1
            if "R_ohm" in new and r.get("R_basis"):
                new["R_basis"] = r["R_basis"]
                m.pop("R_basis_how", None)
            extra = r.get("specs_extra") or []
            settled = tuple(f"doubt:{k}" for k in sup)   # a review that confirms the value also ends the doubt about it (2026-12-25)
            keep = [f for f in m["flags"] if not (settled and f.startswith(settled)) and f not in (r.get("clears") or [])]
            cleared, m["flags"] = len(keep) < len(m["flags"]), keep
            if not new and not extra and not cleared and not r.get("clears_extra"):
                continue
            gone = set(r.get("clears_extra") or [])   # an extra figure the maker's sheet disproves
            if gone:
                m["specs_extra"] = [e for e in m.get("specs_extra") or [] if e.get("key") not in gone]
            if "price_usd" in new:   # the shop row beside the price follows it
                hosts = {re.sub(r"^www\.", "", re.sub(r"^https?://", "", s["url"]).split("/")[0]) for s in srcs}
                for x in (m.get("links") or {}).get("maker_buy", []) + (m.get("links") or {}).get("distributors", []):
                    if x.get("host") in hosts and x.get("usd") == m.get("price_usd"):
                        x["usd"] = new["price_usd"]
            fs = r.get("field_src") or {}
            m["sources"] += srcs
            for k, v in new.items():
                m[k] = v
                m["field_src"].pop(k, None)
                if isinstance(fs.get(k), int):
                    m["field_src"][k] = fs[k] + off
            have = {(e.get("key"), e.get("basis")) for e in m.get("specs_extra") or []}
            for e in extra:
                if (e.get("key"), e.get("basis")) not in have:
                    m.setdefault("specs_extra", []).append(dict(e, src=e["src"] + off) if isinstance(e.get("src"), int) else e)
            m["flags"] = sorted(set(m["flags"]) | {f for f in r.get("flags") or []})
            _figures(m, new)
            touched.add(m["id"])
    return len(touched), fixed, filled


TQ_NAME = r"TQ RoboDrive (ILM[\w-]*(?: \S+?)?)"


def tq_notes(motors):
    """The "next to TQ" sentence and mark, written again from the numbers now on file (the base's own text quotes the old ones)."""
    by = {m["name"].replace("TQ RoboDrive ", ""): m for m in motors if str(m.get("vendor")).startswith("TQ")}
    n = 0
    for m in motors:
        q = m.get("tq_ref") or {}
        note = q.get("note") or ""
        if m.get("notes"):   # old remarks that quote TQ's figures as they were: the comparison has its own panel
            t = re.sub(r";?\s*if Kt [^!]*TQ ILM[^!]*!", ".", m["notes"])
            t = re.sub(r"\s*\(vs TQ ILM[^)]*\)", "", t)
            m["notes"] = re.sub(r";\s*exceeds ILM \S+ FoM1 \([^)]*\)", "", t)
        if "unavailable" in note:   # it listed what was missing then; with a figure now, compare with the TQ motor nearest in size
            near = min((x for x in by.values() if x.get("FoM1") and x.get("OD_mm")), key=lambda x: abs(x["OD_mm"] - (m.get("OD_mm") or 0)), default=None)
            if not (m.get("FoM1") and m.get("OD_mm") and near):
                m["tq_ref"] = {}
                continue
            note = f"Below near-OD TQ RoboDrive {near['name'].replace('TQ RoboDrive ', '')} on FoM1 (0 vs 0)"
            m["tq_ref"] = q = {"name": "", "note": note, "beats": False}
        refs = [by.get(x) for x in re.findall(TQ_NAME + r"(?= on FoM1| \()", note)]
        f = m.get("FoM1")
        if not refs or not all(refs) or not all(x.get("FoM1") for x in refs):
            continue
        if not f:
            q["note"], q["beats"] = "", False
            continue
        near, best = refs[0], max(refs, key=lambda x: x["FoM1"])
        nm = lambda x: "TQ RoboDrive " + x["name"].replace("TQ RoboDrive ", "")
        if f > best["FoM1"] and (len(refs) > 1 or "BEST" in note or f > near["FoM1"]):
            t = f"Exceeds BEST near-OD {nm(best)} on FoM1 ({f:.2f} vs {best['FoM1']:.2f}, +{100 * (f / best['FoM1'] - 1):.1f}%)"
            q["beats"] = True
        elif len(refs) > 1 and f > near["FoM1"]:
            t = f"Exceeds short-stack {nm(near)} on FoM1 ({f:.2f} vs {near['FoM1']:.2f}), below {nm(best)} ({best['FoM1']:.2f})"
            q["beats"] = False
        else:
            t = f"Below near-OD {nm(near)} on FoM1 ({f:.2f} vs {near['FoM1']:.2f})" + (f"; Km = {m['Km']:.3f} vs {near['Km']:.3f}" if m.get("Km") and near.get("Km") else "")
            q["beats"] = False
        if t != note:
            q["note"], n = t, n + 1
            q["name"] = nm(best if q["beats"] else near)
    return n


def _figures(m, new):
    """Km from the maker, else from the torque constant and resistance now on file; then what is worked out from it."""
    own = next((e["value"] for e in m.get("specs_extra") or [] if e.get("key") == "motor_constant_Km" and "√W" in str(e.get("unit"))), None)
    kt, R, kb, rb = m.get("Kt_motor_NmA"), m.get("R_ohm"), m.get("Kt_basis") or "", m.get("R_basis") or ""
    calc = None
    if kt and R and rb in ("LL", "phase") and kb in ("out_Arms", "out_Apk") and not any(DOUBTED.match(f) for f in m["flags"]):
        calc = round(kt / ((1.5 if kb == "out_Arms" else 0.75) * (R if rb == "LL" else 2 * R)) ** 0.5, 4)
    # A maker's printed Km is often its torque constant over the root of the resistance with the kind of ampere left unsaid (up to 22 %
    # too high), so it fills a blank, with a flag, or follows a corrected winding; it never replaces a Km worked out on a stated basis.
    moved = any(k in new and any(s["field"] == k for s in m.get("superseded") or []) for k in ("R_ohm", "Kt_motor_NmA", "Kv_rpm_per_V"))
    kv = m.get("Kv_rpm_per_V")   # with no stated basis, the speed constant settles it: 60 / (2 pi KV sqrt(R line to line))
    by_kv = round(9.549 / (kv * (R if rb != "phase" else 2 * R) ** 0.5), 4) if kv and R else None
    best = calc or (by_kv if m.get("Km") else own)
    if "Km" not in new and best and (not m.get("Km") or (moved and abs(best / m["Km"] - 1) > 0.12)):
        if best is own:
            m["flags"] = sorted(set(m["flags"]) | {"Km as the maker prints it: the kind of current behind it is not stated"})
        if m.get("Km"):
            m.setdefault("superseded", []).append({"field": "Km", "was": m["Km"], "by": "worked out again", "ref": "direct.fill_base"})
        m["Km"] = float(f"{best:.4g}")
        new["Km"] = m["Km"]
    if new.keys() & {"Km", "mass_g", "OD_mm", "J_rotor_kgm2"}:
        km, kg, r, j = m.get("Km"), (m.get("mass_g") or 0) / 1000, (m.get("OD_mm") or 0) / 2000, m.get("J_rotor_kgm2")
        m["FoM1"] = round(km / (r * kg ** 0.5), 3) if km and kg and r else None
        m["FoM2"] = round(km / j, 1) if km and j else None
        m["FoM3"] = round(m["FoM1"] * m["FoM2"], 1) if m["FoM1"] and m["FoM2"] else None
    if "Km" in new:   # the old cross-check was about the old number
        m["km_check"] = {"status": None, "cls": ""}
        m["flags"] = [f for f in m["flags"] if not f.startswith("Km check:")]
    m["_buy"] = m["derived"].get("sourceability", 1)
    m["derived"] = motorlib.derive(m)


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

"""Would someone building a dexterous robot (arm, hand, humanoid, legged robot, exoskeleton) seriously consider this joint? (owner 2027-01-01)

robot_fit.json holds what a reader decided, one entry per product family of a maker:
    {"groups": {code: [label, meaning]}, "families": [{"fit", "why", "sense", "url", "ids": [...]}]}
The owner's first rules, which the readers applied with the maker's own marketing:
  planetary     one or two stages in a compact, disc-like body
  strain wave   only with load sensing: a torque sensor or a spring that measures load, built in or as an option
  cycloid       only when efficient (about 80 % or more) or easily turned from the output, or with load sensing
A blank in our data is not proof that something is missing, so "no load sensing found" and "efficiency not published" are groups of their own.

attach(acts) sets derived["fit"] (a code), derived["sense"] ("in" built in, "opt" option, "sis" only a sister version has it) and r["fit"] = {why, url}. A product no reader has seen yet gets
rule(r), marked "by": "rule". Size is judged per product: a family may hold both a wrist joint and a 20 kg one.
"""
import json
import os
import re

PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "robot_fit.json")
SENSE = re.compile(r"torque[- ]sens|force[- ]sens|strain gauge|load cell|series[- ]elastic|力矩传感|扭矩传感", re.I)
NOT = re.compile(r"(?:\bno\b|without|exclud\w+|\bnot\b|lacks?|virtual)[^.;]{0,40}(?:torque|force)[- ]sens", re.I)


def heavy(r):
    m, od = r.get("mass_g"), r.get("OD_mm")
    return m > 8000 if m else bool(od and od > 180)


def rule(r):
    """A first guess for a product nobody has read: (code, why, sense)."""
    c, d = r["derived"].get("class") or "", r["derived"]
    od, length, m = r.get("OD_mm"), r.get("L_mm"), r.get("mass_g")
    text = f"{r['name']} {r.get('notes') or ''}"
    sense = "in" if "torque_sensor" in (r.get("integration") or []) else "opt" if SENSE.search(text) and not NOT.search(text) else None
    if sense:
        return "yes", "Has or offers load sensing.", sense
    if c == "strain-wave":
        return "sensor", "Strain wave gear; no load sensing found.", None
    if c == "cycloid":
        ok = (r.get("efficiency_pct") or 0) >= 80 or r.get("backdrivable") is True
        return ("yes", "Cycloid gear with a high stated efficiency.", None) if ok else ("cycloid", "Cycloid gear; no high efficiency or load sensing published.", None)
    if c == "spur":
        return "servo", "Small servo with spur gears.", None
    if c.startswith("planetary") and (d.get("stages") or 1) <= 2 and (od or m):
        if od and length and length / od > 1.5:
            return "industrial", "Long gearmotor, not a compact joint.", None
        return "yes", "Compact planetary joint with one or two gear stages.", None
    return "unclear", "Gear type or size not stated.", None


def load(path=PATH):
    j = json.load(open(path, encoding="utf-8"))
    by = {}
    for f in j["families"]:
        assert f["fit"] in j["groups"] and f["why"], f
        for i in f["ids"]:
            assert i not in by, f"{i} is in two families"
            by[i] = f
    return j, by


def attach(acts):
    j, by = load()
    n, new = {}, 0
    for r in acts:
        f = by.get(r["id"])
        if f:
            code, why, sense, url = f["fit"], f["why"], f.get("sense"), f.get("url")
        else:
            (code, why, sense), url, new = rule(r), None, new + 1
        if code == "yes" and heavy(r):
            code, why = "big", "Right kind of joint, but over about 8 kg or 180 mm across."
        r["derived"]["fit"] = code
        r["derived"].pop("sense", None)
        if sense == "opt" and code == "sensor":
            sense = "sis"   # the reader found the sensor in another version, not as an option of this one
        if sense:
            r["derived"]["sense"] = sense
        r["fit"] = {"why": why, **({"url": url} if url else {}), **({} if f else {"by": "rule"})}
        n[code] = n.get(code, 0) + 1
    gone = len(set(by) - {r["id"] for r in acts})
    print(f"robot fit: {n}; {new} not read yet" + (f"; {gone} ids in robot_fit.json are gone" if gone else ""))
    return j["groups"]

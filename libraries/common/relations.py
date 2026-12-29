#!/usr/bin/env python3
"""Links between records of different libraries: an arm and the actuators it is built from, a data collection
device and the gripper it carries, an actuator and the motor inside it.

    python3 libraries/common/relations.py [--check]

Edges come from two places:
  1. libraries/common/relations.json: {"same": {lib: {duplicate id: kept id}}, "edges": [{"a": {"lib", "id"}, "b": {"lib", "id"}, "kind", "joints"?,
     "note", "source"}]}, each confirmed against a public source.
  2. Links the builders already make: an arm's joints[].actuator_link, an actuator's motor_ref.motor_id.
  3. A record's own `related` list in a drop: [{"lib", "id"? | "vendor" + "name", "kind", "note"?, "source"?}],
     read from the built data of every library. A target named by vendor + name is matched to a record by the same
     slug rule the builders use; a target not in its library yet stays as plain text with id null.

Kinds, read from a to b: uses (b reads "used in"), includes (b reads "part of"), pairs_with (both ways).
Writes <explorer>/related.json for every library: {record id: [{lib, id, name, vendor, rel, note, source, page}]},
`rel` already turned to read from that record's side. The pages load it when a record's detail opens.
"""
import argparse
import json
import os
import re
import sys

LIBS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, LIBS)
from common import moved  # noqa: E402
EDGES = os.path.join(LIBS, "common", "relations.json")
# lib -> (built data file, rows key or None for a bare list, explorer folder, site page)
SOURCES = {
    "actuators": ("actuators/data/actuators.json", "actuators", "explorer", "/libraries/actuators/"),
    "motors": ("actuators/data/motors_compact.json", None, "motors/explorer", "/libraries/motors/"),
    "arms": ("arms/data/arms.json", "arms", "arms/explorer", "/libraries/arms/"),
    "extrusions": ("extrusions/data/extrusions.json", "profiles", "extrusions/explorer", "/libraries/extrusions/"),
    "fans": ("fans/data/fans.json", "fans", "fans/explorer", "/libraries/fans/"),
    "robots": ("robots/data/robots.json", "robots", "robots/explorer", "/libraries/robots/"),
    "grippers": ("grippers/data/grippers.json", "grippers", "grippers/explorer", "/libraries/grippers/"),
    "collectors": ("collectors/data/collectors.json", "collectors", "collectors/explorer", "/libraries/collectors/"),
    "gearboxes": ("gearboxes/data/gearboxes.json", "gearboxes", "gearboxes/explorer", "/libraries/rotary-transmissions/"),
    "printers": ("printers/data/printers.json", "printers", "printers/explorer", "/libraries/3d-printers/"),
    "hub_motors": ("hub_motors/data/hub_motors.json", "hub_motors", "hub_motors/explorer", "/libraries/hub-motors/"),
    "controllers": ("controllers/data/controllers.json", "controllers", "controllers/explorer", "/libraries/motor-controllers/"),
    "flying": ("flying/data/flying.json", "flying", "flying/explorer", "/libraries/flying-machines/"),
    "bearings": ("bearings/data/bearings.json", "bearings", "bearings/explorer", "/libraries/bearings/"),
    "gears": ("gears/data/gears.json", "gears", "gears/explorer", "/libraries/gears/"),
    "tires": ("tires/data/tires.json", "tires", "tires/explorer", "/libraries/tires/"),
    "encoders": ("encoders/data/encoders.json", "encoders", "encoders/explorer", "/libraries/encoders/"),
    "linear_transmissions": ("linear_transmissions/data/linear_transmissions.json", "linear_transmissions", "linear_transmissions/explorer", "/libraries/linear-transmissions/"),
}
KINDS = {"uses": ("uses", "used_in"), "includes": ("includes", "part_of"), "pairs_with": ("pairs_with", "pairs_with")}
NOTE_BAD = re.compile(r"\b(queued|batch|agent|drop|brief|owner)s?\b", re.I)


def slug(s):
    return re.sub(r"[^a-z0-9]+", "", (s or "").lower())


def load():
    rows = {}
    for lib, (path, key, _, _) in SOURCES.items():
        p = os.path.join(LIBS, path)
        if not os.path.exists(p):
            continue
        d = json.load(open(p, encoding="utf-8"))
        rows[lib] = {r["id"]: r for r in (d if key is None else d.get(key, []))}
    return rows


def resolve(rows, end, same=None):
    """{lib, id} or {lib, vendor, name} -> (lib, id or None, name, vendor). same: {lib: {duplicate id: kept id}}.
    A 1:1 product the actuator sweeps found now lives on the motor page (owner 2026-12-18), so an actuators end
    that only the motors have resolves there."""
    to = moved.redirect(end.get("lib"), end.get("id"))   # a record that moved to the robots library
    if to and to in rows.get("robots", {}):
        return _resolve(rows, {"lib": "robots", "id": to}, same)
    if moved.table(end.get("lib")) and not end.get("id"):   # named, not in its library: it may have moved
        got = _resolve(rows, end, same)
        alt = got if got[1] else _resolve(rows, {**end, "lib": "robots"}, same)
        return alt if alt[1] else got
    if end.get("lib") == "actuators":
        mid, acts, mots = end.get("id"), rows.get("actuators", {}), rows.get("motors", {})
        if mid and mid not in acts and mid in mots:
            return _resolve(rows, {**end, "lib": "motors"}, same)
        got = _resolve(rows, end, same)
        if not mid and got[1] is None:
            alt = _resolve(rows, {**end, "lib": "motors"}, same)
            return alt if alt[1] else got
        return got
    return _resolve(rows, end, same)


def _resolve(rows, end, same=None):
    lib = end.get("lib")
    if end.get("id") and (same or {}).get(lib, {}).get(end["id"]):
        end = {**end, "id": same[lib][end["id"]]}
    if lib not in SOURCES:
        raise ValueError(f"unknown lib {lib!r}")
    lib_rows = rows.get(lib, {})
    if end.get("id"):
        r = lib_rows.get(end["id"])
        if r is None:
            raise ValueError(f"{lib}:{end['id']} not in the built data")
        return lib, r["id"], r.get("name"), r.get("vendor") or r.get("maker")
    want = slug(end.get("vendor")) + ":" + slug(end.get("name"))
    for r in lib_rows.values():
        v = r.get("vendor") or r.get("maker")
        if slug(v) + ":" + slug(r.get("name")) == want:
            return lib, r["id"], r.get("name"), v
    # "Unitree" and "Unitree Robotics": the maker's first word and the whole model name, when only one record fits
    first = lambda v: slug(str(v or "").split(" ")[0])   # noqa: E731
    near = [r for r in lib_rows.values() if first(r.get("vendor") or r.get("maker")) == first(end.get("vendor"))
            and slug(r.get("name")) == slug(end.get("name"))]
    if len(near) == 1:
        return lib, near[0]["id"], near[0].get("name"), near[0].get("vendor") or near[0].get("maker")
    return lib, None, end.get("name"), end.get("vendor")


def edges(rows, conf):
    out = list(conf.get("edges", []))
    for lib, lib_rows in rows.items():
        for r in lib_rows.values():
            for j in r["joints"] if isinstance(r.get("joints"), list) else []:   # arms: joints linked to the actuator registry by build_arms.py (a number on a hand)
                link = j.get("actuator_link") if isinstance(j, dict) else None
                if link and link.get("id"):
                    out.append({"a": {"lib": lib, "id": r["id"]}, "b": {"lib": "actuators", "id": link["id"]}, "kind": "uses",
                                "joints": f"J{int(j['j'])}" if j.get("j") else None, "note": None, "source": None, "auto": True})
            m = (r.get("motor_ref") or {}).get("motor_id") if lib == "actuators" else None
            if m:
                out.append({"a": {"lib": lib, "id": r["id"]}, "b": {"lib": "motors", "id": m}, "kind": "uses",
                            "joints": None, "note": (r.get("motor_ref") or {}).get("note"), "source": None})
            for e in r.get("related") or []:
                out.append({"a": {"lib": lib, "id": r["id"]}, "b": {k: e.get(k) for k in ("lib", "id", "vendor", "name")},
                            "kind": e.get("kind", "pairs_with"), "joints": e.get("joints"),
                            "note": e.get("note"), "source": e.get("source")})
    return out


def build(check=False):
    rows = load()
    conf = json.load(open(EDGES, encoding="utf-8")) if os.path.exists(EDGES) else {}
    same = conf.get("same", {})   # one product listed twice in a library: links go to the kept record
    links, problems, seen = {lib: {} for lib in SOURCES}, [], set()
    auto = set()   # links made only from per-joint lists: their joint labels may be joined
    for e in edges(rows, conf):
        try:
            a, b = resolve(rows, e["a"], same), resolve(rows, e["b"], same)
        except ValueError as x:
            problems.append(str(x))
            continue
        if a[1] and a[:2] == b[:2]:   # a link that a move turned back on itself
            continue
        if e["kind"] not in KINDS:
            problems.append(f"unknown kind {e['kind']!r}")
            continue
        if e.get("note") and NOTE_BAD.search(e["note"]):
            problems.append(f"note describes our process, not the part: {e['note']!r}")
        key = (a[:2], b[:2], e["kind"])
        if key in seen:
            if e.get("joints") and key in auto:
                for x in links[a[0]].get(a[1], []) + links[b[0]].get(b[1], []):
                    if (x["lib"], x["id"]) in (b[:2], a[:2]) and x.get("joints") and e["joints"] not in x["joints"]:
                        x["joints"] += ", " + e["joints"]
            continue
        seen.add(key)
        if e.get("auto"):
            auto.add(key)
        fwd, back = KINDS[e["kind"]]
        common = {"note": e.get("note"), "source": e.get("source"), "joints": e.get("joints")}
        if a[1]:
            links[a[0]].setdefault(a[1], []).append(
                {"lib": b[0], "id": b[1], "name": b[2], "vendor": b[3], "rel": fwd, "page": SOURCES[b[0]][3], **common})
        if b[1]:
            links[b[0]].setdefault(b[1], []).append(
                {"lib": a[0], "id": a[1], "name": a[2], "vendor": a[3], "rel": back, "page": SOURCES[a[0]][3], **common})
    for lib, m in links.items():
        folder = os.path.join(LIBS, SOURCES[lib][2])
        if not os.path.isdir(folder):
            continue
        for v in m.values():
            for x in v:
                for k in [k for k, val in x.items() if val is None and k != "id"]:
                    del x[k]
        if not check:
            with open(os.path.join(folder, "related.json"), "w", encoding="utf-8") as f:
                json.dump(m, f, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
    n = {lib: sum(len(v) for v in m.values()) for lib, m in links.items() if m}
    print("related links per library:", n)
    for p in problems:
        print("problem:", p)
    if check and problems:
        sys.exit(1)
    return links


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="resolve and report only; exit 1 on a problem")
    build(ap.parse_args().check)

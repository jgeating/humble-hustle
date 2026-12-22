"""One product, one library: records that left a library for libraries/robots (owner 2026-12-22).

libraries/robots/moved.json: {"<lib>": {"<old record id>": {"to": "<robots id>", "links_to"?: "<robots id>", "why": "..."}}}
  to        the robot that now holds the record's numbers
  links_to  where links to the old record lead, when that is another version of the robot

Builders of the libraries that lost records call leave_out(); common/relations.py calls redirect(); the robots builder
calls overlaps(), which fails the build when a robot is also filed in another library.
"""
import json
import os

LIBS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def table(lib=None):
    p = os.path.join(LIBS, "robots", "moved.json")
    d = json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}
    return d if lib is None else d.get(lib, {})


def leave_out(lib, rows):
    """The rows that stay in lib. A row that is a robot of its own (same maker and model) leaves too, so a later
    sweep that files the robot in the wrong library can't bring the overlap back."""
    gone, robots = table(lib), robot_keys()
    return [r for r in rows if r["id"] not in gone and key(r) not in robots]


def key(r):
    v = "".join(c for c in str(r.get("vendor")).lower().split()[0] if c.isalnum())
    return v + ":" + "".join(c for c in str(r.get("name")).lower() if c.isalnum()).replace(v, "", 1)


def robot_keys():
    p = os.path.join(LIBS, "robots", "data", "robots.json")
    return {key(r) for r in json.load(open(p, encoding="utf-8"))["robots"]} if os.path.exists(p) else set()


def redirect(lib, rid):
    m = table(lib).get(rid)
    return (m.get("links_to") or m["to"]) if m else None


def overlaps(robots):
    """Problems: a move whose robot is missing, or a robot still filed in the built data of a library it left."""
    out, ids, keys = [], {r["id"] for r in robots}, {key(r): r["id"] for r in robots}
    for lib, m in table().items():
        out += [f"moved.json: {lib}:{old} points to {t}, not in robots" for old, x in m.items()
                for t in (x["to"], x.get("links_to")) if t and t not in ids]
        p = os.path.join(LIBS, lib, "data", lib + ".json")
        if os.path.exists(p):
            out += [f"in two libraries: {lib}:{r['id']} and robots:{keys.get(key(r)) or m[r['id']]['to']} (rebuild {lib}, or fix the record)"
                    for r in json.load(open(p, encoding="utf-8"))[lib] if r["id"] in m or key(r) in keys]
    return out

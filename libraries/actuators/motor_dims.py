"""Frameless motor dimensions, drawings and CAD links (owner 2026-12-23), put on the motors they belong to.

motors/drops/<agent>/*.json with "kind": "motor_dims" (format: motors/DIMENSIONS.md) -> r["dims"] on each motor (fetched
with the detail shard) and, for the chart and filters, r["stator_ID_mm"], r["rotor_ID_mm"], r["mag_gap_mm"] and
r["derived"]["cad"]: "open" (one-click download) | "ask" (a form, a login or a quote) | "drawing" (dimensioned drawing only).
Nothing filed is changed: a dimension that disagrees with the size already on the motor is flagged, not swapped in.
"""
import glob
import json
import os

DROPS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "motors", "drops")
NUM = ("stator_OD_mm", "stator_ID_mm", "rotor_OD_mm", "rotor_ID_mm", "stator_L_mm", "stack_L_mm", "rotor_L_mm", "winding_OD_mm",
       "winding_ID_mm", "air_gap_mm", "axial_offset_mm", "stator_mass_g", "rotor_mass_g", "rotor_inertia_kgm2", "concentricity_mm")
TEXT = ("stator_fit", "rotor_fit", "mounting", "leads", "sensor")
ACCESS = ("open", "form", "login", "rfq", "none")


def gap(d):
    """Radial magnetic gap from the two facing diameters (either rotor side), or None."""
    si, ro, so, ri = (d.get(k) for k in ("stator_ID_mm", "rotor_OD_mm", "stator_OD_mm", "rotor_ID_mm"))
    if si and ro and ro < si:
        return round((si - ro) / 2, 3)
    if so and ri and ri > so:                    # outer rotor
        return round((ri - so) / 2, 3)
    return None


def correct(motors):
    """motors/reviews/*_size_corrections.json: a size the maker's drawing contradicts is replaced, the old one kept in r["superseded"]."""
    by, n = {r["id"]: r for r in motors}, 0
    for p in sorted(glob.glob(os.path.join(os.path.dirname(DROPS), "reviews", "*_size_corrections.json"))):
        for i, v in json.load(open(p, encoding="utf-8"))["set"].items():
            r = by.get(i)
            for k, x in (v.items() if r else ()):
                if r.get(k) != x:
                    r.setdefault("superseded", []).append({"field": k, "was": r.get(k), "ref": "motors/reviews/" + os.path.basename(p)})
                    r[k] = x
                    n += 1
            if r and "bore_mm" in v:
                r["derived"].update(hollow=v["bore_mm"] >= 5, bore_any_mm=v["bore_mm"])
    return n


def attach(motors):
    """Returns (summary, problems)."""
    by, problems = {r["id"]: r for r in motors}, []
    for p in sorted(glob.glob(os.path.join(DROPS, "*", "*.json"))):
        name = os.path.basename(p)
        for x in json.load(open(p, encoding="utf-8")).get("records", []):
            r = by.get(x.get("id"))
            if r is None:
                problems.append(f"{name}: no motor with id {x.get('id')}")
                continue
            d = r.setdefault("dims", {})
            src = x.get("sources") or []
            for k in NUM + TEXT:
                if x.get(k) is not None and k not in d:
                    d[k] = x[k]
                    i = (x.get("field_src") or {}).get(k)
                    if isinstance(i, int) and i < len(src):
                        d.setdefault("src", {})[k] = src[i]["url"]
                    d.setdefault("how", {}).update({k: h for h in ("drawing", "cad") if f"from_{h}:{k}" in (x.get("flags") or [])})
            for k in ("cad", "drawing"):
                have = {c.get("url") for c in d.get(k) or []}
                new = [c for c in x.get(k) or [] if c.get("url") and c["url"] not in have]
                bad = [c for c in new if k == "cad" and c.get("access") not in ACCESS]
                problems += [f"{name}: {x['id']}: access {c.get('access')}" for c in bad]
                if new:
                    d[k] = (d.get(k) or []) + new
            if any(c.get("access") == "none" for c in x.get("cad") or []):
                d["cad_none"] = True          # searched, the maker offers none openly
            d["flags"] = sorted(set(d.get("flags", []) + [f for f in x.get("flags") or [] if not f.startswith("from_")]))
    n = {"with_dims": 0, "complete": 0, "open": 0, "ask": 0, "drawing": 0}
    for r in motors:
        d = r.get("dims")
        if not d:
            continue
        g = gap(d)
        if g is not None:
            d["mag_gap_mm"] = r["mag_gap_mm"] = g
        for k in ("stator_ID_mm", "rotor_ID_mm"):
            if d.get(k) is not None:
                r[k] = d[k]
        if r.get("L_stack_mm") is None and d.get("stack_L_mm") is not None:
            r["L_stack_mm"] = d["stack_L_mm"]
        acc = {c.get("access") for c in d.get("cad") or []}
        c = "open" if "open" in acc else "ask" if acc & {"form", "login", "rfq"} else "drawing" if d.get("drawing") else None
        if c:
            r["derived"]["cad"] = c
            n[c] += 1
        n["with_dims"] += any(d.get(k) is not None for k in NUM)
        n["complete"] += all(d.get(k) is not None for k in ("stator_OD_mm", "stator_ID_mm", "rotor_OD_mm", "rotor_ID_mm")) and any(d.get(k) for k in ("stator_L_mm", "stack_L_mm"))
    return n, problems

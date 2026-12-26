"""The seven things that count for a motor-like library, in the owner's order (2026-12-26), as numbers of entries.

    1 basic specs   2 picture   3 Km   4 Km and inertia   5 price and where to buy   6 torque-speed curve   7 datasheet

metrics(lib, rows, thumbs) -> [[label, count], ...] for motors, actuators and hub motors; None for the other libraries, which keep their
own levels (common/levels.py). The dashboard and the overview pages show them; a research round picks its work from the top of
the list down.
"""
from . import levels

LIBS = {"motors": lambda r: r.get("Km"), "actuators": lambda r: (r.get("derived") or {}).get("Km_out"), "hub_motors": lambda r: (r.get("derived") or {}).get("Km")}


def curve(r):
    """A maker's or tester's torque-speed curve is on file: ts_curve (SCHEMA.md), or an older drop's extra spec."""
    return any(len(c.get("points") or []) >= 3 for c in r.get("ts_curve") or []) or any(
        str(e.get("key")).startswith(("tn_curve", "torque_speed_curve")) for e in r.get("specs_extra") or [])


def metrics(lib, rows, thumbs=()):
    if lib not in LIBS:
        return None
    km = LIBS[lib]
    basic = [t for lab, t in levels.LEVELS[lib]["L1"] if lab != "image"]
    n = lambda f: sum(bool(f(r)) for r in rows)   # noqa: E731
    return [["basic specs", n(lambda r: all(t(r, thumbs) for t in basic))],
            ["picture", n(lambda r: r.get("id") in thumbs)],
            ["Km", n(km)],
            ["Km and inertia", n(lambda r: km(r) and (r.get("derived") or {}).get("KmJ"))],
            ["price, and where to buy", n(lambda r: levels.has_price(lib, r) and (r.get("sources") or r.get("links")))],
            ["torque-speed curve", n(curve)],
            ["datasheet", n(lambda r: any(s["k"] == "datasheet" and s["state"] in ("done", "part") for s in r.get("progress") or []))]]

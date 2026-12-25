"""Study files for the viewer's Thermals module (MODULES.md, Thermals): what stops a machine from holding more, or longer.

    hot = [Joint("elbow", "Elbow", motor="M70", rated=17, parts=["Motors/Upper arm"], at=[450, 90, 220],
                 heat=copper(kt=.17, ratio=20, r_tt=.41, efficiency=.9, idle=1.5), store=(107, 600), limits=(130, 85),
                 cases={"best": Case(.81, .27), "likely": Case(.78, .41), "worst": Case(.70, .58)},
                 torque={"out": (9.3, 4.4)})]                                   # N·m empty, N·m more per kg
    s = study(hot, poses=[{"id": "out", "n": "Straight out", "pose": {}}], title=..., solved={...}, caveats=[...])
    add_air(s, streams, offsets, fan, back, fans=[...]);  s.save("arm.thermals.cvs")

One joint is two lumps, the winding and the housing round it: heat goes winding -> housing -> air. It is the usual first
model of a motor, and all a hold time needs:

    winding:  store_w · dTw/dt = copper(torque, Tw) − (Tw − Th) / r
    housing:  store_h · dTh/dt = (Tw − Th) / r + idle − cool · (Th − room)

`cool` (W/K) comes from an airflow run or a test, `r` (K/W) from the motor. A joint whose load nobody has worked out gets
`heat={"fixed": watts}` and no hold time: say so in `note`. src/modules/thermalmodel.js is the same model for the browser;
tests/thermals.test.mjs and test_thermals.py hold both to the same answers.
"""
from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np

CASES = ("best", "likely", "worst")
STEP, LONG = 1.0, 8 * 3600        # seconds: the time step, and how long "for good" is watched


@dataclass
class Case:
    cool: float                   # W/K from the housing to the room's air
    r: float                      # K/W from the winding to the housing


@dataclass
class Joint:
    id: str
    n: str
    motor: str = ""
    rated: float | None = None    # N·m
    parts: list = field(default_factory=list)       # patterns: what is coloured by this joint's temperature
    at: list | None = None        # where its label points, model coordinates at the file's pose
    on: str | None = None         # the body that point rides on
    heat: dict | None = None      # copper(...) or {"fixed": W}; None: not worked out, drawn as such
    store: tuple = (0, 0)         # J/K, winding and housing
    limits: tuple = (0, 0)        # C, winding and housing
    cases: dict = field(default_factory=dict)       # best, likely, worst -> Case
    torque: dict = field(default_factory=dict)      # pose id -> (N·m with no load, N·m more per kg)
    run_w: float | None = None    # W, what it made in the airflow run (its cooling was solved at this heat)
    breathes: float | None = None  # C, the air its fan takes in
    fan: str | None = None
    note: str = ""
    known: str = "simulated"
    compare: bool = True          # False: its heat in the run was assumed, so its cooling is not set beside the others'


def copper(kt: float, ratio: float, r_tt: float, efficiency: float = 1.0, idle: float = 0.0, alpha: float = 0.00393) -> dict:
    """Copper heat of a three-phase motor standing still under load, W = k · torque² · (1 + alpha (T − 20)).
    kt N·m per A rms at the motor, r_tt terminal to terminal (per phase would be half: check which the maker means)."""
    return {"k": 1.5 * r_tt / (ratio * kt * efficiency) ** 2, "alpha": alpha, "idle": idle}


def watts(heat: dict, torque: float, tw: float) -> float:
    return heat["fixed"] if "fixed" in heat else heat["k"] * torque ** 2 * (1 + heat["alpha"] * (tw - 20))


def hold(j: Joint, torque: float, case: str = "likely", room: float = 25.0) -> dict:
    """From cold at a steady torque: minutes until the first limit (None: never, in eight hours), and the state then."""
    c, (cw, ch), (lw, lh), idle = j.cases[case], j.store, j.limits, j.heat.get("idle", 0.0)
    w = h = room
    q = watts(j.heat, torque, w)
    for s in range(int(LONG / STEP)):
        if w >= lw or h >= lh:
            return {"min": s * STEP / 60, "by": "winding" if w >= lw else "housing", "made": q, "housing": h, "winding": w}
        q = watts(j.heat, torque, w)
        f = (w - h) / c.r
        w += STEP * (q - f) / cw
        h += STEP * (f + idle - c.cool * (h - room)) / ch
    return {"min": None, "by": None, "made": q, "housing": h, "winding": w}


def for_good(j: Joint, case: str = "likely", room: float = 25.0, top: float = 100.0) -> float:
    """The most torque it can hold for ever."""
    lo, hi = 0.0, top
    for _ in range(12):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if hold(j, m, case, room)["min"] is None else (lo, m)
    return lo


def study(joints: list[Joint], poses: list[dict], title: str = "", say: str = "", solved: dict | None = None, room: float = 25.0,
          load: dict | None = None, caveats: list[str] | None = None, known: str = "simulated", **more):
    from .cvs import Study
    ids = [j.id for j in joints]
    if len(set(ids)) != len(ids):
        raise ValueError("two joints share an id")
    pid = {p["id"] for p in poses}
    for j in joints:
        if j.heat is None:
            if not j.note:
                raise ValueError(f"{j.id}: no heat given: say why in note")
            continue
        if set(j.cases) != set(CASES):
            raise ValueError(f"{j.id}: cases must be {', '.join(CASES)}: a hold time without its range is a guess")
        if min(j.store) <= 0 or min(j.limits) <= room:
            raise ValueError(f"{j.id}: store and limits must be real numbers, limits above the room")
        if "fixed" in j.heat and not j.note:
            raise ValueError(f"{j.id}: a fixed heat needs a note: who assumed it")
        if "fixed" not in j.heat and set(j.torque) != pid:
            raise ValueError(f"{j.id}: torque must cover the poses {', '.join(sorted(pid))}")
    s = Study("thermals", title=title, say=say, solved=solved or {}, known=known, caveats=caveats or [], room=room,
              load=load or {"unit": "kg", "max": 4, "at": 2}, poses=poses, **more)
    s["joints"] = [{k: v for k, v in {
        "id": j.id, "n": j.n, "motor": j.motor, "rated": j.rated, "parts": j.parts, "at": j.at, "on": j.on, "heat": j.heat, "store": list(j.store),
        "limits": list(j.limits), "cases": {k: [round(c.cool, 5), round(c.r, 5)] for k, c in j.cases.items()}, "torque": {k: [round(x, 4) for x in t] for k, t in j.torque.items()},
        "run_w": j.run_w, "breathes": j.breathes, "fan": j.fan, "note": j.note, "known": j.known, "compare": None if j.compare else False}.items() if v not in (None, "", [], {})} for j in joints]
    # what this model answers at the load the page opens on: the browser's copy of it is held to these (tests/thermals.test.mjs)
    at = s["load"]["at"]
    s["check"] = [{"joint": j.id, "pose": p, "case": c, "load": at, **{k: v if v is None or isinstance(v, str) else round(v, 3) for k, v in hold(j, abs(t[0] + t[1] * at), c, room).items()}}
                  for j in joints for p, t in j.torque.items() for c in CASES]
    return s


def add_air(s, points, offsets, fan, back, fans: list[dict], colour: dict | None = None):
    """Streams of air. points: (n, 6) x y z (mm), seconds along the stream, temperature (C), speed (m/s); offsets: where each
    stream starts, and the end; fan: which fan each belongs to; back: 1 for streams traced back from an intake."""
    p, o = np.asarray(points, float), np.asarray(offsets, int)
    if p.ndim != 2 or p.shape[1] != 6 or not np.isfinite(p).all():
        raise ValueError("points: six finite numbers each: x y z, s, C, m/s")
    if o[0] != 0 or o[-1] != len(p) or (np.diff(o) < 2).any():
        raise ValueError("offsets must run from 0 to the number of points, two or more points a stream")
    t = p[:, 3].copy()
    for a, b in zip(o[:-1], o[1:]):
        if (np.diff(t[a:b]) < 0).any():
            raise ValueError("time must grow along a stream")
        t[a:b] -= t[a]
    s["air"] = {"xyz": [s.put(p[:, i], quantize=16) for i in range(3)], "t": s.put(t, quantize=16), "temp": s.put(p[:, 4], quantize=8),
                "speed": s.put(p[:, 5], quantize=8), "off": s.put(o, "u4"), "fan": s.put(np.asarray(fan), "u1"), "back": s.put(np.asarray(back), "u1"), "fans": fans, **(colour or {})}


def add_skin(s, pieces: list[dict], **more):
    """Metal the air touches: each {"id", "joint", "v" (n,3) mm, "f" (m,3), "temp" C, "flux" W/m²}."""
    out = []
    for p in pieces:
        v, f = np.asarray(p["v"], float), np.asarray(p["f"], int)
        if f.max() >= len(v) or len(p["temp"]) != len(v) or len(p["flux"]) != len(v):
            raise ValueError(f"{p['id']}: one temperature and one heat flow per point, triangles inside the points")
        out.append({**{k: x for k, x in p.items() if k not in ("v", "f", "temp", "flux")}, "v": [s.put(v[:, i], quantize=16) for i in range(3)],
                    "f": s.put(f.ravel(), "u2" if len(v) < 65536 else "u4"), "temp": s.put(p["temp"], quantize=8), "flux": s.put(np.asarray(p["flux"], float), quantize=8)})
    s["skin"] = {"pieces": out, **more}


def add_cut(s, temp, speed, at: dict):
    """One flat slice of the air, a grid of temperatures and speeds, NaN where there is no air. at: normal axis, its value, x0, y0, step."""
    t, u = np.asarray(temp, float), np.asarray(speed, float)
    ok = np.isfinite(t)
    if not ok.any():
        raise ValueError("the slice has no air in it")
    s["cut"] = {**at, "temp": s.put(np.where(ok, t, t[ok].min()), quantize=8), "speed": s.put(np.where(ok, u, 0), quantize=8), "air": s.put(ok.astype("u1"), "u1")}

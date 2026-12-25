"""Records: a recorded movement of the whole machine, with every number worth seeing along the way (MODULES.md, Record).

    s = record.study("Drives", solved={"date": "2026-01-31", "run": "bench 1"}, caveats=["flat floor"])
    record.channel(s, "lift", "Torque at the lift", "N·m", group="Torque", limit=10, parts=["Lift/Motor"], known="simulated")
    record.vector(s, "load", "Load on the fork", "N", on="Fork", known="simulated")
    record.add(s, "aisle", "Down the aisle", t, pos=metres, quat=wxyz, joints={"Fork": degrees}, ch={"lift": ...}, vec={"load": (force, at)})
    s.save("machine.record.cvs")

pos: metres, z up. quat: w, x, y, z, model to world. joints: by the model's body names, in the joint's own units. A vector is in the
frame of the body it is `on` at the file's pose, or of the world with on="world"; `at` in model units, one point or one per sample.
ground=0.0 in add() is the floor's height in metres; without it the floor lies under the lowest point of the run.
What was not worked out is left out, never written as zero.
"""
from __future__ import annotations

import numpy as np

from .cvs import KNOWN, Study


def study(title: str, **more) -> Study:
    s = Study("record", title=title, **more)
    s["channels"], s["vectors"], s["records"], s["m"] = {}, {}, [], more.get("m", 1000)      # m: model units in a metre
    return s


def channel(s: Study, id: str, n: str, u: str, group: str = "", known: str = "simulated", limit: float | None = None, parts: list[str] | None = None, short: str = "", **more):
    if known not in KNOWN:
        raise ValueError(f"{id}: known is one of {', '.join(KNOWN)}")
    s["channels"][id] = {k: v for k, v in dict(n=n, u=u, group=group or n, known=known, limit=limit, parts=parts, short=short, **more).items() if v not in (None, "", [])}


def vector(s: Study, id: str, n: str, u: str, on: str = "world", known: str = "simulated", group: str = "", **more):
    if known not in KNOWN:
        raise ValueError(f"{id}: known is one of {', '.join(KNOWN)}")
    s["vectors"][id] = {k: v for k, v in dict(n=n, u=u, on=on, known=known, group=group or n, **more).items() if v not in (None, "")}


def add(s: Study, id: str, n: str, t, pos=None, quat=None, joints=None, ch=None, vec=None, say: str = "", group: str = "", marks=None, phases=None, ok: bool | None = None, **more):
    t = np.asarray(t, float)
    k = len(t)
    if k < 2 or not (np.diff(t) > 0).all():
        raise ValueError(f"{id}: times must rise, at least two of them")
    if any(f["id"] == id for f in s["records"]):
        raise ValueError(f"{id}: twice")

    def arr(name, a, w):
        a = np.asarray(a, float)
        if a.shape != ((k,) if w == 1 else (k, w)):
            raise ValueError(f"{id}, {name}: {a.shape}, expected {k} samples of {w}")
        return s.put(a, quantize=16) if w != 4 else s.put(a.astype("f4"))
    f = {"id": id, "n": n, "say": say, "group": group, "t": s.put(t.astype("f4")), "marks": marks or [], "phases": phases or [], **more}
    if ok is not None:
        f["ok"] = bool(ok)
    if pos is not None:
        f["pos"] = arr("pos", pos, 3)
    if quat is not None:
        q = np.asarray(quat, float)
        q = q / np.linalg.norm(q, axis=1)[:, None]
        for i in range(1, k):                    # the short way round between samples
            if q[i] @ q[i - 1] < 0:
                q[i] = -q[i]
        f["quat"] = arr("quat", q, 4)
    f["joints"] = {b: arr(b, a, 1) for b, a in (joints or {}).items()}
    f["ch"] = {}
    for c, a in (ch or {}).items():
        if c not in s["channels"]:
            raise ValueError(f"{id}: channel {c!r} is not described; call channel() first")
        f["ch"][c] = arr(c, a, 1)
    f["vec"] = {}
    for c, (a, at) in (vec or {}).items():
        if c not in s["vectors"]:
            raise ValueError(f"{id}: vector {c!r} is not described; call vector() first")
        a, at = np.asarray(a, float), np.asarray(at, float)              # one arrow (k, 3) or several (k, how many, 3)
        a = a[:, None] if a.ndim == 2 else a
        if a.ndim != 3 or a.shape[0] != k or a.shape[2] != 3 or (at.shape != (3,) and at.shape != a.shape and at.shape != (k, 3)):
            raise ValueError(f"{id}, {c}: {a.shape} at {at.shape}, expected {k} samples of 3, or of several times 3")
        f["vec"][c] = s.put(a, quantize=16)
        f.setdefault("at", {})[c] = [round(float(x), 3) for x in at] if at.shape == (3,) else s.put(at.reshape(a.shape), quantize=16)
    s["records"].append(f)
    return f

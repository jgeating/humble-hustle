"""Write the study the Structures module draws (MODULES.md, Structures): how a chain of bodies gives way at its end, and because of what.

    s = structures(bodies, joints, bars, tip, cases, title=..., solved=..., checks=[...])     # checks the numbers, or raises
    s.save("arm.structures.cvs")

Lengths mm, forces N, moments N mm, weights kg. Everything is in the drawing's axes at the pose of the model file.

  bodies  what moves together, from the ground out: {"n": name in the model file, "kg", "com": [x, y, z], "inertia": [xx, yy, zz, xy, xz, yz]}
  joints  between body i and i + 1: {"id", "n", "o": the bearing's centre, "axes": [x, y, turning axis], "turn": {"o", "d", "home"} (the
          model file's joint), "k": {"likely" | "soft" | "stiff": [3 shifts N/mm, 2 tilts and the turn N mm/rad]}, "play": {"deg", "known"}}
  bars    what the chart counts, each {"id", "n", "kind", "parts": patterns to light up, "known", "seen": can the output encoder see it},
          and either "joint": number and "part": "gear" | "bearing", or "body": number and "X": (6, 9) how the next joint's centre moves
          per unit load. "bends": [{"parts", "at", "size", "k": (terms, 3, 9)}] the shape (bend() makes one), "carry": {other bar's
          id: (6, 9)} how it moves the rest of its body, about the next joint's centre.
  cases   {"id", "n", "say": "2 kg straight out sinks the tool", "pose": {body: degrees}, "tip": [6], "weight": bool, "spin": None, "read": "move" | "turn"}
  checks  the same load solved with the whole assembly at once: {"case": {...}, "shift": [x, y, z]}; the sum must agree within `within`
"""
from __future__ import annotations

import numpy as np

from .cvs import Study

LOADS = 9
G = 9.80665


def powers(n: int) -> np.ndarray:
    """Exponents of 1, x, y, z, x², xy ... up to degree n. The viewer reads them in this order (src/modules/chain.js)."""
    return np.array([(i, j, d - i - j) for d in range(n + 1) for i in range(d, -1, -1) for j in range(d - i, -1, -1)])


def terms(x, at, size, n: int) -> np.ndarray:
    q = (np.asarray(x, float) - at) / size
    return np.prod(q[:, None, :] ** powers(n)[None], axis=2)


def bend(x, u, parts, degree: int = 3) -> dict:
    """The solved movement of one part, (points, 3, 9), as a smooth polynomial of the place: a few hundred numbers instead of
    one per point, and it bends the viewer's own mesh, its edges and any added points alike. "off": the largest miss, as a
    share of the part's own largest bending, so a part too intricate for it shows up."""
    x, u = np.asarray(x, float), np.asarray(u, float)
    lo, hi = x.min(0), x.max(0)
    at, size = (lo + hi) / 2, np.maximum((hi - lo) / 2, 1.0)
    A = terms(x, at, size, degree)
    k = np.linalg.lstsq(A, u.reshape(len(x), -1), rcond=1e-3)[0]      # points on a thin wall leave some terms undecided: those stay out, or they blow up between the points
    miss = np.abs(A @ k - u.reshape(len(x), -1)).reshape(u.shape).max((0, 1))
    return {"parts": list(parts), "at": at, "size": size, "n": degree, "k": k.reshape(-1, 3, u.shape[2]), "miss": miss}


def _turn(d, deg):
    d = np.asarray(d, float) / np.linalg.norm(d)
    K = np.array([[0, -d[2], d[1]], [d[2], 0, -d[0]], [-d[1], d[0], 0]])
    a = np.radians(deg)
    return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K


def tool(bodies, joints, bars, tip, case, est: str = "likely", on=lambda b: True) -> dict:
    """The tool's movement for one case, by the same sums as the viewer (not for "spin"): total and per bar, in mm."""
    n = len(bodies)
    R, c = [np.eye(3)], [np.zeros(3)]
    for i, j in enumerate(joints):
        t = j["turn"]; Q = _turn(t["d"], case.get("pose", {}).get(bodies[i + 1]["n"], t.get("home", 0)) - t.get("home", 0)); o = np.asarray(t["o"], float)
        R.append(R[i] @ Q); c.append(R[i] @ o + c[i] - R[i + 1] @ o)
    out = [R[i] @ np.asarray(joints[i]["o"] if i < n - 1 else tip, float) + c[i] for i in range(n)]
    f, m = np.array(case.get("tip", [0] * 6)[:3], float), np.array(case.get("tip", [0] * 6)[3:], float)
    g = np.array([0, 0, -1.0 if case.get("weight") else 0.0])
    L, W = {}, {}
    for i in range(n - 1, -1, -1):
        L[i] = np.r_[R[i].T @ f, R[i].T @ m, R[i].T @ g]
        if i:
            w = g * bodies[i]["kg"] * G; cg = R[i] @ np.asarray(bodies[i]["com"], float) + c[i]
            m = m + np.cross(out[i] - out[i - 1], f) + np.cross(cg - out[i - 1], w); f = f + w; W[i - 1] = (f, m)
    part, turned = {}, {}
    for b in bars:
        if b.get("joint") is not None:
            i = b["joint"]; A = np.asarray(joints[i]["axes"], float) @ R[i].T; k = np.asarray(joints[i]["k"][est], float); F, M = A @ W[i][0], A @ W[i][1]
            u, r = (np.zeros(3), np.r_[0, 0, M[2] / k[5]]) if b["part"] == "gear" else (F / k[:3], np.r_[M[:2] / k[3:5], 0]); u, r = A.T @ u, A.T @ r
        else:
            i = b["body"]; X = np.asarray(b["X"], float) @ L[i]; u, r = R[i] @ X[:3], R[i] @ X[3:]
        part[b["id"]], turned[b["id"]] = u + np.cross(r, out[-1] - out[i]), r
    use = [b["id"] for b in bars if on(b)]
    return {"shift": sum((part[i] for i in use), np.zeros(3)), "turn": sum((turned[i] for i in use), np.zeros(3)), "bars": part}


def structures(bodies, joints, bars, tip, cases, *, kinds, checks=(), within: float = 0.01, mesh=(), stress=(), title="", say="", solved=None, caveats=(), **more) -> Study:
    """Check it all and put it in a Study. mesh: [{"nodes", "mm": [per case]}], coarse to fine. stress: parts with a result of
    their own: {"parts", "file" (beside the study), "n", "say", "status", "shape"}. kinds: [{"id", "n"}] in no order."""
    ids = [b["id"] for b in bars]
    if len(set(ids)) != len(ids):
        raise ValueError("two bars share an id")
    if len(joints) != len(bodies) - 1:
        raise ValueError("a chain of n bodies has n - 1 joints")
    known = {k["id"] for k in kinds}
    for b in bars:
        if b["kind"] not in known:
            raise ValueError(f"bar {b['id']!r}: kind {b['kind']!r} is not in kinds")
        if b.get("joint") is None and np.asarray(b["X"]).shape != (6, LOADS):
            raise ValueError(f"bar {b['id']!r}: X must be 6 x {LOADS}")
        if b.get("known") not in ("measured", "simulated", "estimated", "guess"):
            raise ValueError(f"bar {b['id']!r}: say how it is known")
    done = []
    for c in checks:
        a, w = tool(bodies, joints, bars, tip, c["case"])["shift"], np.asarray(c["shift"], float)
        off = float(np.linalg.norm(a - w) / np.linalg.norm(w)); done.append({"n": c["n"], "sum": float(np.linalg.norm(a)), "whole": float(np.linalg.norm(w)), "off": off})
        if off > within:
            raise ValueError(f"check {c['n']!r}: the bars add up to {np.round(a, 5)} but the whole assembly moved {np.round(w, 5)} ({off:.1%} apart)")
    s = Study("structures", title=title, say=say, solved=solved, known="simulated", caveats=list(caveats), **more)
    out = []
    for b in bars:
        q = {k: v for k, v in b.items() if k not in ("X", "bends", "carry")}
        if b.get("joint") is None:
            q["X"] = s.put(np.asarray(b["X"], float), "f8")
            q["bends"] = [{"parts": e["parts"], "at": [round(float(v), 3) for v in e["at"]], "size": [round(float(v), 3) for v in e["size"]], "n": e["n"], "k": s.put(e["k"], "f4")} for e in b.get("bends", [])]
            q["carry"] = {k: s.put(v, "f4") for k, v in b.get("carry", {}).items()}
        out.append(q)
    s["g"], s["bodies"], s["joints"], s["tip"], s["bars"], s["kinds"], s["cases"] = G, bodies, joints, {"o": list(map(float, tip))}, out, list(kinds), list(cases)
    s["checks"], s["mesh"], s["stress"] = done, list(mesh), list(stress)
    return s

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
  cases   {"id", "n", "say": "2 kg straight out sinks the tool", "pose": {body: degrees}, "tip": [6], "weight": bool, "spin": None, "read": "move" | "turn", "about": the room axis a turn is read about}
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


STATUS = ("holds", "marginal", "fails", "not judged")


def mises(s) -> np.ndarray:
    """Von Mises of (..., 6) components xx yy zz xy yz zx, true shear."""
    s = np.asarray(s, float)
    return np.sqrt(np.maximum(0, .5 * ((s[..., 0] - s[..., 1]) ** 2 + (s[..., 1] - s[..., 2]) ** 2 + (s[..., 2] - s[..., 0]) ** 2) + 3 * (s[..., 3:] ** 2).sum(-1)))


def add_skins(s: Study, skins, *, within: float = 0.02, open_on: str | None = None, unsure_say: str = "", margin: float | None = None) -> Study:
    """Solved stress on the parts' own surfaces, for the Stress page. Changes the study and returns it.

    Each skin: "n", "parts" (patterns), "bar" (a metal bar's id) or "body" (number), "P" (n, 3) mm, "T" (m, 3) triangles, closed;
      "S" (n, 9, 6) int16 with "k" (9, 6): stress = S / 32767 * k, MPa per unit load, in the body's axes, components xx yy zz xy yz zx;
      "pre" (n, 6) int16 with "prek" (6): what is there with no load, such as bolts tightened, and "preSay" how fair adding it is;
      "limit" MPa and "limitName", or "mats" [{"limit", "limitName"}] with "mat" (n) uint8; "unsure" (n) uint8: 1 where the number
      is not to be trusted, and "unsureWhy" the reason, its first sentence able to stand alone; "reads", "mesh", "date", "run", "shape", "label" the name shown;
      "whole": loads solved whole on this part by itself: {"case", "n", "vm" (n) uint16 with "a", "b", "disp" (n, 3) int16 with "k",
      "status", "verdict", "shape", "short" (its name in the menu, up to about 30 letters), "peak", "at", "peakNote"}; a skin may have these and no "S";
      "checks": [{"case", "sure": [sum, solved whole]}] the peak where it is trusted. More than `within` apart is refused.

    margin: every limit on the page is yield divided by this. A case of the study may have "stressSay", a line shown with its stress."""
    bars, cases, out = {b["id"]: b for b in s["bars"]}, {c["id"] for c in s["cases"]}, []
    for q in skins:
        name = q["n"]; P, T = np.asarray(q["P"], "f4"), np.asarray(q["T"]); n = len(P)
        def bad(why): raise ValueError(f"skin {name!r}: {why}")
        if any(o["n"] == name for o in out): bad("two skins share a name")
        if q.get("bar") is not None and (q["bar"] not in bars or "body" not in bars[q["bar"]]): bad(f"bar {q['bar']!r} is not a metal bar of this study")
        if q.get("bar") is None and q.get("body") is None: bad("say its bar or its body")
        if T.min() < 0 or T.max() >= n: bad("a triangle names a point that is not there")
        e = np.sort(np.concatenate([T[:, :2], T[:, 1:], T[:, [2, 0]]]).astype("i8"), 1)
        if (np.unique(e, axis=0, return_counts=True)[1] % 2).any(): bad("the surface is not closed")
        a, b, c = P[T[:, 0]].astype(float), P[T[:, 1]], P[T[:, 2]]
        if (a * np.cross(b - a, c - a)).sum() <= 0: bad("the triangles face inwards")
        if not q.get("limit") and not q.get("mats"): bad("no limit")
        if "S" not in q and not q.get("whole"): bad("neither unit loads nor a load solved whole")
        x = {k: v for k, v in q.items() if k not in ("P", "T", "S", "k", "pre", "prek", "unsure", "mat", "whole")}
        x["P"], x["T"] = s.put(P, "f4"), s.put(T, "u4")
        if "S" in q:
            if np.shape(q["S"]) != (n, LOADS, 6) or np.shape(q["k"]) != (LOADS, 6): bad(f"S must be {n} x {LOADS} x 6 and k {LOADS} x 6")
            x["S"], x["k"] = s.put(q["S"], "i2"), s.put(q["k"], "f4")
            if not q.get("checks"): bad("no check of the sum against a load solved whole")
            for ch in q["checks"]:
                have, want = ch["sure"]
                if abs(have - want) > within * max(abs(want), 1e-9) and abs(have - want) > 0.05: bad(f"case {ch['case']!r}: the sum gives {have:.2f} MPa and the whole solve {want:.2f}")
        if "pre" in q:
            if np.shape(q["pre"]) != (n, 6): bad("pre must be one row of six per point")
            if not q.get("preSay"): bad("say how fair it is to add `pre` to the loads (preSay)")
            x["pre"], x["prek"] = s.put(q["pre"], "i2"), s.put(q["prek"], "f4")
        for k in ("unsure", "mat"):
            if k in q:
                if len(q[k]) != n: bad(f"{k} must have one number per point")
                x[k] = s.put(q[k], "u1")
        if "unsure" in q and np.asarray(q["unsure"]).all(): bad("no point is to be trusted")
        w = []
        for y in q.get("whole", []):
            if y.get("status") not in STATUS: bad(f"load {y['n']!r}: status is one of {', '.join(STATUS)}")
            if len(y["vm"]) != n: bad(f"load {y['n']!r}: one number per point of this surface; a load solved on another shape is a skin of its own")
            z = {k: v for k, v in y.items() if k not in ("vm", "disp")}; z["vm"] = s.put(y["vm"], "u2")
            if "disp" in y: z["disp"] = s.put(y["disp"], "i2")
            w.append(z)
        if w: x["whole"] = w
        out.append(x)
    if open_on is not None:
        if open_on not in cases: raise ValueError(f"open_on: no case {open_on!r}")
        s["open"] = open_on
    s["skins"] = out
    if margin: s["margin"] = float(margin)
    if unsure_say: s["unsureSay"] = unsure_say
    return s

"""The .cvz model file: gzip of b"CVZ1", a little-endian uint32 header length, the JSON header (padded to 4 bytes)
and one binary block. See ../FORMAT.md.

Each mesh stores its points as uint16 inside its own bounding box (16 bits over the box: 15 µm on a 1 m part),
triangle indices as uint16 when they fit, else uint32, and its CAD edges as quantized segment pairs. The viewer
smooths normals itself, so none are stored.
"""
from __future__ import annotations

import gzip
import json
import struct
import warnings
from dataclasses import dataclass, field

import numpy as np


@dataclass
class Mesh:
    pos: np.ndarray                    # (n, 3) float, world units
    tri: np.ndarray                    # (m, 3) int
    edges: np.ndarray | None = None    # (k, 2, 3) sharp CAD edges as segments
    soft: np.ndarray | None = None     # (k, 2, 3) tangent edges (fillet boundaries), hidden by default
    faces: list | None = None          # per CAD face, in triangle order: [triangles, type, area, ...] (FORMAT.md)
    edge_info: list | None = None      # per CAD edge, sharp then soft, in segment order: [segments, type, length, ...]
    values: dict | None = None         # simulation results: load case id -> one number per point (results.py)
    moves: dict | None = None          # load case id -> displacement of each point, (n, 3), model units
    limit: float | None = None         # this part's own limit (another metal), over the load case's


@dataclass
class Part:
    name: str
    mesh: int
    color: str = "#a8adb3"
    alpha: float = 1.0
    group: str = ""                    # path in the parts tree, "Arm/Wrist"
    matrix: list | None = None         # 16 numbers, row-major placement of the mesh (instances share one mesh)
    explode: list | None = None        # [dx, dy, dz] at full explode; none: away from the middle
    mat: str = ""                      # steel, aluminium, brass, copper, plastic, rubber, pcb, glass (photo mode)
    hash: str = ""                     # fingerprint of the geometry: unchanged parts compare equal between versions
    hidden: bool = False
    body: str = ""                     # kinematic body it rides on ("upper arm"); FORMAT.md, Kinematics
    extra: dict = field(default_factory=dict)


def _quant(a: np.ndarray, lo: np.ndarray, ext: np.ndarray) -> np.ndarray:
    return np.clip(np.rint((a.reshape(-1, 3) - lo) / ext * 65535), 0, 65535).astype("<u2")


def mirrored(matrix) -> bool:
    """A placement that flips handedness. Right for one half of a mirrored pair, wrong for a whole model."""
    return matrix is not None and np.linalg.det(np.asarray(matrix, float).reshape(4, 4)[:3, :3]) < 0


def check_motions(motions: list, bodies: list | None) -> list:
    """Motions (FORMAT.md) that name real joints and stay inside their limits; else ValueError. The viewer stops a joint
    at its limit, which would show a motion the mechanism does not make."""
    joints = {b["n"]: b["joint"] for b in bodies or [] if b.get("joint")}
    for m in motions:
        if not m.get("n") or not m.get("joints"):
            raise ValueError("a motion needs a name `n` and `joints`")
        for name, j in m["joints"].items():
            if name not in joints:
                raise ValueError(f"motion {m['n']!r}: no jointed body {name!r}; there are {', '.join(joints) or 'none'}")
            if j.get("x", 1) != int(j.get("x", 1)):
                raise ValueError(f"motion {m['n']!r}, {name!r}: x must be a whole number, or the cycle jumps where it repeats")
            c, a = j.get("c", joints[name].get("home", 0)), abs(j.get("a", 0))
            lo, hi = (min(j["q"]), max(j["q"])) if j.get("q") else (c - a, c + a)
            if lo < joints[name].get("lo", -180) - 1e-6 or hi > joints[name].get("hi", 180) + 1e-6:
                raise ValueError(f"motion {m['n']!r}: {name!r} goes {lo:g} to {hi:g}, past its limits {joints[name].get('lo', -180):g} to {joints[name].get('hi', 180):g}")
    return motions


def encode(meshes: list[Mesh], parts: list[Part], title: str = "", units: str = "mm", views: list | None = None,
           meta: dict | None = None, note: str = "", time: str = "", version: int | None = None, level: int = 1,
           bodies: list | None = None, results: list | None = None, motions: list | None = None) -> bytes:
    """level: gzip level. 1 (default) is within about 1 % of 9 in size on meshes and several times faster;
    0 writes the file uncompressed (the viewer reads both), for local renders where size does not matter."""
    blob, hm = bytearray(), []
    res = {c["id"]: {**c, "f": {}} for c in results or []}

    def put(arr: np.ndarray) -> list[int]:
        b = arr.tobytes()
        off = len(blob)
        blob.extend(b)
        blob.extend(b"\0" * ((4 - len(b) % 4) % 4))
        return [off, len(b)]

    for m in meshes:
        pos = np.asarray(m.pos, np.float64).reshape(-1, 3)
        tri = np.asarray(m.tri, np.int64).reshape(-1, 3)
        pts = [pos] + [np.asarray(e, np.float64).reshape(-1, 3) for e in (m.edges, m.soft) if e is not None and len(e)]
        allp = np.concatenate(pts) if pts else np.zeros((1, 3))
        lo, hi = allp.min(0), allp.max(0)
        ext = np.maximum(hi - lo, 1e-6)
        rec = {"bb": [round(float(x), 6) for x in (*lo, *(lo + ext))], "nv": int(len(pos)), "nt": int(len(tri))}
        rec["p"] = put(_quant(pos, lo, ext))
        if len(pos) <= 65535:
            rec["i"], rec["w"] = put(tri.astype("<u2")), 2
        else:
            rec["i"], rec["w"] = put(tri.astype("<u4")), 4
        if m.edges is not None and len(m.edges):
            rec["e"] = put(_quant(np.asarray(m.edges), lo, ext))
        if m.soft is not None and len(m.soft):
            rec["s"] = put(_quant(np.asarray(m.soft), lo, ext))
        if m.faces:
            rec["f"] = m.faces
        if m.edge_info:
            rec["g"] = m.edge_info
        hm.append(rec)
        for cid, val in (m.values or {}).items():
            if cid not in res:
                raise ValueError(f"values for load case {cid!r}, which is not in results")
            val = np.asarray(val, np.float64).reshape(-1)
            if len(val) != len(pos) or not np.isfinite(val).all():
                raise ValueError(f"load case {cid!r}: {len(val)} values for {len(pos)} points, all must be numbers")
            a, b = float(val.min()), float(val.max())
            res[cid]["f"][str(len(hm) - 1)] = [*put(np.rint((val - a) / max(b - a, 1e-12) * 65535).astype("<u2")), a, b]
            if m.limit is not None:
                res[cid].setdefault("limits", {})[str(len(hm) - 1)] = float(m.limit)
            if m.moves and cid in m.moves:
                d = np.asarray(m.moves[cid], np.float64).reshape(-1, 3)
                if len(d) != len(pos) or not np.isfinite(d).all():
                    raise ValueError(f"load case {cid!r}: {len(d)} displacements for {len(pos)} points, all must be numbers")
                k = max(float(np.abs(d).max()), 1e-12)
                res[cid].setdefault("d", {})[str(len(hm) - 1)] = [*put(np.rint(d / k * 32767).astype("<i2")), k]

    hp = []
    for p in parts:
        r = {"n": p.name, "c": p.color, "m": p.mesh}
        if p.alpha < 1: r["a"] = round(float(p.alpha), 3)
        if p.group: r["g"] = p.group
        if p.matrix is not None: r["x"] = [round(float(v), 6) for v in p.matrix]
        if p.explode is not None: r["e"] = [round(float(v), 4) for v in p.explode]
        if p.mat: r["mat"] = p.mat
        if p.hash: r["h"] = p.hash
        if p.hidden: r["o"] = 0
        if p.body: r["k"] = p.body
        r.update(p.extra)
        hp.append(r)

    if len(parts) > 1 and sum(mirrored(p.matrix) for p in parts) > 0.9 * len(parts):
        warnings.warn(f"cadview: {title or 'model'}: nearly every part is placed mirrored, so this is probably the mirror image of the design "
                      "(a turn or axis-change matrix with determinant -1)", stacklevel=2)
    head = {"format": "cvz", "version": 1, "title": title, "units": units, "meshes": hm, "parts": hp}
    if views: head["views"] = views
    if bodies: head["bodies"] = bodies
    if motions: head["motions"] = check_motions(motions, bodies)
    if res:
        empty = [k for k, c in res.items() if not c["f"]]
        if empty:
            raise ValueError(f"load cases without values: {', '.join(empty)}")
        head["results"] = list(res.values())
    if meta: head["meta"] = meta
    if note: head["note"] = note
    if time: head["time"] = time
    if version is not None: head["v"] = version
    hj = json.dumps(head, separators=(",", ":")).encode()
    raw = b"CVZ1" + struct.pack("<I", len(hj)) + hj + b"\0" * ((4 - len(hj) % 4) % 4) + bytes(blob)
    return gzip.compress(raw, level, mtime=0) if level else raw


def decode(data: bytes) -> dict:
    """The header and meshes back as numpy arrays (for tests and tools). To write a changed file, pass every field on:
    Mesh(**mesh) for mesh in decode(data)["meshes"]. Leaving out `faces` costs the true shading and measuring."""
    if data[:2] == b"\x1f\x8b":
        data = gzip.decompress(data)
    assert data[:4] == b"CVZ1", "not a cvz file"
    n = struct.unpack("<I", data[4:8])[0]
    head = json.loads(data[8:8 + n])
    base = 8 + n + (4 - n % 4) % 4

    def arr(r, dt):
        return np.frombuffer(data, dt, r[1] // np.dtype(dt).itemsize, base + r[0])

    out = []
    for m in head["meshes"]:
        lo, hi = np.array(m["bb"][:3]), np.array(m["bb"][3:])
        deq = lambda r: lo + arr(r, "<u2").reshape(-1, 3) / 65535 * (hi - lo)
        out.append({"pos": deq(m["p"]), "tri": arr(m["i"], "<u2" if m["w"] == 2 else "<u4").reshape(-1, 3),
                    "edges": deq(m["e"]).reshape(-1, 2, 3) if "e" in m else None,
                    "soft": deq(m["s"]).reshape(-1, 2, 3) if "s" in m else None,
                    "faces": m.get("f"), "edge_info": m.get("g")})
    return {"head": head, "meshes": out}

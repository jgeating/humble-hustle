"""build123d / Open CASCADE shapes to viewer meshes, with their real CAD edges.

    meshes, parts = collect([housing, {"shape": shaft, "color": "#b0b5ba", "mat": "steel"}, screws_compound])

Accepted items: any build123d Shape (a Compound with children is walked as an assembly, its labels becoming the
parts tree), a dict with "shape" and part fields (name, color, alpha, group, explode, mat, hidden), a
(points, triangles) pair, or a list of those. Repeated parts (the same geometry at different locations, such as
screws) are meshed once and placed by matrix.
"""
from __future__ import annotations

import hashlib
import json

import numpy as np

from .cvz import Mesh, Part

PALETTE = ["#9aa7b4", "#c8a26b", "#7d9e86", "#b48a8a", "#8c8fb8", "#a3a3a3", "#c9b25b", "#6f9bb0", "#b08cb0", "#93a96b"]


def _occ():
    from OCP.BRep import BRep_Tool
    from OCP.BRepAdaptor import BRepAdaptor_Curve, BRepAdaptor_Surface
    from OCP.BRepGProp import BRepGProp, BRepGProp_Face
    from OCP.GCPnts import GCPnts_AbscissaPoint
    from OCP.GeomAbs import GeomAbs_Circle, GeomAbs_Cone, GeomAbs_Cylinder, GeomAbs_Line, GeomAbs_Plane, GeomAbs_Sphere, GeomAbs_Torus
    from OCP.GProp import GProp_GProps
    from OCP.gp import gp_Pnt, gp_Vec
    from OCP.BRepLib import BRepLib
    from OCP.BRepMesh import BRepMesh_IncrementalMesh
    from OCP.BRepTools import BRepTools
    from OCP.GCPnts import GCPnts_TangentialDeflection
    from OCP.GeomAbs import GeomAbs_C0
    from OCP.TopAbs import TopAbs_EDGE, TopAbs_FACE, TopAbs_REVERSED
    from OCP.TopExp import TopExp, TopExp_Explorer
    from OCP.TopLoc import TopLoc_Location
    from OCP.TopoDS import TopoDS
    return locals()


def _as(o, kind):
    """TopoDS.Face_s in most OCP builds, TopoDS.Face in some."""
    t = o["TopoDS"]
    return getattr(t, kind + "_s", None) or getattr(t, kind)


R = lambda v, n=5: round(float(v), n)
_xyz = lambda p: [R(p.X()), R(p.Y()), R(p.Z())]


def _face_info(face, o) -> list:
    """What a face is, for picking and measuring in the viewer: [type, area, ...]. Normals point out of the material.
      p plane     [ox, oy, oz, nx, ny, nz]
      c cylinder  [ox, oy, oz, dx, dy, dz, r, inner]      inner 1: a hole (material outside the surface)
      k cone      [apex xyz, axis xyz, half-angle (rad), inner]
      s sphere    [cx, cy, cz, r, inner]
      t torus     [cx, cy, cz, dx, dy, dz, R, r]
      o other     []"""
    pr = o["GProp_GProps"]()
    o["BRepGProp"].SurfaceProperties_s(face, pr)
    area = R(pr.Mass(), 4)
    try:
        s = o["BRepAdaptor_Surface"](face, True)
        t = s.GetType()
        gf = o["BRepGProp_Face"](face)
        u0, u1, v0, v1 = gf.Bounds()
        pnt, nrm = o["gp_Pnt"](), o["gp_Vec"]()
        gf.Normal((u0 + u1) / 2, (v0 + v1) / 2, pnt, nrm)         # respects the face's orientation: out of the material
        nl = nrm.Magnitude() or 1.0
        n = [nrm.X() / nl, nrm.Y() / nl, nrm.Z() / nl]
        if t == o["GeomAbs_Plane"]:
            return ["p", area, *_xyz(pnt), *(R(v, 7) for v in n)]
        if t in (o["GeomAbs_Cylinder"], o["GeomAbs_Cone"], o["GeomAbs_Sphere"]):
            g = s.Cylinder() if t == o["GeomAbs_Cylinder"] else s.Cone() if t == o["GeomAbs_Cone"] else s.Sphere()
            c = g.Location()
            radial = [pnt.X() - c.X(), pnt.Y() - c.Y(), pnt.Z() - c.Z()]
            if t != o["GeomAbs_Sphere"]:
                d = g.Axis().Direction()
                dd = [d.X(), d.Y(), d.Z()]
                k = sum(a * b for a, b in zip(radial, dd))
                radial = [a - k * b for a, b in zip(radial, dd)]
            inner = int(sum(a * b for a, b in zip(radial, n)) < 0)
            if t == o["GeomAbs_Cylinder"]:
                return ["c", area, *_xyz(c), *(R(v, 7) for v in dd), R(g.Radius()), inner]
            if t == o["GeomAbs_Cone"]:
                return ["k", area, *_xyz(g.Apex()), *(R(v, 7) for v in dd), R(g.SemiAngle(), 7), inner]
            return ["s", area, *_xyz(c), R(g.Radius()), inner]
        if t == o["GeomAbs_Torus"]:
            g = s.Torus()
            d = g.Axis().Direction()
            return ["t", area, *_xyz(g.Location()), R(d.X(), 7), R(d.Y(), 7), R(d.Z(), 7), R(g.MajorRadius()), R(g.MinorRadius())]
    except Exception:
        pass
    return ["o", area]


def _edge_info(c, o) -> list:
    """[type, length, ...] of an edge: l line [ax, ay, az, bx, by, bz]; c circle or arc [cx, cy, cz, dx, dy, dz, r];
    o other []."""
    try:
        length = R(o["GCPnts_AbscissaPoint"].Length_s(c), 5)
    except Exception:
        length = 0.0
    t = c.GetType()
    if t == o["GeomAbs_Line"]:
        return ["l", length, *_xyz(c.Value(c.FirstParameter())), *_xyz(c.Value(c.LastParameter()))]
    if t == o["GeomAbs_Circle"]:
        ci = c.Circle()
        d = ci.Axis().Direction()
        return ["c", length, *_xyz(ci.Location()), R(d.X(), 7), R(d.Y(), 7), R(d.Z(), 7), R(ci.Radius())]
    return ["o", length]


def mesh_shape(topo, tol: float = 0.02, ang: float = 0.25, edges: bool = True, faces: bool = True) -> Mesh:
    """Triangles of an OCP TopoDS_Shape, welded, and its edges as polyline segments. tol: chord error in model
    units; ang: angle between neighbouring facets in radians (0.25: 25 facets round a circle). faces: keep which
    triangles belong to which CAD face, and what each face and edge is (plane, cylinder...), for picking and measuring."""
    o = _occ()
    o["BRepTools"].Clean_s(topo)
    o["BRepMesh_IncrementalMesh"](topo, tol, False, ang, True)
    P, T, F, info, base = [], [], [], [], 0
    ex = o["TopExp_Explorer"](topo, o["TopAbs_FACE"])
    while ex.More():
        face = _as(o, "Face")(ex.Current())
        loc = o["TopLoc_Location"]()
        tri = o["BRep_Tool"].Triangulation_s(face, loc)
        if tri is not None and tri.NbTriangles():
            tr = loc.Transformation()
            n = tri.NbNodes()
            pts = np.empty((n, 3))
            for i in range(n):
                p = tri.Node(i + 1).Transformed(tr)
                pts[i] = (p.X(), p.Y(), p.Z())
            m = tri.NbTriangles()
            tt = np.empty((m, 3), np.int64)
            for i in range(m):
                a, b, c = tri.Triangle(i + 1).Get()
                tt[i] = (a, b, c)
            tt -= 1
            if face.Orientation() == o["TopAbs_REVERSED"]:
                tt = tt[:, [0, 2, 1]]
            P.append(pts)
            T.append(tt + base)
            F.append(np.full(m, len(info)))
            info.append(_face_info(face, o) if faces else None)
            base += n
        ex.Next()
    if not P:
        return Mesh(np.zeros((0, 3)), np.zeros((0, 3), np.int64))
    pos, tri, fid = np.concatenate(P), np.concatenate(T), np.concatenate(F)
    # weld points shared by neighbouring faces so the viewer can smooth across tangent faces
    key = np.round(pos / max(tol * 1e-3, 1e-7)).astype(np.int64)
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    pos, tri = pos[first], inv.reshape(-1)[tri]
    keep = (tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 2] != tri[:, 0])
    tri, fid = tri[keep], fid[keep]
    sharp, soft, einfo = (_edges(topo, tol, ang, o, faces) if edges else (None, None, None))
    fl = None
    if faces:                       # triangles stay in face order: each face is a run of triangles
        counts = np.bincount(fid, minlength=len(info))
        fl = [[int(k), *f] for k, f in zip(counts, info)]
    return Mesh(pos.astype(np.float32), tri, sharp, soft, fl, einfo)


def _edges(topo, tol, ang, o, info=True):
    """Each edge as segments; seams of closed faces and degenerate edges left out; edges where the two faces meet
    tangentially (fillet boundaries) apart, as `soft`. With info: [segments, type, length, ...] per edge, sharp
    edges first, then soft ones, in the order of their segments."""
    from build123d import Shape
    o["BRepLib"].EncodeRegularity_s(topo, 1e-3)
    owners: dict = {}                                   # edge -> the faces it bounds (hash ignores orientation)
    for f in Shape.cast(topo).faces():
        for e in f.edges():
            owners.setdefault(hash(e), (e, []))[1].append(f.wrapped)
    sharp, soft, si, oi = [], [], [], []
    for e_, fl in owners.values():
        e = e_.wrapped
        if o["BRep_Tool"].Degenerated_s(e):
            continue
        faces = fl
        if faces and any(o["BRep_Tool"].IsClosed_s(e, f) for f in faces):
            continue                                                       # a seam: not a real edge
        smooth = len(faces) == 2 and not faces[0].IsSame(faces[1]) and o["BRep_Tool"].Continuity_s(e, faces[0], faces[1]) != o["GeomAbs_C0"]
        try:
            c = o["BRepAdaptor_Curve"](e)
            d = o["GCPnts_TangentialDeflection"](c, ang, tol)
            pts = np.array([[q.X(), q.Y(), q.Z()] for q in (d.Value(k) for k in range(1, d.NbPoints() + 1))])
        except Exception:
            continue
        if len(pts) < 2:
            continue
        seg = np.stack([pts[:-1], pts[1:]], 1)
        (soft if smooth else sharp).append(seg)
        if info:
            (oi if smooth else si).append([len(seg), *_edge_info(c, o)])
    cat = lambda L: np.concatenate(L).astype(np.float32) if L else None
    return cat(sharp), cat(soft), (si + oi if info else None)


def _hex(color) -> str | None:
    if color is None:
        return None
    if isinstance(color, str):
        return color
    try:
        t = color.to_tuple() if hasattr(color, "to_tuple") else tuple(color)
        return "#%02x%02x%02x" % tuple(int(round(max(0, min(1, v)) * 255)) for v in t[:3])
    except Exception:
        return None


def _alpha(color) -> float | None:
    try:
        t = color.to_tuple() if hasattr(color, "to_tuple") else None
        return float(t[3]) if t and len(t) > 3 else None
    except Exception:
        return None


def _fingerprint(shape) -> str:
    """What the geometry is, not how it was meshed: box, volume and area, rounded. It goes into each part's `h`, which files and
    studies already written are compared by, so it stays as it is; a mirrored part can share it (collect() looks closer)."""
    bb = shape.bounding_box()
    v = [bb.min.X, bb.min.Y, bb.min.Z, bb.max.X, bb.max.Y, bb.max.Z]
    try:
        v += [abs(shape.volume), shape.area]
    except Exception:
        pass
    return json.dumps([round(x, 3) for x in v])


def _marks(shape) -> np.ndarray:
    """Points that pin a shape down: its corners, three places along every edge, the middle of every face."""
    p = [(v.X, v.Y, v.Z) for v in shape.vertices()]
    for e in shape.edges():
        try:
            p += [tuple(e.position_at(t)) for t in (0.23, 0.5, 0.81)]
        except Exception:                                       # an edge with no length
            pass
    for f in shape.faces():
        p.append(tuple(f.center()))
    return np.array(p, float).reshape(-1, 3)


def _same_marks(a: np.ndarray, b: np.ndarray, eps: float = 0.01) -> bool:
    """The same points in any order, within eps? Each point must share a grid cell with one of the other's, on one of eight grids."""
    if len(a) != len(b):
        return False
    lo = np.minimum(a.min(0), b.min(0)) - 1 if len(a) else 0
    for p, q in ((a, b), (b, a)):
        left = np.ones(len(p), bool)
        for shift in np.ndindex(2, 2, 2):
            cell = [np.floor((x - lo) / (2 * eps) + np.array(shift) / 2).astype(np.int64) @ np.array([1, 2**21, 2**42], np.int64) for x in (p, q)]
            left &= ~np.isin(cell[0], cell[1])
            if not left.any():
                break
        if left.any():
            return False
    return True


def _matrix(loc) -> list[float]:
    t = loc.wrapped.Transformation()
    return [t.Value(r, c) for r in (1, 2, 3) for c in (1, 2, 3, 4)] + [0.0, 0.0, 0.0, 1.0]


def _leaves(obj, group="", inherited=None):
    """(shape, name, group, color) for every leaf of a build123d assembly."""
    kids = list(getattr(obj, "children", ()) or ())
    label = getattr(obj, "label", "") or ""
    color = getattr(obj, "color", None) or inherited
    if kids:
        g = f"{group}/{label}".strip("/") if label else group
        for k in kids:
            yield from _leaves(k, g, color)
    else:
        yield obj, label, group, color


def collect(items, tol: float = 0.02, ang: float = 0.25, edges: bool = True, instance: bool = True, faces: bool = True):
    """Meshes and parts for encode(). Returns (meshes, parts)."""
    from build123d import Location, Shape

    if not isinstance(items, (list, tuple)):
        items = [items]
    meshes, parts, cache = [], [], {}

    def add_mesh(m: Mesh) -> int:
        meshes.append(m)
        return len(meshes) - 1

    def add(obj, spec: dict):
        k = len(parts)
        if isinstance(obj, tuple) and len(obj) == 2:                 # (points, triangles)
            o = spec.get("outline")                                  # the CAD shape a solver's mesh was made from: its true edges
            o = mesh_shape(o.wrapped, tol, ang) if o is not None else Mesh(None, None)
            mi = add_mesh(Mesh(np.asarray(obj[0], np.float32), np.asarray(obj[1], np.int64), edges=o.edges, soft=o.soft, edge_info=o.edge_info, values=spec.get("values"),
                               moves=spec.get("moves"), limit=spec.get("limit")))
            parts.append(Part(name=spec.get("name") or f"mesh {k + 1}", mesh=mi, color=spec.get("color") or PALETTE[k % len(PALETTE)],
                              alpha=spec.get("alpha", 1.0), group=spec.get("group", ""), explode=spec.get("explode"), mat=spec.get("mat", ""),
                              hidden=spec.get("hidden", False), body=spec.get("body", "")))
            return
        for shape, label, group, color in _leaves(obj, spec.get("group", ""), None):
            if not isinstance(shape, Shape) or shape.wrapped is None or shape.wrapped.IsNull():
                continue
            name = spec.get("name") if spec.get("name") and not getattr(obj, "children", None) else (label or spec.get("name") or f"part {len(parts) + 1}")
            col = spec.get("color") or _hex(color) or PALETTE[len(parts) % len(PALETTE)]
            alpha = spec.get("alpha", _alpha(color) if color is not None else None)
            alpha = 1.0 if alpha is None else alpha
            # mesh the part where it was made (no placement) and place it by its location in the whole assembly
            loc = getattr(shape, "global_location", None) or shape.location
            base = Shape.cast(shape.wrapped.Located(Location().wrapped))
            key = _fingerprint(base) if instance else f"_{len(parts)}"
            # The fingerprint alone is not enough to share a mesh: a mirrored part has the same box, volume and area as its original.
            alike, mi, marks = cache.setdefault(key, []), None, None
            for one in alike:
                if not base.wrapped.IsPartner(one["shape"].wrapped):        # not simply the same body placed again: look closer
                    marks = _marks(base) if marks is None else marks
                    if one["marks"] is None:
                        one["marks"] = _marks(one["shape"])
                    if not _same_marks(marks, one["marks"]):
                        continue
                mi = one["mesh"]
                break
            if mi is None:
                mi = add_mesh(mesh_shape(base.wrapped, spec.get("tol", tol), spec.get("ang", ang), edges, faces))
                alike.append({"shape": base, "marks": marks, "mesh": mi})
            matrix = _matrix(loc) if loc is not None else None
            if matrix and np.allclose(matrix, np.eye(4).reshape(-1)):
                matrix = None
            h = hashlib.sha1((key + json.dumps(matrix and [round(v, 4) for v in matrix]) + col + str(alpha)).encode()).hexdigest()[:10]
            parts.append(Part(name=name, mesh=mi, color=col, alpha=alpha, group=group, matrix=matrix, explode=spec.get("explode"),
                              mat=spec.get("mat", ""), hash=h, hidden=spec.get("hidden", False),
                              body=getattr(shape, "body", "") or spec.get("body", "")))     # a leaf's own .body wins over the item's

    for it in items:
        if isinstance(it, dict):
            add(it["shape"] if "shape" in it else (it["points"], it["triangles"]), it)
        else:
            add(it, {})
    return meshes, parts

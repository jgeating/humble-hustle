"""python -m pytest tools/viewer/tests  (the build123d part needs build123d; the rest needs only numpy)"""
import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from cadview import Mesh, Part, decode, encode  # noqa: E402


def test_round_trip_quantization():
    pos = np.array([[0, 0, 0], [100, 0, 0], [0, 50, 0], [0, 0, 25]], np.float32)
    tri = np.array([[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]])
    edges = np.stack([pos[[0, 1]], pos[[0, 2]]])
    data = encode([Mesh(pos, tri, edges)], [Part("tet", 0, "#ff0000", matrix=list(np.eye(4).reshape(-1)))], title="t")
    d = decode(data)
    m = d["meshes"][0]
    assert np.abs(m["pos"] - pos).max() < 100 / 65535 + 1e-9          # 16 bits over the box
    assert (m["tri"] == tri).all() and m["edges"].shape == (2, 2, 3)
    assert d["head"]["parts"][0]["n"] == "tet" and d["head"]["title"] == "t"


def test_wide_indices():
    n = 70000
    pos = np.random.default_rng(0).random((n, 3)).astype(np.float32)
    tri = np.arange(3 * 1000).reshape(-1, 3) * 20
    d = decode(encode([Mesh(pos, tri)], [Part("p", 0)]))
    assert d["head"]["meshes"][0]["w"] == 4 and (d["meshes"][0]["tri"] == tri).all()


def test_build123d_instances():
    b3d = pytest.importorskip("build123d")
    from cadview.tess import collect
    s = b3d.Cylinder(2, 10)
    a, b = s.moved(b3d.Location((10, 0, 0))), s.moved(b3d.Location((-10, 0, 0)))
    a.label, b.label = "a", "b"
    meshes, parts = collect([b3d.Compound(children=[a, b], label="pair"), b3d.Box(5, 5, 5)])
    assert len(parts) == 3 and len(meshes) == 2                         # the two cylinders share one mesh
    assert parts[0].group == "pair" and parts[0].matrix[3] == pytest.approx(10)
    assert meshes[0].edges is not None and len(meshes[0].edges) > 0     # the circles, not the seam


def test_a_mirrored_part_is_not_drawn_as_its_original():
    b3d = pytest.importorskip("build123d")
    from cadview.tess import collect
    make = lambda: b3d.Box(40, 30, 20) - b3d.Pos(12, 5, 10) * b3d.Cylinder(3, 8)            # the hole leaves box, volume and area alone when mirrored
    a, m, again = make(), make().mirror(b3d.Plane.YZ), b3d.Pos(100, 0, 0) * make()
    meshes, parts = collect([{"shape": x, "name": n} for x, n in ((a, "a"), (m, "m"), (again, "again"), (b3d.Pos(0, 80, 0) * m, "m2"))])
    assert [p.mesh for p in parts] == [0, 1, 0, 1] and len(meshes) == 2                      # copies still share, built afresh or placed again
    hole = lambda k: meshes[k].pos[np.abs(np.asarray(meshes[k].pos)[:, 2] - 6) < 0.01][:, 0].mean()                  # the hole's floor
    assert hole(0) == pytest.approx(12, abs=.5) and hole(1) == pytest.approx(-12, abs=.5)


def test_a_mirrored_screw_thread_keeps_its_hand():
    b3d = pytest.importorskip("build123d")
    from cadview.tess import _marks, _same_marks
    coil = lambda left: b3d.sweep(b3d.Plane(origin=(5, 0, 0), z_dir=(0, 1, 0)) * b3d.Circle(0.6), b3d.Helix(3, 9, 5, lefthand=left))
    r, l = _marks(coil(False)), _marks(coil(True)); assert _same_marks(r, _marks(coil(False))) and not _same_marks(r, l)


def test_faces_and_edges():
    """Each CAD face is a run of triangles with its type; holes are flagged; edges carry line/circle data."""
    b3d = pytest.importorskip("build123d")
    from cadview.tess import collect
    part = b3d.Box(20, 10, 5) - b3d.Cylinder(3, 5)
    meshes, parts = collect([part])
    m = meshes[0]
    assert sum(f[0] for f in m.faces) == len(m.tri)                      # the runs cover every triangle
    kinds = sorted(f[1] for f in m.faces)
    assert kinds == ["c"] + ["p"] * 6
    hole = next(f for f in m.faces if f[1] == "c")
    assert hole[2] == pytest.approx(2 * 3.14159265 * 3 * 5, rel=1e-4)    # area
    assert hole[9] == pytest.approx(3) and hole[10] == 1                 # radius, inner (a hole)
    top = next(f for f in m.faces if f[1] == "p" and f[5] == pytest.approx(2.5))
    assert top[8] == pytest.approx(1) and top[2] == pytest.approx(200 - 3.14159265 * 9, rel=1e-4)   # normal +z, area
    assert sum(e[0] for e in m.edge_info) == len(m.edges) + (0 if m.soft is None else len(m.soft))
    circles = [e for e in m.edge_info if e[1] == "c"]
    assert len(circles) == 2 and all(e[9] == pytest.approx(3) for e in circles)
    d = decode(encode(meshes, parts))
    assert d["meshes"][0]["faces"] == m.faces


def test_results():
    """Load cases: the skin of a tetrahedral cube faces out, values and displacements come back, and mistakes are refused."""
    from cadview.cvz import Mesh, Part, decode, encode
    from cadview.results import case, surface
    c = np.array([[x, y, z] for x in (0, 1) for y in (0, 1) for z in (0, 1)], float)
    tets = [[0, 1, 3, 7], [0, 3, 2, 7], [0, 2, 6, 7], [0, 6, 4, 7], [0, 4, 5, 7], [0, 5, 1, 7]]
    pts, tri, keep = surface(np.r_[c, [[9, 9, 9]]], tets)
    assert len(tri) == 12 and len(pts) == 8 and list(keep) == list(range(8))
    vol = np.einsum("ij,ij->i", pts[tri[:, 0]], np.cross(pts[tri[:, 1]], pts[tri[:, 2]])).sum() / 6
    assert abs(vol - 1) < 1e-9
    a = case("a", "Load", "Holds.", "holds", limit=10)
    val, mv = pts[:, 0] * 7 + 1, pts * [0.1, 0, -0.2]
    out = decode(encode([Mesh(pts, tri, values={"a": val}, moves={"a": mv}, limit=5)], [Part("p", 0)], results=[a]))
    r = out["head"]["results"][0]
    assert r["limits"] == {"0": 5.0} and r["f"]["0"][2:] == [1.0, 8.0] and abs(r["d"]["0"][2] - 0.2) < 1e-9 and r["f"]["0"][1] == 16
    for bad in (lambda: encode([Mesh(pts, tri)], [Part("p", 0)], results=[a]), lambda: encode([Mesh(pts, tri, values={"a": val[:3]})], [Part("p", 0)], results=[a]),
                lambda: encode([Mesh(pts, tri, values={"b": val})], [Part("p", 0)], results=[a]), lambda: case("x", "n", "v", "fine", limit=1), lambda: case("x", "n", " ", "holds", limit=1)):
        try:
            bad()
        except ValueError:
            continue
        raise AssertionError("a mistake was accepted")



def test_motions_are_checked_and_kept():
    mesh = Mesh(pos=[[0, 0, 0], [1, 0, 0], [0, 1, 0]], tri=[[0, 1, 2]])
    bodies = [{"n": "Base"}, {"n": "Wing", "parent": "Base", "joint": {"o": [0, 0, 0], "d": [0, 0, 1], "lo": -80, "hi": 80}}]
    enc = lambda j: encode([mesh], [Part(name="p", mesh=0)], bodies=bodies, motions=[{"n": "Beat", "joints": j}])
    assert decode(enc({"Wing": {"a": 70}}))["head"]["motions"][0]["joints"]["Wing"]["a"] == 70
    for wrong in ({"Wnig": {"a": 1}}, {"Wing": {"a": 90}}, {"Wing": {"q": [0, 100]}}, {"Wing": {"a": 1, "x": 1.5}}, {"Base": {"a": 1}}):
        with pytest.raises(ValueError):
            enc(wrong)


def test_page_says_what_a_file_lost():
    from cadview.page import losses
    good = (Path(__file__).resolve().parent.parent / "examples" / "joint.cvz").read_bytes()
    d = decode(good)
    assert losses(good) == []
    parts = [Part(name=p["n"], mesh=p["m"], matrix=p.get("x")) for p in d["head"]["parts"]]
    assert losses(encode([Mesh(**m) for m in d["meshes"]], parts)) == []            # every field of decode() goes back in
    bare = [Mesh(pos=m["pos"], tri=m["tri"]) for m in d["meshes"]]
    flip = [Part(name=p.name, mesh=p.mesh, matrix=[-1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) for p in parts]
    with pytest.warns(UserWarning, match="mirror image"):
        encode(bare, flip)
    assert [w in " ".join(losses(encode(bare, flip))) for w in ("no CAD faces", "no CAD edges", "mirror image")] == [True] * 3


def test_ready_made_page(tmp_path):
    import json
    from cadview.page import make
    f = Path(__file__).resolve().parent.parent / "examples" / "joint.cvz"
    out = make(tmp_path / "p", [f, f], "A & B", ["One", "One"])
    idx = json.loads((out / "models.json").read_text())
    assert [m["id"] for m in idx["models"]] == ["one", "one-2"]
    page = (out / "index.html").read_text()
    assert "A &amp; B" in page and "{{" not in page and 'ui="full"' in page and (out / "cadview.js").exists()
    idx["intro"], idx["models"][0]["about"] = "Hello", [["Best", "light"]]
    (out / "models.json").write_text(json.dumps(idx))
    make(out, [f, f], "A & B", ["One", "One"])
    again = json.loads((out / "models.json").read_text())
    assert again["intro"] == "Hello" and again["models"][0]["about"] == [["Best", "light"]]

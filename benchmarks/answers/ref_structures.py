"""Reference solutions for B-005 to B-008. Run: .venv-cad/bin/python3 benchmarks/answers/ref_structures.py [--fea]

--fea also solves B-005 and B-006 in ngsolve on three meshes, to show the briefs are solvable to their tolerance.
"""
import sys
from math import pi
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "knowledge" / "structures"))


def b005():
    a, b, L, p, E, nu, rho = 20.0, 30.0, 50.0, 60.0, 71700.0, 0.33, 2.81e-9
    k = p * a * a / (b * b - a * a)
    return {"hoop_inner_MPa": k * (1 + b * b / a**2), "hoop_outer_MPa": 2 * k,
            # ends free to slide in plane, held along the axis (plane strain)
            "bore_growth_um": 1000 * (1 + nu) / E * a * k * (1 - 2 * nu + b * b / a**2),
            "mass_g": 1e6 * rho * pi * (b * b - a * a) * L}


def b007():
    from bolt_margins import margins, preload_range
    p = preload_range(9.0, 0.18, 5.0, lubricated=True, torque_tol=0.05, bolts=4)
    m = margins(p, pull=2000.0, shear=250.0, mu=0.10, yield_load=14.18 * 1080)
    return {"preload_low_N": p.low, "preload_high_N": p.high, "margin_open": m["open"], "margin_slip": m["slip"],
            "margin_yield": m["yield"]}


def b008():
    # loops from ASTM E1049 counting of -2, 1, -3, 5, -1, 3, -4, 4, -2; Miner with the Haibach slope below the knee
    counts = {3: 0.5, 4: 1.5, 6: 0.5, 8: 1.0, 9: 0.5}
    scale, k, ND, SD, blocks = 20.0, 5.0, 1e6, 70.0, 2e5
    dmg = 0.0
    for rng, n in counts.items():
        amp = rng / 2 * scale
        dmg += n / (ND * (amp / SD) ** -(k if amp >= SD else 2 * k - 1))
    return {"damage_per_block": dmg, "blocks_to_failure": 1 / dmg, "damage_after_200k_blocks": dmg * blocks}


def _elastic(mesh, E, nu, order, fixed="", dx="", dy="", load=None):
    import ngsolve as ng
    fes = ng.VectorH1(mesh, order=order, dirichlet=fixed, dirichletx=dx, dirichlety=dy)
    u, v = fes.TnT()
    mu, lam = E / 2 / (1 + nu), E * nu / (1 + nu) / (1 - 2 * nu)
    eps = lambda w: ng.Sym(ng.Grad(w))  # noqa: E731
    sig = lambda w: 2 * mu * eps(w) + lam * ng.Trace(eps(w)) * ng.Id(2)  # noqa: E731
    a = ng.BilinearForm(ng.InnerProduct(sig(u), eps(v)) * ng.dx).Assemble()
    f = ng.LinearForm(load(v)).Assemble()
    g = ng.GridFunction(fes)
    g.vec.data = a.mat.Inverse(fes.FreeDofs(), "sparsecholesky") * f.vec
    residual = (a.mat * g.vec - f.vec).Evaluate()
    return fes, g, sig(g), f, residual


def fea_tube(h, order=2):
    import ngsolve as ng
    from netgen.occ import Circle, MoveTo, OCCGeometry
    ring = Circle((0, 0), 30).Face() - Circle((0, 0), 20).Face()
    q = ring * MoveTo(0, 0).Rectangle(40, 40).Face()
    for e in q.edges:
        c = e.center
        e.name = "sy" if abs(c.y) < 1e-6 else "sx" if abs(c.x) < 1e-6 else "bore" if c.x**2 + c.y**2 < 25**2 else "out"
    mesh = ng.Mesh(OCCGeometry(q, dim=2).GenerateMesh(maxh=h)).Curve(order)
    out = ng.CF((ng.x, ng.y)) / ng.sqrt(ng.x**2 + ng.y**2)  # not specialcf.normal: it can point inwards on a cut face
    _, g, s, _, _ = _elastic(mesh, 71700, 0.33, order, dx="sx", dy="sy", load=lambda v: 60 * out * v * ng.ds("bore"))
    at = lambda x: mesh(x, 1e-9)  # noqa: E731
    return {"hoop_inner_MPa": s[1, 1](at(20.0001)), "hoop_outer_MPa": s[1, 1](at(29.9999)),
            "bore_growth_um": 1000 * g[0](at(20.0001)), "mass_g": 4 * ng.Integrate(ng.CF(1), mesh) * 50 * 2.81e-3}


def bracket_mesh(h):
    """The B-006 bracket. Same-size elements everywhere, so the corner is not refined on the sly."""
    import ngsolve as ng
    from netgen.occ import MoveTo, OCCGeometry
    face = MoveTo(0, 0).Line(60).Rotate(90).Line(12).Rotate(90).Line(48).Rotate(-90).Line(48).Rotate(90).Line(12).Rotate(90).Line(60).Face()
    for e in face.edges:
        c = e.center
        e.name = "wall" if abs(c.y - 60) < 1e-6 else "tip" if abs(c.x - 60) < 1e-6 else "free"
    return ng.Mesh(OCCGeometry(face, dim=2).GenerateMesh(maxh=h))


def fea_bracket(h, order=2):
    import ngsolve as ng
    mesh = bracket_mesh(h)
    P, t = 200.0, 10.0
    fes, g, s, f, res = _elastic(mesh, 71700, 0.33, order, fixed="wall", load=lambda v: -P / t / 12 * v[1] * ng.ds("tip"))
    one = ng.GridFunction(fes)
    one.Set(ng.CF((0, 1)), definedon=mesh.Materials(".*"))
    szz = 0.33 * (s[0, 0] + s[1, 1])
    vm = ng.sqrt(0.5 * ((s[0, 0] - s[1, 1])**2 + (s[1, 1] - szz)**2 + (szz - s[0, 0])**2) + 3 * s[0, 1]**2)
    ip = [mesh.MapToAllElements(ng.IntegrationRule(ng.TRIG, 4), ng.VOL)]
    return {"tip_um": -1000 * g[1](mesh(60, 6)), "peak_MPa": float(max(vm(ip[0]).flatten())),
            "stress_mid_leg_MPa": s[1, 1](mesh(0.0001, 36.0)), "applied_N": t * ng.InnerProduct(f.vec, one.vec),
            "reaction_N": t * ng.InnerProduct(res, one.vec), "area": ng.Integrate(ng.CF(1), mesh), "mesh": mesh, "vm": vm, "u": g}


if __name__ == "__main__":
    for name, fn in (("B-005", b005), ("B-007", b007), ("B-008", b008)):
        print(name, {k: float(f"{v:.5g}") for k, v in fn().items()})
    if "--fea" in sys.argv:
        for h in (5, 2.5, 1.25):
            print("B-005 FEA", h, {k: round(float(v), 3) for k, v in fea_tube(h).items()})
        for h in (6, 3, 1.5, 0.75, 0.375):
            print("B-006 FEA", h, {k: round(float(v), 4) for k, v in fea_bracket(h).items() if isinstance(v, float)})

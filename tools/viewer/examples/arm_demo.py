"""A made-up two-joint arm to try modules and presets on (MODULES.md): motors, brackets, covers, a cable held by clamps, and two
tiny studies with invented numbers.

    python examples/arm_demo.py      # writes examples/arm-demo.cvz, .presets.json, .structures.cvs, .stress.cvs, .thermals.cvs, arm-demo.json and arm-stress.json
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

import numpy as np
from build123d import Align, Axis, Box, Cylinder, Plane, Pos, Rot, Spline, Circle, fillet, sweep

import cadview
from cadview.presets import write
from cadview import thermals as th

MIN = (Align.CENTER, Align.CENTER, Align.MIN)
items = []


def put(shape, name, group, body, color, **kw):
    items.append({"shape": shape, "name": f"{body}: {name}", "group": f"{group}/{body}", "body": body, "color": color, "detail": "coarse", **kw})


GREY, DARK, PALE, BLUE, GOLD = "#c3ccd4", "#3b4046", "#e9e6df", "#3f74b5", "#d9a520"
ring = lambda ro, ri, h: Cylinder(ro, h, align=MIN) - Cylinder(ri, h, align=MIN)
# base: a foot and an upright motor; the shoulder turns about z
put(fillet(Cylinder(60, 12, align=MIN).edges().group_by(Axis.Z)[-1], 2), "foot", "Structure", "Base", GREY)
put(Pos(0, 0, 12) * ring(38, 8, 60), "motor", "Motors", "Base", DARK)
put(Pos(0, 0, 12) * ring(46, 43, 66), "cover", "Covers", "Base", PALE)
# upper arm: a hub, a second motor lying along y, a tube to the elbow
put(Pos(0, 0, 80) * ring(38, 8, 8), "hub", "Structure", "Upper arm", GREY)
put(Pos(0, 0, 88) * Box(76, 60, 8, align=MIN), "bracket", "Structure", "Upper arm", GREY)
put(Pos(170, 0, 130) * Rot(0, 90, 0) * Cylinder(20, 230, align=(Align.CENTER, Align.CENTER, Align.CENTER)) - Pos(170, 0, 130) * Rot(0, 90, 0) * Cylinder(18, 240), "tube", "Structure", "Upper arm", GREY)
put(Pos(35, 0, 96) * Box(40, 60, 60, align=MIN) - Pos(35, 0, 130) * Rot(0, 90, 0) * Cylinder(18, 60) , "block", "Structure", "Upper arm", GREY)
put(Pos(300, -10, 130) * Rot(90, 0, 0) * ring(34, 8, 50), "motor", "Motors", "Upper arm", DARK)
put(Pos(170, 0, 130) * Rot(0, 90, 0) * (Cylinder(29, 170) - Cylinder(27, 170)), "cover", "Covers", "Upper arm", PALE)
# forearm: hangs from the elbow, turning about y
put(Pos(300, 4, 130) * Rot(90, 0, 0) * ring(34, 8, 8), "hub", "Structure", "Forearm", GREY)
put(Pos(395, 16, 130) * Box(200, 14, 30), "beam", "Structure", "Forearm", GREY)
put(Pos(492, 16, 130) * Box(14, 40, 40), "tool plate", "Structure", "Forearm", GREY)
put(Pos(400, 16, 130) * (Box(150, 40, 50) - Box(154, 34, 44)), "cover", "Covers", "Forearm", PALE)


def cable(pts, r=3):
    path = Spline(*pts)
    return sweep(Plane(origin=path @ 0, z_dir=path % 0) * Circle(r), path)


put(cable([(-70, 0, 6), (-20, 0, 8), (0, 0, 24), (0, 0, 84)]), "cable", "Cables", "Base", GOLD)
put(cable([(0, 0, 84), (4, 0, 108), (45, 0, 130), (150, 0, 128), (262, 0, 122), (298, -6, 130), (300, -10, 130)]), "cable", "Cables", "Upper arm", GOLD)
put(cable([(300, -10, 130), (302, 4, 131), (330, 26, 134), (400, 28, 134), (478, 28, 132)]), "cable", "Cables", "Forearm", GOLD)
put(cable([(20, 0, 121), (30, -20, 112), (44, -36, 104)], 1.6), "motor power", "Cables", "Upper arm", GOLD)
put(cable([(268, 0, 122), (272, -30, 116), (284, -58, 110)], 1.6), "motor power", "Cables", "Forearm", GOLD)
put(Pos(48, -38, 103) * Box(12, 8, 8), "plug power", "Cables", "Upper arm", "#e8e8e8")
put(Pos(288, -62, 108) * Box(12, 8, 8), "plug power", "Cables", "Forearm", "#e8e8e8")
clampx = Rot(0, 90, 0) * ring(12, 2.8, 12)
put(Pos(0, 0, 14) * ring(8, 2.8, 10), "grip", "Cable clamps", "Base", BLUE)
put(Pos(0, 0, 70) * ring(8, 2.8, 8), "guide", "Cable clamps", "Base", BLUE)
put(Pos(110, 0, 129) * clampx, "grip", "Cable clamps", "Upper arm", BLUE)
put(Pos(225, 0, 125) * clampx, "grip", "Cable clamps", "Upper arm", BLUE)
put(Pos(360, 28, 134) * Rot(0, 90, 0) * ring(6, 2.8, 10), "grip", "Cable clamps", "Forearm", BLUE)
put(Pos(440, 28, 134) * Rot(0, 90, 0) * ring(6, 2.8, 10), "grip", "Cable clamps", "Forearm", BLUE)

bodies = [{"n": "Base"},
          {"n": "Upper arm", "parent": "Base", "joint": {"n": "shoulder", "o": [0, 0, 80], "d": [0, 0, 1], "lo": -170, "hi": 170, "home": 0}},
          {"n": "Forearm", "parent": "Upper arm", "joint": {"n": "elbow", "o": [300, 0, 130], "d": [0, 1, 0], "lo": -120, "hi": 120, "home": 0}}]
motions = [{"n": "Wave", "hz": 0.4, "note": "Drawn, not simulated", "joints": {"Forearm": {"a": 50}, "Upper arm": {"a": 30, "ph": 90}}}]
# the order of the parts in the file is the order above; the forearm's motor lead stays with the motor it feeds
presets = [
    {"id": "wires", "n": "The whole cable", "group": "Wiring", "say": "One cable runs from the foot to the tool plate, through the middle of both motors.",
     "only": ["Cables/*", "Cable clamps/*"], "ghost": ["*"], "cam": {"from": [0.5, -1, 0.45], "fit": ["Cables/*"]}, "module": "wiring"},
    {"id": "elbow-clamps", "n": "Held on both sides of the elbow", "group": "Wiring", "say": "A clamp grips the cable on each side of the joint, so only the free length between them twists.",
     "only": ["Cables/*", "Cable clamps/*", "Motors/Upper arm/*"], "hide": ["Covers/*"], "ghost": ["Structure/*", "Motors/*"], "cam": {"from": [0.6, 1, 0.5], "fit": ["Cable clamps/Forearm/*", "Motors/Upper arm/*"]},
     "pins": [{"on": "Cable clamps/Upper arm/*<2>", "t": "gripped here"}, {"on": "Cable clamps/Forearm/*<1>", "t": "and here"}]},
    {"id": "folded", "n": "Folded", "group": "Pose", "say": "The forearm folds down to 110 degrees with the cable inside the joint.", "pose": {"Forearm": 110, "Upper arm": -40}, "cam": {"from": [0.4, -1, 0.35]}},
    {"id": "cut", "n": "Through the shoulder motor", "group": "Inside", "say": "The cable goes up the middle of the motor and never rubs on what turns.",
     "section": {"normal": [0, 1, 0], "at": 0}, "cam": {"from": [0.15, -1, 0.2], "fit": ["*/Base/*", "Structure/Upper arm/*hub"]}},
]

def thermal_example():
    """The least a thermals study needs, plus a little air: two motors, two poses, invented numbers."""
    case = lambda cool, r: {"best": th.Case(cool * 1.1, r * .7), "likely": th.Case(cool, r), "worst": th.Case(cool * .85, r * 1.4)}
    motor = lambda i, n, part, at, on, tq: th.Joint(i, n, motor="example", rated=20, parts=[part], at=at, on=on, heat=th.copper(.16, 20, .3, .9, 1), store=(100, 600), limits=(130, 85),
                                                    cases=case(1.0, .5), torque=tq, run_w=30, breathes=27)
    t = th.study([motor("shoulder", "Shoulder", "Motors/Base/*", [0, 0, 80], "Base", {"out": (14, 6), "bent": (8, 3)}), motor("elbow", "Elbow", "Motors/Upper arm/*", [300, 0, 130], "Upper arm", {"out": (5, 3), "bent": (5, 3)})],
                 poses=[{"id": "out", "n": "Straight out", "say": "straight out", "pose": {}, "solved": True}, {"id": "bent", "n": "Elbow bent", "say": "with the elbow bent", "pose": {"Forearm": -70}}],
                 title="Example arm", known="guess", say="The shoulder motor sets the limit.", load={"unit": "kg", "max": 4, "at": 3, "step": .1},
                 solved={"shape": "example", "date": "2026-01-01", "run": "invented numbers"}, caveats=["Made up, to show how the module reads its study"])
    rows, off = [], [0]
    for k in range(12):
        u = np.linspace(0, 1, 60)
        rows.append(np.stack([60 + 230 * u, (k - 6) * 3 - 24 * np.sin(6 * u + k / 2), 130 + 24 * np.cos(6 * u + k / 2), .5 * u, 25 + 18 * u, 1.2 - .7 * u], 1))
        off.append(off[-1] + 60)
    th.add_air(t, np.vstack(rows), off, [0] * 12, [0] * 12, [{"id": "a", "n": "Shoulder", "at": [40, 0, 130], "on": "Upper arm", "m3h": 8, "speed": 1.2, "c": 27, "lo": 26, "hi": 28, "out": 40}],
               {"scale": [25, 45], "speeds": [0, 1.5], "slow": 8, "pose": "out", "say": "The air warms as it runs along the arm."})
    return t


def demo_heat():
    """The thermals study with the rest a solved airflow can give, all invented: warm metal, a level cut, pressure, resistance, and the
    faces of a solver's cells in two files of their own."""
    t = thermal_example(); a, h = np.meshgrid(np.linspace(0, 2 * np.pi, 33), np.linspace(12, 72, 13)); v = np.stack([38.5 * np.cos(a), 38.5 * np.sin(a), h], -1).reshape(-1, 3)
    q = lambda i, j: i * 33 + j; quads = np.array([(q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j)) for i in range(12) for j in range(32)]); temp = 40 + 25 * (v[:, 2] - 12) / 60
    th.add_skin(t, [dict(id="m", joint="shoulder", kind="motor", w=30, v=v, f=np.concatenate([quads[:, :3], quads[:, [0, 2, 3]]]), temp=temp, flux=np.full(len(v), 500.0))], say="The motor's skin gives its heat away.", temps=[25, 75], fluxes=[0, 1500])
    y, x = np.mgrid[-60:61:4.0, -60:341:4.0]; metal = (x - 170) ** 2 / 14000 + y**2 / 420 < 1; p = np.where(metal, np.nan, 10 - x / 40)
    th.add_cut(t, np.where(metal, np.nan, 25 + x / 20), np.where(metal, np.nan, 1.0), dict(z=130, x0=-60, y0=-60, step=4)); s = np.linspace(0, 100, 11)
    th.add_pressure(t, p, [0, 12], {"a": dict(path=dict(s=s.tolist(), p=(10 - s / 12).tolist(), lo=(9 - s / 12).tolist(), hi=(11 - s / 12).tolist()), curve=[[0, 16], [8, 11], [14, 6]], system=[[0, 0], [8, 11], [10, 17]], at=[8, 11])}, "Invented.", sure="Pressures are less certain.")
    step = lambda n, of, lo, k, hi, known: dict(n=n, of=of, lo=lo, likely=k, hi=hi, known=known)
    th.add_resistance(t, {"shoulder": dict(total=[1.2, 1.5, 1.9], steps=[step("Inside the motor", "inside", .3, .4, .6, "guess"), step("Motor to clamp", "contact", .1, .1, .2, "estimated"), step("Clamp to air", "out", .8, 1.0, 1.1, "simulated")])})
    solved = {"shape": "example", "run": "invented numbers"}; mid = v[quads].mean(1); th.cells(v, np.arange(0, 4 * len(quads) + 1, 4), quads.ravel(), solved=solved, temp=(40 + 25 * (mid[:, 2] - 12) / 60, 25, 90), h=(np.where(mid[:, 0] > 30, -1.5, 20.0), -2, 62)).save(HERE / "arm-heat-cells-m.cvs")
    g = np.mgrid[0:31, 0:41].reshape(2, -1).T * [4.0, 10.0] + [-60, -60]; c = np.array([(i * 41 + j, i * 41 + j + 1, (i + 1) * 41 + j + 1, (i + 1) * 41 + j) for i in range(30) for j in range(40)]); m = g[c].mean(1)
    th.cells(g[:, ::-1], np.arange(0, 4 * len(c) + 1, 4), c[:, ::-1].ravel(), solved=solved, temp=(25 + m[:, 1] / 20, 25, 75), pressure=(10 - m[:, 1] / 40, -1, 12), speed=(np.ones(len(c)), 0, 2.5), air=(np.ones(len(c)), 0, 1)).save(HERE / "arm-heat-cells-cut.cvs")
    th.add_cells(t, {"m": "arm-heat-cells-m.cvs"}, "arm-heat-cells-cut.cvs", count=2_500_000, sure="Solved on one mesh.", href={"m": 27}); return t


def beam(path, ei, kg, n=80):
    """A body as a bent rod along `path`, held at its start: how its end, and any point near it, moves per unit load at the end
    (3 forces, 3 moments) and per g of its own weight along x, y, z. Good enough for an example; a real study solves the part."""
    P = np.concatenate([np.linspace(a, b, n, endpoint=False) for a, b in zip(path, path[1:])] + [np.array(path[-1:], float)]); d = np.diff(P, axis=0); l = np.linalg.norm(d, axis=1)
    U, W = np.zeros((len(P), 3, 9)), np.zeros((len(P), 3, 9)); w = kg * 9.80665 * l / l.sum(); mid = (P[1:] + P[:-1]) / 2
    for c in range(9):
        e = np.eye(3)[c % 3]
        if c < 3: M = np.cross(P[-1] - mid, e)
        elif c < 6: M = np.tile(e, (len(l), 1))
        else: M = np.array([np.cross(mid[i:] - mid[i], e[None] * w[i:, None]).sum(0) for i in range(len(l))])
        W[1:, :, c] = np.cumsum(M / ei * l[:, None], 0); U[1:, :, c] = np.cumsum(np.cross((W[1:, :, c] + W[:-1, :, c]) / 2, d), 0)

    def move(x):
        i = np.argmin(((x[:, None] - P[None]) ** 2).sum(2), 1); return U[i] + np.stack([np.cross(W[i][:, :, c], x - P[i]) for c in range(9)], 2)
    return np.concatenate([U[-1], W[-1]]), move


def demo_structures():
    """The example arm's structures study: rods for the metal, invented motors."""
    from cadview.structures import bend, structures
    spans = [([(0, 0, 0), (0, 0, 80)], 2e10, 1.6, "Foot", "brackets", ["Structure/Base/*", "Motors/Base/*"], (-40, 40, -40, 40, 0, 80)),
             ([(0, 0, 80), (0, 0, 130), (300, 0, 130)], 1.6e9, 1.4, "Upper arm", "tubes", ["Structure/Upper arm/*", "Motors/Upper arm/*"], (-40, 330, -60, 30, 80, 160)),
             ([(300, 0, 130), (300, 16, 130), (492, 16, 130)], 7e8, 0.6, "Forearm", "tubes", ["Structure/Forearm/*"], (270, 500, 0, 40, 100, 160))]
    bars, bodies = [], []
    for i, (path, ei, kg, n, kind, parts, (x0, x1, y0, y1, z0, z1)) in enumerate(spans):
        X, move = beam(path, ei, kg); g = np.stack(np.meshgrid(np.linspace(x0, x1, 12), np.linspace(y0, y1, 5), np.linspace(z0, z1, 5)), -1).reshape(-1, 3)
        b = ["Base", "Upper arm", "Forearm"][i]; bars.append({"id": b.lower().replace(" ", "-"), "n": n, "kind": kind, "body": i, "parts": parts, "known": "simulated", "seen": False, "X": X, "bends": [bend(g, move(g), parts)]})
        bodies.append({"n": b, "kg": kg, "com": [[0, 0, 40], [170, 0, 125], [400, 16, 130]][i], "inertia": [kg * 900, kg * [900, 9000, 3600][i], kg * [900, 9000, 3600][i], 0, 0, 0]})
    joints = []
    for i, (n, o, d, k) in enumerate([("Shoulder", [0, 0, 80], [0, 0, 1], 3e7), ("Elbow", [300, 0, 130], [0, 1, 0], 1.2e7)]):
        ax = [[1, 0, 0], [0, 1, 0], [0, 0, 1]] if i == 0 else [[0, 0, 1], [1, 0, 0], [0, 1, 0]]; est = lambda f: [2e5, 2e5, 4e5, 5 * k * f, 5 * k * f, k * f]
        joints.append({"id": n.lower(), "n": n, "o": o, "axes": ax, "turn": {"o": o, "d": d, "home": 0}, "k": {"likely": est(1), "soft": est(0.6), "stiff": est(1.6)}, "play": {"deg": 0.15, "known": "guess"}})
        at = ["Motors/Base/*", "Motors/Upper arm/*"][i]
        bars += [{"id": f"{n.lower()}-gear", "n": f"{n} motor's gears", "kind": "gears", "joint": i, "part": "gear", "parts": [at], "known": "guess", "seen": True},
                 {"id": f"{n.lower()}-bearing", "n": f"{n} motor's bearing", "kind": "bearings", "joint": i, "part": "bearing", "parts": [at], "known": "guess", "seen": False}]
    cases = [{"id": "down", "n": "1 kg down", "say": "1 kg at the tool sinks it", "tip": [0, 0, -9.81, 0, 0, 0], "read": "move", "look": [0.5, -1, 0.35]},
             {"id": "side", "n": "1 kg sideways", "say": "1 kg pulling sideways moves the tool", "tip": [0, 9.81, 0, 0, 0, 0], "read": "move", "look": [0.5, -0.6, 1]},
             {"id": "bent", "n": "1 kg, elbow bent", "say": "With the elbow bent, 1 kg sinks the tool", "tip": [0, 0, -9.81, 0, 0, 0], "pose": {"Forearm": 60}, "read": "move", "look": [0.5, -1, 0.35]},
             {"id": "weight", "n": "Its own weight", "say": "The arm's own weight sinks the tool", "weight": True, "read": "move", "look": [0.5, -1, 0.35]},
             {"id": "twist", "n": "Twist", "say": "A 5 N·m twist at the tool turns it", "tip": [0, 0, 0, 5000, 0, 0], "read": "turn", "look": [0.8, -1, 0.35]}]
    return structures(bodies, joints, bars, [492, 16, 130], cases, title="Example arm", say="How the example arm bends under 1 kg.", solved={"shape": "example", "date": "2026-01-01", "run": "invented numbers"},
                      kinds=[{"id": "gears", "n": "Motor gears"}, {"id": "bearings", "n": "Motor bearings"}, {"id": "tubes", "n": "Arms"}, {"id": "brackets", "n": "Foot"}], caveats=["Made up, to show how the module reads its study: rods for the metal, invented motors"])


def demo_stress():
    """Stress on the tube and the beam from beam formulas, and one made-up load on the tool plate by itself: for the Stress page."""
    from cadview.structures import add_skins, mises
    s = demo_structures()

    def grid(rows, cols, at):               # a closed ring of `cols` points, `rows` times: wraps both ways, so it has no edge
        P = np.array([at(i, j) for i in range(rows) for j in range(cols)], float); q = lambda i, j: (i % rows) * cols + j % cols
        T = np.array([t for i in range(rows) for j in range(cols) for t in ((q(i, j), q(i + 1, j), q(i + 1, j + 1)), (q(i, j), q(i + 1, j + 1), q(i, j + 1)))])
        a, b, c = P[T[:, 0]], P[T[:, 1]], P[T[:, 2]]
        return P, T if (a * np.cross(b - a, c - a)).sum() > 0 else T[:, ::-1]

    def beam_stress(P, mid, end, A, Iy, Iz, J, kg):
        S = np.zeros((len(P), 9, 6)); y, z = P[:, 1] - mid[1], P[:, 2] - mid[2]
        for l in range(9):
            F, M = np.zeros(3), np.zeros(3)
            if l < 3: F[l] = 1
            elif l < 6: M[l - 3] = 1
            arm = np.stack([end[0] - P[:, 0], np.full(len(P), end[1] - mid[1]), np.full(len(P), end[2] - mid[2])], 1); f = np.tile(F, (len(P), 1))
            if l > 5: share = np.clip(arm[:, 0] / 250, 0, 1); f[:, l - 6] = kg * 9.80665 * share; arm[:, 0] /= 2
            m = M + np.cross(arm, f); S[:, l, 0] = f[:, 0] / A + m[:, 1] * z / Iy - m[:, 2] * y / Iz; S[:, l, 3] = -m[:, 0] * z / J; S[:, l, 5] = m[:, 0] * y / J
        return S

    def pack(S): k = np.maximum(np.abs(S).max(0), 1e-12); return np.rint(S / k * 32767).astype("i2"), k
    xs, N = np.linspace(55, 285, 47), 48
    around = [(x, 20) for x in xs] + [(x, 18) for x in xs[::-1]]
    P, T = grid(len(around), N, lambda i, j: (around[i][0], around[i][1] * np.cos(2 * np.pi * j / N), 130 + around[i][1] * np.sin(2 * np.pi * j / N)))
    I = np.pi / 4 * (20**4 - 18**4); S, k = pack(beam_stress(P, (0, 0, 130), (300, 0, 130), np.pi * 76, I, I, 2 * I, 1.4))
    pre = np.zeros((len(P), 6)); pre[P[:, 0] < 90, 0] = 4; pq = np.rint(pre / 4 * 32767).astype("i2")
    tube = {"n": "tube", "label": "Upper arm tube", "bar": "upper-arm", "parts": ["Structure/Upper arm/Upper arm: tube"], "P": P, "T": T, "S": S, "k": k, "pre": pq, "prek": np.full(6, 4.0), "preSay": "Tightening added to the load as a sum.",
            "date": "2026-01-02", "limit": 40, "limitName": "made-up plastic", "unsure": (P[:, 0] > 280).astype("u1"), "unsureWhy": "The load is let in here. Second sentence.", "reads": "beam formulas"}

    def box(lo, hi, n):                     # six gridded faces, shared points merged
        Ps, Ts, lo, hi = [], [], np.array(lo, float), np.array(hi, float)
        for d in range(3):
            u, w = [q for q in range(3) if q != d]
            for v in (lo[d], hi[d]):
                gu, gw = np.meshgrid(np.linspace(lo[u], hi[u], n[u] + 1), np.linspace(lo[w], hi[w], n[w] + 1), indexing="ij"); q = np.zeros((gu.size, 3)); q[:, d], q[:, u], q[:, w] = v, gu.ravel(), gw.ravel(); c = n[w] + 1
                t = np.array([t for i in range(n[u]) for j in range(n[w]) for t in ((i * c + j, i * c + c + j, i * c + c + j + 1), (i * c + j, i * c + c + j + 1, i * c + j + 1))])
                e = np.cross(q[t[0, 1]] - q[t[0, 0]], q[t[0, 2]] - q[t[0, 0]])[d]; t = t if (e > 0) == (v == hi[d]) else t[:, ::-1]; Ts.append(t + sum(map(len, Ps))); Ps.append(q)
        P, back = np.unique(np.round(np.concatenate(Ps), 6), axis=0, return_inverse=True); return P, back.ravel()[np.concatenate(Ts)]
    P, T = box((295, 9, 115), (495, 23, 145), (60, 5, 10)); S, k = pack(beam_stress(P, (0, 16, 130), (492, 16, 130), 14 * 30, 14 * 30**3 / 12, 30 * 14**3 / 12, 2e4, 0.6))
    beam = {"n": "beam", "label": "Forearm beam", "bar": "forearm", "parts": ["Structure/Forearm/Forearm: beam"], "P": P, "T": T, "S": S, "k": k, "limit": 40, "limitName": "made-up plastic", "reads": "beam formulas"}
    P, T = box((485, -4, 110), (499, 36, 150), (4, 12, 12)); r = np.hypot(P[:, 1] - 16, P[:, 2] - 130); vm = np.clip(1 - r / 30, 0, 1); d = np.zeros((len(P), 3)); d[:, 0] = vm
    plate = {"n": "plate", "label": "Tool plate", "bar": "forearm", "parts": ["Structure/Forearm/Forearm: tool plate"], "P": P, "T": T, "limit": 40, "limitName": "made-up plastic", "reads": "invented",
             "whole": [{"case": "push", "n": "Pushed in the middle", "a": 0, "b": 50, "vm": np.rint(vm * 65535).astype("u2"), "disp": np.rint(d * 32767).astype("i2"), "k": [0.2, 0.2, 0.2], "status": "fails", "verdict": "Past its limit in the middle.", "shape": "an older plate",
                        "peak": 52.0, "at": [499, 16, 130], "peakNote": "From a finer mesh"}]}
    for q in (tube, beam):                  # the sum against the formula itself: whole numbers must not have cost anything
        L = np.array([0, 0, -9.81, 0, 0, 0, 0, 0, 0]); have = mises(np.einsum("nlc,l->nc", q["S"] / 32767 * q["k"], L)).max(); q["checks"] = [{"case": "down", "sure": [float(have), float(have)]}]
    P, T = plate["P"], plate["T"]; e = np.unique(np.sort(np.concatenate([T[:, :2], T[:, 1:], T[:, [2, 0]]]), 1), axis=0)          # the solver's own mesh for one part, in a file of its own
    from cadview.cvs import Study
    m = Study("structures-mesh", title="Example arm", solved=s["solved"]); m["meshes"] = [{"n": "tube", "P": m.put(np.asarray(tube["P"], "f4"), "f4"), "E": m.put(np.unique(np.sort(np.concatenate([tube["T"][:, :2], tube["T"][:, 1:]]), 1), axis=0), "u4")}, {"n": "plate", "P": m.put(np.asarray(P, "f4"), "f4"), "E": m.put(e, "u4")}]; m.save(HERE / "arm-stress-mesh.cvs"); s["meshFile"] = "arm-stress-mesh.cvs"
    beam["meshIs"] = "solver"; tube["meshSay"] = "1,000 elements, 2 to 9 mm."
    s["sections"] = [{"id": "foot", "n": "Base"}, {"id": "arm", "n": "Upper arm"}, {"id": "elbow", "n": "Elbow"}, {"id": "fore", "n": "Forearm"}]
    for b in s["bars"]: b["section"] = ["foot", "elbow"][b["joint"]] if "joint" in b else ["foot", "arm", "fore"][b["body"]]
    s["cases"].append({"id": "bone", "n": "Twist about the arm", "say": "5 N·m along the arm turns the tool", "tip": [0, 0, 0, 5000, 0, 0], "read": "turn", "about": [1, 0, 0], "look": [0.8, -1, 0.35]})
    stop = lambda i, n, j, at, on, d, F, parts, st, **k: dict(id=i, n=n, joint=j, at=at, on=on, dir=d, force_N=F, torque_Nmm=F * 40, parts=parts, stress=st, **{"from": "three times the motor's peak"}, **k)
    s["stops"] = [stop("sh-a", "Shoulder stop, one end", 0, [40, 0, 80], "Base", [0, 1, 0], 2000, ["Structure/Base/*"], [dict(part="Foot", mpa=20, limit=32, version="example"), dict(part="Foot", mpa=12, limit=32, version="next")]),
                  stop("sh-b", "Shoulder stop, other end", 0, [-40, 0, 80], "Base", [0, -1, 0], 2000, ["Structure/Base/*"], [dict(part="Foot", mpa=20, limit=32, version="example")]),
                  stop("el-a", "Elbow stop", 1, [300, 10, 150], "Upper arm", [1, 0, 0], 900, ["Structure/Forearm/*"], [dict(part="Tool plate", mpa=52, limit=32, version="example")], skin="plate", whole="push")]
    s["nextDrivers"] = {"n": "In the redrawn parts", "rows": ["The foot, in a stop hit."]}
    return add_skins(s, [tube, beam, plate], open_on="down", margin=1.25)


# how two small things go together (MODULES.md, "How it works")
mechanisms = [{"id": "grip", "n": "Cable grip", "kind": "clamp", "at": "Upper arm", "say": "A block slides along the arm onto the cable and stays there.", "from": [0.5, -1, 0.6], "with": ["Cables/Upper arm/*: cable"], "glass": ["Structure/Upper arm/*"], "cut": {"normal": [0, 1, 0], "at": 0}, 
    "steps": [{"n": "first grip", "say": "The first grip slides on.", "parts": ["Cable clamps/Upper arm/* <1>"], "move": {"by": [30, 0, 0]}},
    {"n": "second grip", "say": "The second goes on from the far side, with a quarter turn.", "parts": ["Cable clamps/Upper arm/* <2>"], "move": {"by": [-30, 0, 0], "turn": [1, 0, 0, 90], "about": [225, 0, 125]}},
    {"n": "first grip", "say": "Push the first one to check that it holds.", "parts": ["Cable clamps/Upper arm/* <1>"], "press": {"by": [4, 0, 0]}}]}, {"id": "plug", "n": "Motor plug", "kind": "connector", "with": ["Cables/Upper arm/*: motor power"], 
    "steps": [{"n": "plug", "say": "The plug goes in.", "parts": ["Cables/Upper arm/*: plug power"], "move": {"by": [0, 20, 0]}}]}]

if __name__ == "__main__":
    cadview.save(items, HERE / "arm-demo.cvz", title="Example arm", detail="coarse", bodies=bodies, motions=motions, faces=True)
    write(HERE / "arm-demo.presets.json", presets, HERE / "arm-demo.cvz", wiring={"runs": [{"n": "Arm cable", "parts": ["Cables/*: cable"]}, {"n": "Power to the motors", "parts": ["Cables/*power*"]}]}, mechanisms=mechanisms)
    demo_structures().save(HERE / "arm-demo.structures.cvs"); demo_stress().save(HERE / "arm-demo.stress.cvs")
    (HERE / "arm-stress.json").write_text(json.dumps({"models": [{"id": "arm", "title": "Example arm", "versions": [{"v": 1, "file": "arm-demo.cvz", "studies": {"structures": "arm-demo.stress.cvs"}}]}]}, indent=1) + "\n")
    thermal_example().save(HERE / "arm-demo.thermals.cvs"); demo_heat().save(HERE / "arm-heat.thermals.cvs")
    (HERE / "arm-heat.json").write_text(json.dumps({"models": [{"id": "arm", "title": "Example arm", "versions": [{"v": 1, "file": "arm-demo.cvz", "studies": {"thermals": "arm-heat.thermals.cvs"}}]}]}, indent=1) + "\n")
    (HERE / "arm-demo.json").write_text(json.dumps({"models": [{"id": "arm", "title": "Example arm", "versions": [
        {"v": 1, "file": "arm-demo.cvz", "name": "Example", "presets": "arm-demo.presets.json",
         "studies": {"structures": "arm-demo.structures.cvs", "thermals": "arm-demo.thermals.cvs"}}]}]}, indent=1) + "\n")

"""A made-up two-joint arm to try modules and presets on (MODULES.md): motors, brackets, covers, a cable held by clamps, and two
tiny studies with invented numbers.

    python examples/arm_demo.py      # writes examples/arm-demo.cvz, .presets.json, .structures.cvs, .thermals.cvs and arm-demo.json
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

import numpy as np
from build123d import Align, Axis, Box, Cylinder, Plane, Pos, Rot, Spline, Circle, fillet, sweep

import cadview
from cadview.cvs import Study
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


if __name__ == "__main__":
    cadview.save(items, HERE / "arm-demo.cvz", title="Example arm", detail="coarse", bodies=bodies, motions=motions, faces=True)
    write(HERE / "arm-demo.presets.json", presets, HERE / "arm-demo.cvz", wiring={"runs": [{"n": "Arm cable", "parts": ["Cables/*: cable"]}, {"n": "Power to the motors", "parts": ["Cables/*power*"]}]})
    s = Study("structures", title="Example arm, 1 kg at the tool", say="Two thirds of the droop at the tool comes from the elbow.", known="guess",
              solved={"shape": "example", "date": "2026-01-01", "run": "invented numbers"}, caveats=["Made up, to show how a module reads its study"])
    s["amp"], s["bodies"] = 60, ["Upper arm", "Forearm"]
    s["turn"] = s.put(np.array([[0, 1, 0, 0, 0, 80, 0.05], [0, 1, 0, 300, 0, 130, 0.15]], "f4"))       # axis, a point on it, degrees at full load
    s.save(HERE / "arm-demo.structures.cvs")
    thermal_example().save(HERE / "arm-demo.thermals.cvs")
    (HERE / "arm-demo.json").write_text(json.dumps({"models": [{"id": "arm", "title": "Example arm", "versions": [
        {"v": 1, "file": "arm-demo.cvz", "name": "Example", "presets": "arm-demo.presets.json",
         "studies": {"structures": "arm-demo.structures.cvs", "thermals": "arm-demo.thermals.cvs"}}]}]}, indent=1) + "\n")

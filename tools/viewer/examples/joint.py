"""A made-up joint to try the viewer on: housing, shaft, two bearings, five screws (one mesh, five placements) and a
see-through cover.

    python examples/joint.py              # writes examples/joint.cvz
    python -m cadview watch examples/joint.py   # live: edit this file, the page follows
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))      # cadview without installing it

from build123d import (Align, Axis, Box, Compound, Cylinder, Location, Pos, Rot, chamfer, fillet)

import cadview

# housing: a flanged pot with a bore for two bearings
housing = Cylinder(40, 12, align=(Align.CENTER, Align.CENTER, Align.MIN)) + Cylinder(28, 40, align=(Align.CENTER, Align.CENTER, Align.MIN))
housing -= Cylinder(16, 40, align=(Align.CENTER, Align.CENTER, Align.MIN))
housing -= Pos(0, 0, 30) * Cylinder(22, 10, align=(Align.CENTER, Align.CENTER, Align.MIN))
housing = fillet(housing.edges().group_by(Axis.Z)[0], 1.5)
holes = Compound([Rot(0, 0, 360 / 5 * k) * Pos(34, 0, 0) * Cylinder(1.7, 12, align=(Align.CENTER, Align.CENTER, Align.MIN)) for k in range(5)])
housing -= holes
housing.label = "Housing"; housing.color = "#9fb1c2"

shaft = Pos(0, 0, -8) * Cylinder(8, 62, align=(Align.CENTER, Align.CENTER, Align.MIN))
shaft = chamfer(shaft.edges().group_by(Axis.Z)[-1], 1)
shaft -= Pos(0, 0, 44) * Box(20, 3, 12, align=(Align.CENTER, Align.CENTER, Align.MIN))      # a slot
shaft.label = "Shaft"; shaft.color = "#b9bdc2"


def bearing(z):
    outer = Pos(0, 0, z) * (Cylinder(16, 8, align=(Align.CENTER, Align.CENTER, Align.MIN)) - Cylinder(13, 8, align=(Align.CENTER, Align.CENTER, Align.MIN)))
    inner = Pos(0, 0, z) * (Cylinder(10.5, 8, align=(Align.CENTER, Align.CENTER, Align.MIN)) - Cylinder(8, 8, align=(Align.CENTER, Align.CENTER, Align.MIN)))
    return outer, inner


b1o, b1i = bearing(2); b2o, b2i = bearing(30)
lower = Compound(children=[b1o, b1i], label="Lower bearing"); b1o.label = "Outer ring"; b1i.label = "Inner ring"
upper = Compound(children=[b2o, b2i], label="Upper bearing"); b2o.label = "Outer ring"; b2i.label = "Inner ring"
for b in (b1o, b1i, b2o, b2i):
    b.color = "#d0d4d8"

screw = Cylinder(3, 2.5, align=(Align.CENTER, Align.CENTER, Align.MIN)) + Pos(0, 0, -14) * Cylinder(1.5, 14, align=(Align.CENTER, Align.CENTER, Align.MIN))
screw -= Pos(0, 0, 1) * Box(3.2, 0.8, 2, align=(Align.CENTER, Align.CENTER, Align.MIN))
screws = []
for k in range(5):
    s = screw.moved(Location((0, 0, 12)) * Location((0, 0, 0), (0, 0, 360 / 5 * k)) * Location((34, 0, 0)))
    s.label = f"Screw M3 #{k + 1}"; s.color = "#6f747a"
    screws.append(s)
fasteners = Compound(children=screws, label="Screws")

cover = Pos(0, 0, 40) * (Cylinder(28, 3, align=(Align.CENTER, Align.CENTER, Align.MIN)) - Cylinder(9, 3, align=(Align.CENTER, Align.CENTER, Align.MIN)))
cover.label = "Cover"; cover.color = "#7fb8d8"

# kinematics: the housing, outer rings, screws and cover stay; the shaft and inner rings turn about z
shaft.body = "Output"
for b in (b1i, b2i):
    b.body = "Output"
bodies = [{"n": "Base"}, {"n": "Output", "parent": "Base", "joint": {"n": "Joint", "o": [0, 0, 0], "d": [0, 0, 1], "lo": -180, "hi": 180}}]
motions = [{"n": "Turn the shaft", "hz": 0.4, "note": "Drawn, not simulated", "joints": {"Output": {"a": 120}}}]

joint = Compound(children=[housing, shaft, lower, upper, fasteners], label="Joint")
items = [joint, {"shape": cover, "alpha": 0.45, "mat": "plastic", "group": "Joint"}]
views = [{"n": "Through the axis", "normal": [0, 1, 0], "at": 0}, {"n": "Across the bearings", "normal": [0, 0, 1], "at": 6}]

if __name__ == "__main__":
    import os
    if "CADVIEW_URL" in os.environ:                     # run by `python -m cadview watch`: send it to the page
        cadview.show(items, name="Example joint", views=views, bodies=bodies, motions=motions)
    else:
        cadview.save(items, Path(__file__).with_suffix(".cvz"), title="Example joint", views=views, bodies=bodies, motions=motions)

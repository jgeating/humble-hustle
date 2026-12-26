"""A made-up rover, for the checks of the modes and to copy from: four wheels, a crane and a camera, driving one circle on a flat floor.
Nothing in it is measured or solved. python examples/record_demo.py writes record-demo.* beside it (numpy only)."""
import json
import struct
import sys
import zlib
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from cadview import record as fl  # noqa: E402
from cadview.cvs import Study  # noqa: E402
from cadview.cvz import Mesh, Part, encode  # noqa: E402


def box(lo, hi):
    p = np.array([[x, y, z] for x in (lo[0], hi[0]) for y in (lo[1], hi[1]) for z in (lo[2], hi[2])], float)
    q = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    return Mesh(p, np.array([t for a, b, c, d in q for t in ((a, b, c), (a, c, d))]))


def drum(x, y, z0, z1, r, n=16):
    """Upright and round, its axis along z."""
    a = 2 * np.pi * np.arange(n) / n
    ring = lambda z: np.stack([x + r * np.cos(a), y + r * np.sin(a), 0 * a + z], 1)
    p = np.concatenate([ring(z0), ring(z1), [[x, y, z0], [x, y, z1]]])
    return Mesh(p, np.array([t for i in range(n) for j in [(i + 1) % n] for t in ((i, j, n + j), (i, n + j, n + i), (2 * n, j, i), (2 * n + 1, n + i, n + j))]))


def wheel(x, y, r=55, w=18):
    m = drum(0, 0, -w, w, r)
    return Mesh(m.pos[:, [0, 2, 1]] + [x, y, -45], m.tri[:, ::-1])


def png(im):
    """A picture file from rows of colours, without a library."""
    chunk = lambda k, d: struct.pack(">I", len(d)) + k + d + struct.pack(">I", zlib.crc32(k + d))
    h, w = im.shape[:2]
    raw = b"".join(b"\0" + r.tobytes() for r in im)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")


def main():
    # a low body on four wheels, a short crane in front and a camera head behind
    meshes = [box((-200, -120, -40), (200, 120, 40)), drum(120, 0, 40, 85, 38), box((110, -18, 85), (270, 18, 120)), drum(-120, 0, 40, 60, 25), box((-150, -45, 60), (-90, 45, 110))]
    meshes += [wheel(x, y) for x in (-130, 130) for y in (-145, 145)]
    kg = [2.0, 0.3, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1]
    names = [("Hull", "Body", "hull", "#c9ccd1"), ("Motor", "Crane", "hull", "#3a3f45"), ("Boom", "Crane", "Crane", "#e0a13a"), ("Motor", "Camera", "hull", "#3a3f45"), ("Head", "Camera", "Camera", "#7d8b95")] + [("Wheel", "Wheels", "hull", "#2f3338")] * 4
    parts = [Part(name=n, mesh=i, color=c, group=g, body=b, extra={"kg": k}) for i, ((n, g, b, c), k) in enumerate(zip(names, kg))]
    joint = lambda n, x: {"n": n, "o": [x, 0, 0], "d": [0, 0, 1], "lo": -80, "hi": 80}
    (HERE / "record-demo.cvz").write_bytes(encode(meshes, parts, title="Rover", bodies=[{"n": "hull"}, {"n": "Crane", "parent": "hull", "joint": joint("crane", 120)}, {"n": "Camera", "parent": "hull", "joint": joint("camera", -120)}], level=9))
    t = np.linspace(0, 4, 201)
    a = 2 * np.pi * t / 4
    s = fl.study("Records", solved={"date": "2026-01-01", "run": "made up"}, known="guess", caveats=["Made up to show the format"])
    s["run"], s["readout"] = "demo", ["speed"]
    fl.channel(s, "speed", "Speed", "m/s")
    fl.channel(s, "weight", "Weight", "N")
    for i, n in (("r", "Crane"), ("l", "Camera")):
        fl.channel(s, i + "_tq", f"{n}: motor", "N·m", group="Torque", short=n, limit=10)
        fl.channel(s, i + "_rpm", f"{n}: speed", "rpm", group="Motor speed", short=n)
    fl.vector(s, "load", "Load on crane and camera", "N", on="hull")
    turn = 50 * np.sin(a)
    pos = np.stack([2 * np.sin(a), 2 * (1 - np.cos(a)), 0 * t], 1)
    quat = np.stack([np.cos(a / 2), 0 * a, 0 * a, np.sin(a / 2)], 1)
    force = np.stack([np.stack([0 * t, 0 * t, -10 + 0 * t], 1)] * 2, 1)
    at = np.stack([np.stack([x + 0 * t, 0 * t, 0 * t], 1) for x in (260, -120)], 1)
    ch = {"speed": 3.1 + 0 * t, "weight": 30.4 + 0 * t, "r_tq": 8 * np.cos(a), "l_tq": 6 * np.cos(a), "r_rpm": 60 * np.cos(a), "l_rpm": 60 * np.cos(a)}
    fl.add(s, "circle", "Circle", t, pos=pos, quat=quat, joints={"Crane": turn, "Camera": -turn}, ch=ch, vec={"load": (force, at)}, say="One circle on a flat floor.", phases=[{"t": 0, "to": 2, "n": "Out"}, {"t": 2, "to": 4, "n": "Back"}])
    # a record that does not say what the camera's motor did: that is left out, never written as zero
    fl.add(s, "short", "Half circle", t[:101], pos=pos[:101], quat=quat[:101], joints={"Crane": turn[:101]}, ch={k: v[:101] for k, v in ch.items() if not k.startswith("l_")}, say="Half of it.")
    s.save(HERE / "record-demo.record.cvs")
    act = Study("actuation", title="Actuation", known="guess", of="demo", solved={"date": "2026-01-01"})
    act["kinds"] = {"joint": {"n": "Joint", "motor": "made up", "count": 1, "peak": 10, "rated": 3, "curve": [[0, 10], [100, 10], [200, 0]]}}
    act["closeOn"] = ["Crane/*"]
    act["drives"] = [{"id": i, "n": n, "kind": "joint", "parts": [f"{n}/Motor"], "tq": i + "_tq", "rpm": i + "_rpm", "joint": n, "R": 40} for i, n in (("r", "Crane"), ("l", "Camera"))]
    act.save(HERE / "record-demo.actuation.cvs")
    heat = Study("heat", title="Thermals", known="guess", of="another run", solved={"date": "2026-01-01"})
    heat["room"], heat["motors"] = 25, [{"id": "r", "n": "Crane", "kind": "joint", "tq": "r_tq", "share": 1, "parts": ["Crane/Motor"], "km": 0.5, "C1": 20, "R1": 0.5, "C2": 200, "R2": {"no": 1.0}, "lim": 120}]
    heat.save(HERE / "record-demo.heat.cvs")
    air = Study("cfd", title="Airflow", known="guess", solved={"date": "2026-01-01"})
    sheet = np.array([[85, -35, 87], [155, -35, 87], [155, 35, 87], [85, 35, 87]], "f4")
    tri, frames = air.put(np.array([[0, 1, 2], [0, 2, 3]])), []
    for i in range(6):
        u = i / 6
        line = np.array([[90 + 12 * j, z, 95 + 40 * u] for j in range(6) for z in (-20, 20)], "f4")
        frames.append({"t": round(u, 3), "skin": {"p": air.put(sheet), "i": tri, "v": air.put(np.array([-1, 1, 1, -1]) * (1 - u))}, "cut": {"v": air.put(np.outer(np.linspace(-1, 1, 8), np.ones(8)) * u), "at": [[120, -60, 40], [0, 120, 0], [0, 0, 120]]}, "streaks": {"p": air.put(line), "v": air.put(np.linspace(0, 1, 12))}, "pose": {"Crane": 0, "Camera": 0}})
    air["cases"] = [{"id": "fan", "n": "Fan", "say": "A made-up fan cooling the crane's motor.", "frames": frames, "fps": 6, "signed": True, "scales": {"skin": [-1, 1], "cut": [-1, 1], "streaks": [0, 1]}, "look": [0.7, -1.2, 0.5]}]
    air.save(HERE / "record-demo.cfd.cvs")
    # the same record for a machine drawn as two bodies with no parent: both have to go along
    (HERE / "record-two.cvz").write_bytes(encode([meshes[0], box((-30, -30, 160), (30, 30, 200))], [Part(name="Hull", mesh=0, color="#c9ccd1", group="Body", body="hull"), Part(name="Pod", mesh=1, color="#d98e3f", group="Body", body="pod")], title="Two bodies", bodies=[{"n": "hull"}, {"n": "pod"}], level=9))
    (HERE / "record-demo.brief.json").write_text(json.dumps({"line": "The crane is made up, like the rest.", "sure": "A guess", "basis": "version 1", "date": "2026-01-01", "numbers": [{"l": "Wheels", "v": "4", "tip": "counted"}], "open": ["Everything.", ["Camera", "not looked at"]], "links": [{"t": "Not followed", "href": "javascript:alert(1)"}]}, indent=1))
    for name, hs in (("a", (60, 90, 120)), ("b", (120, 60, 90))):
        im = np.full((180, 320, 3), 222, "u1")
        for i, h in enumerate(hs):
            im[170 - h:170, 60 + 80 * i:110 + 80 * i] = (47, 127, 193)
        (HERE / f"record-demo.{name}.png").write_bytes(png(im))
    (HERE / "record-demo.details.json").write_text(json.dumps({"morphology": {"say": "A made-up machine.", "blocks": [
        {"type": "numbers", "items": [{"v": "3.1", "u": "kg", "n": "weight", "known": "guess"}]}, {"type": "table", "title": "A table", "head": ["", "Value"], "num": [1], "rows": [["Hull", "2.0"], {"c": ["All", "3.1"], "on": True}]},
        {"type": "bars", "title": "Bars", "w": "half", "rows": [{"n": "Hull", "v": 2, "mark": 1.5, "c": "red;background:url(/never.png)"}]}, {"type": "chart", "title": "A chart", "w": "half", "x": "s", "y": "m", "lines": [{"n": "Way", "p": [[0, 0], [1, 2], [2, 1]]}], "limit": 1.5, "limitName": "limit"},
        {"type": "ledger", "title": "What to trust", "rows": [{"k": "Shape", "known": "guess", "t": "Made up, see [the format](https://example.com/), not [this](javascript:alert(1)).", "more": "<b>text is never markup</b>"}]}]},
        "dynamics": {"say": "Show it, then say it.", "blocks": [
            {"type": "pic", "w": "half", "src": "record-demo.b.png", "still": "record-demo.a.png", "px": [320, 180], "alt": "Bars moving", "kind": "Drawn, not real", "big": {"v": "3.1", "u": "kg", "n": "the whole rover", "is": "ok"}, "pins": [{"x": 30, "y": 70, "t": "crane"}], "bar": {"x": 20, "y": 90, "w": 60, "t": "0.5 m"}, "key": {"a": "cool", "b": "hot", "c": ["#2f7fc1", "#d8432f"]}, "cap": "One idea a picture."},
            {"type": "chart", "title": "Torque", "w": "half", "x": "Time, s", "y": "N·m", "lines": [{"n": "Crane", "p": [[0, 8], [1, 0], [2, -8], [3, 0], [4, 8]], "fill": "#2f7fc133"}], "marks": [{"x": 2, "y": -8, "t": "lowest", "c": "#c0392b", "ring": True}], "limit": 10, "limitName": "limit"},
            {"type": "stack", "title": "Where the weight is", "w": "half", "parts": [{"n": "Body", "c": "#5d7472"}, {"n": "Wheels", "c": "#c98a1b"}], "rows": [{"n": "Rover", "v": [2.7, 0.4], "t": "3.1 kg"}]},
            {"type": "dots", "title": "Laps that finished", "w": "half", "rows": [{"n": "9 of 10", "ok": 9, "of": 10}]},
            {"type": "cards", "title": "Ways to steer", "rows": [{"n": "Four wheels", "tag": "in use", "c": "#1d8a5b", "t": "Turns on the spot."}, {"n": "Two wheels", "t": "Simpler."}]},
            {"type": "checks", "title": "Before a drive", "rows": [{"ok": True, "t": "Battery full"}, {"ok": False, "t": "Lights"}]},
            {"type": "pic", "src": "https://example.com/never.png", "alt": "from elsewhere"},
            {"type": "fold", "title": "The numbers", "n": "one table", "blocks": [{"type": "table", "stack": True, "head": ["", "kg"], "num": [1], "rows": [["Body", "2.0"]]}]}]},
        "playback": {"say": "One circle.", "blocks": [{"type": "text", "text": "Nothing more."}]}}, indent=1))
    (HERE / "record-demo.story.json").write_text(json.dumps({"intro": "How it came to be.", "chapters": [{"d": "2026-01-01", "title": "Made up", "text": ["{A:In one go.}"]}]}, indent=1))
    two = {"id": "two", "title": "Two bodies", "versions": [{"v": 1, "file": "record-two.cvz", "modes": ["dynamics", "playback"], "studies": {"record": "record-demo.record.cvs"}}]}
    (HERE / "record-demo.json").write_text(json.dumps({"models": [{"id": "rover", "title": "Rover", "versions": [{"v": 1, "file": "record-demo.cvz", "modes": ["morphology", "actuation", "dynamics", "heat", "playback", "cfd", "thermals", {"id": "team", "n": "Team notes", "file": "record-demo.brief.json", "area": "crane"}, {"id": "story", "n": "Story", "page": True, "details": "record-demo.story.json"}, {"id": "own", "n": "Its own", "js": "record-demo.own.js", "icon": "pad", "tip": "A mode that lives with the project"}], "details": "record-demo.details.json", "notice": "Made up: nothing here is real.", "whole": "Whole rover", "areas": [{"id": "crane", "n": "Crane", "parts": ["Crane/*"]}, {"id": "camera", "n": "Camera", "bodies": ["Camera"]}], "start": "morphology", "morphology": {"say": "A box on four wheels."}, "own": {"say": "This text comes from the project."}, "studies": {"record": "record-demo.record.cvs", "actuation": "record-demo.actuation.cvs", "heat": "record-demo.heat.cvs", "cfd": "record-demo.cfd.cvs"}}]}, two]}, indent=1) + "\n")


if __name__ == "__main__":
    main()

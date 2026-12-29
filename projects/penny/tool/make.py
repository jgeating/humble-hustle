"""Penny's 3D tab (/projects/penny/3d/): the model with its wheels able to turn, a drawn drive, and the index the viewer reads.

    cd tools/viewer && uv run --with numpy python ../../projects/penny/tool/make.py

Reads penny-v4.cvz beside this file (not published twice), writes site/public/projects/penny3d/. Words are in this file and in the .json beside it;
numbers are the ones on /projects/penny/hardware/. How modes and areas work: tools/viewer/MODULES.md, "The hub"."""
import gzip
import json
import shutil
import struct
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools/viewer"))
from cadview import record as rec  # noqa: E402

CAD, OUT, HERE = ROOT / "site/public/projects/cad", ROOT / "site/public/projects/penny3d", Path(__file__).resolve().parent
CORNERS = [("Front right", 225, -225), ("Rear right", -225, -225), ("Front left", 225, 225), ("Rear left", -225, 225)]
R = 78.0                                                       # wheel radius, mm


def model():
    """The same shapes; each wheel can steer about its upright axis and roll about its axle."""
    raw = gzip.decompress((HERE / "penny-v4.cvz").read_bytes())
    n = struct.unpack("<I", raw[4:8])[0]
    h, blob = json.loads(raw[8:8 + n]), raw[8 + n + (-n % 4):]
    if raw[8 + n:8 + n + (-n % 4)].strip(b" \0"):
        raise SystemExit("penny-v4.cvz: the header is not padded as expected")
    names = {}
    h["bodies"] = [{"n": "Frame"}]
    for i, (c, x, y) in enumerate(CORNERS):
        names[f"steer_{i}"], names[f"wheel_{i}"] = f"{c} steering", f"{c} wheel"
        h["bodies"] += [{"n": f"{c} steering", "parent": "Frame", "joint": {"n": f"{c}, steer", "o": [x, y, 116], "d": [0, 0, 1], "lo": -180, "hi": 180, "home": 0}},
                        {"n": f"{c} wheel", "parent": f"{c} steering", "joint": {"n": f"{c}, roll", "o": [x + np.sign(x).item() * 4, y, R], "d": [1, 0, 0], "lo": -180, "hi": 180, "home": 0}}]
    for p in h["parts"]:
        p["k"] = names.get(p.get("k"), "Frame")
    h["title"] = "Penny v4"
    j = json.dumps(h, separators=(",", ":"), ensure_ascii=False).encode()
    (OUT / "penny-v4.cvz").write_bytes(gzip.compress(raw[:4] + struct.pack("<I", len(j)) + j + b"\0" * (-len(j) % 4) + blob, 9, mtime=0))


def drive():
    """What the wheels have to do for a few moves, worked out from the moves: a drawing, not a recording of a ride."""
    dt, ramp = 0.02, lambda u: np.sin(np.pi * np.clip(u, 0, 1)) ** 2
    # name, seconds, body speed (forward, left) m/s and turn rate rad/s at time share u
    moves = [("Forward", 2.4, lambda u: (1.6 * ramp(u), 0, 0)), ("Sideways", 2.4, lambda u: (0, -1.6 * ramp(u), 0)), ("Spin on the spot", 2.8, lambda u: (0, 0, 2 * np.pi / 1.4 * ramp(u))),
             ("A circle, facing one way", 4.0, lambda u: (1.5 * np.cos(2 * np.pi * u), 1.5 * np.sin(2 * np.pi * u), 0))]
    t, pos, yaw, steer, roll, speed, phases = 0.0, np.zeros(2), 0.0, np.zeros(4), np.zeros(4), [], []
    T, P, Y, S, W = [], [], [], [], []
    xy = np.array([[x, y] for _, x, y in CORNERS]) / 1000

    def put(v):
        T.append(t), P.append([*pos, 0]), Y.append(yaw), S.append(steer.copy()), W.append(roll.copy()), speed.append(v)

    def aim(v, w):                                             # each wheel's way of going, the short way round
        g = np.stack([v[0] - w * xy[:, 1], v[1] + w * xy[:, 0]], 1)
        a = np.degrees(np.arctan2(g[:, 1], g[:, 0])) - 90
        return a - 180 * np.round((a - steer) / 180), g

    put(0)
    for name, secs, f in moves:
        first, start = aim(np.array(f(0.02)[:2], float), f(0.02)[2])[0], steer.copy()
        for k in range(1, 26):                                 # half a second to turn the wheels before moving
            t += dt
            steer[:] = start + (first - start) * (1 - np.cos(np.pi * k / 25)) / 2
            put(0)
        t0, n = t, round(secs / dt)
        for k in range(n):
            vx, vy, w = f((k + 0.5) / n)
            ease = min(1, (k + 1) / 15, (n - k) / 15) if name.startswith("A circle") else 1
            v = np.array([vx, vy], float) * ease
            a, g = aim(v, w)
            steer[:] = a
            along = g[:, 0] * -np.sin(np.radians(a)) + g[:, 1] * np.cos(np.radians(a))
            roll -= np.degrees(along * dt / (R / 1000))
            c, s = np.cos(yaw), np.sin(yaw)
            pos = pos + dt * np.array([c * v[0] - s * v[1], s * v[0] + c * v[1]])
            yaw += w * dt
            t += dt
            put(float(np.hypot(*v)))
        phases.append({"t": round(t0 - 0.5, 3), "to": round(t, 3), "n": name})
    s = rec.study("How Penny moves", solved={"date": "2026-12-25"}, known="estimated", caveats=["Drawn from the geometry: what the wheels have to do for each move. It is not a recording of a ride.", "Sizes come from the CAD model."])
    s["run"], s["readout"] = "drawn", ["speed", "spin"]
    rec.channel(s, "speed", "Speed", "m/s", known="estimated")
    rec.channel(s, "spin", "Turning", "°/s", known="estimated")
    Y, S, W = np.array(Y), np.array(S), np.array(W)
    joints = {f"{c} steering": S[:, i] for i, (c, _, _) in enumerate(CORNERS)} | {f"{c} wheel": W[:, i] for i, (c, _, _) in enumerate(CORNERS)}
    rec.add(s, "moves", "Every way it can go", T, pos=P, quat=np.stack([np.cos(Y / 2), 0 * Y, 0 * Y, np.sin(Y / 2)], 1), joints=joints, ch={"speed": speed, "spin": np.degrees(np.gradient(Y, T))}, phases=phases, ground=0.0,
            say="A drawing, not a recording of a ride: what the wheels have to do for Penny to go forward, slide sideways, spin and circle.")
    s.save(OUT / "penny-v4.record.cvs")
    return S, W, np.array(P)


def belt():
    """The dropped wheel housing, its parts named for readers rather than by the CAD file's own names."""
    raw = gzip.decompress((CAD / "penny-v4-twisted-belt.cvz").read_bytes())
    n = struct.unpack("<I", raw[4:8])[0]
    h, blob = json.loads(raw[8:8 + n]), raw[8 + n + (-n % 4):]
    for p in h["parts"]:
        p["n"], p["g"] = p["n"].replace("_", " ").capitalize(), "Wheel module"
    h["title"] = "Twisted belt"
    j = json.dumps(h, separators=(",", ":"), ensure_ascii=False).encode()
    (OUT / "twisted-belt.cvz").write_bytes(gzip.compress(raw[:4] + struct.pack("<I", len(j)) + j + b"\0" * (-len(j) % 4) + blob, 9, mtime=0))


def index():
    words = json.loads((HERE / "words.json").read_text())
    for name in ("overview", "corner", "power"):
        (OUT / f"{name}.json").write_text(json.dumps(words[name], indent=1, ensure_ascii=False) + "\n")
    areas = [{"id": "corner", "n": "One wheel module", "parts": ["Front Right/*"], "from": [1, -0.9, 0.35]}, {"id": "wheels", "n": "All four wheel modules", "parts": ["Front Right/*", "Front Left/*", "Rear Right/*", "Rear Left/*"]},
             {"id": "frame", "n": "Frame and bumpers", "parts": ["Machined 6061-T6 Truss Chassis/*", "Corner Bumpers/*"]}, {"id": "power", "n": "Battery and boards", "parts": ["12S Battery & Power Distribution/*", "Control Board & Electronics/*"]}]
    modes = [{"id": "overview", "n": "Overview", "icon": "overview", "file": "overview.json", "tip": "What Penny is, in a few numbers"}, {"id": "morphology", "n": "Shape"}, {"id": "playback", "n": "How it moves"},
             {"id": "corner", "n": "One corner", "icon": "make", "file": "corner.json", "area": "corner", "tip": "The wheel module, four times over"}, {"id": "power", "n": "Battery and boards", "icon": "chip", "file": "power.json", "area": "power", "tip": "What feeds and steers it"}]
    v4 = {"id": "v4", "title": "v4", "versions": [{"v": 4, "file": "penny-v4.cvz", "studies": {"record": "penny-v4.record.cvs"}, "modes": modes, "start": "overview", "areas": areas, "whole": "All of Penny", "morphology": words["shape"]}]}
    belt = {"id": "twisted-belt", "title": "Twisted belt", "versions": [{"v": 1, "file": "twisted-belt.cvz", "note": "The wheel housing of a design that worked on the bench and was dropped. The belts are not in this model."}]}
    (OUT / "models.json").write_text(json.dumps({"models": [v4, belt]}, indent=1, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir(parents=True)
    model()
    belt()
    S, W, P = drive()
    index()
    print("steer", S.min(0).round(), S.max(0).round(), "end", P[-1].round(2), {p.name: p.stat().st_size // 1024 for p in OUT.iterdir()})

"""The Structures writer (cadview/structures.py): the sums against a beam worked by hand, the smooth fit, and what it refuses."""
import json, subprocess, sys
from pathlib import Path

import numpy as np
import pytest

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent), str(HERE.parent / "examples")]
from cadview.cvs import read                                 # noqa: E402
from cadview.structures import bend, powers, structures, terms, tool     # noqa: E402

L, EI, KG, K = 500.0, 2.8e9, 2.0, 5e8


def rod():
    X = np.zeros((6, 9)); a, b, c = L**3 / 3 / EI, L**2 / 2 / EI, L / EI; q = KG * 9.80665 / L
    X[1, 1] = X[2, 2] = a; X[5, 1] = X[1, 5] = b; X[4, 2] = X[2, 4] = -b; X[3, 3] = X[4, 4] = X[5, 5] = c
    X[1, 7] = X[2, 8] = q * L**4 / 8 / EI; X[5, 7] = q * L**3 / 6 / EI; X[4, 8] = -X[5, 7]
    return X


def parts():
    bodies = [{"n": "one", "kg": KG, "com": [L / 2, 0, 0]}, {"n": "two", "kg": KG, "com": [1.5 * L, 0, 0]}]
    joints = [{"id": "j", "n": "J", "o": [L, 0, 0], "axes": [[0, 0, 1], [1, 0, 0], [0, 1, 0]], "turn": {"o": [L, 0, 0], "d": [0, 1, 0]}, "k": {"likely": [1e12, 1e12, 1e12, 1e15, 1e15, K]}}]
    bars = [{"id": i, "n": i, "kind": "metal", "body": g, "X": rod(), "known": "simulated"} for g, i in enumerate("ab")] + [{"id": "g", "n": "gears", "kind": "motor", "joint": 0, "part": "gear", "known": "estimated"}]
    return bodies, joints, bars


KINDS, DOWN = [{"id": "metal", "n": "Metal"}, {"id": "motor", "n": "Motor"}], {"tip": [0, 0, -20, 0, 0, 0]}
WHOLE = 20 * (2 * L)**3 / 3 / EI + 20 * L * L / K


def test_adds_up_to_one_long_beam():
    r = tool(*parts(), [2 * L, 0, 0], DOWN)
    assert r["shift"][2] == pytest.approx(-WHOLE); assert sum(r["bars"].values())[2] == pytest.approx(-WHOLE)
    assert tool(*parts(), [2 * L, 0, 0], {"weight": True}, on=lambda b: "joint" not in b)["shift"][2] == pytest.approx(-KG * 9.80665 / L * (2 * L)**4 / 8 / EI)


def test_a_wrong_split_is_refused():
    make = lambda z: structures(*parts(), [2 * L, 0, 0], [], kinds=KINDS, checks=[{"n": "down", "case": DOWN, "shift": [0, 0, z]}])
    assert make(-WHOLE)["checks"][0]["off"] < 1e-9
    with pytest.raises(ValueError, match="whole assembly"): make(-WHOLE * 1.03)
    b, j, bars = parts(); bars[0]["known"] = ""
    with pytest.raises(ValueError, match="how it is known"): structures(b, j, bars, [2 * L, 0, 0], [], kinds=KINDS)


def test_smooth_fit_keeps_a_bent_beam():
    x = np.random.default_rng(1).uniform([0, -40, -40], [L, 40, 40], (400, 3)); u = np.zeros((400, 3, 9)); u[:, 2, 0] = x[:, 0]**2 * (3 * L - x[:, 0]) / 6 / EI
    b = bend(x, u, ["*"]); assert b["miss"].max() < 1e-9 * np.abs(u).max(); assert len(powers(3)) == 20
    assert np.allclose(np.einsum("nt,tdl->ndl", terms(x, b["at"], b["size"], 3), b["k"]), u)


def test_smooth_fit_of_a_thin_tube_stays_calm_between_its_points():
    a = np.random.default_rng(2).uniform(0, 2 * np.pi, 900); r = np.random.default_rng(3).choice([38.0, 40.0], 900); x = np.stack([np.random.default_rng(4).uniform(0, 336, 900), r * np.cos(a), r * np.sin(a)], 1)
    f = lambda x: np.stack([-x[:, 2] * x[:, 0] / 9e5, 0 * x[:, 0], x[:, 0]**2 / 1.8e6], 1); noise = np.random.default_rng(5).normal(0, 1e-4, (900, 3))
    b = bend(x, np.repeat((f(x) + noise)[:, :, None], 9, 2), ["*"]); y = np.stack([np.linspace(0, 336, 50), np.full(50, 34.0), np.zeros(50)], 1)      # inside the wall, where a flat facet's middle is
    k = b["k"].astype("f4"); assert np.abs(np.einsum("nt,tdl->ndl", terms(y, b["at"], b["size"], 3), k)[:, :, 0] - f(y)).max() < 0.05 * np.abs(f(x)).max()


def test_the_viewer_adds_up_the_same():
    """The example study through this file's sums and through src/modules/chain.js."""
    s = read(HERE.parent / "examples/arm-demo.structures.cvs"); h = s.header; bars = [{**b, "X": s.array(b["X"])} if "X" in b else b for b in h["bars"]]
    js = """import { readFileSync } from 'node:fs'; import { parseStudy } from './src/study.js'; import { gunzipSync } from 'node:zlib'; import { chain } from './src/modules/chain.js';
      const b = gunzipSync(readFileSync('examples/arm-demo.structures.cvs')), s = parseStudy(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), X = {}; for (const q of s.header.bars) if (q.X) X[q.id] = s.array(q.X);
      const C = chain(s.header, X); console.log(JSON.stringify(s.header.cases.map((c) => ['stiff', 'likely', 'soft'].map((est) => C.solve(c, { est }).t))));"""
    got = json.loads(subprocess.run(["node", "--input-type=module", "-e", js], cwd=HERE.parent, capture_output=True, text=True, check=True).stdout)
    for c, g in zip(h["cases"], got):
        for est, t in zip(("stiff", "likely", "soft"), g): assert np.allclose(tool(h["bodies"], h["joints"], bars, h["tip"]["o"], c, est)["shift"], t, rtol=1e-9, atol=1e-12), (c["id"], est)


def test_stress_skins_keep_their_numbers_and_refuse_what_would_mislead(tmp_path):
    from arm_demo import demo_stress
    from cadview.structures import add_skins, mises
    s = read(demo_stress().save(tmp_path / "a.cvs")); q = s["skins"][0]; assert s["open"] == "down"
    S = s.array(q["S"]) / 32767 * s.array(q["k"]); P = s.array(q["P"]); down = np.einsum("nlc,l->nc", S, [0, 0, -10, 0, 0, 0, 0, 0, 0])
    I = np.pi / 4 * (20**4 - 18**4); assert mises(down).max() == pytest.approx(10 * (300 - 55) * 20 / I, rel=1e-3); assert P[mises(down).argmax(), 0] == pytest.approx(55)
    assert mises([0, 0, 0, 1, 0, 0]) == pytest.approx(3**.5)
    a = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]]; T = np.array([[0, 2, 1], [0, 1, 3], [1, 2, 3], [0, 3, 2]])
    good = {"n": "x", "bar": "forearm", "parts": ["*"], "P": a, "T": T, "S": np.zeros((4, 9, 6), int), "k": np.ones((9, 6)), "limit": 10, "checks": [{"case": "down", "sure": [5, 5]}]}
    ok = lambda **kw: add_skins(read(s.encode()), [{**good, **kw}]); ok()
    for why, kw in {"not closed": {"T": T[:3]}, "face inwards": {"T": T[:, ::-1]}, "no limit": {"limit": None}, "no check": {"checks": []}, "whole solve": {"checks": [{"case": "down", "sure": [5, 6]}]}, "how fair": {"pre": np.zeros((4, 6), int), "prek": np.ones(6)},
                    "to be trusted": {"unsure": np.ones(4, int)}, "metal bar": {"bar": "elbow-gear"}, "status": {"whole": [{"case": "w", "n": "w", "vm": np.zeros(4, int), "a": 0, "b": 1, "status": "simulated"}]}}.items():
        with pytest.raises(ValueError, match=why): ok(**kw)

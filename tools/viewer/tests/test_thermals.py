"""The Thermals study writer: refuses what would mislead, and its model against hand answers."""
import math
import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from cadview import cvs, thermals as th  # noqa: E402

CASES = {"best": th.Case(1.1, .3), "likely": th.Case(1.0, .5), "worst": th.Case(.8, .7)}
POSE = [{"id": "out", "n": "Out", "pose": {}}]


def joint(**k):
    return th.Joint(**{**dict(id="a", n="A", heat=th.copper(.16, 20, .3, .9, 1), store=(100, 600), limits=(130, 85), cases=CASES, torque={"out": (14, 6)}), **k})


def test_steady_state_matches_the_hand_sum():
    j = joint(heat={"fixed": 40}, note="set")
    r = th.hold(j, 0)
    assert r["min"] is None and r["housing"] == pytest.approx(25 + 40 / 1.0, abs=.1) and r["winding"] == pytest.approx(25 + 40 + 40 * .5, abs=.1)


def test_a_winding_with_nowhere_to_send_heat_warms_in_a_straight_line():
    j = joint(heat={"fixed": 200}, note="set", cases={k: th.Case(1, 1e9) for k in th.CASES})
    assert th.hold(j, 0)["min"] == pytest.approx(105 * 100 / 200 / 60, abs=.03)


def test_copper_heat_goes_as_torque_squared_and_rises_with_temperature():
    h = th.copper(.16, 20, .3, .9)
    assert th.watts(h, 20, 20) == pytest.approx(4 * th.watts(h, 10, 20))
    assert th.watts(h, 10, 20) == pytest.approx(1.5 * .3 * (10 / (20 * .16 * .9)) ** 2)
    assert th.watts(h, 10, 120) == pytest.approx(1.393 * th.watts(h, 10, 20))


def test_worse_cooling_never_holds_longer():
    t = [th.hold(joint(), 30, c)["min"] for c in ("worst", "likely", "best")]
    assert t == sorted(t) and th.for_good(joint(), "worst") < th.for_good(joint(), "best")


@pytest.mark.parametrize("bad, word", [(dict(cases={"likely": CASES["likely"]}), "range"), (dict(heat={"fixed": 5}), "note"), (dict(heat=None), "why"), (dict(torque={}), "poses"), (dict(limits=(130, 20)), "limits")])
def test_refuses_what_would_mislead(bad, word):
    with pytest.raises(ValueError, match=word):
        th.study([joint(**bad)], POSE)


def test_round_trip_and_air_checks(tmp_path):
    s = th.study([joint()], POSE, solved={"shape": "v1"})
    p = np.array([[0, 0, 0, 0, 25, 1], [10, 0, 0, .01, 30, 1.0], [5, 5, 5, .3, 28, .5], [9, 5, 5, .4, 26, .5]])
    th.add_air(s, p, [0, 2, 4], [0, 0], [0, 1], [])
    th.add_cut(s, [[25, math.nan], [30, 40]], [[1, math.nan], [2, 3]], {"z": 1, "x0": 0, "y0": 0, "step": 1})
    r = cvs.read(s.save(tmp_path / "x.cvs"))
    assert r.array(r["air"]["temp"]) == pytest.approx(p[:, 4], abs=.05) and r.array(r["air"]["t"])[2] == pytest.approx(0, abs=1e-4)
    assert r.array(r["cut"]["air"]).tolist() == [[1, 0], [1, 1]] and len(r["check"]) == 3
    with pytest.raises(ValueError, match="grow"):
        th.add_air(s, p[::-1], [0, 2, 4], [0, 0], [0, 0], [])


def test_solver_faces_pressure_and_resistance_keep_their_numbers_and_refuse_what_would_mislead(tmp_path):
    P = [[0, 0, 0], [2, 0, 0], [2, 1, 0], [0, 1, 0], [1, 2, 0]]
    c = th.cells(P, [0, 4, 7], [0, 1, 2, 3, 3, 2, 4], h=([-1.0, np.nan], -2, 62)); q = c["values"]["h"]; got = c.array(q["q"])
    assert -2 + (got[0] - 1) / 254 * 64 == pytest.approx(-1, abs=.13) and got[1] == 0 and list(c.array(c["sides"])) == [4, 3]
    with pytest.raises(ValueError, match="corners"): th.cells(P, [0, 2], [0, 1])
    with pytest.raises(ValueError, match="per polygon"): th.cells(P, [0, 4], [0, 1, 2, 3], h=([1, 2], 0, 9))
    sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "examples")); from arm_demo import thermal_example
    t = thermal_example(); one = lambda k, known="guess": {"shoulder": {"total": [1, 2, 3], "steps": [{"n": "a", "lo": k, "likely": k, "hi": k, "known": known}]}}
    th.add_resistance(t, one(2))
    with pytest.raises(ValueError, match="add up"): th.add_resistance(t, one(1.5))
    with pytest.raises(ValueError, match="how it is known"): th.add_resistance(t, one(2, ""))

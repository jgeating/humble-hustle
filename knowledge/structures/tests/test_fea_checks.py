"""Each check passes a good solve and catches a planted fault. The solves are the B-005 and B-006 benchmark parts."""
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[3]
sys.path[:0] = [str(ROOT / "knowledge" / "structures"), str(ROOT / "benchmarks" / "answers")]
pytest.importorskip("ngsolve")
from fea_checks import balance, near_estimate, settles, weight  # noqa: E402
from ref_structures import b005, fea_bracket, fea_tube  # noqa: E402

SIZES = (3, 1.5, 0.75)


@pytest.fixture(scope="module")
def runs():
    return [fea_bracket(h) for h in SIZES]


def test_mass_and_the_units_slip():
    from netgen.occ import Box, OCCGeometry
    import ngsolve as ng
    b = Box((0, 0, 0), (100, 20, 10))
    b.mat("alu")
    mesh = ng.Mesh(OCCGeometry(b).GenerateMesh(maxh=10))
    assert weight(mesh, {"alu": 2.81e-9}, 0.0562)[0] == "pass"
    assert weight(mesh, {"alu": 2.81e-6}, 0.0562)[0] == "fail"   # kg/mm3 typed where t/mm3 belongs
    assert weight(mesh, {"alu": 2.81e-9}, 0.0700)[0] == "fail"   # a body dropped by the mesher
    assert weight(mesh, {"steel": 7.85e-9}, 0.0562)[0] == "fail"


def test_balance(runs):
    r = runs[0]
    assert balance([0, r["applied_N"]], [0, r["reaction_N"]], intended=[0, -200])[0] == "pass"
    assert balance([0, 0], [0, 0])[0] == "unknown"                              # load on a face name that is not there
    assert balance([0, 200], [0, -200], intended=[0, -200])[0] == "fail"        # balanced, but pushing the wrong way
    assert balance([0, -200], [0, 150])[0] == "fail"


def test_a_settled_number_and_a_sharp_corner(runs):
    assert settles(SIZES, [r["tip_um"] for r in runs])[0] == "pass"
    assert settles(SIZES, [r["peak_MPa"] for r in runs])[0] == "fail"
    assert settles(SIZES[:2], [1, 2])[0] == "unknown"


def test_known_order_and_error():
    # f = 10 + h^2 on unequal grids: order 2, true error of the finest is 1 %, reported with the 1.25 factor
    h = (1.0, 0.6, 0.1**0.5)
    verdict, text = settles(h, [10 + x * x for x in h], tol=0.02)
    assert verdict == "pass" and "order 2.0" in text and "1.2%" in text


def test_hand_estimate(runs):
    by_hand = -(200 * 54 / (10 * 12**2 / 6) - 200 / 120)
    assert runs[-1]["stress_mid_leg_MPa"] == pytest.approx(by_hand, rel=0.01)
    assert near_estimate(runs[-1]["stress_mid_leg_MPa"], by_hand)[0] == "pass"
    assert near_estimate(10 * by_hand, by_hand)[0] == "fail"


def test_tube_matches_the_exact_answer():
    got, exact = fea_tube(1.25), b005()
    for k in exact:
        assert got[k] == pytest.approx(exact[k], rel=0.01), k


def test_error_must_not_reach_the_limit():
    # the CAD architect's case: 1.8 % error left, limit 1.5 % away
    assert settles((4, 2, 1), (300, 330, 340))[0] == "pass"
    assert settles((4, 2, 1), (300, 330, 340), limit=345)[0] == "unknown"
    assert settles((4, 2, 1), (300, 330, 340), limit=400)[0] == "pass"

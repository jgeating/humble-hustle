import sys
from math import sqrt
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from bolt_margins import margins, preload_range, slip_whole_joint  # noqa: E402


def test_nasa_nut_factor_example():
    # NASA-STD-5020B A.2: 450 in-lb, 0.375 in, K = 0.254 gives 4,721 lb
    p = preload_range(450 * 0.1129848, 0.254, 0.375 * 25.4, lubricated=False)
    assert p.nominal / 4.4482216 == pytest.approx(4721, rel=2e-3)


def test_torque_tolerance_and_scatter():
    # "40 +- 2 N.m" gives 1.05 and 0.95 (Eqs 3 and 4)
    p = preload_range(40, 0.2, 10, lubricated=True, settling=0)
    assert (p.nominal, p.high, p.low) == pytest.approx((20000, 1.05 * 1.25 * 20000, 0.95 * 0.75 * 20000))


def test_zero_margin_is_the_limit():
    p = preload_range(40, 0.2, 10, lubricated=True)
    assert margins(p, pull=p.low, shear=0, mu=0.1)["open"] == pytest.approx(0)
    # friction left after the pull equals the shear: exactly slipping
    pull = 0.4 * p.low
    assert margins(p, pull, 0.1 * (p.low - pull), 0.1)["slip"] == pytest.approx(0)


def test_pattern_slip_reduces_to_one_bolt():
    one = preload_range(10, 0.18, 5, lubricated=True)
    assert slip_whole_joint(one, 1, 1000, 200, 0.1) == pytest.approx(margins(one, 1000, 200, 0.1)["slip"])
    four = preload_range(10, 0.18, 5, lubricated=True, bolts=4)
    assert four.low_shared / four.low == pytest.approx((1 - 0.25 / sqrt(4)) / 0.75)


def test_untested_friction_is_refused():
    p = preload_range(10, 0.18, 5, lubricated=True)
    with pytest.raises(ValueError):
        margins(p, 100, 100, 0.20)
    assert margins(p, 100, 100, 0.10)["slip"] < margins(p, 100, 100, 0.15)["slip"]


def test_more_settling_never_helps():
    a = preload_range(10, 0.18, 5, lubricated=True)
    b = preload_range(10, 0.18, 5, lubricated=True, settling_N=2000)
    assert b.low < a.low and margins(b, 500, 100, 0.1)["slip"] < margins(a, 500, 100, 0.1)["slip"]


def test_yield_margin_is_on_the_outside_pull():
    p = preload_range(9, 0.18, 5, lubricated=True)      # highest 13,125 N
    allow = 14.18 * 1080
    room = allow - p.high
    assert margins(p, room / 1.25, 0, 0.1, yield_load=allow)["yield"] == pytest.approx(0)
    # half the pull reaches the bolt: twice the outside pull before yield (it yields before the joint opens)
    assert margins(p, 2 * room / 1.25, 0, 0.1, yield_load=allow, bolt_share=0.5)["yield"] == pytest.approx(0)
    # a stiff joint opens first: then the bolt sees the whole pull (Eq 15)
    assert margins(p, allow / 1.25, 0, 0.1, yield_load=allow, bolt_share=0.05)["yield"] == pytest.approx(0)
    assert margins(p, 100, 0, 0.1, yield_load=p.high)["yield"] == -1

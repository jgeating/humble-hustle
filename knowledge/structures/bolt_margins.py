"""How close each bolt is to slipping, opening and yielding, at the lowest and highest preload.

Formulas: NASA-STD-5020B (public), Eqs 3-5 and 24-26 (preload), 15-17 (yield),
19 (opening), 84 and 86 (slip). The whole
pull is taken off the clamp (A.10, A.11), which is the cautious choice. Units: N, mm, N.m for torque.
A margin of 0 is exactly at the limit with its safety factor in; below 0 fails.

    p = preload_range(torque=10, nut_factor=0.18, d=5, lubricated=True)
    margins(p, pull=3000, shear=300, mu=0.10)
"""
from dataclasses import dataclass
from math import sqrt

GAMMA = {True: 0.25, False: 0.35}  # preload scatter under torque control: lubricated, dry (5020B 4.3.3)
MU_RELIED_ON = (0.10, 0.15)        # friction that must hold a load (owner, 2026-12-25): judge at the low end, never above
                                   # the high end without a test. The standard itself stops at 0.10 untested.


@dataclass(frozen=True)
class Preload:
    nominal: float     # one bolt
    low: float         # one bolt, after settling and temperature
    high: float        # one bolt
    low_shared: float  # one bolt's share when the whole pattern resists slip together (Eq 5)


def preload_range(torque, nut_factor, d, *, lubricated, torque_tol=0.05, scatter=None, bolts=1,
                  settling=0.05, settling_N=0.0, thermal_loss=0.0, thermal_gain=0.0):
    """Preload from a tightening torque. `torque` is above the running torque of any locking feature.

    `scatter` replaces the default only when your own torque tests give it. `settling` is the 5 % the standard
    assumes without test data; short clamp lengths lose more, so pass `settling_N` from the embedding estimate.
    """
    g = GAMMA[lubricated] if scatter is None else scatter
    if min(torque, nut_factor, d) <= 0 or bolts < 1 or not 0 <= g < 1:
        raise ValueError("torque, nut_factor and d must be above 0, bolts at least 1, scatter from 0 to 1")
    nom = torque * 1000 / (nut_factor * d)

    def low(spread):
        first = (1 - torque_tol) * (1 - spread) * nom
        return max(0.0, first - max(settling * first, settling_N) - thermal_loss)

    return Preload(nom, low(g), (1 + torque_tol) * (1 + g) * nom + thermal_gain, low(g / sqrt(bolts)))


def _ms(have, need):
    return float("inf") if need <= 0 else have / need - 1


def margins(p, pull, shear, mu, *, fs_open=1.0, fs_slip=1.0, fitting=1.0, mu_tested=False,
            yield_load=None, fs_yield=1.25, bolt_share=1.0):
    """Margins for one bolt from its own pull and shear (N), each at the preload that is worst for it.

    Set the safety factors from the project; 1.0 is the bare limit. `bolt_share` is the part of the pull the
    bolt feels on top of its preload (joint stiffness); 1.0 is the cautious end. `yield_load` = stress area x yield.
    """
    if pull < 0 or shear < 0 or mu <= 0:
        raise ValueError("pull and shear are sizes (0 or more), mu is above 0")
    _check_friction(mu, mu_tested)
    out = {"open": _ms(p.low, fitting * fs_open * pull),
           "slip": _ms(mu * p.low, fitting * fs_slip * (shear + mu * pull))}
    if yield_load is not None:
        out["yield"] = _yield_margin(p.high, pull * fitting * fs_yield, yield_load, bolt_share)
    return out


def _check_friction(mu, tested):
    if mu > MU_RELIED_ON[1] and not tested:
        raise ValueError(f"friction {mu} is more than we rely on without a test: pass mu_tested=True and cite it")


def _yield_margin(high, need, yield_load, share):
    """How much more *outside* pull the tightest bolt takes before yield (Eqs 15 to 17), not bolt load over yield."""
    if high >= yield_load:
        return -1.0                                          # yields from tightening alone
    to_yield = (yield_load - high) / share if share > 0 else float("inf")
    if share < 1 and high / (1 - share) < to_yield:          # the joint opens first: the bolt then takes the whole pull
        to_yield = yield_load
    return _ms(to_yield, need)


def slip_whole_joint(p, bolts, pull_total, shear_total, mu, *, fs_slip=1.0, mu_tested=False):
    """Slip margin of a pattern (Eq 84). Only for equal bolts, with pull and shear through the pattern's centre."""
    _check_friction(mu, mu_tested)
    return _ms(mu * bolts * p.low_shared, fs_slip * (shear_total + mu * pull_total))

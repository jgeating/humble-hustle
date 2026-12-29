"""Checks to run on an ngsolve elastic solve before trusting a number from it.

Each returns (verdict, sentence); the verdict is "pass", "fail" or "unknown". Units mm, N, MPa, t/mm3.
Used by handbook/structures/methods/checks-before-trusting.md.
"""
from math import log

import numpy as np

G = 9810.0  # mm/s2


def weight(mesh, density, expected_kg, tol=0.01):
    """Units and mass: the model weighs what the CAD says. density: {material: t/mm3}, every material named."""
    from ngsolve import Integrate
    missing = sorted(set(mesh.GetMaterials()) - set(density))
    if missing:
        return "fail", f"no density for {missing}"
    kg = 1000 * Integrate(mesh.MaterialCF(density), mesh)
    off = kg / expected_kg - 1
    return ("pass" if abs(off) <= tol else "fail"), f"model {kg:.4g} kg, CAD {expected_kg:.4g} kg ({off:+.1%})"


def balance(applied, reaction, tol=0.01, intended=None):
    """Forces (or moments about one point) balance, and the load that arrived is the load you meant."""
    a, r = np.asarray(applied, float), np.asarray(reaction, float)
    if intended is not None:
        want = np.asarray(intended, float)
        if np.linalg.norm(a - want) > tol * max(np.linalg.norm(want), 1e-12):
            return "fail", f"meant to apply {want.round(3).tolist()}, the model got {a.round(3).tolist()}"
    size = np.linalg.norm(a)
    if size == 0:
        return "unknown", "no load reached the model"
    off = np.linalg.norm(a + r) / size
    return ("pass" if off <= tol else "fail"), f"applied plus reaction leaves {off:.2%} of the load"


def settles(sizes, values, tol=0.05, limit=None):
    """Mesh error of one number, read at the same spot on three or more meshes, coarse to fine.

    Pass: it closes in, the estimated error left (GCI, factor 1.25) is within tol, and that error cannot carry the
    number across `limit` (give it whenever the number is judged against one).
    Fail: every step is as big as the one before or bigger, so there is no answer to find (a sharp corner).
    """
    h, f = np.asarray(sizes, float), np.asarray(values, float)
    if len(h) < 3 or np.any(h[:-1] / h[1:] < 1.3):
        return "unknown", "needs three meshes, each at least 1.3 times finer"
    h3, h2, h1 = h[-3:]
    f3, f2, f1 = f[-3:]
    if f1 == f2:
        return "pass", "no change between the two finest meshes"
    if (f3 - f2) * (f2 - f1) <= 0:
        return "unknown", "the number goes up and down between meshes"
    # observed order from unequal ratios, by bisection on the standard three-grid relation
    r21, r32, R = h2 / h1, h3 / h2, (f3 - f2) / (f2 - f1)
    ratio = lambda p: r21**p * (r32**p - 1) / (r21**p - 1)  # noqa: E731
    if R <= log(r32) / log(r21):
        return "fail", f"still climbing: {', '.join(f'{v:.4g}' for v in f)}"
    lo, hi = 1e-6, 12.0
    for _ in range(80):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if ratio(mid) < R else (lo, mid)
    p = min(lo, 4.0)
    gci = 1.25 * abs((f2 - f1) / f1) / (r21**p - 1)
    text = f"error left about {gci:.1%} (order {p:.1f})"
    if limit is not None and abs(f1 - limit) <= gci * abs(f1):
        return "unknown", f"{text}: enough to carry {f1:.4g} across the limit {limit:.4g}"
    return ("pass" if gci <= tol else "unknown"), text


def near_estimate(value, estimate, factor=1.3):
    """Against a hand estimate: outside the factor means one of the two is wrong, find out which."""
    q = value / estimate
    ok = 1 / factor <= q <= factor
    return ("pass" if ok else "fail"), f"FEA {value:.4g}, by hand {estimate:.4g} ({q:.2f} times)"

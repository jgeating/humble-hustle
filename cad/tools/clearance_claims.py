"""Clearance limits kept beside an assembly and re-checked through its motion, plus go/no-go gauges.

    from clearance_claims import Gap, NoClash, Fits, Keeps, check
    CLAIMS = [Gap("rotor", "housing", 0.5), NoClash("*", "*"), Fits("cradle", gauge_solid)]
    raise SystemExit(check(build, POSES, CLAIMS))

build(pose) returns {name: solid} for one pose; POSES must hold the combined corners of joints that share a centre, not
one joint at a time. Verdicts: PASS, FAIL, UNKNOWN (a pair that could not be measured, or a claim that matched nothing).
UNKNOWN is never a pass. Before any verdict it plants a clash and must see it caught.
Fits: the gauge (the largest mating part the requirement allows) must not touch the part. Keeps: the gauge (what must
stay) must be wholly inside the part. Size gauges from the requirement, never from the model's own parameters.
"""
from dataclasses import dataclass
from fnmatch import fnmatch
from itertools import combinations


@dataclass
class Gap:
    a: str
    b: str
    mm: float


@dataclass
class NoClash:
    a: str
    b: str
    allow: tuple = ()      # pairs meant to overlap (threads, press fits): (("screw_*", "housing"),)


@dataclass
class Fits:
    part: str
    gauge: object


@dataclass
class Keeps:
    part: str
    gauge: object


def overlap(a, b):
    x = a & b
    return 0.0 if x is None else sum(s.volume for s in x.solids())


def _pairs(ps, a, b):
    return [(p, q) for p, q in combinations(ps, 2) if (fnmatch(p, a) and fnmatch(q, b)) or (fnmatch(q, a) and fnmatch(p, b))]


def _allowed(p, q, allow):
    return any((fnmatch(p, x) and fnmatch(q, y)) or (fnmatch(q, x) and fnmatch(p, y)) for x, y in allow)


def _one(c, ps):
    """(bad, value text) for each thing the claim covers in one pose."""
    if isinstance(c, (Fits, Keeps)):
        for n in [n for n in ps if fnmatch(n, c.part)]:
            v = overlap(ps[n], c.gauge)
            miss = v if isinstance(c, Fits) else c.gauge.volume - v
            yield miss > 1e-2, f"{n}: gauge {'hits metal' if isinstance(c, Fits) else 'finds metal missing'}, {miss:.2f} mm3"
        return
    for p, q in _pairs(ps, c.a, c.b):
        if isinstance(c, Gap):
            d = ps[p].distance_to(ps[q])
            yield d < c.mm - 1e-6, f"{p} / {q}: gap {d:.3f} mm, needs {c.mm}"
        elif not _allowed(p, q, c.allow):
            v = overlap(ps[p], ps[q])
            yield v > 1e-2, f"{p} / {q}: share {v:.2f} mm3"


def check(build, poses, claims, say=print):
    first = next(iter(build(poses[0]).values()))
    if abs(overlap(first, first) - first.volume) > 1e-3 * first.volume:
        say("UNKNOWN: the planted clash was not caught, so no result counts")
        return 3
    fails, unknown, seen = [], [], [0] * len(claims)
    for pose in poses:
        ps = build(pose)
        for k, c in enumerate(claims):
            try:
                for bad, text in _one(c, ps):
                    seen[k] += 1
                    if bad:
                        fails.append(f"pose {pose}: {text}")
            except Exception as e:  # noqa: BLE001 - anything the kernel refuses is unmeasured, not clear
                unknown.append(f"pose {pose}, {type(c).__name__}: could not measure ({e})")
    unknown += [f"{c} matched no part" for c, n in zip(claims, seen) if not n]
    v = "FAIL" if fails else "UNKNOWN" if unknown else "PASS"
    say(f"{v}: {sum(seen)} checks at {len(poses)} poses")
    for x in fails + unknown:
        say("  " + x)
    say("  Not covered: anything between these poses, and parts left out of the assembly.")
    return {"PASS": 0, "FAIL": 1, "UNKNOWN": 3}[v]

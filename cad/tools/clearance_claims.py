"""Clearance limits kept beside an assembly and re-checked through its motion, plus go/no-go gauges.

    from clearance_claims import Gap, NoClash, Fits, Keeps, check
    CLAIMS = [Gap("rotor", "housing", 0.5), NoClash("*", "*"), Fits("cradle", gauge_solid)]
    raise SystemExit(check(build, POSES, CLAIMS))

build(pose) returns {name: solid} for one pose; POSES must hold the combined corners of joints that share a centre, not
one joint at a time. Verdicts: PASS, FAIL, UNKNOWN (a pair that could not be measured, or a claim that matched nothing).
UNKNOWN is never a pass. Before any verdict it plants a fault for every claim and must see that claim catch it.
A pair whose boxes are apart is not measured; one that takes over `limit` seconds is UNKNOWN. Pairs skipped by `allow`
are printed. Runs on macOS and Linux (measuring runs in a worker process, so a slow pair can be stopped).
Fits: the gauge (the largest mating part the requirement allows) must not touch the part, and must sit within `near` mm of it. Keeps: the gauge (what must
stay) must be wholly inside the part. Size gauges from the requirement, never from the model's own parameters.
"""
import atexit
import json
import select
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from fnmatch import fnmatch
from itertools import combinations
from pathlib import Path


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
    near: float = 1.0      # a gauge that is nowhere near the part proves nothing


@dataclass
class Keeps:
    part: str
    gauge: object


TINY = 1e-2   # mm3


class Unmeasured(Exception):
    pass


class _Worker:
    """Measures pairs in its own process: shapes go over as files, and a pair past the time limit is killed."""

    def __init__(self):
        self.dir, self.files, self.keep, self.proc, self.limit = tempfile.TemporaryDirectory(), {}, {}, None, 60.0
        self.n = 0
        atexit.register(self.stop)

    def stop(self):
        if self.proc:
            self.proc.kill()
            self.proc.wait()
            self.proc = None

    def forget(self, but=()):
        """Drop the files of parts not in `but`; a part handed back as the same object keeps its file."""
        stay = {id(s) for s in but}
        for k in [k for k in self.files if k not in stay]:
            Path(self.files.pop(k)).unlink(missing_ok=True)
            del self.keep[k]

    def _file(self, s):
        if id(s) not in self.files:
            from build123d import export_brep
            f = str(Path(self.dir.name) / f"{self.n}.brep")
            self.n += 1
            if not export_brep(s, f):
                raise Unmeasured("could not hand the part over")
            self.files[id(s)] = f
            self.keep[id(s)] = s         # keeps the id from being reused
        return self.files[id(s)]

    def ask(self, what, a, b):
        msg = json.dumps([what, self._file(a), self._file(b)]) + "\n"
        if self.proc is None:
            self.proc = subprocess.Popen([sys.executable, __file__, "--worker"], stdin=subprocess.PIPE,
                                         stdout=subprocess.PIPE, text=True)
            self.proc.stdout.readline()  # ready: starting up does not count against the limit
        self.proc.stdin.write(msg)
        self.proc.stdin.flush()
        if not select.select([self.proc.stdout], [], [], self.limit)[0]:
            self.stop()
            raise Unmeasured(f"over {self.limit:g} s")
        line = self.proc.stdout.readline()
        if not line:
            self.stop()
            raise Unmeasured("the measuring process died")
        ok, v = json.loads(line)
        if not ok:
            raise Unmeasured(v)
        return v


_W = _Worker()


def overlap(a, b):
    return _W.ask("overlap", a, b)


def distance(a, b):
    return _W.ask("distance", a, b)


def _serve():
    from functools import lru_cache

    from build123d import import_brep
    load = lru_cache(maxsize=64)(import_brep)      # file names are never reused
    print("ready", flush=True)
    for line in sys.stdin:
        what, a, b = json.loads(line)
        try:
            a, b = load(a), load(b)
            if what == "distance":
                v = a.distance_to(b)
            else:
                x = a & b
                v = 0.0 if x is None else sum(s.volume for s in x.solids())
            print(json.dumps([True, v]), flush=True)
        except Exception as e:  # noqa: BLE001 - anything the kernel refuses is unmeasured, not clear
            print(json.dumps([False, str(e)]), flush=True)


def _box_gap(a, b):
    p, q = a.bounding_box(), b.bounding_box()
    d = [max(0.0, lo1 - hi2, lo2 - hi1) for lo1, hi1, lo2, hi2 in
         ((getattr(p.min, k), getattr(p.max, k), getattr(q.min, k), getattr(q.max, k)) for k in "XYZ")]
    return sum(v * v for v in d) ** 0.5


def _covers(c, p, q):
    return (fnmatch(p, c.a) and fnmatch(q, c.b)) or (fnmatch(q, c.a) and fnmatch(p, c.b))


def _allowed(c, p, q):
    return any((fnmatch(p, x) and fnmatch(q, y)) or (fnmatch(q, x) and fnmatch(p, y)) for x, y in getattr(c, "allow", ()))


def _targets(c, ps):
    if isinstance(c, (Fits, Keeps)):
        return [(n,) for n in ps if fnmatch(n, c.part)], []
    hit = [(p, q) for p, q in combinations(ps, 2) if _covers(c, p, q)]
    return [x for x in hit if not _allowed(c, *x)], [x for x in hit if _allowed(c, *x)]


def _judge(c, ps, who):
    """(bad, text) for one part or pair under one claim."""
    if isinstance(c, Fits):
        part = ps[who[0]]
        v = overlap(part, c.gauge)
        if v > TINY:
            return True, f"{who[0]}: the gauge hits metal, {v:.2f} mm3"
        d = distance(part, c.gauge)
        return d > c.near, f"{who[0]}: the gauge is {d:.2f} mm away, so it tests nothing (within {c.near} needed)"
    if isinstance(c, Keeps):
        v = c.gauge.volume - overlap(ps[who[0]], c.gauge)
        return v > TINY, f"{who[0]}: {v:.2f} mm3 of metal missing from the gauge"
    a, b = ps[who[0]], ps[who[1]]
    need = c.mm if isinstance(c, Gap) else 0.0
    apart = _box_gap(a, b)
    if apart > 0 and apart >= need:
        return False, ""
    v = overlap(a, b)                       # first: distance is positive when one part sits wholly inside another
    if v > TINY:
        return True, f"{who[0]} / {who[1]}: share {v:.2f} mm3"
    if not isinstance(c, Gap):
        return False, ""
    d = distance(a, b)
    return d < need - 1e-6, f"{who[0]} / {who[1]}: gap {d:.3f} mm, needs {need}"


def _plant(c, ps, who):
    """The same parts with one fault this claim must catch: the first part swapped for something that breaks it."""
    if isinstance(c, Fits):
        return {**ps, who[0]: c.gauge}
    far = 10 * (ps[who[0]].bounding_box().diagonal + 1)
    if isinstance(c, Keeps):
        return {**ps, who[0]: ps[who[0]].translate((far, 0, 0))}
    return {**ps, who[0]: ps[who[1]].translate((0.1, 0, 0))}


def check(build, poses, claims, say=print, limit=60.0):
    _W.limit = limit
    fails, unknown, skipped, seen = [], [], set(), [0] * len(claims)
    for pose in poses:
        ps = build(pose)
        _W.forget(but=[*ps.values(), *(c.gauge for c in claims if hasattr(c, "gauge"))])
        for k, c in enumerate(claims):
            todo, let = _targets(c, ps)
            skipped |= set(let)
            if todo and not seen[k]:
                who, bad = todo[0], None
                try:
                    faulty = _plant(c, ps, who)
                    bad = who in _targets(c, faulty)[0] and _judge(c, faulty, who)[0]
                except Unmeasured as e:
                    unknown.append(f"{type(c).__name__} on {' / '.join(who)}: its planted fault could not be measured ({e})")
                if bad is False:
                    unknown.append(f"{type(c).__name__} on {' / '.join(who)}: missed its planted fault, so its result doesn't count")
            for who in todo:
                seen[k] += 1
                try:
                    bad, text = _judge(c, ps, who)
                    if bad:
                        fails.append(f"pose {pose}: {text}")
                except Unmeasured as e:
                    unknown.append(f"pose {pose}: {' / '.join(who)} could not be measured ({e})")
    _W.forget()
    unknown += [f"{type(c).__name__} claim {k + 1} matched no part or pair" for k, (c, n) in enumerate(zip(claims, seen)) if not n]
    v = "FAIL" if fails else "UNKNOWN" if unknown else "PASS"
    say(f"{v}: {sum(seen)} checks at {len(poses)} poses")
    for x in fails + unknown:
        say("  " + x)
    if skipped:
        say(f"  Allowed to overlap, not checked ({len(skipped)}): " + ", ".join(sorted(f"{p} / {q}" for p, q in skipped)))
    say("  Not covered: anything between these poses, and parts left out of the assembly.")
    return {"PASS": 0, "FAIL": 1, "UNKNOWN": 3}[v]


if __name__ == "__main__" and sys.argv[1:] == ["--worker"]:
    _serve()

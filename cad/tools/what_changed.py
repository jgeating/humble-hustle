"""What did this edit really change? Compare a part before and after, as metal added and metal removed.

    python cad/tools/what_changed.py before.step after.step [--expect X0,Y0,Z0,X1,Y1,Z1]

Lists every separate lump of metal added or removed: its volume and where it is (mm). With --expect (repeatable), any
lump that reaches outside the boxes you meant to change is a FAIL (exit 1), and so is no change at all. UNKNOWN (exit 3) when the two volumes don't
add up, so the comparison itself can't be trusted. Both files must share one origin.
"""
import argparse
import sys

SMALL = 0.01   # mm3: below this a lump is kernel noise
SLACK = 0.05   # mm: how far a lump may stick out of an --expect box


def lumps(a, b):
    """Solids of a that are not in b."""
    from build123d import Shape
    cut = a - b
    solids = cut.solids() if isinstance(cut, Shape) else [s for c in cut for s in c.solids()]
    return [s for s in solids if s.volume > SMALL]


def compare(before, after, expect=()):
    """Return (verdict, rows, text). rows: (kind, mm3, (x0, y0, z0, x1, y1, z1), inside an expected box)."""
    rows = []
    for kind, solids in (("added", lumps(after, before)), ("removed", lumps(before, after))):
        for s in solids:
            bb = s.bounding_box()
            box = (*tuple(bb.min), *tuple(bb.max))
            ok = any(all(box[i] >= e[i] - SLACK and box[i + 3] <= e[i + 3] + SLACK for i in range(3)) for e in expect)
            rows.append((kind, s.volume, box, ok))
    net = sum(v if k == "added" else -v for k, v, *_ in rows)
    real = after.volume - before.volume
    if abs(net - real) > max(0.05, 1e-5 * before.volume):
        return "UNKNOWN", rows, f"lumps add up to {net:+.2f} mm3 but the part changed by {real:+.2f} mm3"
    if expect and not rows:
        return "FAIL", rows, "nothing changed, but you expected a change"
    if expect and not all(r[3] for r in rows):
        return "FAIL", rows, "metal changed outside the area you meant to change"
    return ("PASS" if expect else "LISTED"), rows, f"net {real:+.2f} mm3" if rows else "no change"


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    p.add_argument("before")
    p.add_argument("after")
    p.add_argument("--expect", action="append", default=[], type=lambda s: tuple(float(v) for v in s.split(",")))
    a = p.parse_args(argv)
    if any(len(e) != 6 for e in a.expect):
        p.error("--expect takes six numbers: x0,y0,z0,x1,y1,z1")
    from build123d import import_step
    verdict, rows, text = compare(import_step(a.before), import_step(a.after), a.expect)
    for kind, v, b, ok in sorted(rows, key=lambda r: -r[1]):
        flag = "" if not a.expect or ok else "   <- not expected"
        print(f"{kind:8}{v:10.2f} mm3   x {b[0]:.2f} to {b[3]:.2f}   y {b[1]:.2f} to {b[4]:.2f}   z {b[2]:.2f} to {b[5]:.2f}{flag}")
    print(f"{verdict}: {text}")
    return {"PASS": 0, "LISTED": 0, "FAIL": 1}.get(verdict, 3)


if __name__ == "__main__":
    sys.exit(main())

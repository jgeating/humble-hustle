"""Copy the shared viewer files beside every benchmark explorer, or check the copies.

    python3 libraries/common/explorer/sync.py          # copy
    python3 libraries/common/explorer/sync.py --check  # exit 1 if any copy differs from common/

Pages are published as flat folders, so each explorer carries its own copy; common/explorer/ is the one truth.
Library builders copy them on every build (pipeline.write); the actuator page has no such builder step, so run this.
"""
import filecmp, os, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BENCH = os.path.dirname(os.path.dirname(HERE))
SCATTER = ("scatter.js", "scatter.css", "gallery.js", "gallery.css", "mobile.css", "mobile.js", "linked.js", "role.js", "limits.js", "share.js", "glossary.js", "varpick.js", "select.js")


def targets():
    """Every <lib>/explorer page that loads scatter.js gets the whole viewer; the actuator page (explorer/, its own
    app) gets the phone layer only."""
    out = {"explorer": ("mobile.css", "mobile.js", "linked.js", "role.js", "limits.js", "share.js", "glossary.js", "varpick.js", "select.js", "kmways.js", "tscurve.js")}
    out["vendors"] = out["shops"] = ("role.js", "share.js", "select.js")   # their own pages, the same role switch and shared views
    out["actuators/companies"] = ("share.js", "select.js")
    for d in sorted(os.listdir(BENCH)):
        page = os.path.join(BENCH, d, "explorer", "index.html")
        if os.path.exists(page) and "scatter.js" in open(page, encoding="utf-8").read():
            out[d + "/explorer"] = SCATTER + (("kmways.js", "tscurve.js") if d == "hub_motors" else ())   # the ways to a motor constant
    return out


def main(check):
    bad = []
    tg = targets()
    for t, files in tg.items():
        for f in files:
            src, dst = os.path.join(HERE, f), os.path.join(BENCH, t, f)
            if check:
                if not (os.path.exists(dst) and filecmp.cmp(src, dst, shallow=False)):
                    bad.append(os.path.relpath(dst, BENCH))
            else:
                shutil.copy(src, dst)
    if bad:
        print("out of sync with common/explorer:", ", ".join(bad)); return 1
    print("viewer files", "in sync" if check else "copied", "->", ", ".join(tg)); return 0


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv))

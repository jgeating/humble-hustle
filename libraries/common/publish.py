#!/usr/bin/env python3
"""Build every library page's data copies before a page is published (owner, HFB-7031).

    python3 libraries/common/publish.py              # all libraries
    python3 libraries/common/publish.py arms         # one

The explorer copies (explorer/actuators.json, motors.json, arms/explorer/arms.json,
extrusions/explorer/extrusions.json) are generated, so they are not committed: a fresh checkout has
none until this runs. It reruns each builder (which writes data/ and the explorer copies; the build
is reproducible, so data/ comes back unchanged), then checks the viewer files against common/explorer/.
"""
import subprocess
import sys
from pathlib import Path

LIBS = Path(__file__).resolve().parents[1]  # libraries/
BUILDERS = {"actuators": "actuators/build_actuators.py", "motors": "motors/build_motors.py",
            "arms": "arms/build_arms.py", "extrusions": "extrusions/build_extrusions.py", "fans": "fans/build_fans.py",
            "gearboxes": "gearboxes/build_gearboxes.py",
            "linear_transmissions": "linear_transmissions/build_linear_transmissions.py"}


def main(argv):
    names = argv[1:] or list(BUILDERS)
    for n in names:
        print(f"== {n}", flush=True)
        subprocess.run([sys.executable, str(LIBS / BUILDERS[n])], check=True)
    subprocess.run([sys.executable, str(LIBS / "common/explorer/sync.py"), "--check"], check=True)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

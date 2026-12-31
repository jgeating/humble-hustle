#!/usr/bin/env python3
"""Build the Test Data page's files from tests/<id>/ (report.json + one CSV per chart).

    python3 libraries/test_data/build_test_data.py [--check]

Writes explorer/tests.json (the list, also read by the actuator page to mark tested products) and
explorer/reports/<id>/ (the report and its CSVs). Fields: SCHEMA.md. Add a test by adding a folder.
"""
import csv, json, shutil, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "explorer"
VERDICTS = {"match", "edge", "over", "differs", "new", "part", "none"}
NEED = ["id", "lib", "part", "maker", "model", "kind", "tested", "serial", "headline", "key", "table", "method", "limits", "sources"]


def main():
    tests, bad = [], []
    parts = {"actuators": {r["id"] for r in json.loads((HERE.parent / "explorer/actuators.json").read_text())["actuators"]}}
    for d in sorted((HERE / "tests").iterdir()):
        if not (d / "report.json").is_file():
            continue
        r = json.loads((d / "report.json").read_text())
        bad += [f"{d.name}: no {k}" for k in NEED if not r.get(k)]
        bad += [f"{d.name}: id is not its folder's name"] if r["id"] != d.name else []
        bad += [f"{d.name}: {r['part']} is not in the {r['lib']} library"] if r["part"] not in parts.get(r["lib"], ()) else []
        bad += [f"{d.name}: unknown verdict {x}" for x in [k["v"] for k in r["key"]] + [w[3] for g in r["table"] for w in g["rows"]] if x not in VERDICTS]
        r["data"] = {}
        for f in sorted(d.glob("*.csv")):
            head, *rows = list(csv.reader(f.open()))
            r["data"][f.stem] = {"cols": head, "rows": [[float(v) if v.replace("-", "", 1).replace(".", "", 1).isdigit() else v for v in row] for row in rows]}
        tests.append((d, r))
    if bad:
        sys.exit("\n".join(bad))
    if "--check" in sys.argv:
        return print(f"{len(tests)} test report(s) ok")
    shutil.rmtree(OUT / "reports", ignore_errors=True)
    for d, r in tests:
        o = OUT / "reports" / r["id"]
        o.mkdir(parents=True)
        (o / "report.json").write_text(json.dumps(r, ensure_ascii=False, separators=(",", ":")))
        for f in d.glob("*.csv"):
            shutil.copy(f, o / f.name)
    keep = ["id", "lib", "part", "maker", "model", "kind", "ratio", "photo", "tested", "serial", "short", "headline", "key"]
    idx = [{k: r.get(k) for k in keep} | {"n": sum(len(g["rows"]) for g in r["table"])} for _, r in sorted(tests, key=lambda x: x[1]["tested"], reverse=True)]
    (OUT / "tests.json").write_text(json.dumps({"tests": idx}, ensure_ascii=False, separators=(",", ":")))
    print(f"{len(idx)} test report(s) built")


if __name__ == "__main__":
    main()

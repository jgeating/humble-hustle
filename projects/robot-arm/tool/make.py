"""The arm's 3D tab (/projects/robot-arm/3d/): the current design with its studies and views, and the index the viewer reads.

    cd tools/viewer && uv run --with numpy python ../../projects/robot-arm/tool/make.py MODEL.cvz

MODEL.cvz is the design to publish; MODEL.presets.json and MODEL.<study>.cvs beside it go along. Writes site/public/projects/arm/.
The words are in words.json, for readers who know nothing of the project: no version numbers, no names of tools or teams.
It refuses text that should not be public. How modes and areas work: tools/viewer/MODULES.md, "The hub"."""
import gzip
import json
import re
import shutil
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT, HERE = ROOT / "site/public/projects/arm", Path(__file__).resolve().parent
PRIVATE = re.compile(r"(?-i:\b[A-Z]?A\d\b)|/Users/|https?://(?!humblehustle\.dev|github\.com/jgeating/humble-hustle)|lab\.|\bJosh\b|\bagents?\b|\bClaude\b|\bOpus\b|\bGemini\b|\bChatGPT\b|\bFable\b|version \d|\bv\d\d\b|\(\w+_\w+\)|\b3[a-z]\b|\d+e-\d+", re.I)


def split(p: Path):
    raw = gzip.decompress(p.read_bytes())
    n = struct.unpack("<I", raw[4:8])[0]
    return raw[:4], json.loads(raw[8:8 + n]), raw[8 + n + (-n % 4):]


def join(p: Path, magic, h, blob):
    j = json.dumps(h, separators=(",", ":"), ensure_ascii=False).encode()
    p.write_bytes(gzip.compress(magic + struct.pack("<I", len(j)) + j + b"\0" * (-len(j) % 4) + blob, 9, mtime=0))


def texts(o, at=""):
    if isinstance(o, dict):
        for k, v in o.items():
            yield from texts(v, f"{at}/{k}")
    elif isinstance(o, list):
        for v in o:
            yield from texts(v, at)
    elif isinstance(o, str):
        yield at, o


def main(src: Path):
    words = json.loads((HERE / "words.json").read_text())
    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir(parents=True)
    magic, h, blob = split(src)
    h["title"], h["note"] = words["title"], words["note"]
    for b in h.get("bodies", []):                              # "shoulder bend (sh_bend)" -> "Shoulder bend"
        if b.get("joint", {}).get("n"):
            b["joint"]["n"] = re.sub(r" \(\w+\)$", "", b["joint"]["n"]).capitalize()
    join(OUT / "arm.cvz", magic, h, blob)
    seen, studies = [("arm.cvz", h)], {}
    for f in sorted(src.parent.glob(src.stem + ".*.cvs")):
        m, s, b = split(f)
        s.get("solved", {}).pop("run", None)
        if "shape" in s.get("numbers", {}) if isinstance(s.get("numbers"), dict) else False:
            s["numbers"]["shape"] = "for the shape shown; only the airflow is from an earlier one"
        s["caveats"] = [re.sub(r"the bars add up to the whole arm solved at once \([^)]*\), and ", "", c).replace("on 3 meshes, coarse to fine", "in three calculations, coarse to fine") for c in s.get("caveats", [])]
        s.pop("stress", None)                                  # strength results of single parts are files of their own, not published here
        if "shape" in s.get("solved", {}) and re.fullmatch(r"v?\d+", str(s["solved"]["shape"])):
            s["solved"]["shape"] = "the design shown"
        to = OUT / f"arm.{s['module']}.cvs"
        join(to, m, s, b)
        studies[s["module"]] = to.name
        seen.append((to.name, s))
    pre = json.loads(src.with_name(src.stem + ".presets.json").read_text())
    (OUT / "arm.presets.json").write_text(json.dumps(pre, indent=1, ensure_ascii=False) + "\n")
    seen.append(("arm.presets.json", pre))
    for name, d in words["briefs"].items():
        (OUT / f"{name}.json").write_text(json.dumps(d, indent=1, ensure_ascii=False) + "\n")
    ver = {"v": 1, "file": "arm.cvz", "presets": "arm.presets.json", "studies": studies, **words["index"]}
    idx = {"models": [{"id": "arm", "title": words["title"], "versions": [ver]}]}
    (OUT / "models.json").write_text(json.dumps(idx, indent=1, ensure_ascii=False) + "\n")
    seen += [("words.json", words), ("models.json", idx)]
    bad = [f"{f}{at}: {t[:160]}" for f, d in seen for at, t in texts(d) if PRIVATE.search(t)]
    if bad:
        shutil.rmtree(OUT)
        raise SystemExit("not for the public, nothing written:\n  " + "\n  ".join(dict.fromkeys(bad)))
    print({p.name: p.stat().st_size // 1024 for p in sorted(OUT.iterdir())})


if __name__ == "__main__":
    main(Path(sys.argv[1]).expanduser())

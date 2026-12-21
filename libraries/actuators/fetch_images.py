"""Product pictures for the explorer hovers (owner 2026-11-26: "Hover overs should all have pictures if they exist").

For every actuator and motor, read the og:image / twitter:image of its own source pages (store pages first),
download it, re-encode a small WebP thumbnail and write explorer/thumbs.json:
  {"by_id": {record id: key}, "img": {key: data URI}, "src": {key: image URL}}
Only the page's declared product image is used; logos and site banners are rejected; no image is ever guessed.
Run with .venv-cad (Pillow, requests). Raw downloads go to a scratch folder given by --raw (untrusted data).
"""
import argparse, hashlib, io, json, sys
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
EXPL = HERE.parent / "explorer"
sys.path.insert(0, str(HERE.parent))
from common.images import collect, direct, kinds_of, pages_of, encode  # noqa: E402  (shared with the arms library)


def local_motors():
    """Motor pictures from the Gemini motor base's own image files (no web calls); kept over og:image ones."""
    base = HERE.parents[1] / "gemini" / "analysis" / "motor_benchmarking"
    mots = json.loads((HERE / "data" / "motors_compact.json").read_text())
    out = json.loads((EXPL / "thumbs.json").read_text())
    n = 0
    for m in mots:
        f = base / (m.get("image_local") or "#")
        if not m.get("image_local") or not f.is_file():
            continue
        data = f.read_bytes()
        h = hashlib.sha256(data).hexdigest()[:16]
        if h not in out["img"]:
            try:
                im = Image.open(io.BytesIO(data)); im.load()
            except Exception:
                continue
            out["img"][h] = encode(im)
            out["src"][h] = "gemini motor base: " + m["image_local"]
        out["by_id"]["m:" + m["id"]] = h
        n += 1
    (EXPL / "thumbs.json").write_text(json.dumps(out, separators=(",", ":")))
    print(f"local motor pictures: {n}/{len(mots)}, thumbs.json {(EXPL / 'thumbs.json').stat().st_size / 1e6:.1f} MB", file=sys.stderr)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--raw", help="scratch folder for raw downloads")
    ap.add_argument("--local-motors", action="store_true", help="only add the motor base's own image files")
    a = ap.parse_args()
    if a.local_motors:
        return local_motors()
    if not a.raw:
        ap.error("--raw is required for the web fetch")
    raw = Path(a.raw); raw.mkdir(parents=True, exist_ok=True)
    acts = json.loads((EXPL / "actuators.json").read_text())["actuators"]
    mots = json.loads((HERE / "data" / "motors_compact.json").read_text())
    pages = {}
    for r in acts:
        srcs = sorted(r.get("sources") or [], key=lambda s: s.get("kind") != "store")
        pages[r["id"]] = [s["url"] for s in srcs if s.get("url")][:3]
    for m in mots:
        pages["m:" + m["id"]] = [m["url"]] if m.get("url") else []
    rej = [l.strip() for l in (HERE / "image_rejects.txt").read_text().splitlines() if l.strip() and not l.startswith("#")] \
        if (HERE / "image_rejects.txt").exists() else []
    print(f"{len(pages)} records, {len({u for v in pages.values() for u in v})} pages", file=sys.stderr)
    out = collect(pages, raw, rej, direct(acts), kinds_of(acts), pages_of(acts))
    out["note"] = "the record's own images first, else og:image of its source pages; built by fetch_images.py"
    (EXPL / "thumbs.json").write_text(json.dumps(out, separators=(",", ":")))
    local_motors()
    out = json.loads((EXPL / "thumbs.json").read_text())
    na = sum(1 for k in out["by_id"] if not k.startswith("m:"))
    print(f"pictures: {na}/{len(acts)} actuators, {len(out['by_id']) - na}/{len(mots)} motors, "
          f"{len(out['img'])} unique, {(EXPL / 'thumbs.json').stat().st_size / 1e6:.1f} MB", file=sys.stderr)


if __name__ == "__main__":
    main()

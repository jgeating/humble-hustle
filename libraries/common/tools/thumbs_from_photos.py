#!/usr/bin/env python3
"""Card and table thumbnails from the saved product photos, for records that have photos but no thumbnail.

    python3 common/tools/thumbs_from_photos.py --lib actuators     # -> explorer/thumbs.json
    python3 common/tools/thumbs_from_photos.py --lib arms          # -> arms/explorer/thumbs.json

Site manager, 2026-12-16: a record with photos should never show an empty thumbnail. Each record's first photo
(<lib>/photos/, common/tools/photos.py) is encoded like the existing thumbnails (at the card size, webp q55) and added under
the same keys: by_id {id: key}, img {key: data URI}, src {key: the maker's image URL}. Records sharing a photo share
one thumbnail. Thumbnails already there are never replaced. No web calls.
"""
import argparse
import json
import os
import sys

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
LIBS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, LIBS)
import base64  # noqa: E402
import io  # noqa: E402

from common.images import TW, TH  # noqa: E402


def encode(im):
    """As common.images.encode, at the card's own size and quality 55: these add thousands of thumbnails."""
    im = im.convert("RGBA")
    im.thumbnail((TW, TH))
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    bg.alpha_composite(im)
    out = io.BytesIO()
    bg.convert("RGB").save(out, "WEBP", quality=55, method=6)
    return "data:image/webp;base64," + base64.b64encode(out.getvalue()).decode()

THUMBS = {"actuators": "explorer/thumbs.json", "arms": "arms/explorer/thumbs.json",
          "fans": "fans/explorer/thumbs.json", "extrusions": "extrusions/explorer/thumbs.json",
          "gearboxes": "gearboxes/explorer/thumbs.json",
          "linear_transmissions": "linear_transmissions/explorer/thumbs.json",
          "robots": "robots/explorer/thumbs.json", "grippers": "grippers/explorer/thumbs.json", "collectors": "collectors/explorer/thumbs.json",
          "encoders": "encoders/explorer/thumbs.json", "hub_motors": "hub_motors/explorer/thumbs.json", "controllers": "controllers/explorer/thumbs.json", "tires": "tires/explorer/thumbs.json", "flying": "flying/explorer/thumbs.json", "gears": "gears/explorer/thumbs.json", "bearings": "bearings/explorer/thumbs.json", "printers": "printers/explorer/thumbs.json"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lib", required=True, choices=sorted(THUMBS))
    a = ap.parse_args()
    ph = json.load(open(os.path.join(LIBS, a.lib, "data", "photos.json"), encoding="utf-8"))["by_id"]
    tp = os.path.join(LIBS, THUMBS[a.lib])
    t = json.load(open(tp, encoding="utf-8")) if os.path.exists(tp) else {"by_id": {}, "img": {}, "src": {}}
    before, n = os.path.getsize(tp) if os.path.exists(tp) else 0, 0
    rf = os.path.join(LIBS, a.lib, "image_rejects.txt")
    if os.path.exists(rf):   # a picture refused by eye leaves the cards too (2026-12-25)
        bad = {x.strip() for x in open(rf, encoding="utf-8") if x.strip() and not x.startswith("#")}
        gone = {k for k, u in (t.get("src") or {}).items() if u in bad}
        src = t.get("src") or {}
        t["by_id"] = {i: k for i, k in t["by_id"].items() if k not in gone and f"{i} {src.get(k)}" not in bad}
        left = set(t["by_id"].values())      # a picture no card uses any more goes too
        gone |= {k for k in src if k not in left and any(b.endswith(" " + src[k]) for b in bad)}
        for k in gone:
            (t.get("img") or {}).pop(k, None)
            t["src"].pop(k, None)
        if gone:
            print(f"{a.lib}: {len(gone)} refused thumbnails taken out")
    for rid, lst in sorted(ph.items()):
        first = next((p for p in lst if p.get("src")), None)
        if rid in t["by_id"] or not first:
            continue
        key = "p" + os.path.basename(first["src"]).split(".")[0]
        if "img" not in t:                       # fans, gearboxes, linear transmissions: thumbnails are files, explorer/img/<key>.webp
            out = os.path.join(os.path.dirname(tp), "img", key + ".webp")
            if not os.path.exists(out):
                uri = encode(Image.open(os.path.join(LIBS, a.lib, first["src"])))
                os.makedirs(os.path.dirname(out), exist_ok=True)
                with open(out, "wb") as f:
                    f.write(base64.b64decode(uri.split(",", 1)[1]))
        elif key not in t["img"]:
            t["img"][key] = encode(Image.open(os.path.join(LIBS, a.lib, first["src"])))
            t["src"][key] = first.get("orig") or first.get("page")
        t["by_id"][rid] = key
        n += 1
    with open(tp, "w", encoding="utf-8") as f:
        json.dump(t, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{a.lib}: {n} records got a thumbnail; thumbs.json {before / 1e6:.1f} -> {os.path.getsize(tp) / 1e6:.1f} MB")


if __name__ == "__main__":
    sys.exit(main())

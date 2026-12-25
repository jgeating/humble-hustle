"""cadview: look at build123d work in the browser, publish it as a widget, make pictures to sketch on.

    from cadview import show, save
    show(part)                                  # to a running `python -m cadview serve` (live, keeps your view)
    show(housing, shaft, name="Joint", note="wall 3 mm")
    save([housing, {"shape": shaft, "mat": "steel"}], "joint.cvz", title="Joint")   # a file for the site

Run `python -m cadview --help` for the server, watch mode, conversions and headless snapshots.
"""
from __future__ import annotations

import os
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from .cvz import Mesh, Part, decode, encode

DEFAULT_PORT = 8790
__all__ = ["show", "save", "to_cvz", "encode", "decode", "Mesh", "Part", "DEFAULT_PORT", "DETAIL"]


# Meshing presets: chord error (model units) and angle between facets (radians). "normal" is the default; "coarse"
# is for the site and for big assemblies (about a quarter of the triangles); "fine" for close-ups and renders.
DETAIL = {"coarse": (0.1, 0.5), "normal": (0.02, 0.25), "fine": (0.005, 0.12)}
BIG_TRIANGLES, BIG_BYTES = 1_500_000, 15 * 1024 * 1024        # past these, the viewer is slow on small computers and heavy for a page


def to_cvz(items, title: str = "", note: str = "", units: str = "mm", views: list | None = None, tol: float | None = None,
           ang: float | None = None, edges: bool = True, meta: dict | None = None, level: int = 1, detail: str = "normal",
           faces: bool = True, quiet: bool = False, bodies: list | None = None,
           results: list | None = None, motions: list | None = None) -> bytes:
    """The model as .cvz bytes. views: section presets, e.g. [{"n": "Mid", "normal": [1, 0, 0], "at": 0}].
    detail: "coarse", "normal" or "fine" (tol and ang, when given, win). faces=False leaves out the face and edge data
    that picking and measuring use (a little smaller). Big models are fine; a note says how to make them lighter.
    bodies: kinematic bodies and joints (FORMAT.md, Kinematics); a part rides on the body named by its item's "body"
    (or a shape's own .body attribute).
    motions: joints that move together through a repeating cycle, with a play button (FORMAT.md, Motions).
    results: simulation load cases, for items with "values" (cadview/results.py)."""
    from .tess import collect
    t0, a0 = DETAIL[detail]
    meshes, parts = collect(items, tol=t0 if tol is None else tol, ang=a0 if ang is None else ang, edges=edges, faces=faces)
    data = encode(meshes, parts, title=title, units=units, views=views, note=note, meta=meta, time=time.strftime("%Y-%m-%d %H:%M"), level=level,
                  bodies=bodies, results=results, motions=motions)
    if not quiet:
        nudge(meshes, parts, len(data), detail)
    return data


def nudge(meshes, parts, size: int, detail: str = "normal") -> None:
    """Say so when a model is heavy, and what makes it lighter. Nothing is refused: big models load, only slower."""
    tris = sum(len(meshes[p.mesh].tri) for p in parts)
    if tris < BIG_TRIANGLES and size < BIG_BYTES:
        return
    per = {}
    for p in parts:
        per[p.name] = per.get(p.name, 0) + len(meshes[p.mesh].tri)
    top = sorted(per.items(), key=lambda kv: -kv[1])[:3]
    tips = [] if detail == "coarse" else ['detail="coarse" (about a quarter of the triangles)']
    tips += ["hide or leave out fasteners and bought parts with fine detail (threads, knurls, text)", "send only the parts that matter"]
    print(f"cadview: large model, {tris / 1e6:.1f} M triangles, {size / 1048576:.0f} MB. It loads, but turns slowly on small "
          f"computers and is heavy for a web page. Most triangles: " + ", ".join(f"{n} {t / 1e3:.0f} k" for n, t in top)
          + ". Lighter: " + "; ".join(tips) + ".")


def save(items, path, title: str = "", **kw) -> Path:
    path = Path(path)
    data = to_cvz(items, title=title or path.stem, **kw)
    path.write_bytes(data)
    print(f"cadview: {path} ({len(data) / 1024:.0f} kB)")
    return path


def show(*items, name: str = "", note: str = "", port: int | None = None, **kw) -> str:
    """Send the model to the cadview server (CADVIEW_URL, else 127.0.0.1:8790). With no server running, write
    <name>.cvz next to the script and say how to look at it."""
    flat = []
    for it in items:
        flat.extend(it if isinstance(it, list) else [it])
    title = name or Path(sys.argv[0] or "model").stem
    data = to_cvz(flat, title=title, note=note, **kw)
    url = os.environ.get("CADVIEW_URL") or f"http://127.0.0.1:{port or DEFAULT_PORT}"
    q = urllib.parse.urlencode({"name": title, "note": note})
    try:
        req = urllib.request.Request(f"{url}/push?{q}", data=data, method="POST", headers={"Content-Type": "application/octet-stream"})
        with urllib.request.urlopen(req, timeout=5) as r:
            r.read()
        print(f"cadview: {title} sent to {url} ({len(data) / 1024:.0f} kB)")
        return url
    except OSError:
        out = Path(sys.argv[0]).resolve().parent / f"{title}.cvz" if sys.argv[0] else Path(f"{title}.cvz")
        out.write_bytes(data)
        print(f"cadview: no server at {url}; wrote {out}. Start one with `python -m cadview serve` and run again, "
              f"or `python -m cadview open {out.name}`.")
        return str(out)

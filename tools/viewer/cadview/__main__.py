"""python -m cadview <command>

  serve                    the viewer at http://127.0.0.1:8790, live: show() in any script sends to it
  watch model.py           serve, run the script now and each time a .py next to it changes
  open model.cvz|.stl|.step  serve one file and reload it when it changes
  convert in.step out.cvz  a STEP or STL file as a .cvz (for the site, or to send)
  page OUT a.cvz b.cvz     a page with the whole viewer and a button per model, ready for a claude.ai artifact
  presets m.cvz m.presets.json   check the ready-made views that go with a model
  snap model.cvz out.png   a picture without a browser window (see --help of snap)
"""
from __future__ import annotations

import argparse
import threading
import webbrowser
from pathlib import Path

from . import DEFAULT_PORT


def _serve(port: int, files=None, open_page=True, versions=None):
    from .server import make_server
    srv, hub = make_server(port=port, files=files, versions=versions)
    url = f"http://127.0.0.1:{srv.server_address[1]}"
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    print(f"cadview: viewer at {url}  (Ctrl-C stops)")
    if open_page:
        webbrowser.open(url)
    return srv, hub, url


def _load_any(path: Path, detail: str = "normal") -> bytes:
    if path.suffix.lower() in (".cvz", ".stl", ".json"):
        return path.read_bytes()
    if path.suffix.lower() in (".step", ".stp", ".brep"):
        from build123d import import_brep, import_step
        from . import to_cvz
        shape = import_step(str(path)) if path.suffix.lower() != ".brep" else import_brep(str(path))
        return to_cvz([shape], title=path.stem, detail=detail)
    raise SystemExit(f"cadview: cannot read {path.suffix} files")


def main(argv=None):
    ap = argparse.ArgumentParser(prog="python -m cadview", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("serve"); s.add_argument("--port", type=int, default=DEFAULT_PORT); s.add_argument("--no-open", action="store_true")
    w = sub.add_parser("watch"); w.add_argument("script", type=Path); w.add_argument("--port", type=int, default=DEFAULT_PORT); w.add_argument("--no-open", action="store_true")
    w.add_argument("--python", default=None, help="interpreter for the script (default: this one)")
    o = sub.add_parser("open"); o.add_argument("file", type=Path); o.add_argument("--port", type=int, default=DEFAULT_PORT); o.add_argument("--no-open", action="store_true")
    for x in (s, w, o):
        x.add_argument("--versions", type=Path, default=None, help="a folder of versions (index.json + .cvz) to load at start and follow: kept across restarts")
    c = sub.add_parser("convert"); c.add_argument("src", type=Path); c.add_argument("out", type=Path)
    for x in (o, c):
        x.add_argument("--detail", default="normal", choices=["coarse", "normal", "fine"], help="meshing of STEP files: coarse for the site and big assemblies")
    n = sub.add_parser("snap", help="python -m cadview snap model.cvz out.png --view iso --style light --size 1600x1000 --scale 2 [--section x:0]")
    n.add_argument("model", type=Path); n.add_argument("out", type=Path)
    n.add_argument("--view", default="iso", help="iso, front, back, left, right, top, bottom, iso-back, preset-1, section-x ...")
    n.add_argument("--style", default="light", choices=["light", "lines", "shaded"]); n.add_argument("--size", default="1400x900"); n.add_argument("--scale", type=float, default=2)
    n.add_argument("--section", default=None, help="axis:at[:flip], e.g. x:0 or z:12.5:flip"); n.add_argument("--ortho", action="store_true")
    n.add_argument("--background", default="#ffffff"); n.add_argument("--explode", type=float, default=0)
    t = sub.add_parser("thumbs", help="python -m cadview thumbs VERSIONS_DIR|models.json [--force]: small isometric pictures for the Versions flyout")
    t.add_argument("index", type=Path); t.add_argument("--force", action="store_true")
    g = sub.add_parser("page", help='python -m cadview page OUT a.cvz b.cvz --title "Two designs" --names "First,Second": a page with the whole viewer (cadview/page.py)')
    g.add_argument("out", type=Path); g.add_argument("models", type=Path, nargs="+"); g.add_argument("--title", required=True)
    g.add_argument("--names", default="", help="the models' buttons, comma-separated (default: file names)"); g.add_argument("--about", default="", help="two to four sentences for the page's search text")
    r = sub.add_parser("presets", help="python -m cadview presets model.cvz model.presets.json: what each preset's patterns match (cadview/presets.py)")
    r.add_argument("model", type=Path); r.add_argument("file", type=Path)
    p = sub.add_parser("pad", help="python -m cadview pad --root SKETCHES_DIR: keeps the sheets drawn in sketch mode (cadview/sketches.py)")
    p.add_argument("--root", type=Path, required=True, help="the sketches folder: sets.json, agents.json, mail/, shots/")
    p.add_argument("--port", type=int, default=8779)
    p.add_argument("--allow-origin", action="append", default=[], help="a site (besides this computer) whose viewer may save sketches")
    q = sub.add_parser("notes", help="python -m cadview notes --root SKETCHES_DIR [ID [--reply TEXT] [--done]]: read and answer the notes written on models (cadview/notes.py)")
    q.add_argument("id", nargs="?"); q.add_argument("--root", type=Path, required=True); q.add_argument("--reply"); q.add_argument("--done", action="store_true"); q.add_argument("--by", default="agent")
    k = sub.add_parser("strokes", help="python -m cadview strokes SHEET.png: read a sheet's ink back into mm")
    k.add_argument("rest", nargs=argparse.REMAINDER)
    a = ap.parse_args(argv)
    import sys
    sys.stdout.reconfigure(line_buffering=True)        # progress lines show at once, also when piped

    if a.cmd == "serve":
        srv, hub, url = _serve(a.port, open_page=not a.no_open, versions=a.versions)
        threading.Event().wait()
    elif a.cmd == "watch":
        import sys
        from .server import run_script, watch_files
        script = a.script.resolve()
        srv, hub, url = _serve(a.port, open_page=not a.no_open, versions=a.versions)
        go = lambda: run_script(script, url, hub, a.python or sys.executable)
        go()
        watch_files([script], go)
    elif a.cmd == "pad":
        from .sketches import serve
        serve(a.root, a.port, tuple(a.allow_origin))
    elif a.cmd == "notes":
        from .notes import main as notes
        notes(a.root, a.id, a.reply, a.done, a.by)
    elif a.cmd == "presets":
        from .presets import main as presets
        raise SystemExit(presets(a.model, a.file))
    elif a.cmd == "strokes":
        from .strokes import main as strokes
        strokes(a.rest)
    elif a.cmd == "page":
        from .page import make
        out = make(a.out, a.models, a.title, a.names.split(",") if a.names else None, a.about)
        print(f"cadview: {out}: " + ", ".join(sorted(f.name for f in out.iterdir() if f.is_file())))
    elif a.cmd == "thumbs":
        from .thumbs import for_index
        print(f"cadview: {for_index(a.index, force=a.force)} index entries got a thumbnail")
    elif a.cmd == "open":
        from .server import watch_files
        f = a.file.resolve()
        srv, hub, url = _serve(a.port, open_page=False, versions=a.versions)
        push = lambda: hub.push(_load_any(f, a.detail), f.stem)
        push()
        if not a.no_open:
            webbrowser.open(url)
        watch_files([f] if f.suffix != ".py" else [f], push)
    elif a.cmd == "convert":
        data = _load_any(a.src, a.detail)
        a.out.write_bytes(data)
        print(f"cadview: {a.out} ({len(data) / 1024:.0f} kB)")
    elif a.cmd == "snap":
        from .snap import snap
        w_, h_ = (int(x) for x in a.size.lower().split("x"))
        info = snap(a.model, a.out, view=a.view, style=a.style, size=(w_, h_), scale=a.scale, section=a.section,
                    ortho=True if a.ortho else None, background=a.background, explode=a.explode)
        print(f"cadview: {info['file']} {info['width']}x{info['height']}" + (f", {info['px_per_unit']:.3f} px/mm" if info["px_per_unit"] else ""))


if __name__ == "__main__":
    main()

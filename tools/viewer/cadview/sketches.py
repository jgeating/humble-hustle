"""Sketches: the sheets drawn over viewer pictures, kept for good, and the small local server that keeps them.

The viewer's sketch mode (src/sketch.js) draws; this module stores. Start it on the owner's computer:

    python -m cadview pad --root SKETCHES_DIR [--port 8779] [--allow-origin https://lab.example]

SKETCHES_DIR holds sets.json (the sets of pictures to draw on), agents.json (who "Send to agent" offers), mail/,
and the shots set's folders. The server also serves the viewer, so http://127.0.0.1:8779/?sketch=SET/VIEW opens one
picture to draw on with nothing else around it.

A set is a folder of pictures, each a PNG with a <view>.json sidecar (the scale and the plane it shows), and the folder
its sheets go to. "shots" is always there: pictures the viewer sends (POST /api/underlay) land in <root>/shots/inbox
(disposable) and their sheets in <root>/shots. Paths in sets.json are relative to the folder that holds SKETCHES_DIR.

What a sheet with ink keeps, beside it, never pruned (the owner: anything sketched on is kept for good):
    <set>_<view>_<n>.png            the ink alone, transparent, exactly the picture's size (any other size is refused)
    .underlay.png                   the picture it was drawn over, with any lasso moves
    .view.json                      the scale at the time, frozen
    .pad.json                       the strokes and lasso moves
    _strokes.json / _strokes.png    the read-back in mm (strokes.py), redone after each save
    _composite.jpg                  picture and ink flattened: the file to open or copy
    history/                        a copy every 2 minutes of drawing; deleted/ for sheets taken out
A sheet never drawn on may be dropped.

HTTP (JSON unless said):
    GET  /api/ping
    GET  /api/sheet?set=&view=          one picture: underlay URL, size, scale, label, its sheets, the set's other views
    GET  /api/gallery[?model=]          every sheet with ink, newest first (composite picture URL)
    GET  /api/shots?model=              a model's shots and their sheets
    GET  /api/agents
    /api/notes ...                      notes on a spot of a model (notes.py)
    GET  /u/<set>/<file>  /s/<set>/<file>   a picture / a sheet file
    POST /api/underlay                  a picture from the viewer -> {"ok", "set": "shots", "view": "<model>-v<version>-<k>"}
    POST /api/save/<set>/<view>/<n>.png|json|under[?ink=0][&edited=1]
    POST /api/delete/<set>/<view>/<n>   filed in deleted/, never erased
    POST /api/drop/<set>/<view>         a picture with no sheets, moved to dropped/ (refused once drawn on)
    POST /api/send                      {"agent", "set", "view", "n", "note"} -> a mail file for that agent
    POST /api/register                  {"name", "dir", "sketches"} a set of pictures to draw on
    POST /api/reveal                    {"file"} shows a sheet file in Finder
Writes are taken only from this computer's pages and the origins given with --allow-origin.
"""
from __future__ import annotations

import base64
import json
import mimetypes
import os
import re
import shutil
import subprocess
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from .notes import Notes

PORT = 8779
VIEWER = Path(__file__).resolve().parent.parent          # tools/viewer: index.html and dist/
SAFE = re.compile(r"^[A-Za-z0-9_.-]+$")
SETNAME = re.compile(r"^[A-Za-z0-9-]+$")
LOCAL = re.compile(r"^http://(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$")
SKETCH_FILE = re.compile(r"^[A-Za-z0-9-]+_[a-z0-9]+_\d+(\.png|\.pad\.json|\.view\.json|\.underlay\.png|_strokes\.json|_strokes\.png|_composite\.jpg)$")


def png_size(data: bytes) -> tuple[int, int]:
    if data[:8] != b"\x89PNG\r\n\x1a\n" or data[12:16] != b"IHDR":
        raise ValueError("not a PNG")
    return int.from_bytes(data[16:20], "big"), int.from_bytes(data[20:24], "big")


class SheetSet:
    """One set: its pictures (dir) and the sheets drawn on them (sk)."""

    def __init__(self, name: str, pictures: Path, sheets: Path):
        self.name, self.dir, self.sk = name, pictures.resolve(), sheets.resolve()
        self.sk.mkdir(parents=True, exist_ok=True)
        self.lock = threading.Lock()
        self.gone: dict[str, float] = {}                 # sheets just deleted: a save still in flight is refused

    def views(self) -> dict[str, dict]:
        out = {}
        for j in sorted(self.dir.glob("*.json")):
            try:
                d = json.loads(j.read_text())
            except (ValueError, OSError):
                continue
            if (d.get("to_scale") or d.get("shot")) and "width_px" in d and (self.dir / d.get("image", "")).exists():
                out[d["view"]] = d
        order = {"front": 0, "side": 1, "top": 2, "back": 3, "farside": 4, "bottom": 5}
        num = lambda v: int(re.sub(r"\D", "", v) or 0)
        return dict(sorted(out.items(), key=lambda kv: (order.get(kv[0], 9), num(kv[0]))))

    def sheets(self, view: str) -> list[int]:
        pat = re.compile(rf"^{re.escape(self.name)}_{re.escape(view)}_(\d+)\.png$")
        return sorted(int(m.group(1)) for f in self.sk.glob("*.png") if (m := pat.match(f.name)))

    def sheet(self, view: str) -> dict:
        d = self.views().get(view)
        if d is None:
            raise KeyError(f"no picture {view} in {self.name}")
        mt = int((self.dir / d["image"]).stat().st_mtime)
        return {"set": self.name, "view": view, "underlay": f"/u/{self.name}/{d['image']}?v={mt}", "width_px": d["width_px"],
                "height_px": d["height_px"], "px_per_mm": d.get("px_per_mm"), "to_scale": bool(d.get("to_scale")),
                "label": d.get("label") or "", "model": d.get("model") or "", "sheets": self.sheets(view),
                "stem": f"/s/{self.name}/{self.name}_{view}_",
                "views": [] if self.name == "shots" else list(self.views())}     # a set's other pictures (front, side…)

    def stem(self, view: str, n: int) -> Path:
        return self.sk / f"{self.name}_{view}_{n}"

    def save(self, view: str, n: int, kind: str, body: bytes, ink: bool = True, edited: bool = False) -> dict:
        d = self.views().get(view)
        if d is None:
            raise ValueError(f"no picture {view}")
        st = self.stem(view, n)
        if time.time() - self.gone.get(st.name, 0) < 60:
            raise ValueError(f"{st.name} was just deleted")
        if kind == "under":                              # the picture after lasso moves: the sheet's own underlay
            w, h = png_size(body)
            if (w, h) != (d["width_px"], d["height_px"]):
                raise ValueError(f"underlay {w}x{h} px, expected {d['width_px']}x{d['height_px']}: refused")
            dst = Path(f"{st}.underlay.png")
            if dst.exists():
                self._to_history(dst, st, ".underlay.png")
            dst.write_bytes(body)
            return {"saved": dst.name, "px": [w, h]}
        if kind == "png":
            w, h = png_size(body)
            if (w, h) != (d["width_px"], d["height_px"]):
                raise ValueError(f"sketch {w}x{h} px, picture {d['width_px']}x{d['height_px']}: refused")
            if ink:
                self.keep(st)
            tmp = st.with_suffix(".png.tmp")
            tmp.write_bytes(body)
            os.replace(tmp, st.with_suffix(".png"))
            Path(f"{st}.view.json").write_text(json.dumps(d, indent=1))    # the scale it was drawn at, frozen
            if ink and not edited:
                self.archive_underlay(st, self.dir / d["image"])
            self.readback(st)
            return {"saved": st.with_suffix(".png").name, "px": [w, h]}
        pad = json.loads(body)
        pad.update({"cand": self.name, "view": view, "n": n, "width_px": d["width_px"], "height_px": d["height_px"],
                    "view_json": f"{st.name}.view.json", "underlay": os.path.relpath(self.dir / d["image"], self.sk)})
        p = Path(f"{st}.pad.json")
        p.write_text(json.dumps(pad, separators=(",", ":")))
        return {"saved": p.name, "strokes": len(pad.get("strokes", []))}

    def delete(self, view: str, n: int) -> dict:
        st = self.stem(view, n)
        files = [f for f in self.sk.glob(f"{st.name}*") if f.is_file() and
                 re.match(rf"^{re.escape(st.name)}(\.|_strokes\.|_composite\.)", f.name)]
        if not files:
            return {"deleted": 0}
        self.gone[st.name] = time.time()
        box = self.sk / "deleted"
        box.mkdir(exist_ok=True)
        stamp = time.strftime("%Y%m%d-%H%M%S")
        for f in files:
            os.replace(f, box / f"{stamp}_{f.name}")
        return {"deleted": len(files), "to": f"deleted/{stamp}_{st.name}.*"}

    def drop(self, view: str) -> dict:
        """A picture nobody drew on (an automated check's, a shot taken and left): out of the list. Refused once it has a
        sheet: anything drawn on is kept for good."""
        d = self.views().get(view)
        if d is None:
            return {"dropped": 0}
        if self.sheets(view):
            raise ValueError(f"{view} has sheets: kept")
        box = self.dir / "dropped"
        box.mkdir(exist_ok=True)
        for f in (self.dir / d["image"], self.dir / f"{view}.json"):
            if f.exists():
                os.replace(f, box / f.name)
        return {"dropped": 1}

    def _to_history(self, f: Path, st: Path, suffix: str) -> None:
        h = self.sk / "history"
        h.mkdir(exist_ok=True)
        os.replace(f, h / f"{st.name}.{time.strftime('%Y%m%d-%H%M%S')}{suffix}")

    def keep(self, st: Path, every_s: float = 120) -> None:
        """Before a save overwrites a sheet, copy the old one to history/ (at most once every two minutes)."""
        old = st.with_suffix(".png")
        if not old.exists():
            return
        h = self.sk / "history"
        h.mkdir(exist_ok=True)
        mine = sorted(h.glob(f"{st.name}.*.png"))
        if mine and time.time() - mine[-1].stat().st_mtime < every_s:
            return
        stamp = time.strftime("%Y%m%d-%H%M%S")
        shutil.copy2(old, h / f"{st.name}.{stamp}.png")
        if Path(f"{st}.pad.json").exists():
            shutil.copy2(f"{st}.pad.json", h / f"{st.name}.{stamp}.pad.json")

    def archive_underlay(self, st: Path, src: Path) -> None:
        dst = Path(f"{st}.underlay.png")
        if not src.exists() or (dst.exists() and dst.read_bytes() == src.read_bytes()):
            return
        if dst.exists():
            self._to_history(dst, st, ".underlay.png")
        shutil.copy2(src, dst)

    def composite(self, st: Path) -> Path | None:
        """<sheet>_composite.jpg: the picture with the ink on it, flattened (the ink PNG alone looks empty in Finder)."""
        try:
            from PIL import Image
        except ImportError:
            return None
        ink, under = st.with_suffix(".png"), Path(f"{st}.underlay.png")
        if not under.exists():
            d = self.views().get(st.name[len(self.name) + 1:].rsplit("_", 1)[0])
            under = self.dir / d["image"] if d else None
        if not ink.exists() or under is None or not under.exists():
            return None
        im = Image.open(under).convert("RGBA")
        im.alpha_composite(Image.open(ink).convert("RGBA").resize(im.size))
        out = Path(f"{st}_composite.jpg")
        im.convert("RGB").save(out, quality=90)
        return out

    def gallery(self, model: str = "") -> list[dict]:
        """Every sheet of this set with ink, for the viewer's list of sketches."""
        out, views = [], self.views()
        for v, d in views.items():
            names = {str(x).lower() for x in (d.get("model"), d.get("request", {}).get("model"),
                                               d.get("request", {}).get("version_name")) if x}
            if model and model.lower() not in names:
                continue
            for n in self.sheets(v):
                st = self.stem(v, n)
                comp = Path(f"{st}_composite.jpg")
                if not Path(f"{st}.underlay.png").exists() and not comp.exists():
                    continue                              # blank sheets carry no underlay copy
                if not comp.exists() or comp.stat().st_mtime < st.with_suffix(".png").stat().st_mtime:
                    self.composite(st)
                if comp.exists():
                    r = d.get("request", {})
                    out.append({"set": self.name, "view": v, "n": n, "t": st.with_suffix(".png").stat().st_mtime,
                                "img": f"/s/{self.name}/{comp.name}?v={int(comp.stat().st_mtime)}", "file": str(comp),
                                "model": r.get("model") or d.get("model") or "", "version": r.get("version"),
                                "version_name": r.get("version_name") or "", "taken": d.get("taken") or "", "label": d.get("label") or ""})
        return out

    def readback(self, st: Path) -> None:
        """Read the saved sheet back into mm in the background, so <sheet>_strokes.json/.png are always current."""
        def run():
            time.sleep(1.5)                              # the .pad.json follows the .png
            with self.lock:
                try:
                    from .strokes import run as strokes
                    strokes(st.with_suffix(".png"))
                except Exception as e:                   # noqa: BLE001  the sheet is saved either way
                    sys.stderr.write(f"sketches: read-back of {st.name} failed: {e}\n")
                self.composite(st)
        threading.Thread(target=run, daemon=True).start()


def shot_name(folder: Path, req: dict) -> str:
    """<model>-v<version>-<k>, so a folder of shots reads by model and version (joint-v3-2); shot<N> with no model."""
    slug = re.sub(r"[^a-z0-9]+", "-", str(req.get("model") or "").lower()).strip("-")[:28].strip("-")
    ver = req.get("version")
    stem = (f"{slug}-v{int(ver)}" if slug and isinstance(ver, (int, float)) else slug) if slug else "shot"
    pat = re.compile(rf"^{re.escape(stem)}-?(\d+)\.json$")
    nums = [int(m.group(1)) for f in folder.glob(f"{stem}*.json") if (m := pat.match(f.name))]
    return f"{stem}{'-' if slug else ''}{max(nums, default=0) + 1}"


def import_shot(folder: Path, req: dict) -> dict:
    """A picture from the viewer: shot<N>.png and its sidecar (the plane it shows, its scale, the model) in folder.

    Pixel (x, y) of a W x H picture is at centre + ((x + 0.5 - W/2) * right - (y + 0.5 - H/2) * up) / px_per_mm."""
    b64 = req.get("image_png_b64") or ""
    png = base64.b64decode(b64.split(",", 1)[1] if b64.startswith("data:") else b64)
    W, H = png_size(png)
    if (req.get("width_px"), req.get("height_px")) not in ((None, None), (W, H)):
        raise ValueError(f"PNG is {W} x {H} px, request says {req.get('width_px')} x {req.get('height_px')}")
    folder.mkdir(parents=True, exist_ok=True)
    name = shot_name(folder, req)
    side = {"image": f"{name}.png", "view": name, "width_px": W, "height_px": H, "shot": True,
            "model": str(req.get("version_name") or req.get("model") or req.get("name") or "unknown"),
            "label": str(req.get("view") or ""), "source": str(req.get("source") or ""),
            "taken": str(req.get("taken") or time.strftime("%Y-%m-%d %H:%M:%S")),
            "request": {k: v for k, v in req.items() if k != "image_png_b64"}}
    if req.get("to_scale"):
        s = float(req["px_per_mm"])
        r, u, lk, pp = ([float(x) for x in req[k]] for k in ("right", "up", "look", "plane_point_mm"))
        dot = lambda a, b: sum(x * y for x, y in zip(a, b))
        if s <= 0 or abs(dot(r, u)) > 1e-3 or abs(dot(r, lk)) > 1e-3:
            raise ValueError("px_per_mm must be positive and right, up, look at right angles")
        cu, cv = req.get("center_uv_mm") or [dot(pp, r), dot(pp, u)]
        side.update({"to_scale": True, "px_per_mm": s, "right": r, "up": u, "look": lk,
                     "center_uv_mm": [float(cu), float(cv)], "plane_point_mm": pp,
                     "px_to_mm": "u = center_u + (x - W/2)/s ; v = center_v - (y - H/2)/s ; world = u*right + v*up + "
                                 "(plane_point . look)*look"})
    else:
        side.update({"to_scale": False, "px_per_mm": None, "note": "perspective: orientation only, no mm"})
    (folder / side["image"]).write_bytes(png)
    (folder / f"{name}.json").write_text(json.dumps(side, indent=1))
    return {"ok": True, "view": name, "to_scale": side["to_scale"], "width_px": W, "height_px": H}


class Store:
    """Every set, from <root>/sets.json; one SheetSet each."""

    def __init__(self, root: Path):
        self.root = Path(root).resolve()
        self.base = self.root.parent                     # paths in sets.json are relative to this
        self.reg = self.root / "sets.json"
        self.sets_: dict[str, tuple] = {}
        self.lock = threading.Lock()
        self.notes = Notes(self.root)

    def entries(self) -> dict:
        d = json.loads(self.reg.read_text()) if self.reg.exists() else {}
        sets = d.get("sets", {})
        name = self.root.name
        sets.setdefault("shots", {"dir": f"{name}/shots/inbox", "sketches": f"{name}/shots", "added": 0})
        return sets

    def rel(self, p: Path) -> str:
        p = Path(p).resolve()
        return str(p.relative_to(self.base)) if p.is_relative_to(self.base) else str(p)

    def add(self, name: str, pictures: Path, sheets: Path, project: str = "") -> None:
        if not SETNAME.match(name):
            raise ValueError(f"set name {name!r}: letters, digits and - only")
        with self.lock:
            d = json.loads(self.reg.read_text()) if self.reg.exists() else {"sets": {}}
            old = d["sets"].get(name, {})
            d["sets"][name] = {"dir": self.rel(pictures), "sketches": self.rel(sheets), "added": old.get("added", time.time()),
                               "project": project or old.get("project", "")}
            self.reg.parent.mkdir(parents=True, exist_ok=True)
            self.reg.write_text(json.dumps(d, indent=1) + "\n")

    def set(self, name: str) -> SheetSet:
        e = self.entries().get(name)
        if e is None:
            raise KeyError(f"no set {name}")
        key = (e["dir"], e["sketches"])
        if self.sets_.get(name, (None,))[0] != key:
            (self.base / e["dir"]).mkdir(parents=True, exist_ok=True)
            self.sets_[name] = (key, SheetSet(name, self.base / e["dir"], self.base / e["sketches"]))
        return self.sets_[name][1]

    def gallery(self, model: str = "") -> list[dict]:
        out = []
        for name in self.entries():
            try:
                out += self.set(name).gallery(model)
            except OSError:
                continue
        for x in out:
            x["file"] = self.rel(Path(x["file"]))
        return sorted(out, key=lambda x: -x["t"])

    def shots_of(self, model: str) -> list[dict]:
        """The shots of one model, oldest first, and the sheets drawn on each."""
        p, out, model = self.set("shots"), [], model.strip().lower()
        for v, d in p.views().items():
            r = d.get("request", {})
            names = {str(x).lower() for x in (d.get("model"), r.get("model"), r.get("version_name"), r.get("name")) if x}
            if model and model not in names:
                continue
            out.append({"view": v, "model": r.get("model") or d.get("model"), "version": r.get("version"),
                        "version_name": r.get("version_name"), "taken": d.get("taken"), "to_scale": d.get("to_scale"),
                        "sheets": p.sheets(v),
                        "files": [self.rel(p.dir / d["image"])] + [self.rel(p.stem(v, n).with_suffix(".png")) for n in p.sheets(v)]})
        return sorted(out, key=lambda x: x.get("taken") or "")

    def agent_list(self) -> list[dict]:
        f = self.root / "agents.json"
        return json.loads(f.read_text()).get("agents", []) if f.exists() else []

    def send_notes(self, r: dict) -> dict:
        ag = next((a for a in self.agent_list() if a["id"] == r.get("agent")), None)
        if ag is None:
            raise ValueError(f"unknown agent {r.get('agent')!r}")
        return self.notes.send([str(i) for i in r.get("ids") or []], ag, self.root, self.rel)

    def agents(self) -> list[dict]:
        a = self.agent_list()
        return [{k: x[k] for k in ("id", "name", "default") if k in x} for x in sorted(a, key=lambda x: not x.get("default"))]

    def send(self, r: dict) -> dict:
        """'Send to agent': a mail file, <root>/mail/<agent>/<time>_<sheet>.md, naming the sheet's files and the note.
        The agent watches its own mailbox folder."""
        ag = {a["id"]: a for a in self.agents()}.get(r.get("agent"))
        if ag is None:
            raise ValueError(f"unknown agent {r.get('agent')!r}")
        stem = self.set(r["set"]).stem(r["view"], int(r["n"]))
        files = [f for f in (stem.with_suffix(".png"), Path(f"{stem}.underlay.png"), Path(f"{stem}.view.json"),
                             Path(f"{stem}.pad.json"), Path(f"{stem}_strokes.json"), Path(f"{stem}_strokes.png"),
                             Path(f"{stem}_composite.jpg")) if f.exists()]
        stamp = time.strftime("%Y%m%d-%H%M%S")
        box = self.root / "mail" / ag["id"]
        box.mkdir(parents=True, exist_ok=True)
        f = box / f"{stamp}_{stem.name}.md"
        note = str(r.get("note") or "").strip()
        f.write_text(f"# Sketch: {stem.name}\n\nTo: {ag['name']} · sent {time.strftime('%Y-%m-%d %H:%M:%S')} "
                     f"from the 3-D viewer's sketch mode\n\n## Note\n\n{note or '(no note: the sketch is the message)'}\n\n## Sheet\n\n"
                     + "".join(f"- `{self.rel(x)}`\n" for x in files)
                     + "\nRead `_strokes.png` first, then `_strokes.json` (strokes and lasso moves in mm). "
                       "If the read-back is missing: `python -m cadview strokes <sheet>.png`.\n")
        return {"ok": True, "to": ag["name"], "mail": self.rel(f)}


def make_handler(store: Store, origins: tuple[str, ...]):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, fmt, *args):
            if "/api/ping" not in (args[0] if args else ""):
                sys.stderr.write("sketches: " + fmt % args + "\n")

        def allowed(self, o: str) -> bool:
            return bool(LOCAL.match(o)) or o in origins

        def cors(self):
            o = self.headers.get("Origin", "")
            if self.allowed(o):
                self.send_header("Access-Control-Allow-Origin", o)
                self.send_header("Vary", "Origin")
                self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
                self.send_header("Access-Control-Allow-Headers", "Content-Type")
                self.send_header("Access-Control-Allow-Private-Network", "true")

        def send(self, code: int, body: bytes, ctype: str = "application/json"):
            self.send_response(code)
            self.cors()
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

        def js(self, code: int, obj):
            self.send(code, json.dumps(obj).encode())

        def file(self, f: Path):
            if not f.is_file():
                return self.js(404, {"error": "not found"})
            self.send(200, f.read_bytes(), mimetypes.guess_type(f.name)[0] or "application/octet-stream")

        def do_OPTIONS(self):
            self.send_response(204)
            self.cors()
            self.end_headers()

        def query(self) -> tuple[str, dict]:
            from urllib.parse import parse_qs, urlsplit
            u = urlsplit(self.path)
            return u.path, {k: v[-1] for k, v in parse_qs(u.query).items()}

        def do_GET(self):
            path, q = self.query()
            try:
                if path == "/api/ping":
                    return self.js(200, {"ok": True, "root": str(store.root)})
                if path == "/api/sheet":
                    return self.js(200, store.set(q.get("set", "shots")).sheet(q.get("view", "")))
                if path == "/api/gallery":
                    return self.js(200, store.gallery(q.get("model", "")))
                if path == "/api/shots":
                    return self.js(200, store.shots_of(q.get("model", "")))
                if path == "/api/notes":
                    return self.js(200, store.notes.of(q.get("model", "")))
                if path == "/api/agents":
                    return self.js(200, store.agents())
            except KeyError as e:
                return self.js(404, {"error": str(e).strip("'")})
            m = re.match(r"^/n/([a-z0-9][a-z0-9-]*)/(\d+)\.jpg$", path)
            if m:
                return self.file(store.notes.dir / m.group(1) / f"{m.group(2)}.jpg")
            m = re.match(r"^/([us])/([A-Za-z0-9-]+)/([A-Za-z0-9_.-]+)$", path)
            if m:
                try:
                    p = store.set(m.group(2))
                except KeyError:
                    return self.js(404, {"error": "no such set"})
                if m.group(1) == "u":
                    return self.file(p.dir / m.group(3))
                if SKETCH_FILE.match(m.group(3)) and m.group(3).startswith(p.name + "_"):
                    return self.file(p.sk / m.group(3))
                return self.js(404, {"error": "not found"})
            if path in ("/", "/index.html"):                 # the viewer, so ?sketch=SET/VIEW opens a picture to draw on
                return self.file(VIEWER / "index.html")
            if path.startswith("/dist/") and SAFE.match(path[6:]):
                return self.file(VIEWER / "dist" / path[6:])
            self.js(404, {"error": "not found"})

        def body(self) -> bytes:
            return self.rfile.read(int(self.headers.get("Content-Length", 0)))

        def do_POST(self):
            path, q = self.query()
            o = self.headers.get("Origin")
            if o and not self.allowed(o):
                return self.js(403, {"ok": False, "error": f"{o} may not write sketches"})
            try:
                if path == "/api/underlay":
                    res = import_shot(store.set("shots").dir, json.loads(self.body()))
                    return self.js(200, {**res, "set": "shots"})
                if path == "/api/notes":
                    return self.js(200, store.notes.add(json.loads(self.body())))
                if path == "/api/notes/change":
                    r = json.loads(self.body())
                    return self.js(200, store.notes.change(r["id"], r["do"], str(r.get("text") or "")))
                if path == "/api/notes/send":
                    return self.js(200, store.send_notes(json.loads(self.body())))
                if path == "/api/send":
                    return self.js(200, store.send(json.loads(self.body())))
                if path == "/api/register":
                    r = json.loads(self.body())
                    store.add(r["name"], Path(r["dir"]), Path(r["sketches"]), r.get("project", ""))
                    port = self.server.server_address[1]
                    return self.js(200, {"ok": True, "open": f"http://127.0.0.1:{port}/?sketch={r['name']}/{r.get('view', '')}"})
                if path == "/api/reveal":
                    f = (store.base / json.loads(self.body())["file"]).resolve()
                    if not (f.is_file() and SKETCH_FILE.match(f.name) and f.is_relative_to(store.base)):
                        return self.js(400, {"ok": False, "error": "not a sketch file"})
                    if sys.platform == "darwin":
                        subprocess.run(["open", "-R", str(f)], check=False)
                    return self.js(200, {"ok": True})
                m = re.match(r"^/api/drop/([A-Za-z0-9-]+)/([a-z0-9][a-z0-9-]*)$", path)
                if m:
                    return self.js(200, store.set(m.group(1)).drop(m.group(2)))
                m = re.match(r"^/api/delete/([A-Za-z0-9-]+)/([a-z0-9][a-z0-9-]*)/(\d+)$", path)
                if m:
                    return self.js(200, store.set(m.group(1)).delete(m.group(2), int(m.group(3))))
                m = re.match(r"^/api/save/([A-Za-z0-9-]+)/([a-z0-9][a-z0-9-]*)/(\d+)\.(png|json|under)$", path)
                if m:
                    return self.js(200, store.set(m.group(1)).save(m.group(2), int(m.group(3)), m.group(4), self.body(),
                                                                   ink=q.get("ink") != "0", edited=q.get("edited") == "1"))
            except (ValueError, KeyError, TypeError) as e:
                return self.js(400, {"ok": False, "error": str(e).strip("'")})
            self.js(404, {"error": "not found"})

    return Handler


def serve(root: Path, port: int = PORT, origins: tuple[str, ...] = ()) -> None:
    store = Store(root)
    srv = ThreadingHTTPServer(("127.0.0.1", port), make_handler(store, tuple(origins)))
    print(f"cadview sketches: http://127.0.0.1:{port}/  root {store.root}  sets {list(store.entries())}"
          + (f"  also writable from {', '.join(origins)}" if origins else ""), flush=True)
    srv.serve_forever()


def register(name: str, pictures: Path, sheets: Path, view: str = "", port: int = PORT, project: str = "") -> str:
    """Put a set of pictures on the running server (python -m cadview pad); returns the address to draw on it."""
    import urllib.request
    body = json.dumps({"name": name, "dir": str(Path(pictures).resolve()), "sketches": str(Path(sheets).resolve()),
                       "view": view, "project": project}).encode()
    req = urllib.request.Request(f"http://127.0.0.1:{port}/api/register", data=body, method="POST")
    return json.loads(urllib.request.urlopen(req, timeout=3).read())["open"]

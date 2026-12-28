"""A ready-made page with the whole viewer, for a claude.ai artifact or any static host:

    python -m cadview page OUT_DIR A.cvz B.cvz --title "Six designs" --names "Gemini,Opus"

writes index.html, cadview.js, models.json and the models, with the presets and studies that lie beside each (A.presets.json,
A.<module>.cvs). A.hub.json beside a model says its modes, areas and pages (MODULES.md, "The hub"): the fields of an index
entry, with files named relative to it; those files are copied too. Every control is there (parts list, sections, show / hide,
measuring, explode, motions), and a button per model. Publish the folder's files as they are; to add words about each
model, fill `about` in models.json ([["How it works", "..."], ...]) and `intro` for the page. Do not rebuild the page on
createViewer(): that is the engine alone, with none of the controls.
"""
from __future__ import annotations

import json
import re
import shutil
from html import escape
from pathlib import Path

from .cvs import read
from .cvz import decode, mirrored

HERE = Path(__file__).resolve().parent.parent


def losses(data: bytes) -> list[str]:
    """What a .cvz lacks that people miss on the page: said when the page is made, not found by the reader."""
    d = decode(data)
    h, ms = d["head"], d["meshes"]
    out = []
    no_faces = sum(1 for m in ms if not m["faces"])
    no_edges = sum(1 for m in ms if m["edges"] is None)
    if no_faces:
        out.append(f"{no_faces} of {len(ms)} shapes have no CAD faces: rougher shading, no diameters when measuring. Fine for a mesh; "
                   "if the CAD had them, they were dropped on the way (pass every field of decode() on, or export again from STEP)")
    if no_edges:
        out.append(f"{no_edges} of {len(ms)} shapes have no CAD edges: the viewer draws creases sharper than 30 degrees instead")
    flipped = sum(mirrored(p.get("x")) for p in h["parts"])
    if flipped and flipped > 0.9 * len(h["parts"]):
        out.append(f"{flipped} of {len(h['parts'])} parts are placed mirrored: the whole model is probably its mirror image (a turn matrix with determinant -1)")
    return out


def explains(f: Path) -> list[Path]:
    """What lies beside a model to explain it (MODULES.md): arm.presets.json and arm.<module>.cvs for arm.cvz."""
    return sorted(x for x in f.parent.iterdir() if x.name == f.stem + ".presets.json" or (x.suffix == ".cvs" and x.name.startswith(f.stem + ".")))


def hub(f: Path, out: Path) -> dict:
    """What A.hub.json says beside A.cvz, and the files it names copied next to the page: nothing outside its own folder."""
    at = f.with_name(f.stem + ".hub.json")
    if not at.exists():
        return {}
    d = json.loads(at.read_text())
    root, named = f.parent.resolve(), [d.get("details")] + [m.get(k) for m in d.get("modes", []) if isinstance(m, dict) for k in ("file", "js", "details")]
    for n in {x for x in named if x}:
        src = (root / n).resolve()
        if not src.is_relative_to(root):
            raise SystemExit(f"cadview: {at.name} names {n}, outside its folder: a page is only made of files beside the model")
        if not src.exists():
            raise SystemExit(f"cadview: {at.name} names {n}, which is not there")
        copy = [src]
        if src.suffix == ".json":               # the pictures it shows go along
            copy += [p for s in re.findall(r'"(?:img|src|still)": *"([^":]+)"', src.read_text()) if (p := (src.parent / s).resolve()).is_relative_to(root) and p.is_file()]
        for c in copy:
            to = out / c.relative_to(root)
            if to.resolve() != c:
                to.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(c, to)
    return d


def make(out: Path, files: list[Path], title: str, names: list[str] | None = None, about: str = "") -> Path:
    if names and len(names) != len(files):
        raise SystemExit(f"cadview: {len(files)} models but {len(names)} names")
    out.mkdir(parents=True, exist_ok=True)
    models, used = [], set()
    for i, f in enumerate(files):
        if f.suffix.lower() not in (".cvz", ".stl"):
            raise SystemExit(f"cadview: {f.name} is not a .cvz or .stl (python -m cadview convert makes one from STEP)")
        name = names[i].strip() if names else f.stem
        mid = base = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") or f"model-{i + 1}"
        k = 2
        while mid in used:
            mid, k = f"{base}-{k}", k + 1
        used.add(mid)
        if f.suffix.lower() == ".cvz":
            for s in losses(f.read_bytes()):
                print(f"cadview: {name}: {s}")
        to = out / f"{mid}{f.suffix.lower()}"
        ver = {"v": 1, "file": to.name}
        for src, name_ in [(f, to.name)] + [(x, mid + x.name[len(f.stem):]) for x in explains(f)]:
            if (out / name_).resolve() != src.resolve():
                shutil.copyfile(src, out / name_)
            if name_.endswith(".presets.json"):
                ver["presets"] = name_
            elif name_.endswith(".cvs"):
                h = read(src).header; ver.setdefault("studies", {})[h["module"]] = name_
                cells = h.get("cells") or {}                       # files a study names and the page fetches only when asked: the solver's own mesh
                for side in {x for x in (h.get("meshFile"), cells.get("cut"), *(cells.get("skins") or {}).values()) if x}:
                    if Path(side).name != side: raise ValueError(f"{src.name}: {side!r} must lie beside the study")
                    shutil.copyfile(src.parent / side, out / side)
        if f.suffix.lower() == ".cvz":
            ver = {**hub(f, out), **ver}
        models.append({"id": mid, "title": name, "versions": [ver]})
    index = out / "models.json"
    if index.exists():                      # a rebuild keeps the words and motions written into it
        old = {m["id"]: m for m in json.loads(index.read_text()).get("models", [])}
        models = [{**{k: v for k, v in old.get(m["id"], {}).items() if k in ("about", "motions", "of")}, **m} for m in models]
        intro = json.loads(index.read_text()).get("intro", "")
    else:
        intro = ""
    index.write_text(json.dumps({"intro": intro, "models": models}, indent=1, ensure_ascii=False) + "\n")
    shutil.copyfile(HERE / "dist" / "cadview.js", out / "cadview.js")
    page = (HERE / "examples" / "artifact.html").read_text()
    names_ = ", ".join(m["title"] for m in models)
    page = page.replace("{{title}}", escape(title)).replace("{{about}}", escape(about or f"Interactive 3D viewer: {names_}. Turn it, cut it open, show and hide parts, measure, play its motion.", quote=True))
    (out / "index.html").write_text(page)
    return out

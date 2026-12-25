"""A ready-made page with the whole viewer, for a claude.ai artifact or any static host:

    python -m cadview page OUT_DIR A.cvz B.cvz --title "Six designs" --names "Gemini,Opus"

writes index.html, cadview.js, models.json and the models. Every control is there (parts list, sections, show / hide,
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

HERE = Path(__file__).resolve().parent.parent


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
        to = out / f"{mid}{f.suffix.lower()}"
        if to.resolve() != f.resolve():
            shutil.copyfile(f, to)
        models.append({"id": mid, "title": name, "versions": [{"v": 1, "file": to.name}]})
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
    page = page.replace("{{title}}", escape(title)).replace("{{about}}", escape(about or f"Interactive 3-D viewer: {names_}. Turn it, cut it open, show and hide parts, measure, play its motion.", quote=True))
    (out / "index.html").write_text(page)
    return out

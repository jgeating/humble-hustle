"""Notes: what the owner writes on a spot of a model in the viewer, kept for good and sent to an agent, who answers here.

Kept by the sketches server (sketches.py) in <root>/notes/<model>/notes.json, with a picture per note (<number>.jpg: the view it was
written in, the spot marked). A note knows its part, the point and the way the face looks in the part's own coordinates (the
model's, at the pose and place in the file), the model's version, and the view, so the viewer can go back to it.

For agents:
    python -m cadview notes --root SKETCHES_DIR                       every open note
    python -m cadview notes --root SKETCHES_DIR ha0-arm-3             one, with its picture's path and the answers
    python -m cadview notes --root SKETCHES_DIR ha0-arm-3 --reply "Wall is 2.5 mm now, in v62" [--done] [--by "CAD Architect"]

HTTP (from sketches.py):
    GET  /api/notes?model=              a model's notes, deleted ones left out
    GET  /n/<model>/<number>.jpg
    POST /api/notes                     {"model", "text", "at", ...} -> the note
    POST /api/notes/change              {"id", "do": "reply" | "done" | "reopen" | "delete" | "restore", "text"} -> the note
    POST /api/notes/send                {"ids", "agent"} -> a mail file for that agent, and its "notify" command from agents.json

agents.json may give an agent a "notify" command (a list, run in the folder that holds SKETCHES_DIR; "{title}", "{text}"
(everything) and "{short}" (at most 7 lines and 1300 characters, for chats with a limit) are filled in): a mailbox alone reaches only an agent that is watching it. "answer" is the command line it is told to answer with,
up to the note's id.
"""
from __future__ import annotations

import base64
import json
import os
import re
import subprocess
import threading
import time
from pathlib import Path

ID = re.compile(r"^([a-z0-9][a-z0-9-]*)-(\d+)$")
KEEP = ("version", "version_name", "part", "group", "face", "at", "normal", "units", "view", "result")
MAX_TEXT, MAX_PICTURE = 8000, 4_000_000


def slug(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", str(name).lower()).strip("-")[:60] or "model"


class Notes:
    def __init__(self, root: Path):
        self.dir = Path(root).resolve() / "notes"
        self.lock = threading.RLock()

    def _file(self, model: str) -> Path:
        return self.dir / model / "notes.json"

    def _read(self, model: str) -> list[dict]:
        f = self._file(model)
        return json.loads(f.read_text()) if f.exists() else []

    def _write(self, model: str, notes: list[dict]) -> None:
        f = self._file(model)
        f.parent.mkdir(parents=True, exist_ok=True)
        tmp = f.with_suffix(".tmp")
        tmp.write_text(json.dumps(notes, indent=1, ensure_ascii=False))
        os.replace(tmp, f)

    def of(self, model: str) -> list[dict]:
        with self.lock:
            return [n for n in self._read(slug(model)) if not n.get("deleted")]

    def all(self) -> list[dict]:
        return [n for f in sorted(self.dir.glob("*/notes.json")) for n in self.of(f.parent.name)]

    def get(self, id: str) -> dict:
        m = ID.match(str(id))
        for n in self._read(m.group(1)) if m else []:
            if n["id"] == id:
                return n
        raise KeyError(f"no note {id}")

    def picture(self, n: dict) -> Path:
        return self.dir / ID.match(n["id"]).group(1) / f"{n['k']}.jpg"

    def add(self, r: dict) -> dict:
        text = str(r.get("text") or "").strip()[:MAX_TEXT]
        if not text:
            raise ValueError("an empty note")
        for k in ("at", "normal"):
            if r.get(k) is not None and not (isinstance(r[k], list) and len(r[k]) == 3 and all(isinstance(x, (int, float)) for x in r[k])):
                raise ValueError(f"{k}: three numbers")
        pic = base64.b64decode(r["picture"]) if r.get("picture") else b""
        if pic and (pic[:3] != b"\xff\xd8\xff" or len(pic) > MAX_PICTURE):
            raise ValueError("the picture is not a JPEG, or too big")
        model = slug(r.get("model") or "")
        with self.lock:
            notes = self._read(model)
            same = next((n for n in notes if r.get("key") and n.get("key") == r["key"]), None)      # sent twice by a page that lost the answer
            if same:
                return same
            k = max((n["k"] for n in notes), default=0) + 1
            n = {"id": f"{model}-{k}", "k": k, "key": str(r.get("key") or ""), "model": str(r.get("model") or ""), "text": text, "time": time.strftime("%Y-%m-%d %H:%M"),
                 "status": "open", "sent": None, "replies": [], "picture": bool(pic), **{x: r[x] for x in KEEP if r.get(x) is not None}}
            if pic:
                self._file(model).parent.mkdir(parents=True, exist_ok=True)
                self.picture(n).write_bytes(pic)
            self._write(model, notes + [n])
        return n

    def change(self, id: str, do: str, text: str = "", by: str = "owner") -> dict:
        with self.lock:
            m = ID.match(str(id))
            notes = self._read(m.group(1)) if m else []
            n = next((x for x in notes if x["id"] == id), None)
            if n is None:
                raise KeyError(f"no note {id}")
            if do == "reply":
                if not text.strip():
                    raise ValueError("an empty answer")
                n["replies"].append({"by": by, "time": time.strftime("%Y-%m-%d %H:%M"), "text": text.strip()[:MAX_TEXT]})
            elif do in ("done", "reopen"):
                n["status"] = "done" if do == "done" else "open"
            elif do in ("delete", "restore"):                  # filed, never erased
                n["deleted"] = do == "delete"
            else:
                raise ValueError(f"do what? {do!r}")
            self._write(m.group(1), notes)
        return n

    def describe(self, n: dict, rel=str) -> str:
        p = lambda v: "(" + ", ".join(f"{x:.2f}" for x in v) + ")"
        where = f"{n.get('group', '') + ' / ' if n.get('group') else ''}{n.get('part', '?')}"
        lines = [f"## Note {n['id']}", "", n["text"], "",
                 f"- On: {where}" + (f", {n['face']}" if n.get("face") else ""),
                 f"- At: {p(n['at'])} {n.get('units', 'mm')} in the model's coordinates" + (f", face looking {p(n['normal'])}" if n.get("normal") else "") if n.get("at") else "- At: the whole model",
                 f"- Model: {n['model']}" + (f", v{n['version']}" if n.get("version") is not None else "") + (f" ({n['version_name']})" if n.get("version_name") else "")]
        if n.get("result"):
            lines.append(f"- Load case on screen: {n['result']}")
        if n.get("picture"):
            lines.append(f"- Picture, the spot marked: `{rel(self.picture(n))}`")
        for r in n["replies"]:
            lines.append(f"- {r['time']}, {r['by']}: {r['text']}")
        return "\n".join(lines) + "\n"

    def send(self, ids: list[str], agent: dict, root: Path, rel) -> dict:
        """agent: its agents.json entry. The mail file first, so a note is never lost to a failed notify."""
        ns = [self.get(i) for i in ids]
        if not ns:
            raise ValueError("no notes to send")
        s = "s" if len(ns) > 1 else ""
        body = "\n".join(self.describe(n, rel) for n in ns)
        how = (f"The owner wrote {'these' if s else 'this'} on the 3-D model. Answer each where they read it, in the viewer: "
               f"`{agent.get('answer') or f'python -m cadview notes --root {rel(root)}'} <note id> --reply \"...\" --by \"{agent['name']}\"` (add `--done` when it is dealt with).")
        box = root / "mail" / agent["id"]
        box.mkdir(parents=True, exist_ok=True)
        f = box / f"{time.strftime('%Y%m%d-%H%M%S')}_notes_{ns[0]['id']}.md"
        f.write_text(f"# Note{s} on the model: {', '.join(n['id'] for n in ns)}\n\nTo: {agent['name']} · sent {time.strftime('%Y-%m-%d %H:%M:%S')} from the 3-D viewer\n\n{how}\n\n{body}")
        told, why = None, ""
        if agent.get("notify"):
            first = re.sub(r"\s+", " ", ns[0]["text"])
            title = f"Note{s} from the owner on the 3-D model: {first[:90]}{'…' if len(first) > 90 else ''}" + (f" (and {len(ns) - 1} more)" if s else "")
            one = lambda n: f"{n['id']}, on {n.get('part', 'the model')}" + (f", v{n['version']}" if n.get("version") is not None else "") + ": " + re.sub(r"\s+", " ", (n["replies"][-1]["text"] if n["replies"] else n["text"]))
            rows = [one(n) for n in ns[:4]] + ([f"and {len(ns) - 4} more"] if len(ns) > 4 else [])
            room = max(60, (1300 - len(how) - 120) // len(rows))
            short = "\n".join([r if len(r) <= room else r[:room - 1] + "…" for r in rows] + [f"All of it, with pictures: {rel(f)}", how])
            try:
                r = subprocess.run([str(a).replace("{title}", title).replace("{short}", short).replace("{text}", f"{how}\n\n{body}") for a in agent["notify"]], cwd=root.parent, capture_output=True, text=True, timeout=25)
                told, why = r.returncode == 0, (r.stderr or r.stdout).strip()[-300:]
            except (OSError, subprocess.TimeoutExpired) as e:
                told, why = False, str(e)[:300]
        with self.lock:
            for i in ids:
                m = ID.match(i).group(1)
                notes = self._read(m)
                for n in notes:
                    if n["id"] == i:
                        n["sent"] = {"to": agent["name"], "time": time.strftime("%Y-%m-%d %H:%M"), "told": told}
                self._write(m, notes)
        return {"ok": True, "to": agent["name"], "mail": rel(f), "told": told, "why": "" if told else why}


def main(root: Path, id: str | None, reply: str | None, done: bool, by: str) -> None:
    N = Notes(root)
    if not id:
        for n in [n for n in N.all() if n["status"] == "open"]:
            print(N.describe(n))
        return
    if reply:
        N.change(id, "reply", reply, by)
    if done:
        N.change(id, "done")
    print(N.describe(N.get(id)) + f"- Status: {N.get(id)['status']}")

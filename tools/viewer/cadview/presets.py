"""Presets: views shipped with a model, each to make one point (MODULES.md, Preset). Writes and checks the presets file.

    from cadview.presets import write
    write("arm.presets.json", [{"id": "clamps", "n": "How the wires are held", "group": "Wiring", "say": "...",
                                "only": ["Cables/*", "Cable clamps/*"], "ghost": ["*"], "cam": {"from": [1, -1, .6], "fit": ["Cable clamps/*"]}}],
          model="arm.cvz", wiring={"runs": [...]})

    python -m cadview presets arm.cvz arm.presets.json          # what each pattern matches; warns when one matches nothing

A mistake in the file itself (no id, an unknown field, a joint past its limits) is an error; a name the model does not have
is a warning, since the same presets serve every version of a model.
"""
from __future__ import annotations

import json
import re
import warnings
from pathlib import Path

from .cvz import decode

FIELDS = {"id", "n", "group", "say", "only", "hide", "ghost", "ghostTo", "cam", "section", "pose", "explode", "motion", "pins",
          "module", "moduleState", "ortho", "result", "color", "arrows"}
CAM = {"from", "up", "fit", "zoom", "shift", "at", "span"}


def matching(patterns):
    """The same rule as src/match.js: `group/name`, * for anything, capitals ignored, ! in front takes out."""
    rules = [(p.startswith("!"), re.compile(re.escape(p.removeprefix("!")).replace(r"\*", ".*"), re.I | re.S)) for p in patterns]

    def test(*names) -> bool:
        on = False
        for no, rx in rules:
            if any(n and rx.fullmatch(n) for n in names):
                on = not no
        return on
    return test


def paths(head: dict) -> list[tuple[str, str]]:
    """Each part as its path and its path with <1>, <2> where a name repeats, as the parts list shows it."""
    full = [(f"{p['g']}/" if p.get("g") else "") + p.get("n", "") for p in head["parts"]]
    seen: dict = {}
    out = []
    for f in full:
        seen[f] = seen.get(f, 0) + 1
        out.append((f, f"{f} <{seen[f]}>" if full.count(f) > 1 else f))
    return out


def match(head: dict, patterns) -> list[int]:
    t = matching([patterns] if isinstance(patterns, str) else list(patterns))
    return [k for k, names in enumerate(paths(head)) if t(*names)]


def _vec(x, what):
    if not (isinstance(x, (list, tuple)) and len(x) == 3 and all(isinstance(v, (int, float)) for v in x)):
        raise ValueError(f"{what} must be three numbers, not {x!r}")
    if what.split()[-1] in ("cam.from", "cam.up", "section.normal") and not any(x):
        raise ValueError(f"{what} must point somewhere")


def check(presets: list, model=None) -> list[str]:
    """Errors raise; what comes back are warnings, one line each. model: the .cvz (path, bytes) or its decoded header."""
    head = model
    if model is not None and not isinstance(model, dict):
        head = decode(model if isinstance(model, bytes) else Path(model).read_bytes())["head"]
    out, ids = [], set()
    for i, p in enumerate(presets):
        who = f"preset {p.get('id') or i + 1!r}"
        for k in ("id", "n"):
            if not isinstance(p.get(k), str) or not p[k].strip():
                raise ValueError(f"{who}: needs `{k}`")
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", p["id"]):
            raise ValueError(f"{who}: the id goes in links: small letters, digits and - only")
        if p["id"] in ids:
            raise ValueError(f"{who}: two presets with this id")
        ids.add(p["id"])
        if set(p) - FIELDS or set(p.get("cam") or {}) - CAM:
            raise ValueError(f"{who}: unknown fields {', '.join(sorted((set(p) - FIELDS) | (set(p.get('cam') or {}) - CAM)))}")
        lists = {k: p[k] for k in ("only", "hide", "ghost") if p.get(k)}
        cam = p.get("cam") or {}
        if cam.get("fit"):
            lists["cam.fit"] = cam["fit"]
        for k, v in lists.items():
            if not isinstance(v, list) or not all(isinstance(x, str) for x in v):
                raise ValueError(f"{who}: {k} must be a list of patterns")
        for k in ("from", "up", "at"):
            if cam.get(k) is not None:
                _vec(cam[k], f"{who}: cam.{k}")
        if p.get("section"):
            _vec(p["section"].get("normal"), f"{who}: section.normal")
        if not 0 < p.get("ghostTo", 0.08) <= 1:
            raise ValueError(f"{who}: ghostTo is an opacity between 0 and 1")
        if not p.get("say"):
            out.append(f"{who}: no `say`: one line saying what to look at")
        elif len(p["say"]) > 170:
            out.append(f"{who}: `say` is {len(p['say'])} letters: one short sentence reads, a paragraph does not")
        if head is None:
            continue
        for k, v in lists.items():
            out += [f"{who}: {k}: {x!r} matches nothing" for x in v if not match(head, x.removeprefix("!"))]
        out += [f"{who}: color: {x!r} matches nothing" for x in p.get("color") or {} if not match(head, x)]
        joints = {}
        for b in head.get("bodies") or []:
            if b.get("joint"):
                joints[b["n"]] = b["joint"]
                joints.setdefault(b["joint"].get("n") or b["n"], b["joint"])
        for n, q in (p.get("pose") or {}).items():
            if n not in joints:
                out.append(f"{who}: pose: no joint {n!r}")
            elif not joints[n].get("lo", -180) <= q <= joints[n].get("hi", 180):
                raise ValueError(f"{who}: pose: {n!r} at {q:g} is past its limits, {joints[n].get('lo', -180):g} to {joints[n].get('hi', 180):g}")
        for a in p.get("arrows") or []:
            if len(a.get("path") or []) < 2:
                raise ValueError(f"{who}: an arrow needs a `path` of two points or more")
            for q in a["path"]:
                _vec(q, f"{who}: arrow path")
            if a.get("on") and a["on"] not in [b["n"] for b in head.get("bodies") or []]:
                out.append(f"{who}: arrow on {a['on']!r}: no such body")
        if p.get("motion") and p["motion"] not in [m["n"] for m in head.get("motions") or []]:
            out.append(f"{who}: no motion {p['motion']!r} in the file")
        for x in p.get("pins") or []:
            if not x.get("t") or not (x.get("at") or x.get("on")):
                raise ValueError(f"{who}: a pin needs its words `t`, and `at` (a point) or `on` (a part)")
            if x.get("on") and not match(head, x["on"]):
                out.append(f"{who}: pin {x['t']!r}: {x['on']!r} matches nothing")
        if lists.get("only") and not match(head, lists["only"]):
            raise ValueError(f"{who}: `only` matches no part at all: the view would be empty")
    return out


def check_mechanisms(mechs: list, head=None) -> list[str]:
    """`mechanisms` ("How it works", MODULES.md): errors raise, patterns that match nothing come back as warnings."""
    out, ids = [], set()
    for m in mechs or []:
        who = f"mechanism {m.get('id') or m.get('n')!r}"
        if not m.get("id") or not m.get("n") or m["id"] in ids:
            raise ValueError(f"{who}: needs `n` and an `id` of its own")
        ids.add(m["id"])
        if not m.get("steps"):
            raise ValueError(f"{who}: needs `steps`")
        for i, s in enumerate(m["steps"], 1):
            if not s.get("say") or not s.get("parts"):
                raise ValueError(f"{who}: step {i} needs `say` and `parts`")
            for k in ("move", "press"):
                v = s.get(k)
                if v is None:
                    continue
                if not (v.get("by") or v.get("turn")):
                    raise ValueError(f"{who}: step {i}: {k} needs `by` (mm) or `turn`")
                if v.get("by"):
                    _vec(v["by"], f"{who}: step {i}: {k}.by")
                if v.get("turn") and (len(v["turn"]) != 4 or len(v.get("about") or []) != 3):
                    raise ValueError(f"{who}: step {i}: a turn is [x, y, z, degrees] with `about`, a point on its axis")
        if head is not None:
            pats = [x for s in m["steps"] for x in ([s["parts"]] if isinstance(s["parts"], str) else s["parts"])] + list(m.get("with") or []) + list(m.get("glass") or []) + list(m.get("colors") or {})
            out += [f"{who}: {x!r} matches nothing" for x in pats if not match(head, x)]
    return out


def write(path, presets: list, model=None, **more) -> list[str]:
    """Check, warn and write. more: settings of modules that travel with the presets, such as wiring={...}."""
    head = model if model is None or isinstance(model, dict) else decode(model if isinstance(model, bytes) else Path(model).read_bytes())["head"]
    found = check(presets, head) + check_mechanisms(more.get("mechanisms"), head)
    for w in found:
        warnings.warn("cadview: " + w, stacklevel=2)
    Path(path).write_text(json.dumps({**more, "presets": presets} if more else presets, indent=1, ensure_ascii=False) + "\n")
    return found


def main(model: Path, file: Path) -> int:
    j = json.loads(file.read_text())
    presets = j if isinstance(j, list) else j.get("presets", [])
    head = decode(model.read_bytes())["head"]
    found = check(presets, head)
    for p in presets:
        n = lambda k: len(match(head, p[k])) if p.get(k) else 0
        print(f"  {p['id']:<28} {p.get('group', ''):<14} " + ", ".join(f"{k} {n(k)}" for k in ("only", "ghost", "hide") if p.get(k)))
    for r in (j.get("wiring") or {}).get("runs", []) if isinstance(j, dict) else []:
        found += [f"wiring run {r['n']!r}: {x!r} matches nothing" for x in r["parts"] if not match(head, x)]
    found += check_mechanisms(j.get("mechanisms") if isinstance(j, dict) else None, head)
    for w in found:
        print("  ! " + w)
    print(f"cadview: {len(presets)} presets on {len(head['parts'])} parts, {len(found)} warnings")
    return 1 if found else 0

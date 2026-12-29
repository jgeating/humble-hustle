#!/usr/bin/env python3
"""Read the text on every saved photo and list the ones that name another model of the same maker.

    python3 common/tools/photo_names.py --lib actuators        (macOS: uses the system text reader, about 5 min for 3,000 photos)

Compares the printed text and the picture's file name with the record's own model name and with the maker's other
models. A hit is a question, not a verdict: look at the picture, then either refuse it in <lib>/image_rejects.txt
("<record id> <url>" for one record, "<url>" for all) or, for a close sibling, name the model it shows in
<lib>/photo_notes.json ("<record id> <file>": "<model>"), which the caption then says.
"""
import argparse
import collections
import json
import os
import re
import subprocess
import tempfile
from urllib.parse import unquote

LIBS = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def norm(s):
    return re.sub(r"[^A-Z0-9]", "", (s or "").upper())


def tokens(name):
    """Model-like words of a name: four or more characters, two or more digits."""
    s, out = name.upper(), set()
    for w in re.findall(r"[A-Z0-9][A-Z0-9\-_./]*", s):
        n = norm(w)
        if len(n) >= 4 and len(re.findall(r"\d", n)) >= 2 and re.search("[A-Z]", n):
            out.add(n)
    n = norm(re.sub(r"\(.*?\)", "", s))
    if 4 <= len(n) <= 18 and len(re.findall(r"\d", n)) >= 2:
        out.add(n)
    return out


def read_text(folder):
    """{file: text printed on it}, by the macOS Vision reader."""
    with tempfile.TemporaryDirectory() as t:
        exe, lst = os.path.join(t, "read"), os.path.join(t, "files.txt")
        subprocess.run(["swiftc", "-O", os.path.join(os.path.dirname(__file__), "photo_text.swift"), "-o", exe], check=True)
        with open(lst, "w", encoding="utf-8") as f:
            f.write("\n".join(os.path.join(folder, x) for x in sorted(os.listdir(folder)) if x.endswith(".webp")))
        out = subprocess.run(["nice", exe, lst], capture_output=True, text=True, check=True).stdout
    return dict(ln.split("\t", 1) for ln in out.splitlines() if "\t" in ln)


def rows(path):
    d = json.load(open(path, encoding="utf-8"))
    return d if isinstance(d, list) else next(v for v in d.values() if isinstance(v, list) and v and "id" in v[0])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lib", required=True)
    a = ap.parse_args()
    d = os.path.join(LIBS, a.lib)
    recs = {r["id"]: r for r in rows(os.path.join(d, "data", a.lib + ".json"))}
    if a.lib == "actuators":        # the 1:1 records it moves to the motor page share its photos
        recs.update({r["id"]: r for r in rows(os.path.join(LIBS, "actuators", "data", "motors_compact.json"))})
    text = read_text(os.path.join(d, "photos"))
    by = collections.defaultdict(lambda: collections.defaultdict(set))
    for i, r in recs.items():
        for t in tokens(r["name"]):
            by[norm(r.get("vendor"))][t].add(i)
    notes = os.path.join(d, "photo_notes.json")
    noted = json.load(open(notes, encoding="utf-8")) if os.path.exists(notes) else {}
    n, seen = 0, set()
    for i, v in json.load(open(os.path.join(d, "data", "photos.json"), encoding="utf-8"))["by_id"].items():
        r = recs.get(i)
        for ph in v if r else []:
            b = os.path.basename(ph.get("src", ""))
            if (i, b) in seen or f"{i} {b}" in noted:
                continue
            seen.add((i, b))
            own, ven = tokens(r["name"]), by[norm(r.get("vendor"))]
            fn = unquote((ph.get("orig") or "").split("?")[0].rsplit("/", 1)[-1])
            for how, s in (("printed", norm(text.get(b))), ("file name", norm(fn))):
                hit = {t for t in ven if t in s and i not in ven[t] and not any(t in o or o in t for o in own)}
                if hit and not any(o in s for o in own):
                    n += 1
                    print(f"{i} | {r['name']} | {how}: {', '.join(sorted(hit)[:4])} | {fn[:60]} | {b}")
                    break
    print(f"{a.lib}: {len(text)} photos read, {n} name another model")


if __name__ == "__main__":
    main()

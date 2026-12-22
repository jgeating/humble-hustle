#!/usr/bin/env python3
"""Copy the HA0 arm's picture story from the private repo into this public one, as STORY.md and img/.

The story is written by the arm's project manager in geats (projects/robot-arm/hub/story.json, its hub's
Story tab). The owner released it for the public site on 2026-12-17. Run this from a checkout that has
../geats beside it, then publish with `cd site && npm run release -- pick <commit>`:

    python3 projects/robot-arm/sync_story.py

The hub's Story tab and this page are one story (owner, 2026-12-18): same words, pictures and order. The hub
story is written public-ready (the owner paraphrased, never quoted); this only drops the {J:}/{A:} colour marks,
and stops on an owner quote or a private name rather than changing any text.
"""
import json, os, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
GEATS = Path(os.environ.get('GEATS', REPO.parent / 'geats'))
HUB = 'projects/robot-arm/hub/'  # read as pushed (origin/main), never from a working tree with unfinished edits


def pushed(path):
    subprocess.run(['git', '-C', str(GEATS), 'fetch', '-q', 'origin', 'main'], check=True)
    return subprocess.run(['git', '-C', str(GEATS), 'show', f'origin/main:{HUB}{path}'], check=True, capture_output=True).stdout
PRIVATE = re.compile(r'\bA0\b|AFM|ENC0|CYC0|geats|/Users/|P620|lab\.humblehustle|100\.79\.|tailscale', re.I)

DATES_FROM = '2026-12-05'  # the public site shows no earlier date (owner, 2026-12-22): an earlier step has none, never a changed one


def text(p):
    p = re.sub(r'\{[AJ]:(.*?)\}', r'\1', p)  # who said what is already in each sentence
    if re.search(r'Josh[^.]*"', p):
        sys.exit(f'the hub story quotes the owner; paraphrase it there first (the two stories are one): {p[:120]}')
    return p


def main():
    st = json.loads(pushed('story.json'))
    chapters = st['chapters']
    last = max(c['d'] for c in chapters)
    intro = text(st['intro'])
    out = ['---', f"title: {st['title']}", '---', '',
           f"*{intro} Last step added {last}.*", '']
    img = HERE / 'img'
    img.mkdir(exist_ok=True)
    for f in img.iterdir():
        if not f.name.startswith('bo-'):  # bo-*: the Bake-off page's pictures (BAKEOFF.md), not the story's
            f.unlink()
    n = 0
    for c in chapters:
        if c.get('title'):
            n += 1
            out += [f"## {n}. {c['title']}", ''] + ([f"*{c['d']}*", ''] if c['d'] >= DATES_FROM else [])
        if c.get('img'):
            name = Path(c['img']).name
            (img / name).write_bytes(pushed(c['img']))
            cap = text(c.get('cap', ''))
            out += [f"![{cap}](./img/{name})", '', f"*{cap}*" if cap else '', '']
        out += [text(p) + '\n' for p in c.get('text', [])]
    md = '\n'.join(out).replace('\n\n\n', '\n\n')
    if PRIVATE.search(md):
        sys.exit(f'private name in the story: {PRIVATE.search(md).group(0)}')
    (HERE / 'STORY.md').write_text(md)
    print(f'{len(chapters)} steps, {n} chapters, {len(list(img.iterdir()))} pictures, last step {last}')


if __name__ == '__main__':
    main()

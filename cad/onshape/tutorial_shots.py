#!/usr/bin/env python3
"""Tutorial pictures for the Onshape tools, taken from the real add-on in a clean Chrome (no sign-in, no API calls).

    python3 cad/onshape/tutorial_shots.py          take the View sets pictures again and stamp them
    python3 cad/onshape/tutorial_shots.py --zip F  write the add-on's download (the site build does this)
    python3 cad/onshape/tutorial_shots.py --check  fail if a tool changed after its tutorial (standard library only)

It drives a public model, so it also proves the add-on still works after Onshape changes its page.
Needs playwright, Pillow and Google Chrome to take pictures.
"""
import hashlib, json, re, sys, tempfile, time, zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
IMG, STAMPS = HERE / 'img', HERE / 'tutorials.json'
MODEL = ('https://cad.onshape.com/documents/f6a2d073d76eb77e8afd2ede/w/aebe6308cb1d28aff017fe73/'
         'e/be367e4ae1222687d2f5cc6f')
# tool: its tutorial, and the files a reader's experience depends on. A new tool on the page gets a line here.
TOOLS = {
    'view-sets': ('view-sets/README.md', ['view-sets/manifest.json', 'view-sets/rows.js', 'view-sets/sets.js', 'view-sets/panel.js']),
    'crossed-roller-bearing': ('crossed-roller-bearing.md', ['../featurescript/FS_CROSSED_ROLLER_BEARING.fs']),
}


def stamp(files):
    return hashlib.sha256(b''.join((HERE / f).read_bytes() for f in files)).hexdigest()[:16]


def check():
    bad, page = [], (HERE / 'CUSTOM_FEATURES.md').read_text()
    stamps = json.loads(STAMPS.read_text()) if STAMPS.exists() else {}
    for tool, (doc, files) in TOOLS.items():
        if not (HERE / doc).exists():
            bad.append(f'{tool}: no tutorial at cad/onshape/{doc}')
            continue
        if stamps.get(tool) != stamp(files):
            bad.append(f'{tool}: the tool changed after its tutorial. Read cad/onshape/{doc} against the tool, fix it, '
                       f'retake its pictures, then: python3 cad/onshape/tutorial_shots.py --stamp {tool}')
        if f']({doc})' not in page:
            bad.append(f'{tool}: CUSTOM_FEATURES.md does not link its tutorial ({doc})')
        for pic in re.findall(r'!\[[^\]]*\]\(([^)]+)\)', (HERE / doc).read_text()):
            if not ((HERE / doc).parent / pic).exists():
                bad.append(f'{tool}: missing picture {pic}')
    listed = len(re.findall(r'^## ', page, re.M))
    if listed != len(TOOLS):
        bad.append(f'CUSTOM_FEATURES.md lists {listed} tools, tutorial_shots.py knows {len(TOOLS)}: every tool needs a tutorial')
    return bad


def write_stamp(tool):
    stamps = json.loads(STAMPS.read_text()) if STAMPS.exists() else {}
    stamps[tool] = stamp(TOOLS[tool][1])
    STAMPS.write_text(json.dumps(stamps, indent=1, sort_keys=True) + '\n')


def write_zip(out):
    out = Path(out)
    out.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in TOOLS['view-sets'][1]:  # fixed date: the same files always give the same zip
            z.writestr(zipfile.ZipInfo(f, (2026, 1, 1, 0, 0, 0)), (HERE / f).read_bytes(), zipfile.ZIP_DEFLATED)


def take():
    from PIL import Image
    from playwright.sync_api import sync_playwright
    host = '[...document.documentElement.children].find(e => e.shadowRoot).shadowRoot'
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            tempfile.mkdtemp(), channel='chrome', headless=True, viewport={'width': 1000, 'height': 700},
            ignore_default_args=['--disable-extensions'],
            args=['--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-extension-debugging'])
        pg = ctx.pages[0]
        ext = ctx.browser.new_browser_cdp_session() if ctx.browser else ctx.new_cdp_session(pg)
        ext.send('Extensions.loadUnpacked', {'path': str(HERE / 'view-sets')})
        tmp = Path(tempfile.mkdtemp())

        def shot(name, crop=None):
            pg.screenshot(path=str(tmp / 'x.png'))
            im = Image.open(tmp / 'x.png').convert('RGB')
            (im.crop(crop) if crop else im).save(IMG / f'{name}.jpg', quality=84)

        def press(keys, expect):
            pg.evaluate(f"{host}.getElementById('msg').textContent = ''")
            pg.keyboard.press(keys)
            pg.wait_for_function(f"{host}.getElementById('msg').textContent !== ''", timeout=10000)
            said = pg.evaluate(f"{host}.getElementById('msg').textContent")
            assert expect in said, f'{keys}: expected "{expect}", got "{said}"'
            time.sleep(.4)

        view = (40, 50, 1000, 700)
        pg.goto('chrome://extensions/')
        time.sleep(1)
        pg.evaluate("document.querySelector('extensions-manager').shadowRoot.querySelector('extensions-toolbar').shadowRoot.getElementById('devMode').click()")
        time.sleep(1)
        shot('view-sets-1-install', (0, 0, 1000, 420))
        pg.goto(MODEL)
        pg.wait_for_selector('.os-list-item.ns-user-feature', timeout=60000)
        time.sleep(4)
        press('Alt+Shift+Digit2', 'Saved 2')
        shot('view-sets-2-save', view)
        press('Alt+Digit1', 'only solids')
        shot('view-sets-3-hidden', view)
        press('Alt+Digit2', '2 on')
        press('Alt+Digit2', '2 off')
        press('Alt+Digit2', '2 on')
        time.sleep(2)
        pg.keyboard.press('Alt+Digit0')
        time.sleep(.5)
        pg.locator('details[data-n="3"] summary').click()
        pg.locator('input[data-n="3"][data-kind="sketch"]').check()
        pg.locator('input[data-n="3"][data-kind="plane"]').check()
        time.sleep(2.5)
        shot('view-sets-4-settings', view)
        pg.locator('button[data-do="close"]').click()
        # a renamed sketch, faked on the page only: the model is view-only and never touched
        pg.evaluate("window.t = setInterval(() => document.querySelectorAll('.os-list-item-name').forEach(e => { if (e.textContent === 'Sketch 7') e.textContent = 'Belt path' }), 5)")
        press('Alt+Digit2', 'Not found')
        shot('view-sets-5-renamed', view)
        ctx.close()
    write_stamp('view-sets')


if __name__ == '__main__':
    if '--check' in sys.argv:
        problems = check()
        print('\n'.join(problems) or 'Onshape tutorials: up to date')
        if problems:
            sys.exit(1)
        if '--zip' in sys.argv:
            write_zip(sys.argv[sys.argv.index('--zip') + 1])
    elif '--zip' in sys.argv:
        write_zip(sys.argv[-1])
    elif '--stamp' in sys.argv:
        write_stamp(sys.argv[-1])
    else:
        take()

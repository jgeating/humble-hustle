// The UI check: the viewer in real Chrome (headless, the installed one, through playwright-core), in the places it is
// used, at the sizes it is used. Run before every release of the viewer:   npm run check
//   standalone   index.html, 1280 x 800 and 2560 x 1300 (the owner's screen)
//   framed       inside two frames from another origin, under a page whose own <header> is sticky and on top
//                and whose script adds a button to the first <header> it finds (as the lab's does)
// Sketch mode is checked with the sketches server out of reach (Chrome may block a site from 127.0.0.1): it must still
// open, show every tool on top of everything, fit the picture, and keep the ink (in the browser).
//   live         --live URL: the real page (the owner's lab hub), through Cloudflare Access with a service token
//                (CF_ACCESS_CLIENT_ID / CF_ACCESS_CLIENT_SECRET, or the macOS Keychain item "humblehustle-lab-access",
//                accounts client-id and client-secret). Draws nothing there: the owner's sketches folder stays his.
//                   npm run check -- --live URL      (the hub page's address is in the private repo)
// Why: on 2026-12-18 sketch mode opened with its toolbar hidden, the picture tiny in a corner, two Reset view buttons,
// and nothing saved on the lab, while every check run from 127.0.0.1 passed. These are those cases.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { copyFileSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright-core';

const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;        // one group of checks: explain, modes, stress, turn
const LIVE = process.argv.includes('--live') ? process.argv[process.argv.indexOf('--live') + 1] : null;
function accessHeaders() {
  const kc = (a) => { try { return execFileSync('security', ['find-generic-password', '-s', 'humblehustle-lab-access', '-a', a, '-w'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
  const id = process.env.CF_ACCESS_CLIENT_ID || kc('client-id'), secret = process.env.CF_ACCESS_CLIENT_SECRET || kc('client-secret');
  if (!id || !secret) { console.error('--live needs a Cloudflare Access service token: see tools/viewer/AGENTS.md, "Checking a change".'); process.exit(2); }
  return { 'CF-Access-Client-Id': id, 'CF-Access-Client-Secret': secret };
}

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.cvz': 'application/octet-stream', '.json': 'application/json', '.png': 'image/png' };
const DEAD = 'http://127.0.0.1:9';                     // nothing listens here: the sketches server "out of reach"

// one server, two origins (127.0.0.1 and localhost), plus the framing pages
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/frame-outer.html' || u.pathname === '/frame-inner.html') {
    const inner = u.pathname === '/frame-inner.html', port = server.address().port;
    const src = inner ? `http://127.0.0.1:${port}/index.html?src=examples/joint.cvz&ui=full&sketchpad=${DEAD}` : `http://localhost:${port}/frame-inner.html`;
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(`<!doctype html><html><head><style>html,body{margin:0;height:100%}header{position:sticky;top:0;z-index:999999;background:#222;color:#fff;height:44px}
      iframe{display:block;width:100%;height:calc(100% - 44px);border:0}</style></head><body><header><b>${inner ? 'hub' : 'lab'}</b></header>
      <iframe allow="local-network-access; clipboard-write" src="${src}"></iframe>
      <script>document.addEventListener('DOMContentLoaded',()=>{const h=document.querySelector('header');const b=document.createElement('button');b.className='hb-reset';b.textContent='Reset view';h.append(b)})</script></body></html>`);
  }
  if (u.pathname === '/groups.json') {                // seven groups, long names, several versions
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ models: ['Now', 'Round 2', 'Round 1', 'Shoulder studies', 'Dec 17 contests', 'First arms', 'Stress'].map((title, i) => ({ id: 'g' + i, title, versions: [1, 2].map((v) => ({ v, file: 'examples/joint.cvz?v=' + v, name: i % 2 ? 'Opus' : 'Current: new clamps, steel stop blocks' })).slice(i === 6 ? 1 : 0) })) }));
  }
  if (u.pathname === '/history.json') {               // one design's rounds: its history
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ models: ['Now', 'Round 2', 'Round 1'].map((title, i) => ({ id: 'h' + i, of: 'The arm', title, versions: [1, 2].map((v) => ({ v, file: 'examples/joint.cvz', name: 'Take ' + v })) })) }));
  }
  if (u.pathname === '/plans.json') {                // the hub twice, each its own way up; a beam with little recorded; a part that is not in the model
    res.writeHead(200, { 'Content-Type': 'application/json' }); const hub = (b, up, f) => ({ parts: `Structure/${b}/${b}: hub`, n: 'Hub', qty: 1, material: '6061', finished: f, status: 'not ready', stops: 'A cutter.', setups: [{ n: 'Setup 1: face up', up, hold: 'soft jaws', ops: [{ n: 'Bore', tool: 'boring bar' }] }, { n: 'Setup 2: other face', up: up.map((x) => -x) }], missing: ['tolerances'] });
    return res.end(JSON.stringify([hub('Upper arm', [0, 0, 1], '76 x 76 x 8 mm'), hub('Forearm', [0, 1, 0], '76 x 8.1 x 76 mm'), { parts: 'Structure/Forearm/Forearm: beam', n: 'Beam' }, { parts: 'Nothing/*', n: 'Ghost' }]));
  }
  if (u.pathname === '/issues.json') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ issues: [{ id: 'two', n: 'Second', say: 'Less bad.', rank: 2, kind: 'risk', spot: { at: [170, 0, 150], on: 'Upper arm', parts: ['Structure/Upper arm/Upper arm: tube'] } }, { id: 'one', n: 'The plate breaks', say: 'Past its limit.', rank: 1, kind: 'blocks', img: 'examples/record-demo.a.png', closes: 'A thicker plate.', go: { mode: 'structures', state: { part: 'plate', whole: 'push' } } }, { id: 'bad', n: 'Third', say: 'x', rank: 3, img: 'javascript:alert(1)' }] }));
  }
  if (u.pathname === '/tour.json') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ models: [{ id: 'arm', title: 'Arm', versions: [{ v: 1, file: 'examples/arm-demo.cvz', modes: [{ id: 'team', n: 'Overview', file: 'examples/record-demo.brief.json', with: 'morphology', issues: 'issues.json' }, { id: 'make', n: 'Making', file: 'examples/record-demo.brief.json', with: 'making', plans: 'plans.json' }, 'morphology', 'structures'], studies: { structures: 'examples/arm-demo.stress.cvs' }, start: 'morphology', morphology: { say: 'An arm.', tour: { move: 0.6, hold: 0.1, poses: [{}, { pose: { Forearm: 60 } }, { pose: { 'Upper arm': 40, Forearm: -30 } }] } } }] }] }));
  }
  if (u.pathname === '/arm-versions.json' || u.pathname === '/stress-wires.json') {      // the arm with studies and without; a stress result on parts called wires
    res.writeHead(200, { 'Content-Type': 'application/json' }); const f = 'examples/arm-demo', studies = { structures: f + '.structures.cvs', thermals: f + '.thermals.cvs' };
    return res.end(JSON.stringify({ models: [u.pathname === '/stress-wires.json' ? { id: 's', title: 'Stress', wiring: { wires: ['*'] }, versions: [{ v: 1, file: 'beam.cvz' }] } : { id: 'arm', title: 'Arm', presets: f + '.presets.json', versions: [{ v: 1, file: f + '.cvz?v=1', studies }, { v: 2, file: f + '.cvz?v=2' }] }] }));
  }
  if (u.pathname === '/two-arms.json') {              // the same arm under two tabs: the second has no studies
    res.writeHead(200, { 'Content-Type': 'application/json' }); const f = 'examples/arm-demo', versions = [{ v: 1, file: f + '.cvz' }];
    return res.end(JSON.stringify({ models: [{ id: 'new', title: 'New', versions, studies: { structures: f + '.structures.cvs' } }, { id: 'old', title: 'Old', versions }] }));
  }
  if (u.pathname === '/split.json') {                 // one design split over two entries ("of"), and another design
    res.writeHead(200, { 'Content-Type': 'application/json' }); const f = (v) => [{ v, file: 'examples/joint.cvz?v=' + v }];
    return res.end(JSON.stringify({ models: [{ id: 'arm', title: 'Now', of: 'The arm', versions: f(2) }, { id: 'old', title: 'Earlier', of: 'The arm', versions: f(1) }, { id: 'other', title: 'Other', versions: f(3) }] }));
  }
  if (u.pathname === '/moving.json') {                // two models with the same motion, and one without any joints
    res.writeHead(200, { 'Content-Type': 'application/json' }); const f = (n) => [{ v: 1, file: 'examples/joint.cvz?m=' + n }];
    return res.end(JSON.stringify({ models: [{ id: 'a', title: 'First', versions: f(1) }, { id: 'b', title: 'Second', versions: f(2) }, { id: 'c', title: 'Still', versions: [{ v: 1, file: 'black.cvz' }] }] }));
  }
  if (u.pathname === '/made/' || u.pathname.startsWith('/made/')) {          // the ready-made page, as `python -m cadview page` writes it
    const f = u.pathname.slice(6) || 'index.html', body = f === 'index.html' ? (await readFile(join(ROOT, 'examples/artifact.html'), 'utf8')).replaceAll('{{title}}', 'Two').replaceAll('{{about}}', 'x')
      : f === 'cadview.js' ? await readFile(join(ROOT, 'dist/cadview.js')) : f === 'models.json' ? JSON.stringify({ intro: 'Two joints.', models: [1, 2].map((i) => ({ id: 'm' + i, title: 'Model ' + i, about: [['Best', 'words ' + i]], versions: [{ v: 1, file: 'joint.cvz?m=' + i }] })) })
      : f === 'joint.cvz' ? await readFile(join(ROOT, 'examples/joint.cvz')) : null;
    if (body === null) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); return res.end(body);
  }
  if (u.pathname === '/two-versions.json') {          // an index with two versions (the same file under two addresses)
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ models: [{ id: 'joint', title: 'Joint', versions: [{ v: 1, file: 'examples/joint.cvz?v=1' }, { v: 2, file: 'examples/joint.cvz?v=2' }] }] }));
  }
  if (u.pathname === '/twin.cvz') u.pathname = '/examples/joint.cvz';
  if (u.pathname === '/beam.cvz') { res.writeHead(200, { 'Content-Type': 'application/octet-stream' }); return res.end(beam()); }
  if (u.pathname === '/black.cvz') { res.writeHead(200, { 'Content-Type': 'application/octet-stream' }); return res.end(beam([0, 1, 2].map((m) => ({ n: 'black ' + m, m, c: '#1a1c1f' })))); }
  if (u.pathname === '/plain-cream.cvz' || u.pathname === '/mirror-cream.cvz') {      // the same pale part, placed as it is and mirrored in x
    const x = u.pathname.startsWith('/mirror') ? [-1, 0, 0, 100, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] : undefined;
    res.writeHead(200, { 'Content-Type': 'application/octet-stream' }); return res.end(beam([{ n: 'cloth', m: 2, c: '#e3d3a8', x }])); }
  if (u.pathname === '/deep.cvz') { res.writeHead(200, { 'Content-Type': 'application/octet-stream' }); return res.end(beam(Array.from({ length: 90 }, (_, i) => ({ n: 'bolt ' + i, m: i % 3, c: '#808080', g: `Arm ${i % 3}/Wrist/Deep ${i % 5}/Set` })))); }
  if (u.pathname === '/article.html') {                // the widget in a scrolling page: the wheel is the page's until full screen
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(`<!doctype html><body style="margin:0;height:3000px"><script type="module" src="/dist/cadview.js"></script>
      <cad-view src="/examples/joint.cvz" ui="full" mode="internal" sketchpad="${DEAD}" style="display:block;height:600px"></cad-view>`);
  }
  const f = normalize(join(ROOT, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try { const b = await readFile(f); res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const PORT = server.address().port;

const fails = [];
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) fails.push(what); };
const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function viewerIn(page, framed) {
  if (!framed) return page;
  for (let t = 0; t < 120; t++) {                     // the viewer's frame, however deep: the page that runs cadview
    for (const f of page.frames()) if (await f.evaluate(() => !!window.cadview).catch(() => false)) return f;
    await page.waitForTimeout(250);
  }
  throw new Error('no viewer frame on ' + page.url());
}

async function run(name, size, url, framed, live = null) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 });
  // the token goes to the live site only: sent everywhere it breaks other hosts' CORS, the sketches server's too
  if (live) await ctx.route((u) => u.origin === new URL(url).origin, (r) => r.continue({ headers: { ...r.request().headers(), ...live.headers } }));
  const page = await ctx.newPage(), errors = [];
  if (live) {        // as if the owner said yes to Chrome's "reach devices on your network?", in this check's own profile
    const cdp = await browser.newBrowserCDPSession(), { targetInfo } = await (await ctx.newCDPSession(page)).send('Target.getTargetInfo');
    for (const perm of ['localNetworkAccess', 'localNetwork', 'loopbackNetwork'])          // the name varies across Chrome versions
      await cdp.send('Browser.grantPermissions', { permissions: [perm], origin: new URL(url).origin, browserContextId: targetInfo.browserContextId }).catch(() => {});
  }
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  const f = await viewerIn(page, framed);
  await f.waitForFunction(() => window.cadview?.viewer?.model, null, { timeout: LIVE ? 90000 : 20000 });
  const tag = `${name} ${size.width}x${size.height}:`;
  if (live) {          // a page that still serves the old bundle passes every other check; and each view of its first model must open there
    const want = createHash('sha256').update(await readFile(join(ROOT, 'dist/cadview.js'))).digest('hex').slice(0, 10);
    const got = await f.evaluate(() => [...document.scripts].map((s) => s.src || s.textContent).join(' ').match(/cadview\.js\?v=([0-9a-f]+)/)?.[1]);
    check(got === want, `${tag} runs this build (${got}, here ${want})`);
    for (const m of await f.evaluate(() => window.cadview.modules.available().map((m) => m.id))) {
      const opened = await f.evaluate(async (m) => { await window.cadview.modules.open(m); return window.cadview.modules.current; }, m); await page.waitForTimeout(400);
      const said = await f.evaluate(() => document.querySelector('.cvm-body')?.innerText.trim().length || 0); check(opened === m && said > 20, `${tag} the ${m} view opens`);
      if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `live-${size.width}-${m}.png`) });
    }
    await f.evaluate(() => window.cadview.modules.close()); await page.waitForTimeout(300);
  }

  // the top row is not a <header> (pages add their own buttons to the first one) and there is one Reset view at most
  check(await f.evaluate(() => !document.querySelector('.cv header, header.cv-head')), `${tag} viewer top row is not a <header>`);
  check(await f.evaluate(() => document.querySelectorAll('.hb-reset').length === 0), `${tag} no page-added Reset view inside the viewer`);

  // view cube: Front looks along +y
  const front = f.locator('.cv-cube-face').first().locator('.cv-cube-cell.mid');
  await front.click(); await f.waitForTimeout(450);
  const back = await f.evaluate(() => { const v = window.cadview.viewer, z = new v.THREE.Vector3(0, 0, 1).applyQuaternion(v.cam.q); return z.toArray(); });
  check(Math.abs(back[1] + 1) < 0.02, `${tag} view cube Front looks from -y (back = ${back.map((x) => x.toFixed(2))})`);

  // hide a part, undo brings it back
  const n0 = await f.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length);
  if (await f.locator('.cv-side.closed').count()) await f.getByRole('button', { name: 'Parts', exact: true }).click();
  await f.locator('.cv-tree .row .vis').nth(1).click();
  const n1 = await f.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length);
  await f.locator('.cv-sidehead [data-key="Ctrl+Z"]').click();
  const n2 = await f.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length);
  check(n1 < n0 && n2 === n0, `${tag} hide then undo (${n0} → ${n1} → ${n2} shown)`);

  // sketch mode with the sketches server out of reach
  await f.evaluate(() => window.cadview.sketchMode());
  await f.waitForFunction(() => window.cadview.sketch, null, { timeout: 20000 });
  await f.evaluate(() => window.cadview.sketch.ready); await f.waitForTimeout(400);      // loaded, and the slide-in done
  const sk = await f.evaluate(() => {
    const s = window.cadview.sketch, bar = document.querySelector('.cv-sk-bar').getBoundingClientRect(), board = document.querySelector('.cv-sk-board').getBoundingClientRect();
    const stage = document.querySelector('.cv-sk-stage').getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const tools = [...document.querySelectorAll('.cv-sk-bar button')].filter((b) => !b.hidden && b.offsetParent);
    const offscreen = tools.filter((b) => { const r = b.getBoundingClientRect(); return !r.width || r.right > W + 1 || r.bottom > H + 1 || r.top < -1; }).map((b) => b.textContent || b.dataset.tip);
    const covered = tools.filter((b) => { const r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !b.contains(hit); }).map((b) => b.textContent || b.dataset.tip);
    return { store: s.state.store, top: s.checkOnTop(), nTools: tools.length, offscreen, covered, fill: Math.max(stage.width / board.width, stage.height / board.height), barTop: bar.top, chip: !document.querySelector('.cv-sk-local').hidden };
  });
  if (live) check(sk.store === live.expect, `${tag} sketches go to the ${live.expect === 'server' ? 'sketches server' : 'browser'} (got ${sk.store})`);
  else check(sk.store === 'browser' && sk.chip, `${tag} sketch keeps to the browser when the server is out of reach, and says so`);
  check(sk.top && sk.covered.length === 0, `${tag} every sketch tool is on top (covered: ${sk.covered.join(', ') || 'none'})`);
  check(sk.nTools >= 20 && sk.offscreen.length === 0, `${tag} ${sk.nTools} sketch tools, all on screen (off: ${sk.offscreen.join(', ') || 'none'})`);
  check(sk.fill > 0.85, `${tag} the picture fills the board (${(sk.fill * 100).toFixed(0)} %)`);

  if (live) {
    const v = await f.evaluate(() => window.cadview.sketch.state.meta.view);
    await f.evaluate(() => window.cadview.sketch.close());
    if (sk.store === 'server') await fetch(`http://127.0.0.1:8779/api/drop/shots/${v}`, { method: 'POST' }).catch(() => {});   // nothing drawn: not the owner's to keep
    check(errors.length === 0, `${tag} no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`); return ctx.close();
  }
  // a stroke is kept
  const board = f.locator('.cv-sk-board'), bb = await board.boundingBox();
  await page.mouse.move(bb.x + bb.width * 0.4, bb.y + bb.height * 0.4); await page.mouse.down();     // boundingBox is in page coordinates
  await page.mouse.move(bb.x + bb.width * 0.55, bb.y + bb.height * 0.5, { steps: 12 }); await page.mouse.up();
  await f.waitForFunction(() => /^saved/.test(document.querySelector('.cv-sk-status').textContent), null, { timeout: 15000 }).catch(() => {});
  const st = await f.evaluate(() => ({ strokes: window.cadview.sketch.state.strokes, status: document.querySelector('.cv-sk-status').textContent }));
  check(st.strokes === 1 && /^saved/.test(st.status), `${tag} a stroke is drawn and kept (${st.status})`);
  await f.evaluate(() => window.cadview.sketch.close());
  check(errors.length === 0, `${tag} no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

// switching versions: the model on screen stays until the next is ready (no overlay), the view is kept, and a version
// seen before comes back from the cache at once; public mode has no sketch tools
async function versionsAndModes() {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } }), page = await ctx.newPage();
  await page.route((u) => u.pathname.endsWith('/examples/joint.cvz') && u.search === '?v=1', async (r) => { await new Promise((ok) => setTimeout(ok, 1200)); r.continue(); });     // a slow download
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=two-versions.json&ui=full&sketchpad=${DEAD}`);
  await page.waitForFunction(() => window.cadview?.viewer?.model);
  await page.evaluate(() => { const v = window.cadview.viewer; v.turn(0.7, 0.3); v.zoom(0.5); });        // opens on the newest, v2
  const q0 = await page.evaluate(() => window.cadview.viewer.getState().q.join());
  const sw = page.evaluate(() => window.cadview.show('joint', 1));
  await page.waitForTimeout(400);
  const mid = await page.evaluate(() => ({ overlay: !document.querySelector('.cv-msg').hidden, bar: !document.querySelector('.cv-loadbar').hidden, model: !!window.cadview.viewer.model }));
  await sw;
  const after = await page.evaluate(() => ({ q: window.cadview.viewer.getState().q.join(), bar: !document.querySelector('.cv-loadbar').hidden }));
  check(!mid.overlay && mid.bar && mid.model, `versions: no loading screen while the next loads, a bar instead, the model stays (overlay ${mid.overlay}, bar ${mid.bar})`);
  check(after.q === q0 && !after.bar, 'versions: the next version opens in the same view, the bar gone');
  const back = await page.evaluate(async () => { const t = performance.now(); await window.cadview.show('joint', 2); return performance.now() - t; });
  check(back < 150, `versions: back to one seen before from the cache (${back.toFixed(0)} ms)`);
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&mode=public`);
  await page.waitForFunction(() => window.cadview?.viewer?.model);
  const pub = await page.evaluate(() => ({ cls: document.querySelector('.cv').classList.contains('cv-public'), sketch: [...document.querySelectorAll('.cv button')].some((b) => /^Sketch/.test(b.getAttribute('aria-label') || b.textContent) && b.offsetParent) }));
  check(pub.cls && !pub.sketch, 'public mode: no sketch tools');
  const keys = await page.evaluate(() => [...document.querySelectorAll('.cv-keys kbd')].map((k) => k.textContent));
  check(keys.length > 20 && !keys.includes('Shift+S') && !keys.includes('Enter'), 'public mode: no sketch keys in the shortcut list');
  await page.getByRole('button', { name: /^Display/ }).click();
  for (const x of [0, 1]) {
    const cut = await page.evaluate((x) => { window.cadview.viewer.setExplode(x); const o = document.querySelector('.cv-sl output'), r = document.createRange(); r.selectNodeContents(o); const t = r.getBoundingClientRect(), p = o.closest('.cv-pop'), b = p.getBoundingClientRect(); return { t: o.textContent, right: Math.round(t.right), edge: Math.round(b.left + p.clientLeft + p.clientWidth), over: p.scrollWidth - p.clientWidth }; }, x);
    check(cut.right <= cut.edge && cut.over <= 0, `Display menu: Explode ${cut.t} fits (${cut.right} of ${cut.edge}, overflow ${cut.over})`);
  }
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT.replace('.png', '-menu.png') });
  await ctx.close();
}

// upside down, double middle-click and ghosting, in an article (<cad-view>, as the public pages use it) and on the page
async function threeDX(tag, url) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.waitForFunction(() => (window.V = (document.querySelector('cad-view')?.app || window.cadview)?.viewer)?.model);
  const flip = page.locator('.cv-flip'), S = () => page.evaluate(() => ({ on: V.items.map((i) => +!!i.on).join(''), drawn: V.items.map((i) => +i.holder.visible).join(''), cam: [...V.cam.q.toArray(), V.cam.dist, ...V.cam.target.toArray()].map((x) => x.toFixed(3)).join(), under: V.under, vg: V.ghosts.length, vgk: V.ghosts.join() }));
  const inv = (x) => [...x].map((c) => 1 - c).join('');
  await flip.click(); let s = await S();
  check(!s.under && /Nothing is hidden/.test(await page.locator('.cv-banner').textContent()), `${tag} upside down: with nothing hidden it says so and stays`);
  // hide two parts with Y, turn over: only those two, same camera; back: as before
  await page.evaluate(() => { V.setSelection([0, 1].map((k) => ({ k, kind: 'part' }))); V.canvas.focus(); }); await page.keyboard.press('y');
  const up = await S(); await flip.click(); const un = await S();
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT.replace('.png', '-under.png') });
  check(up.on.startsWith('00') && un.under && un.on === up.on && un.drawn === inv(up.on) && un.cam === up.cam, `${tag} upside down: exactly the hidden parts, camera and states unchanged`);
  check(await flip.getAttribute('aria-pressed') === 'true' && await page.locator('.cv-underbar').isVisible(), `${tag} upside down: button lit, a line says so`);
  await flip.click(); s = await S(); check(s.on === up.on && s.drawn === up.on && !s.under, `${tag} upside down: back, everything as it was`);
  // Y there shows a part again; undo takes that back; the last one turns the view back by itself
  await flip.click(); const y = async (k) => { await page.evaluate((k) => { V.setSelection([{ k, kind: 'part' }]); V.canvas.focus(); }, k); await page.keyboard.press('y'); };
  await y(0); s = await S(); check(s.under && s.on.startsWith('10') && s.drawn[0] === '0', `${tag} upside down: Y shows a hidden part again`);
  await page.keyboard.press('Control+z'); s = await S(); check(s.under && s.on === up.on, `${tag} upside down: undo takes it back`);
  await y(0); await y(1); s = await S(); check(!s.under && !s.on.includes('0') && s.drawn === s.on, `${tag} upside down: turns back when nothing is hidden`);

  // double middle-click fits; one click and a middle-drag do not
  const c = await page.locator('.cv-view canvas').boundingBox(), P = [c.x + c.width / 2, c.y + c.height / 2], X = [c.x + 60, c.y + c.height - 90];
  await page.evaluate(() => V.fit()); const fit = (await S()).cam;
  for (const [w, q] of [['a part', P], ['empty space', X]]) {
    await page.evaluate(() => V.zoom(0.6)); const z = (await S()).cam;
    await page.mouse.move(...q); await page.mouse.click(...q, { button: 'middle' }); const one = (await S()).cam;
    await page.mouse.click(...q, { button: 'middle' }); check(one === z && (await S()).cam === fit, `${tag} double middle-click on ${w} zooms to fit, one click does nothing`); await page.waitForTimeout(500);
  }
  await page.mouse.move(...P); await page.mouse.down({ button: 'middle' }); await page.mouse.move(P[0] + 80, P[1] + 30, { steps: 5 }); await page.mouse.up({ button: 'middle' });
  check((await S()).cam !== fit, `${tag} middle-drag still pans`); await page.evaluate(() => V.fit());

  // Alt-drag spins about the page axis; two fingers pinch to zoom
  const cam = () => page.evaluate(() => ({ q: V.cam.q.toArray(), d: V.cam.dist })), r0 = await cam();
  await page.mouse.move(P[0] + 150, P[1]); await page.keyboard.down('Alt'); await page.mouse.down(); await page.mouse.move(P[0] + 150, P[1] + 90, { steps: 5 }); await page.mouse.up(); await page.keyboard.up('Alt');
  const r1 = await cam(); check(r1.d === r0.d && r1.q.some((x, i) => Math.abs(x - r0.q[i]) > 0.05), `${tag} Alt-drag spins the view`);
  await page.evaluate(([x, y]) => { const f = (t, id, dx) => V.canvas.dispatchEvent(new PointerEvent(t, { pointerId: id, pointerType: 'touch', clientX: x + dx, clientY: y, bubbles: true }));
    f('pointerdown', 11, -50); f('pointerdown', 12, 50); f('pointermove', 11, -100); f('pointermove', 12, 100); f('pointerup', 11, -100); f('pointerup', 12, 100); }, P);
  check((await cam()).d < r1.d * 0.7, `${tag} two fingers pinch to zoom`); await page.evaluate(() => { V.view('iso'); V.fit(); });

  // Alt + wheel: ghosts go deeper, no zoom, no change of state; wheel down brings one back; the ends
  const before = await S(), notch = async (d) => { await page.mouse.wheel(0, d); await page.waitForTimeout(220); };
  const ghost2 = async () => { await page.mouse.move(...P); await page.keyboard.down('Alt'); await notch(-100); const a = await S(); await notch(-100); return [a, await S()]; };
  let [g1, g2] = await ghost2();
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT.replace('.png', '-ghost.png') });
  check(g1.vg === 1 && g2.vg === 2 && g2.on === before.on && g2.cam === before.cam, `${tag} ghosting: a part a notch, deeper each time, no zoom, nothing hidden`);
  const behind = await page.evaluate(([x, y]) => { const r = V.pickAt(x, y); return !r || !V.ghosts.includes(r.k); }, P);
  check(behind, `${tag} ghosting: picking goes through ghosts`);
  await page.mouse.click(...P); const sel = await page.evaluate(() => V.selection.map((r) => r.k)); check(sel.every((k) => !g2.vgk.split(',').includes(String(k))), `${tag} ghosting: Alt-click selects what is behind`);
  await notch(100); check((await S()).vgk === g1.vgk, `${tag} ghosting: wheel down brings the last one back`);
  await page.keyboard.up('Alt'); check((await S()).vg === 0, `${tag} ghosting: ends when Alt is let go`);
  await ghost2(); await page.mouse.move(P[0] + 3, P[1]); await page.waitForTimeout(80); const kept = (await S()).vg; await page.mouse.move(...X); await page.waitForTimeout(80);
  check(kept === 2 && (await S()).vg === 0, `${tag} ghosting: kept over the part, ends over empty space`);
  await page.mouse.move(...P);       // a Mac mouse: one notch is a burst of small events. Sent from the page in one go: sent one by one, a busy computer spaces them out into two notches
  await page.evaluate(([x, y]) => { const c = document.elementFromPoint(x, y); for (let i = 0; i < 6; i++) c.dispatchEvent(new WheelEvent('wheel', { deltaY: -4, clientX: x, clientY: y, altKey: true, bubbles: true, cancelable: true })); }, P); await page.waitForTimeout(60);
  check((await S()).vg === 1, `${tag} ghosting: a burst of small wheel events is one step`);
  await page.keyboard.up('Alt'); s = await S(); check(s.on === before.on && s.drawn === before.drawn && s.vg === 0, `${tag} ghosting: leaves no trace`);
  check(errors.length === 0, `${tag} no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

// phones to desktops: every toolbar and corner button can be pressed over its whole width, none covers another
async function widths() {
  for (const q of ['mode=public', `sketchpad=${DEAD}`]) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } }), page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&${q}`);
    await page.waitForFunction(() => window.cadview?.viewer?.model);
    const bad = [];
    for (const w of [360, 390, 430, 600, 768, 900, 1024, 1100, 1280]) {
      await page.setViewportSize({ width: w, height: 760 }); await page.waitForTimeout(120);
      bad.push(...await page.evaluate((w) => [...document.querySelectorAll('.cv-tools button, .cv-chip button, .cv-cube-btn, .cv-flip')].filter((b) => b.offsetParent && !b.closest('.cv-pop')).filter((b) => { const r = b.getBoundingClientRect(); return [3, r.width / 2, r.width - 3].some((x) => !b.contains(document.elementFromPoint(r.left + x, r.top + r.height / 2))); }).map((b) => `${w}: ${b.textContent || b.getAttribute('aria-label')}`), w));
      if (process.env.SHOT && w === 390) await page.screenshot({ path: process.env.SHOT.replace('.png', '-phone.png') });
    }
    check(bad.length === 0, `widths 360 to 1280 (${q.split('=')[0]}): every button is clear of the others (covered: ${bad.join('; ') || 'none'})`); await ctx.close();
  }
}

// many groups: all their buttons stay whole and reachable, on a row of their own when they do not fit beside the
// version, and the toolbar, the parts list and the version pictures start below them
async function groupTabs() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } }), page = await ctx.newPage(), bad = [], rows = [];
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=groups.json&ui=full&sketchpad=${DEAD}`); await page.waitForFunction(() => window.cadview?.viewer?.model);
  await page.getByRole('button', { name: 'Parts', exact: true }).click();
  for (const w of [768, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width: w, height: 760 }); await page.waitForTimeout(150);
    const r = await page.evaluate(() => { const R = (s) => document.querySelector(s).getBoundingClientRect(), chip = R('.cv-chip'), out = [], t = [...document.querySelectorAll('.cv-tabs button')], hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      for (const b of [...t, document.querySelector('.cv-verbtn')]) { const q = b.getBoundingClientRect(), k = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (!b.contains(k) || q.left < chip.left || q.right > chip.right || q.bottom > chip.bottom || q.top < chip.top) out.push(b.textContent); }
      if (hit(chip, R('.cv-tools'))) out.push('the toolbar meets the title'); if (hit(chip, R('.cv-side')) || hit(R('.cv-tools'), R('.cv-side'))) out.push('the parts list meets the bars'); return { out, own: document.querySelector('.cv-chip').classList.contains('cv-rows') }; });
    bad.push(...r.out.map((x) => w + ': ' + x)); rows.push(r.own ? 1 : 0); if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT.replace('.png', `-groups-${w}.png`) });
  }
  for (const w of [1280, 1370, 1440, 1520, 1600, 1720]) { await page.setViewportSize({ width: w, height: 760 }); const seen = new Set(); for (const id of ['g0', 'g1', 'g6']) { await page.evaluate((id) => window.cadview.show(id), id); await page.waitForTimeout(120); seen.add(await page.evaluate(() => { const r = document.querySelector('.cv-tabs').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)].join(); })); } if (seen.size > 1) bad.push(w + ': the buttons jump: ' + [...seen].join(' / ')); }
  await page.evaluate(() => window.cadview.show('g0')); await page.setViewportSize({ width: 1280, height: 760 }); await page.waitForTimeout(150); await page.locator('.cv-verbtn').click(); await page.waitForTimeout(400);
  if (await page.evaluate(() => document.querySelector('.cv-verfly').getBoundingClientRect().top < document.querySelector('.cv-chip').getBoundingClientRect().bottom)) bad.push('the version pictures cover the groups');
  check(!bad.length && rows[2] === 1 && rows.at(-1) === 0, `groups: seven are whole and clear at 768 to 2560 px, on their own row only when needed (${rows.join('')}; ${bad.join('; ') || 'none bad'})`); await ctx.close();
}

// a mirrored part keeps its edges (2026-12-24: whole designs without any), and a pale flat part square to the light keeps
// its colour instead of turning blank white
async function mirroredAndPale() {
  const ctx = await browser.newContext({ viewport: { width: 900, height: 600 }, colorScheme: 'light' }), page = await ctx.newPage(), out = {};
  for (const n of ['plain', 'mirror']) {
    await page.goto(`http://127.0.0.1:${PORT}/index.html?src=${n}-cream.cvz&ui=none&mode=public`); await page.waitForFunction(() => window.cadview?.viewer?.model);
    out[n] = await page.evaluate(() => { const v = window.cadview.viewer, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = v.canvas.width; c.height = v.canvas.height;
      const count = (test) => { v.renderNow(); g.drawImage(v.canvas, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 0; i < d.length; i += 4) if (test(d[i], d[i + 1], d[i + 2])) k++; return k; };
      v.view('iso'); const dark = count((r, g, b) => r + g + b < 240); let white = 0; for (let i = 0; i < 49; i++) { const a = [(i % 7 - 3) / 5, -1, (Math.floor(i / 7) - 3) / 5]; v.view(a); white += count((r, g, b) => Math.min(r, g, b) > 243); } return { dark, white }; });
  }
  check(out.plain.dark > 200 && out.mirror.dark > 0.7 * out.plain.dark, `mirrored part: its edges are drawn (${out.mirror.dark} dark pixels, ${out.plain.dark} unmirrored)`);
  check(out.plain.white === 0 && out.mirror.white === 0, `pale part: never burnt out to white (${out.plain.white}, ${out.mirror.white} pixels)`); await ctx.close();
}

// motions: plays, pauses and keeps the pose, carries on in step on the next model, stops when a joint is moved by hand,
// works with a section on, leaves the undo list and the address alone, and is absent on a model without one
async function motions() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } }), page = await ctx.newPage(), bad = [];
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=moving.json&ui=full&mode=public`); await page.waitForFunction(() => window.cadview?.viewer?.model);
  const q = () => page.evaluate(() => window.cadview.viewer.joints[0]?.q), on = () => page.evaluate(() => window.cadview.motion.playing), bar = () => page.locator('.cv-play').isVisible();
  if (!(await bar())) bad.push('no play bar'); if (await on()) bad.push('plays by itself');
  await page.locator('.cv-playbtn').click(); await page.waitForTimeout(400); const a = await q(); await page.waitForTimeout(200); const b = await q();
  if (a === b || !b) bad.push('the joint does not move'); await page.waitForTimeout(500);
  const at = () => page.evaluate(() => location.hash), h1 = await at(); await page.waitForTimeout(900); if (h1 !== await at()) bad.push('the address follows the motion');
  await page.evaluate(() => window.cadview.show('b')); await page.waitForFunction(() => document.querySelector('.cv-tabs [data-id="b"]').getAttribute('aria-pressed') === 'true'); if (!(await on())) bad.push('stopped on the next model');
  await page.keyboard.press('Alt+KeyX'); await page.waitForTimeout(200); const c = await q(); await page.waitForTimeout(200); if (c === await q()) bad.push('stands still with a section on');
  await page.mouse.click(640, 600); await page.keyboard.press('Shift+Space'); const d = await q(); await page.waitForTimeout(200); if (await on() || d !== await q()) bad.push('Shift+Space does not pause it in place');
  await page.keyboard.press('Shift+Space'); await page.evaluate(() => window.cadview.viewer.setJoint(0, 10)); if (await on() || await q() !== 10) bad.push('a joint moved by hand does not stop it');
  await page.locator('.cv-playbtn').click(); await page.waitForTimeout(200); await page.getByRole('button', { name: 'Back to rest' }).click(); if (await on() || await q() !== 0) bad.push('does not go back to rest');
  for (const w of [390, 768, 1280]) { await page.setViewportSize({ width: w, height: 760 }); await page.waitForTimeout(100); const r = await page.evaluate(() => { const v = document.querySelector('.cv-view').getBoundingClientRect(), p = document.querySelector('.cv-play'), k = p.getBoundingClientRect(); return p.scrollWidth <= p.clientWidth + 1 && k.left >= v.left && k.right <= document.querySelector('.cv-flip').getBoundingClientRect().left; }); if (!r) bad.push('the bar is cut off or covered at ' + w); }
  await page.evaluate(() => window.cadview.show('c')); await page.waitForTimeout(500); if (await bar()) bad.push('a play bar on a model with no joints');
  check(!bad.length, `motions: play, pause, in step across models, with a section, by hand, back to rest (${bad.join('; ') || 'none bad'})`); await ctx.close();
}

// the ready-made page (python -m cadview page): every control, filling the window, the words of the model on screen
async function readyMadePage() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } }), page = await ctx.newPage(), bad = [];
  await page.goto(`http://127.0.0.1:${PORT}/made/`); await page.waitForFunction(() => document.querySelector('cad-view')?.app?.viewer?.model); await page.waitForTimeout(300);
  for (const n of ['Parts', 'Section', 'Display', 'Pose', 'Measure', 'View']) if (!(await page.locator(`.cv-chip button:visible, .cv-tools button:visible`).evaluateAll((l, n) => l.some((b) => (b.getAttribute('aria-label') || b.textContent).startsWith(n)), n))) bad.push('no ' + n);
  if (!(await page.locator('.cv-playbtn').isVisible())) bad.push('no play button'); if (await page.locator('.cv-tabs button:visible').count() !== 2) bad.push('no model buttons');
  const h = await page.evaluate(() => document.querySelector('cad-view').getBoundingClientRect().height); if (h < 650) bad.push(`only ${h} px tall`);
  await page.locator('.cv-tabs button').nth(1).click(); await page.waitForTimeout(500); const w = await page.locator('#words').textContent(); if (!/Two joints/.test(w) || !/words 2/.test(w)) bad.push('the words do not follow the model');
  check(!bad.length, `ready-made page: the whole interface and the words (${bad.join('; ') || 'none bad'})`); await ctx.close();
}

// menus: each one, open, lies inside the view and over the view cube, nothing in it is cut off sideways, and every
// control in it can be scrolled to and clicked (2026-12-22: View ran past the bottom, Pose past the right, the cube lay
// over Section's Z). The sample has no joints, so Pose is given seven.
async function menus() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } }), page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&mode=public`);
  await page.waitForFunction(() => window.cadview?.viewer?.model);
  await page.evaluate(() => {
    const V = window.cadview.viewer, j = Array.from({ length: 7 }, (_, i) => ({ n: 'joint ' + (i + 1), body: 'b' + i, type: 'turn', lo: -170, hi: 170, q: 0 }));
    Object.defineProperty(V, 'joints', { value: j, configurable: true });
    document.querySelector('.cv-mb[aria-label="Pose"]').parentNode.hidden = false;
  });
  const bad = []; let seen = 0;
  for (const [w, h] of [[360, 640], [390, 760], [390, 420], [600, 500], [768, 760], [1024, 460], [1280, 760]]) {
    await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(120);
    for (const name of ['View', 'Section', 'Display', 'Pose', 'More']) {
      await page.locator(`.cv-mb[aria-label="${name}"]`).click(); await page.waitForTimeout(60);
      const r = await page.evaluate(() => {
        const p = [...document.querySelectorAll('.cv-menu > .cv-pop')].find((x) => !x.hidden), out = []; if (!p) return { out: ['did not open'], n: 0 };
        const a = p.getBoundingClientRect(), q = document.querySelector('.cv-view').getBoundingClientRect();
        if (a.left < q.left || a.right > q.right || a.top < q.top || a.bottom > q.bottom) out.push('outside the view');
        if (p.scrollWidth > p.clientWidth + 1) out.push('cut off sideways');
        const all = [...p.querySelectorAll('button, input')].filter((x) => x.offsetParent);
        for (const c of all) { c.scrollIntoView({ block: 'nearest' }); const k = c.getBoundingClientRect(), t = document.elementFromPoint(k.left + k.width / 2, k.top + k.height / 2); if (!c.contains(t)) out.push('covered: ' + (c.textContent || c.getAttribute('aria-label'))); }
        p.scrollTop = 0; return { out, n: all.length };
      });
      seen += r.n; bad.push(...r.out.map((x) => `${w}x${h} ${name}: ${x}`));
      if (process.env.SHOT && ((w === 390 && name !== 'Display') || (w === 1024 && name === 'View'))) await page.screenshot({ path: process.env.SHOT.replace('.png', `-menu-${w}x${h}-${name}.png`) });
      await page.keyboard.press('Escape');
    }
  }
  check(bad.length === 0 && seen > 200, `menus 360 to 1280 px wide: inside the view, over the cube, every control reachable (${seen} controls; ${bad.join('; ') || 'none bad'})`);
  await ctx.close();
}

// the layout (2026-12-23): the model has the whole page, the parts list opens on request and is remembered, menus open
// on hover, stay while used and close on leaving. Saved views: kept across a reload, put everything back, can be removed
// and brought back; making the little pictures leaves the view, the address and the undo list alone.
async function layoutAndViews() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message));
  const url = `http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&mode=public`, ready = () => page.waitForFunction(() => window.cadview?.viewer?.model);
  await page.goto(url); await ready();
  const B = (n) => page.locator(`.cv-mb[aria-label="${n}"]`), open = (n) => B(n).evaluate((b) => !b.nextElementSibling.hidden), st = () => page.evaluate(() => JSON.stringify(window.cadview.viewer.getState()));
  check(await page.evaluate(() => { const c = document.querySelector('.cv-view').getBoundingClientRect(); return c.width === innerWidth && c.height === innerHeight && document.querySelector('.cv-side').classList.contains('closed'); }), 'layout: the view fills the page, the parts list starts closed');
  const s0 = await st();
  await B('View').hover(); await page.waitForTimeout(400); check(await open('View'), 'layout: a menu opens when the mouse rests on it');
  check(await st() === s0 && await page.locator('.cv-sidehead [data-key="Ctrl+Z"]').isDisabled(), 'saved views: drawing the pictures changes nothing (view, undo)');
  await page.mouse.move(400, 600); await page.waitForTimeout(500); check(!await open('View'), 'layout: it closes when the mouse leaves');
  await B('Section').click(); await page.mouse.move(400, 600); await page.waitForTimeout(500); check(await open('Section'), 'layout: a click keeps it open'); await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Parts', exact: true }).click();
  const n = await page.evaluate(() => { const v = window.cadview.viewer; v.view('left'); v.section({ axis: 'x' }); v.setExplode(0.3); v.show(v.items[2].p.n, false); return v.items.filter((i) => i.on).length; }), want = await st();
  await B('View').click(); await page.getByRole('button', { name: /Save this view/ }).click(); await page.keyboard.type('My look'); await page.keyboard.press('Enter');
  await page.goto('about:blank'); await page.goto(url); await ready();
  check(await page.evaluate(() => document.querySelector('.cv-side').classList.contains('closed')), 'layout: the parts list is closed whenever a page opens, though it was open before the reload'); await page.getByRole('button', { name: 'Parts', exact: true }).click();
  await B('View').click(); await page.getByRole('button', { name: 'My look', exact: true }).click(); const got = await st();
  check(got === want, `saved views: camera, section, explode and hidden parts come back after a reload (${n} parts shown)`); if (got !== want) console.log(want, got);
  for (const name of ['Cut in half', 'Pulled apart']) { await B('View').click(); await page.getByRole('button', { name, exact: true }).click(); }
  const e = await page.evaluate(() => { const s = window.cadview.viewer.getState(); return [s.x, s.s, s.hide.length]; }); check(e[0] === 0.6 && e[1] === null && e[2] === 0, `saved views: Pulled apart starts from everything shown (${JSON.stringify(e)})`);
  await B('View').click(); await page.locator('.cv-sv', { hasText: 'My look' }).hover(); await page.getByRole('button', { name: 'Remove My look' }).click();
  const gone = await page.locator('.cv-sv', { hasText: 'My look' }).count(); await page.locator('.cv-banner button').click(); await page.waitForTimeout(100);
  if (!await open('View')) await B('View').click();
  check(gone === 0 && await page.locator('.cv-sv', { hasText: 'My look' }).count() === 1, 'saved views: removed, and Undo brings it back');
  // a search opens groups inside closed groups (2026-12-23: it threw where the group above had not been drawn)
  await page.goto(url.replace('examples/joint.cvz', 'deep.cvz')); await ready(); await page.getByRole('button', { name: 'Parts', exact: true }).click(); await page.locator('.cv-find').fill('bolt 77'); await page.waitForTimeout(200);
  const found = await page.evaluate(() => [...document.querySelectorAll('.cv-tree .nm:not(.grp)')].filter((e) => e.offsetParent).map((e) => e.textContent)); const rows = () => page.evaluate(() => [...document.querySelectorAll('.cv-tree .nm:not(.grp)')].filter((e) => e.offsetParent).map((e) => e.textContent).join()); await page.locator('.cv-find').fill('77 BOLT'); const turned = await rows(); await page.locator('.cv-find').fill('nothing like it'); const none = await page.locator('.cv-nohit').innerText();
  await page.locator('.cv-find').fill('bolt'); const word = await page.locator('.cv-sidehead button').filter({ hasText: /^(Expand|Collapse)$/ }).innerText(); check(turned === 'bolt 77' && /No part matches/.test(none) && !await page.locator('.cv-nohit').isVisible() && word === 'Collapse', `parts list: words in any order, a line when nothing matches, the button says what it does (${turned}; ${none}; ${word})`);
  await page.locator('.cv-find').fill('bolt 77'); const b1 = page.locator('.cv-sidehead button').filter({ hasText: /^(Expand|Collapse)$/ }), w1 = await b1.innerText(); await b1.click(); const shut = await rows(); await b1.click(); check(w1 === 'Collapse' && shut === '' && await rows() === 'bolt 77', `parts list: Expand and Collapse act on what a search shows (${w1}, ${await rows()})`);
  await page.locator('.cv-tree .row').filter({ hasText: 'bolt 77' }).last().hover(); const lap = await page.evaluate(() => { const r = [...document.querySelectorAll('.cv-tree .row')].find((x) => x.offsetParent && /bolt 77/.test(x.textContent)), a = r.querySelector('.nm').getBoundingClientRect(), o = r.querySelector('.only').getBoundingClientRect(); return o.left >= a.right - 0.5; }); check(lap, 'parts list: the only button never covers a name');
  check(found.join() === 'bolt 77', `parts list: Find shows only the match, inside closed groups (${found.slice(0, 5).join(', ')}${found.length > 5 ? '…' : ''})`);
  // another file's model of the same title has its own views; light / dark goes both ways on a dark computer
  await page.goto(url.replace('examples/joint.cvz', 'twin.cvz')); await ready(); await B('View').click();
  check(await page.locator('.cv-sv', { hasText: 'My look' }).count() === 0, 'saved views: another file with the same title does not see them');
  await page.emulateMedia({ colorScheme: 'dark' }); await page.reload(); await ready(); const dark = []; await B('More').click();
  for (let i = 0; i < 3; i++) { dark.push(await page.evaluate(() => [...document.querySelectorAll('.cv-mi')].find((b) => /^Dark/.test(b.textContent)).getAttribute('aria-checked') + '/' + getComputedStyle(document.querySelector('.cv')).colorScheme)); await page.getByRole('menuitemcheckbox', { name: 'Dark' }).click(); }
  check(dark.join() === 'true/dark,false/light,true/dark', `layout: Dark switches both ways on a dark computer (${dark.join()})`);
  check(!errs.length, `layout: no page errors ${errs.join('; ')}`); await ctx.close();
}

// simulation results: a beam 100 mm long whose stress goes 0 to 600 along x (limit 500), in two load cases, the second half
// as high; a second part of another metal (limit 100) at 200 all over; and one without values. As results.py writes it.
function beam(parts = ['beam', 'soft', 'plain'].map((n, m) => ({ n, m, c: '#808080' }))) {
  const blob = [], put = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), o = blob.reduce((n, x) => n + x.length, 0); blob.push(b, Buffer.alloc((4 - b.length % 4) % 4)); return [o, b.length]; };
  const P = [], I = [], N = 20; for (let i = 0; i <= N; i++) for (const [y, z] of [[0, 0], [1, 0], [1, 1], [0, 1]]) P.push(i / N, y, z);
  for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) { const a = 4 * i + k, b = 4 * i + (k + 1) % 4; I.push(a, a + 4, b, b, a + 4, b + 4); } I.push(0, 1, 2, 0, 2, 3); const e = 4 * N; I.push(e, e + 2, e + 1, e, e + 3, e + 2);
  const u16 = (a) => Uint16Array.from(a, (x) => Math.round(x * 65535)), p = put(u16(P)), ix = put(Uint16Array.from(I)), nv = P.length / 3, x = P.filter((_, i) => i % 3 === 0);
  const val = put(u16(x)), flat = put(new Uint16Array(nv)), d = put(Int16Array.from(P, (_, i) => (i % 3 === 2 ? 32767 * P[i - 2] ** 2 : 0)));
  const mesh = (y) => ({ bb: [0, y, 0, 100, y + 10, 10], nv, nt: I.length / 3, p, i: ix, w: 2 }), c = (o) => ({ q: 'von Mises stress', u: 'MPa', lo: 0, hi: 500, limit: 500, limitName: 'yield', limits: { 1: 100 }, ...o });
  const head = Buffer.from(JSON.stringify({ format: 'cvz', version: 1, title: 'Beam', units: 'mm', meshes: [mesh(0), mesh(30), mesh(60)], parts, results: [
    c({ id: 'a', n: 'Full load', status: 'fails', verdict: 'Past yield at the tip.', amp: 10, look: [0, -1, 0.4], pins: [{ at: [100, 0, 10], t: 'tip: 600 MPa' }], reads: 'Peaks.', f: { 0: [...val, 0, 600], 1: [...flat, 200, 201] }, d: { 0: [...d, 1] } }),
    c({ id: 'b', n: 'Half load', status: 'holds', verdict: 'Holds.', f: { 0: [...val, 0, 300], 1: [...flat, 50, 51] } })] }));
  const h = Buffer.concat([head, Buffer.alloc((4 - head.length % 4) % 4, ' ')]), n = Buffer.alloc(4); n.writeUInt32LE(h.length); return Buffer.concat([Buffer.from('CVZ1'), n, h, ...blob]);
}
async function results() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (/shader|WebGL/i.test(m.text()) && m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=beam.cvz&ui=full&mode=public`); await page.waitForFunction(() => window.cadview?.viewer?.model);
  const at = (p) => page.evaluate((p) => { const V = window.cadview.viewer, [x, y] = V.toScreen(new V.THREE.Vector3(...p)), r = V.canvas.getBoundingClientRect(), gl = V.canvas.getContext('webgl2'), k = V.canvas.width / r.width, c = new Uint8Array(4);
    V.renderNow(); gl.readPixels(x * k, V.canvas.height - y * k, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, c); return { v: V.valueAt(x + r.left, y + r.top), c: [...c].slice(0, 3), x: x + r.left, y: y + r.top }; }, p);
  const text = (q) => page.locator(q).innerText(), pick = (n) => page.locator('.cv-cases').getByRole('button', { name: n }).click();
  await page.evaluate(() => window.cadview.viewer.setEdges(false));
  const lo = await at([5, 0, 5]), mid = await at([50, 0, 5]), hi = await at([95, 0, 5]), red = (c) => c[0] > 1.8 * c[1] && c[0] > 1.8 * c[2], blue = (c) => c[2] > 1.3 * c[0];
  check(Math.abs(lo.v - 30) < 2 && Math.abs(mid.v - 300) < 2 && Math.abs(hi.v - 570) < 2, `results: the value under the pointer is the file's (${[lo, mid, hi].map((q) => q.v?.toFixed(0))} for 30, 300, 570)`);
  check(blue(lo.c) && !red(mid.c) && red(hi.c), `results: low is blue, past the limit is red (${lo.c} / ${mid.c} / ${hi.c})`);
  await page.evaluate(() => window.cadview.viewer.view([0, -1, 1.2])); const soft = await at([50, 35, 10]); check(red(soft.c) && Math.abs(soft.v - 200) < 2, `results: a part of another metal goes red at its own limit (${soft.v?.toFixed(0)} against 100, ${soft.c})`);
  const plain = await at([50, 65, 10]); check(plain.v === null && !red(plain.c) && !blue(plain.c), 'results: a part without values keeps its own colour');
  await page.mouse.move(mid.x, 5); const m2 = await at([50, 0, 10]); await page.mouse.move(m2.x, m2.y + 4); await page.waitForTimeout(900); check(/^(29|30)\d MPa von Mises stress, (59|60) % of its limit/.test(await text('.cv-tip')), `results: the hover tip gives the value (${await text('.cv-tip')})`);
  check(/^Fails/.test(await text('.cv-verdict')) && /Simulated, not tested/.test(await text('.cv-verdict')) && !/false|undefined|null/.test(await text('.cv-scale') + await text('.cv-res')) && /tip: 600 MPa/.test(await text('.cv-pins')), 'results: verdict, scale and labels are shown');
  const y0 = (await at([100, 0, 10])).v; await page.locator('.cv-bend input').click(); const bent = await page.evaluate(() => window.cadview.viewer.state.bend); await page.locator('.cv-bend input').click(); check(bent && y0 !== undefined, 'results: the bending switches on and off');
  await pick('Half load'); const half = await at([95, 0, 10]); check(Math.abs(half.v - 285) < 4 && /^Holds/.test(await text('.cv-verdict')) && !await page.locator('.cv-bend').count(), `results: another load case, its own values and verdict (${half.v?.toFixed(0)} for 285)`);
  await pick('No colours'); const off = await at([95, 0, 10]); check(off.v === null && !await page.locator('.cv-scale').isVisible() && !await page.locator('.cv-verdict').count(), 'results: No colours shows the plain parts');
  const s = await page.evaluate(() => { const V = window.cadview.viewer; V.setResult(1); const st = V.getState(); V.setResult(-1); V.setState(st); return V.state.result; }); check(s === 1, 'results: the load case is part of the view (links, saved views)');
  await page.getByRole('button', { name: 'Parts', exact: true }).click(); await pick('Full load'); await page.waitForTimeout(200);
  const over = await page.evaluate(() => { const b = (q) => document.querySelector(q).getBoundingClientRect(); return b('.cv-side').top >= b('.cv-verdict').bottom && b('.cv-res').right <= b('.cv-tools').left; }); check(over, 'results: the parts list opens below the verdict, clear of the tools');
  check(!errs.length, `results: no page or shader errors ${errs.join('; ')}`); await ctx.close();
}

// notes on the model, with a stand-in for the sketches server that can be switched off
async function notes() {
  const kept = [], sent = []; let up = true, posts = 0;
  const pad = http.createServer((req, res) => {
    const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Private-Network': 'true', 'Content-Type': 'application/json' }, u = new URL(req.url, 'http://x');
    if (!up) return req.socket.destroy(); if (req.method === 'OPTIONS') { res.writeHead(204, H); return res.end(); }
    let b = ''; req.on('data', (c) => { b += c; }).on('end', () => {
      const r = b ? JSON.parse(b) : {}, js = (x) => { res.writeHead(200, H); res.end(JSON.stringify(x)); };
      if (u.pathname === '/api/agents') return js([{ id: 'cad', name: 'CAD', default: true }]);
      if (u.pathname === '/api/notes' && req.method === 'GET') return js(kept.filter((n) => n.model === u.searchParams.get('model') && !n.deleted));
      if (u.pathname === '/api/notes') { posts++; const n = { ...r, k: kept.length + 1, id: 'm-' + (kept.length + 1), status: 'open', sent: null, replies: [], time: '2026-12-24 10:00', picture: !!r.picture, _jpg: (r.picture || '').length }; kept.push(n); return js(n); }
      if (u.pathname === '/api/notes/send') { sent.push(r); for (const n of kept) if (r.ids.includes(n.id)) n.sent = { to: 'CAD', time: '2026-12-24 10:01', told: true }; return js({ ok: true, to: 'CAD', told: true }); }
      if (u.pathname === '/api/notes/change') { const n = kept.find((x) => x.id === r.id); if (r.do === 'reply') n.replies.push({ by: 'owner', time: '10:02', text: r.text }); else if (r.do === 'delete' || r.do === 'restore') n.deleted = r.do === 'delete'; else n.status = r.do === 'done' ? 'done' : 'open'; return js(n); }
      js([]);
    });
  }); await new Promise((r) => pad.listen(0, '127.0.0.1', r));
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message));
  const url = `http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&sketchpad=http://127.0.0.1:${pad.address().port}`, ready = async () => { await page.waitForFunction(() => window.cadview?.viewer?.model); await page.waitForTimeout(500); };
  await page.goto(url); await ready();
  const spot = (dx = 0) => page.evaluate((dx) => { const V = window.cadview.viewer, r = V.canvas.getBoundingClientRect(); for (let i = 0; i < 900; i++) { const x = r.left + r.width * (0.35 + dx + 0.1 * ((i * 0.618) % 1)), y = r.top + r.height * (0.45 + 0.3 * ((i * 0.37) % 1)), h = V.hitAt(x, y); if (h && h.it.p.a >= 1) return [x, y, h.it.p.n]; } }, dx);
  const pin = () => page.evaluate(() => { const r = document.querySelector('.cv-notepin').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }), near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const p1 = await spot(); await page.mouse.click(p1[0], p1[1], { button: 'right' }); await page.getByRole('menuitem', { name: 'Write a note here' }).click();
  await page.keyboard.type('Thinner here, fyi'); await page.getByRole('button', { name: 'Send to CAD' }).click(); await page.waitForTimeout(500);
  const n = kept[0]; check(kept.length === 1 && n.text === 'Thinner here, fyi' && n.part && n.at.length === 3 && n._jpg > 5000 && sent[0]?.ids[0] === 'm-1' && !JSON.stringify(n.view).includes('undefined'), `notes: written, kept with its part, spot and picture, and sent (${n?.part}, ${n?.at})`);
  check(near(await pin(), p1) < 3, 'notes: the pin sits on the spot');
  await page.evaluate(() => { const V = window.cadview.viewer; V.view('front'); V.setExplode(0.5); }); await page.waitForTimeout(300);
  const want = await page.evaluate((n) => { const V = window.cadview.viewer, it = V.items.find((i) => i.label === n.part || i.p.n === n.part), q = V.toScreen(new V.THREE.Vector3(...n.at).applyMatrix4(it.holder.matrixWorld)), r = V.canvas.getBoundingClientRect(); return [q[0] + r.left, q[1] + r.top]; }, n); check(near(await pin(), want) < 3 && near(want, p1) > 5, 'notes: the pin follows its part when the view turns and the model is pulled apart');
  await page.getByRole('button', { name: 'Notes', exact: true }).click(); await page.getByRole('button', { name: '+ Write a note' }).click(); await page.mouse.click(30, 780); await page.waitForTimeout(150);
  await page.evaluate(() => window.cadview.viewer.setExplode(0)); await page.evaluate(() => window.cadview.viewer.view('iso')); await page.waitForTimeout(200);
  const p2 = await spot(0.12); await page.mouse.click(p2[0], p2[1]); await page.keyboard.type('Second'); await page.getByRole('button', { name: 'Send later' }).click(); await page.waitForTimeout(400);
  check(kept.length === 2 && sent.length === 1 && !kept[1].sent, 'notes: a click beside the model does not cancel; Send later keeps without sending');
  n.replies.push({ by: 'CAD', time: '10:03', text: 'It is 2 mm now.' }); await page.getByRole('button', { name: 'Notes', exact: true }).click(); await page.waitForTimeout(500);
  check(await page.locator('.cv-mb sup.fresh').count() === 1 && await page.locator('.cv-noterow.fresh').count() === 1, 'notes: an answer is marked new');
  await page.getByRole('button', { name: 'Send 1 to CAD' }).click(); await page.waitForTimeout(400); check(sent.length === 2 && sent[1].ids.join() === 'm-2', 'notes: the menu sends the ones not sent yet');
  if (!await page.locator('.cv-noterow').first().isVisible()) await page.getByRole('button', { name: 'Notes', exact: true }).click(); await page.locator('.cv-noterow').last().click(); await page.waitForTimeout(300);
  check(/It is 2 mm now/.test(await page.locator('.cv-notecard').innerText()) && !/false|null|undefined/.test(await page.locator('.cv-notecard').innerText()) && await page.locator('.cv-mb sup.fresh').count() === 0 && Math.abs(await page.evaluate(() => window.cadview.viewer.state.explode)) < 1e-9, 'notes: its card shows the answer, in the view it was written in');
  await page.locator('.cv-notecard input').fill('Good, thanks'); await page.keyboard.press('Enter'); await page.waitForTimeout(500); check(n.replies.length === 2 && sent.length === 3, 'notes: an answer back is kept and sent');
  await page.locator('.cv-notecard').getByRole('button', { name: 'Done' }).click(); await page.waitForTimeout(400); check(n.status === 'done' && await page.locator('.cv-notepin').count() === 1, 'notes: Done takes the pin away');
  // answered and marked done in one go by the agent: the pin, the count and the list keep it until the answer is read
  n.replies.push({ by: 'CAD', time: '10:09', text: 'Shipped in v5.' }); await page.getByRole('button', { name: 'Notes', exact: true }).click(); await page.waitForTimeout(500);
  check(n.status === 'done' && await page.locator('.cv-notepin.fresh').count() === 1 && await page.locator('.cv-noterow.fresh').count() === 1 && await page.locator('.cv-mb sup.fresh').innerText() === '2', 'notes: an answer on a done note stays in sight until read');
  await page.locator('.cv-noterow.fresh').click(); await page.waitForTimeout(300); const read1 = /Shipped in v5/.test(await page.locator('.cv-notecard').innerText()); await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  check(read1 && await page.locator('.cv-notepin').count() === 1, 'notes: once read and closed, it goes away');
  up = false; const p3 = await spot(); await page.mouse.click(p3[0], p3[1], { button: 'right' }); await page.getByRole('menuitem', { name: 'Write a note here' }).click(); await page.keyboard.type('Server away'); await page.locator('.cv-notecard .cv-primary').click(); await page.waitForTimeout(600);
  const held = await page.evaluate(() => JSON.parse(localStorage.getItem('cadview.notes.waiting') || '[]').length); check(held === 1 && kept.length === 2 && await page.locator('.cv-notepin').count() === 1, 'notes: with the server away the note waits in the browser, its pin shown');
  up = true; posts = 0; await page.reload(); await ready(); check(kept.length === 3 && kept[2].text === 'Server away' && posts === 1 && await page.evaluate(() => JSON.parse(localStorage.getItem('cadview.notes.waiting')).length) === 0, 'notes: it goes over once the server is back, once');
  await page.goto(url.replace('&sketchpad=', '&mode=public&x=')); await page.waitForFunction(() => window.cadview?.viewer?.model); check(await page.locator('.cv-notes, .cv-notecard, .cv-mb[aria-label="Notes"]').count() === 0, 'notes: none of it on public pages');
  check(!errs.length, `notes: no page errors ${errs.join('; ')}`); await ctx.close(); pad.close();
}

// no control ever shows the words null, undefined, false or NaN (append() writes them: three slips on 2026-12-23): every
// panel and menu, open, in both modes, with and without versions, results and notes
// 2026-12-24: near-black parts can be read on a dark page (and keep their colour on a light one and in pictures on
// white); a menu taller than its room says there is more; a section turned off gives the camera back, unless it was turned
async function darkLongAndCut() {
  const ctx = await browser.newContext({ viewport: { width: 820, height: 440 }, colorScheme: 'dark' }), page = await ctx.newPage(), url = `http://127.0.0.1:${PORT}/index.html?src=black.cvz&ui=full&mode=public`;
  const ready = () => page.waitForFunction(() => window.cadview?.viewer?.model); await page.goto(url); await ready();
  // the middle of the part against the background, as drawn
  const drawn = () => page.evaluate(() => { const v = window.cadview.viewer; v.renderNow(); const c = document.createElement('canvas'); c.width = v.canvas.width; c.height = v.canvas.height; const g = c.getContext('2d'); g.drawImage(v.canvas, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, L = (i) => (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255, bg = L(0), far = []; for (let i = 0; i < d.length; i += 4) if (Math.abs(L(i) - bg) > 0.02) far.push(L(i)); far.sort((a, b) => a - b); return { bg, part: far[far.length >> 1] || bg }; });
  const col = () => page.evaluate(() => { const it = window.cadview.viewer.items[0]; return '#' + it.sm.color.getHexString(window.cadview.viewer.THREE.LinearSRGBColorSpace); }), raw = await page.evaluate(() => '#' + new window.cadview.viewer.THREE.Color('#1a1c1f').getHexString(window.cadview.viewer.THREE.LinearSRGBColorSpace));
  const dk = await drawn(), c1 = await col(); check(dk.part - dk.bg > 0.05 && c1 !== raw, `dark: a near-black part stands out from the background (${dk.part.toFixed(2)} on ${dk.bg.toFixed(2)})`);
  await page.evaluate(() => window.cadview.snapshot({ style: 'shaded', scale: 1, background: '#ffffff' })); check(await col() === c1, 'dark: a picture on white leaves the colours on screen as they were');
  await page.emulateMedia({ colorScheme: 'light' }); await page.reload(); await ready(); check(await col() === raw, 'light: the part keeps the colour from its file');
  const B = (n) => page.locator(`.cv-mb[aria-label="${n}"]`), foot = page.locator('.cv-pop:not([hidden]) > .cv-foot');
  await B('View').click(); const f1 = await foot.isVisible(); await page.evaluate(() => { const p = document.querySelector('.cv-pop:not([hidden])'); p.scrollTop = p.scrollHeight; }); await page.waitForTimeout(150); const f2 = await foot.isVisible(); await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 1280, height: 900 }); await page.waitForTimeout(150); await B('View').click(); check(f1 && !f2 && !await foot.isVisible(), 'menus: a long one says to scroll until its end is in sight, a short one does not'); await page.keyboard.press('Escape');
  const cam = () => page.evaluate(() => { const s = window.cadview.viewer.getState(); return JSON.stringify([s.q, s.t, s.d, s.o]); });
  await page.evaluate(() => { const v = window.cadview.viewer; v.turn(0.4, 0.2); v.zoom(0.6); v.pan(20, 10); }); const was = await cam();
  const key = async (k) => { await page.evaluate(() => window.cadview.viewer.canvas.focus()); await page.keyboard.press(k); };
  await key('Alt+x'); await key('Alt+y'); const cut = await cam(); await B('View').hover(); await page.waitForTimeout(400); await page.mouse.move(400, 700); await page.waitForTimeout(500);       // the menu's little pictures go through a section of their own
  await key('Alt+0'); check(cut !== was && await cam() === was, 'section: turned off, the view from before it is back');
  await key('Alt+x'); await page.evaluate(() => window.cadview.viewer.turn(0.5, 0.1)); const mine = await cam(); await key('Alt+0'); check(await cam() === mine, 'section: turned since, the view stays yours');
  await ctx.close();
}

// notes, sketches and saved views go by the design ("of"), not by the entry it is listed under
async function splitDesign() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage(), base = `http://127.0.0.1:${PORT}/index.html?src=split.json&ui=full&sketchpad=`, asked = [];
  await page.route('http://127.0.0.1:9/**', (r) => { const u = new URL(r.request().url()); if (u.pathname === '/api/notes') asked.push(u.searchParams.get('model')); r.fulfill({ status: 200, headers: { 'Access-Control-Allow-Origin': '*' }, contentType: 'application/json', body: '[]' }); });
  await page.goto(base + DEAD); await page.waitForFunction(() => window.cadview?.viewer?.model);
  await page.evaluate(() => { const s = window.cadview.viewer.getState(); localStorage.setItem('cadview.views./split.json#arm', JSON.stringify([{ n: 'Kept from before', s: { ...s, hide: [], see: [] }, img: '', at: 1 }])); });      // saved under the entry, before it had "of"
  await page.reload(); await page.waitForFunction(() => window.cadview?.viewer?.model); await page.waitForTimeout(400); asked.length = 0;
  const views = async () => { await page.locator('.cv-mb[aria-label="View"]').click(); await page.waitForTimeout(150); const n = await page.locator('.cv-sv', { hasText: 'Kept from before' }).count(); await page.keyboard.press('Escape'); return n; };
  const go = async (id) => { await page.evaluate((id) => window.cadview.show(id), id); await page.waitForTimeout(400); }, a = await views(); await go('old'); const b = await views(); await go('other'); const c = await views();
  check(a === 1 && b === 1 && c === 0, `split design: saved views are shared by its entries, older ones carried over, another design has none (${a} ${b} ${c})`);
  check(asked.includes('The arm') && !asked.includes('Now') && !asked.includes('Earlier') && asked.at(-1) === 'Other', `split design: notes are asked for by its name (${[...new Set(asked)].join(', ')})`);
  await go('old'); await page.evaluate(() => window.cadview.sketchMode()); await page.waitForFunction(() => window.cadview.sketch); const tip = page.locator('.cv-sk'); await tip.waitFor();
  await page.evaluate(() => window.cadview.sketch.ready.catch(() => {})); check(await page.evaluate(() => window.cadview.sketch.model) === 'The arm', 'split design: its sketches are listed together');
  await ctx.close();
}

async function strayWords() {
  for (const q of ['src=examples/joint.cvz&mode=public', 'src=beam.cvz&mode=public', 'src=two-versions.json&mode=public', `src=beam.cvz&sketchpad=${DEAD}`, 'src=deep.cvz&mode=public']) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${PORT}/index.html?ui=full&${q}`);
    await page.waitForFunction(() => window.cadview?.viewer?.model);
    const scan = () => page.evaluate(() => { const w = document.createTreeWalker(document.querySelector('.cv'), NodeFilter.SHOW_TEXT), out = []; for (let n; (n = w.nextNode());) if (/(^|[^a-z])(null|undefined|false|NaN|\[object)/i.test(n.data) && !/STYLE|SCRIPT/.test(n.parentNode.tagName)) out.push(n.parentNode.className + ': ' + n.data.slice(0, 40)); return out; });
    const bad = await scan(); await page.getByRole('button', { name: 'Parts', exact: true }).click();
    for (const b of await page.locator('.cv-mb').all()) if (await b.isVisible()) { await b.click(); await page.waitForTimeout(80); bad.push(...await scan()); await page.keyboard.press('Escape'); }
    await page.evaluate(() => { const V = window.cadview.viewer; V.setSelection([{ k: 0, kind: 'part' }]); }); await page.keyboard.press('Shift+/'); await page.waitForTimeout(80); bad.push(...await scan());
    check(!bad.length, `stray words: none in ${q.split('&').join(', ')} (${[...new Set(bad)].join('; ') || 'clean'})`); await ctx.close();
  }
}

// thin walls: a ribbed block right behind a 1 mm cover, in a model a metre across, must not show through it, near or
// far, square on or tilted (2026-12-22: the frames behind the arms' covers did); the cover's own outline must show
async function thinWalls() {
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 } }), page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&mode=public`);
  await page.waitForFunction(() => window.cadview?.viewer?.model);
  const bad = await page.evaluate(() => {
    const V = window.cadview.viewer, boxes = (list) => { const pos = [], idx = []; for (const [x0, y0, z0, x1, y1, z1] of list) { const b = pos.length / 3; for (let i = 0; i < 8; i++) pos.push(i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0);
      for (const q of [0, 2, 3, 0, 3, 1, 4, 5, 7, 4, 7, 6, 0, 1, 5, 0, 5, 4, 2, 6, 7, 2, 7, 3, 0, 4, 6, 0, 6, 2, 1, 3, 7, 1, 7, 5]) idx.push(b + q); } return { pos: Float32Array.from(pos), idx: Uint32Array.from(idx), edges: null, soft: null }; };
    const ribs = []; for (let k = 0; k < 12; k++) ribs.push([-55 + k * 9, 1, -55, -51 + k * 9, 20, 55]);
    const part = (n, m, c) => ({ n, c, a: 1, g: '', m });
    V.load({ title: 't', units: 'mm', parts: [part('cover', 0, '#eeeeee'), part('ribs', 1, '#eeeeee'), part('far', 2, '#eeeeee')], meshes: [boxes([[-60, 0, -60, 60, 1, 60]]), boxes(ribs), boxes([[-600, 300, -20, 600, 320, 20]])] });
    const gl = V.canvas.getContext('webgl2'), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight;
    const shot = () => { V.renderNow(); const p = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, p); return p; };
    const out = [];
    for (const [name, dir] of [['square', [0, -1, 0]], ['tilted', [0.7, -1, 0.5]], ['steep', [1.6, -1, 0.2]]]) for (const z of [1, 0.3]) {
      V.view(dir); V.fit(); V.zoom(z); const inside = (() => { const a = [[-50, 0, -50], [50, 0, -50], [50, 0, 50], [-50, 0, 50]].map((p) => { const q = V.toScreen(new V.THREE.Vector3(...p)), r = V.canvas.getBoundingClientRect(); return [q[0] * W / r.width, H - q[1] * H / r.height]; });
        return (x, y) => { let s = 0; for (let i = 0; i < 4; i++) { const [ax, ay] = a[i], [bx, by] = a[(i + 1) % 4]; s += Math.sign((bx - ax) * (y - ay) - (by - ay) * (x - ax)); } return Math.abs(s) === 4; }; })();
      V.show('ribs', true); const a = shot(); V.show('ribs', false); const b = shot(); let diff = 0, area = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (inside(x, y)) { area++; const i = 4 * (y * W + x); if (Math.abs(a[i] - b[i]) > 12) diff++; }
      out.push({ name, z, diff, area });
    }
    V.view([0.7, -1, 0.5]); V.fit(); V.zoom(0.3); V.setEdges(true); const e = shot(); V.setEdges(false); const f = shot(); let lines = 0; for (let i = 0; i < e.length; i += 4) if (e[i] < f[i] - 60) lines++;
    return { out, lines };
  });
  check(bad.out.every((o) => o.area > 500 && o.diff === 0), `thin walls: nothing shows through a 1 mm cover (${bad.out.map((o) => `${o.name} ${o.z}: ${o.diff}/${o.area}`).join(', ')})`);
  check(bad.lines > 300, `thin walls: the cover's own outline is drawn (${bad.lines} px)`);
  await ctx.close();
}

// full screen: the button fills the screen from inside an article, a plain wheel then zooms, sketch mode is drawn there
// and survives leaving
async function fullScreen() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/article.html`);
  await page.waitForFunction(() => document.querySelector('cad-view')?.app?.viewer?.model);
  const zoomed = async () => { const z = () => page.evaluate(() => JSON.stringify(document.querySelector('cad-view').app.viewer.getState())); const a = await z(); await page.mouse.move(700, 400); await page.mouse.wheel(0, -200); await page.waitForTimeout(400); return (await z()) !== a; };
  check(!(await zoomed()), 'full screen: before it, a plain wheel in an article is left to the page');
  const b = page.getByRole('button', { name: /^Full screen/ });
  await b.click(); await page.waitForTimeout(500);
  const f = await page.evaluate(() => { const h = document.querySelector('cad-view'), r = h.getBoundingClientRect(), m = h.querySelector('.cv-view').getBoundingClientRect(); return { on: document.fullscreenElement === h, bottom: m.bottom, w: r.width, h: r.height, iw: innerWidth, ih: innerHeight }; });
  check(f.on && f.w === f.iw && f.h === f.ih && Math.abs(f.bottom - f.ih) < 2, `full screen: the viewer fills it (${f.w} x ${f.h} of ${f.iw} x ${f.ih}, the view down to ${f.bottom})`);
  check((await b.getAttribute('aria-pressed')) === 'true' && await zoomed(), 'full screen: button pressed, a plain wheel zooms');
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT });
  await page.keyboard.press('Shift+S'); await page.waitForSelector('.cv-sk'); await page.waitForTimeout(600);
  const top = () => page.evaluate(() => { const s = document.querySelector('.cv-sk'), r = s.getBoundingClientRect(), h = document.elementFromPoint(r.left + 40, r.top + 15); return !!h && s.contains(h); });
  check(await top(), 'full screen: sketch mode is drawn on top');
  await page.evaluate(() => document.exitFullscreen()); await page.waitForTimeout(500);
  check(await top(), 'full screen: sketch mode stays after leaving');
  await ctx.close();
}

// modules, presets and the wiring view (MODULES.md), on the made-up arm
const DEMO = 'index.html?src=examples/arm-demo.json&mode=';
async function demo(tag, fn, { size = [1280, 800], mode = 'public', hash = '', dark = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] }, reducedMotion: 'reduce', colorScheme: dark ? 'dark' : 'light' }), page = await ctx.newPage(), errs = [];
  page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (/^cadview|could not be opened/.test(m.text())) errs.push(m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/${DEMO}${mode}${hash}`); await page.waitForFunction(() => window.cadview?.presets?.list.length); await page.waitForTimeout(250);
  try { await fn(page); } finally { check(!errs.length, `${tag}: no errors or warnings (${errs.join('; ') || 'none'})`); await ctx.close(); }
}
// Structures: the sentence, the bars and the drawing say the same thing, whatever is switched on
async function structuresAddsUp() {
  await demo('structures', async (page) => {
    await page.evaluate(() => window.cadview.modules.open('structures')); await page.waitForTimeout(300);
    const read = () => page.evaluate(() => { const q = (s) => [...document.querySelectorAll(s)], n = (t) => parseFloat(t); return { total: n(document.querySelector('.cvm-say b').textContent), bars: q('.cvm-bar:not(.sub):not(.off) .v').map((b) => n(b.textContent)).map((x) => x || 0), off: q('.cvm-bar.off').length, pin: document.querySelector('.cv-pin')?.innerText || '', text: document.querySelector('.cvm-panel').innerText }; });
    const sum = (r) => r.bars.reduce((a, b) => a + b, 0), press = (s) => page.evaluate((s) => document.querySelector(s).click(), s);
    const a = await read(); check(Math.abs(sum(a) - a.total) < 0.02 * a.total + 0.01, `structures: the bars add up to the sentence (${sum(a).toFixed(3)} and ${a.total})`); check(/drawn \d+ × larger/.test(a.pin), `structures: the factor is on the model (${a.pin})`);
    await press('.cvm-check input'); const b = await read(); check(b.total < a.total && b.off === 0 && Math.abs(sum(b) - b.total) < 0.02 * b.total + 0.01, `structures: without the motors' gears it moves less (${b.total})`); await press('.cvm-check input');
    const play = await page.evaluate(() => { [...document.querySelectorAll('.cvm-check input')].at(-1).click(); return document.querySelector('.cvm-play').innerText; }), c = await read(); check(c.total === a.total && /±/.test(play), 'structures: free play is a range of its own and changes no bar'); await page.evaluate(() => [...document.querySelectorAll('.cvm-check input')].at(-1).click());
    check(await page.evaluate(() => [...document.querySelectorAll('.cvm-bar:not(.sub)')].map((x) => x.dataset.bar)).then((r) => r.length === 5 && r.filter((x) => /^motor-/.test(x)).length === 2), 'structures: one row a part, a motor is one of them'); await press('[data-bar^="motor"]'); const heard = await page.evaluate(() => { const A = window.cadview, v = A.viewer, r = v.canvas.getBoundingClientRect(), s = v.toScreen(v.items.find((i) => i.p.n === 'Upper arm: tube').center); for (let d = -40; d < 60; d += 4) { const t = A.modules.module.readout(s[0] + r.left, s[1] + r.top + d); if (t) return t; } return ''; }); check(/^Moves .* mm here, from the elbow motor alone · Upper arm$/i.test(heard), `structures: the read-out names the part under the pointer and the one picked (${heard})`);
    check(await page.evaluate(() => [...document.querySelectorAll('.cvm-bar:not(.sub) .n')].every((n) => { const r = document.createRange(); r.selectNodeContents([...n.childNodes].find((c) => c.nodeType === 3 && c.data.trim())); const t = [...r.getClientRects()].map((q) => q.left); return n.scrollWidth <= n.clientWidth + 1 && Math.max(...t) - Math.min(...t) < 4; })), 'structures: a name on two lines starts at one place'); await press('.cvm-bar.sub'); const d = await read(); check(/ alone: /.test(d.pin) && d.total === a.total, `structures: one part alone (${d.pin})`); await press('.cvm-bar.sub'); await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));          // drawn at its new size before a click is aimed
    const [x, y] = await page.evaluate(() => { const v = window.cadview.viewer, r = v.canvas.getBoundingClientRect(), it = v.items.find((i) => i.p.n === 'Upper arm: tube'), s = v.toScreen(it.center); return [s[0] + r.left, s[1] + r.top + 6]; });
    await page.mouse.click(x, y); await page.waitForTimeout(150); const f = await read(); check(/alone/.test(f.pin) && /What if it were/.test(f.text), 'structures: a click on a part gives its share and says there is no stress result');
    await page.evaluate(() => { document.querySelector('[data-c="bent"]').click(); }); await page.waitForTimeout(100); check(await page.evaluate(() => Math.round(window.cadview.viewer.joints.find((j) => j.body === 'Forearm').q)) === 60, 'structures: a case brings its own pose');
    await page.evaluate(() => window.cadview.viewer.setJoint('Forearm', 30)); await page.waitForTimeout(100); check(/In this pose/.test((await read()).text), 'structures: any other pose is worked out too');
  });
}
// Stress: opens first when the study has it, true shape and held; one part alone; bending is a switch of its own; an unsolved part has no colour
async function stressPage() {
  for (const dark of [false, true]) {
    const L = `stress${dark ? ' dark' : ''}`, ctx = await browser.newContext({ viewport: dark ? { width: 2560, height: 1300 } : { width: 1280, height: 720 }, colorScheme: dark ? 'dark' : 'light' }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (/^cadview|could not be opened|shader/i.test(m.text())) errs.push(m.text()); });
    await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/arm-stress.json&ui=full&mode=public`); await page.waitForFunction(() => window.cadview?.modules?.available().length); await page.evaluate(() => window.cadview.modules.open('structures')); await page.waitForSelector('.cvt-list'); await page.waitForTimeout(500);
    const read = () => page.evaluate(() => { const q = (x) => [...document.querySelectorAll(x)]; return { page: document.querySelector('.cvm-pages [aria-pressed="true"]')?.textContent, say: document.querySelector('.cvm-say').innerText, note: document.querySelector('.cvm-panel .cvt-note')?.innerText || '', st: window.cadview.modules.state(), pins: q('.cv-pin').map((x) => x.innerText).join(), rows: q('.cvt-list button').length, bend: q('.cvm-check').find((x) => /bending/.test(x.innerText))?.innerText, wide: document.querySelector('.cvm-panel').scrollWidth <= document.querySelector('.cvm-panel').clientWidth + 1 }; });
    // how many pixels of the picture are coloured at all (grey and faint ones are not)
    const hue = async () => { const b = (await page.screenshot({ clip: { x: 20, y: 120, width: (dark ? 2560 : 1280) - 480, height: (dark ? 1300 : 720) - 260 } })).toString('base64'); return page.evaluate(async (b) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (Math.max(d[k], d[k + 1], d[k + 2]) - Math.min(d[k], d[k + 1], d[k + 2]) > 60) n++; return n; }, b); };
    const a = await read(), h0 = await hue(); check(a.page === 'Stress' && /MPa/.test(a.say) && /tube is closest/.test(a.say) && a.rows === 2 && !a.st.bend && !a.st.run && h0 > 3000, `${L}: opens on the solved stress, held, in its true shape (${a.say.slice(0, 60)}; ${h0} coloured px)`);
    check(/2026-01-02/.test(await page.locator('.cvm-foot').innerText()), `${L}: the foot gives the date of the stress solve`);
    check(/other parts are not solved/.test(await page.locator('.cvm-panel').innerText()) && a.wide, `${L}: says what is not solved, and the panel is not cut off`);
    // the tube's untrusted end, made to read high: the whole view gives the part and one reason, the part's own view all of it
    const key = () => page.locator('.cvt-key').innerText(); await page.click('[data-part="tube"]'); await page.waitForTimeout(200); check(/The load is let in here\. Second sentence\./.test(await key()), `${L}: a part says in full why some spots are not to be trusted`); await page.click('.cvt-back'); await page.waitForTimeout(200); check(!/reads up to/.test(await key()) || /reads up to [\d.]+ MPa on the .+: ./.test(await key()), `${L}: a high number there never stands without its reason`);
    check(/and over/.test(await page.locator('.cvt-ramp').innerText()), `${L}: opens with the colours spread over the ordinary stress, and says so`); await page.click('.cvm-panel [data-id="load"]'); check(!/and over/.test(await page.locator('.cvt-ramp').innerText()), `${L}: or up to the peak`);
    // the bolt switch: the tube's root has 4 MPa of tightening
    const num = (x) => parseFloat(x.say.match(/([\d.]+) of \d+ MPa/)[1]); await page.locator('.cvm-check', { hasText: 'Bolts' }).locator('input').click(); const b = await read(); check(num(b) < num(a), `${L}: without the bolts' tightening it is less (${num(a)} and ${num(b)} MPa)`);
    await page.click('[data-part="beam"]'); await page.waitForTimeout(400); const c = await read(), only = await page.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).map((i) => i.p.n).join()); check(c.st.part === 'beam' && only === 'Forearm: beam' && /tightening not included/.test(c.note), `${L}: one part alone, and what it leaves out (${only})`);
    const pin = () => page.evaluate(() => document.querySelector('.cv-pin')?.innerText || ''), p0 = await pin(); await page.evaluate(() => { const v = window.cadview.viewer, d = v.camera.getWorldDirection(new v.THREE.Vector3()); v.lookFrom([d.x, d.y, d.z]); v.place(); }); await page.waitForTimeout(400); const p1 = await pin(); check(/the peak$/.test(p0) && /on the far side/.test(p1), `${L}: a part opens with its peak in sight, and the label says when it has turned away (${p0}; ${p1})`); await page.click('.cvt-back'); await page.click('[data-part="beam"]'); await page.waitForTimeout(300);
    const px = () => page.screenshot({ clip: { x: 20, y: 120, width: (dark ? 2560 : 1280) - 480, height: (dark ? 1300 : 720) - 260 } }), still = await px(); await page.waitForTimeout(400); check(still.equals(await px()), `${L}: a held load stands still`);
    await page.locator('.cvm-check', { hasText: 'bending' }).locator('input').click(); await page.waitForTimeout(300); const bent = await px(), d = await read(); check(!bent.equals(still) && /\d+ × larger/.test(d.bend), `${L}: bending is a switch of its own, with how much larger (${d.bend})`);
    await page.locator('.cvm-panel [data-id="run"]').click(); await page.waitForTimeout(900); const m1 = await px(); await page.waitForTimeout(500); check(!m1.equals(await px()), `${L}: the load comes and goes`); await page.locator('.cvm-panel [data-id="still"]').click();
    const spot = await page.evaluate(() => { const v = window.cadview.viewer, r = v.canvas.getBoundingClientRect(), s = v.toScreen(v.items.find((i) => i.p.n === 'Forearm: beam').center); return [s[0] + r.left, s[1] + r.top]; }); await page.mouse.click(...spot); await page.waitForTimeout(200); check(/MPa here/.test((await read()).pins), `${L}: a click reads the stress there`);
    await page.click('.cvt-back'); await page.click('[data-part="plate"]'); await page.waitForTimeout(300); const e = await read(); check(e.st.whole === 'push' && /52 of 32 MPa/.test(e.say) && /margin of 1.25/.test(e.note) && /Fails/.test(e.say) && /older plate/.test(e.note) && /finer mesh/.test(e.note), `${L}: a load on the part by itself, with its verdict and the shape it was solved on (${e.say})`);
    await page.selectOption('.cvt-load', 'c:side'); await page.waitForTimeout(300); const f = await read(); check(/not solved for this load/.test(f.say) && await hue() < 300, `${L}: under a load it was not solved for it has no colour and no number`);
    await page.click('.cvt-back'); await page.click('[data-page="moves"]'); await page.waitForFunction(() => document.querySelector('.cvm-bars')); check((await read()).page === 'What moves', `${L}: the chart of the movement is the second page`);
    await page.evaluate(() => { document.querySelector('[data-bar="forearm"]').click(); }); await page.click('[data-stress="beam"]'); await page.waitForFunction(() => document.querySelector('.cvt-back')); check((await read()).st.part === 'beam', `${L}: from a bar of the chart to the stress on its part`); await page.click('.cvt-back');
    await page.click('[data-page="moves"]'); await page.waitForFunction(() => document.querySelector('.cvm-bars'));
    await page.click('[data-page="stress"]'); await page.waitForFunction(() => document.querySelector('.cvt-list')); const was = await page.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length); await page.evaluate(() => window.cadview.modules.close()); const now = await page.evaluate(() => window.cadview.viewer.items.every((i) => i.on && !i.gh)); check(was > 3 && now, `${L}: closing puts everything back`);
    check(!errs.length, `${L}: no errors (${errs.join('; ') || 'none'})`); await ctx.close();
  }
}
// The widgets of 2026-12-28 (the owner's 22 points): history and parts closed, a number under the pointer, the mesh, what drives the design, moving by itself
async function widgets() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message)); const go = async (src) => { await page.goto(`http://127.0.0.1:${PORT}/index.html?src=${src}&ui=full&mode=public`); await page.waitForFunction(() => window.cadview?.viewer?.items?.length); await page.waitForTimeout(300); };
  await go('history.json'); const vis = () => page.evaluate(() => [...document.querySelectorAll('.cv-tabs button, .cv-vcard')].filter((x) => x.checkVisibility()).length); const h0 = await vis(); await page.click('.cv-verbtn'); await page.waitForTimeout(250); const h1 = await vis(), clear = await page.evaluate(() => [...document.querySelectorAll('.cv-tabs button')].every((b) => { const r = b.getBoundingClientRect(); return b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }));
  await page.locator('.cv-tabs button', { hasText: 'Round 1' }).click(); await page.waitForTimeout(400); const id = await page.evaluate(() => new URLSearchParams(location.hash.slice(1)).get('m')); await page.mouse.click(500, 600); await page.waitForTimeout(150); check(h0 === 0 && h1 === 5 && clear && id === 'h2' && await vis() === 0, `widgets: a design's older rounds wait behind the version button, and open from there (${h0} ${h1} ${id})`);
  await go('groups.json'); check(await vis() === 7, 'widgets: entries that are different models keep their tabs');
  await go('tour.json'); await page.waitForFunction(() => window.cadview.modules.current === 'morphology'); const q = () => page.evaluate(() => window.cadview.viewer.joints.map((j) => +j.q.toFixed(1)).join()), a = await q(); await page.waitForTimeout(500); const b = await q(), out = await page.evaluate(async () => { const v = window.cadview.viewer, T = v.THREE; let worst = 0; for (let i = 0; i < 20; i++) { await new Promise((r) => setTimeout(r, 90)); const bx = new T.Box3(); for (const it of v.items) bx.expandByObject(it.mesh); for (let k = 0; k < 8; k++) { const p = new T.Vector3(k & 1 ? bx.max.x : bx.min.x, k & 2 ? bx.max.y : bx.min.y, k & 4 ? bx.max.z : bx.min.z).project(v.camera); worst = Math.max(worst, Math.abs(p.x), Math.abs(p.y)); } } return worst; });
  await page.locator('.cvm-panel input[type="range"]').first().fill('10'); await page.waitForTimeout(150); const c = await q(); await page.waitForTimeout(400); check(a !== b && out < 1.15 && c === await q(), `widgets: the model moves by itself, stays in the picture, and stops when the reader takes over (${out.toFixed(2)})`);
  await page.click('.cv-mode[data-mode="team"]'); await page.waitForSelector('.cvm-brief-n'); const d = await q(); await page.waitForTimeout(500); const e = await q(); await page.locator('.cvm-inside summary').click(); const sl = await page.locator('.cvm-inside input[type="range"]').count(); await page.click('.cv-mode[data-mode="morphology"]'); await page.waitForTimeout(300); check(d !== e && sl === 2 && await page.locator('.cvm-inside').count() === 0, 'widgets: an overview can hold the shape page: it moves at once, the joints wait in a fold');
  await page.click('.cv-mode[data-mode="team"]'); await page.waitForSelector('.cvi-one'); const is = await page.evaluate(() => [...document.querySelectorAll('.cvi-one')].map((x) => [x.dataset.issue, x.querySelectorAll('img').length, x.querySelectorAll('button').length].join(':')).join()); await page.locator('[data-issue="two"] [data-act="spot"]').click(); await page.waitForTimeout(300); const f0 = await q(), pinned = await page.locator('.cv-pin').first().innerText(); await page.waitForTimeout(400); const still = f0 === await q() && f0 === '0,0'; await page.locator('[data-issue="one"] [data-act="go"]').click(); await page.waitForSelector('.cvt-back'); check(is === 'one:1:1,two:0:1,bad:0:0' && pinned === 'Second' && still && await page.evaluate(() => window.cadview.modules.state().whole === 'push'), `widgets: open issues come worst first, one shows its spot on a machine that stands still, one leads to its numbers (${is})`);
  await go('tour.json'); await page.click('.cv-mode[data-mode="make"]'); await page.waitForSelector('.cvf-row'); const plans = await page.locator('.cvf-row').allInnerTexts(); await page.locator('[data-plan="Hub"]').click(); await page.waitForTimeout(200); const seenUp = () => page.evaluate(() => { const v = window.cadview.viewer, q = v.cam.q, up = new v.THREE.Vector3(0, 1, 0).applyQuaternion(q); return [v.items.filter((i) => i.on).map((i) => i.p.n).join(), +up.z.toFixed(1)]; }); const s1 = await seenUp(), txt = await page.locator('.cvf').innerText(); await page.click('.cvf [data-step="1"]'); const s2 = await seenUp(); await page.click('.cvf-back'); await page.locator('[data-plan="Beam"]').click(); const bare = await page.locator('.cvf').innerText(); await page.click('.cv-mode[data-mode="morphology"]'); await page.waitForTimeout(300);
  check(plans.length === 2 && /Hub × 2/.test(plans[0]) && /material not recorded/.test(plans[1]) && s1[0] === 'Upper arm: hub' && s1[1] > 0.5 && s2[1] < -0.5 && /Waits for: A cutter/.test(txt) && /boring bar/.test(txt) && /tolerances/.test(txt) && /Setups not recorded/.test(bare) && await page.evaluate(() => window.cadview.viewer.items.every((i) => i.on)), `widgets: making shows one part the way it sits in the machine, beside its plan, and says what is not recorded (${plans.join('; ').replace(/\n/g, ' ')}; ${s1} ${s2})`);
  await go('examples/arm-stress.json'); await page.evaluate(() => window.cadview.modules.open('structures')); await page.waitForSelector('.cvt-dr'); const cards = await page.locator('.cvt-dr').allInnerTexts(); check(cards.length === 3 && /Tool plate/.test(cards[0]) && /% over its limit/.test(cards[0]) && /of its limit/.test(cards[1]) && /mm at the tool/.test(cards[2]) && /Most at risk: Tool plate/.test(await page.locator('.cv-pin').first().innerText()), `widgets: what drives the design leads, and the spot is marked (${cards[0].replace(/\n/g, ' ')})`);
  const spot = (n) => page.evaluate((n) => { const v = window.cadview.viewer, r = v.canvas.getBoundingClientRect(), s = v.toScreen(v.items.find((i) => i.p.n === n).center); return [s[0] + r.left, s[1] + r.top]; }, n), at = await spot('Upper arm: tube'); await page.mouse.move(at[0] - 3, at[1]); await page.mouse.move(at[0], at[1]); await page.waitForTimeout(350); const tip = await page.evaluate(() => document.querySelector('.cv-tip:not([hidden])')?.innerText || ''); check(/MPa, .*of its limit · moves .* mm · Upper arm tube/.test(tip), `widgets: the pointer reads stress and movement (${tip})`);
  const px = () => page.screenshot({ clip: { x: 20, y: 160, width: 780, height: 460 } }); await page.mouse.move(600, 740); await page.waitForTimeout(250); const m0 = await px(); await page.locator('.cvm-check', { hasText: 'mesh' }).locator('input').click(); await page.waitForTimeout(200); check(!m0.equals(await px()) && await page.waitForFunction(() => /solver’s own mesh/.test(document.querySelector('.cvm-checks').innerText), null, { timeout: 5000 }).then(() => true, () => false), 'widgets: the mesh can be shown, and says which mesh it is'); await page.locator('.cvm-check', { hasText: 'bending' }).locator('input').click(); await page.waitForTimeout(200); check(/While it bends, some parts show the triangles drawn/.test(await page.locator('.cvm-checks').innerText()), 'widgets: and says so when it is not the solver\'s'); await page.locator('.cvm-check', { hasText: 'bending' }).locator('input').click();
  await page.click('[data-page="moves"]'); await page.waitForSelector('.cvm-bar'); const list = await page.evaluate(() => { const B = [...document.querySelectorAll('.cvm-bars .cvm-bar')], eyes = B.map((b) => b.querySelector('.cvm-eye')).filter(Boolean); return { said: B.filter((b) => /estimated/.test(b.innerText)).length, key: document.querySelector('.cvm-legend').getBoundingClientRect().bottom <= B[0].getBoundingClientRect().top + 1 && /striped: estimated/.test(document.querySelector('.cvm-legend').innerText), eyes: eyes.length, alone: eyes.filter((e) => { const r = document.createRange(); r.selectNode(e.previousSibling); return Math.abs(r.getBoundingClientRect().bottom - e.getBoundingClientRect().bottom) > 8; }).length }; });
  check(list.said === 0 && list.key && list.eyes > 0 && list.alone === 0, `widgets: the key says once, above the list, what is estimated, and no eye stands alone (${JSON.stringify(list)})`); await page.click('[data-page="stress"]'); await page.waitForSelector('.cvt-dr');
  check(/mm at the tool/.test(cards[2]) && /Most of it: .* \d+ %/.test(cards[2]) && !/limit|allowed/i.test(cards[2]), `widgets: the stiffness card says how far and from what, with no limit (${cards[2].replace(/\n/g, ' ')})`);
  // zoomed in with everything else glass: a turn from a free spot keeps what is in the middle of the view there
  const z = await page.evaluate(async () => { const v = window.cadview.viewer, T = v.THREE, it = v.items.find((i) => i.p.n === 'Forearm: beam'); v.fit([it.k]); v.cam.target.addScaledVector(new T.Vector3(0, 0, 1).applyQuaternion(v.cam.q), 300); v.cam.dist = Math.max(20, v.cam.dist - 300); v.place(); const m = new T.Box3().setFromObject(it.mesh).getCenter(new T.Vector3()), p = () => m.clone().project(v.camera), a = p(); await new Promise((r) => setTimeout(r, 450)); for (let i = 0; i < 6; i++) v.turn(0.08, 0.02, v.restPivot()); const b = p(); return Math.hypot(a.x - b.x, a.y - b.y); }); check(z < 0.6, `widgets: turning over a mode's own surfaces stays with what is in view (${z.toFixed(2)})`);
  await page.click('[data-page="moves"]'); await page.waitForSelector('.cvb-col'); const mwOf = () => page.evaluate(() => { const n = (t) => parseFloat(t) || 0; return { total: n(document.querySelector('.cvm-say b').textContent), cols: [...document.querySelectorAll('.cvb-col b')].map((b) => n(b.textContent)), tip: window.cadview.modules.state().what }; }), mw0 = await mwOf(); await page.click('[data-section="arm"]'); await page.click('.cvm-one [data-what="0"]'); const mw1 = await mwOf(), says = await page.locator('.cvb-now').innerText(); await page.click('.cvm-one [data-what="0.5"]'); const mw2 = await mwOf(); const stray = await page.evaluate(() => [...document.querySelectorAll('.cvm-bar .t')].filter((t) => t.textContent.trim()).length), told = await page.locator('.cvb-now').innerText(); await page.click('[data-what="reset"]'); const mw3 = await mwOf(); await page.click('[data-section="arm"]');
  check(Math.abs(mw0.cols.reduce((x, y) => x + y) - mw0.total) < 0.02 * mw0.total + 0.01 && mw1.cols[1] === 0 && mw1.total < mw2.total && mw2.total < mw0.total && mw3.total === mw0.total && !mw3.tip && says.includes('→') && /^The upper arm made twice as stiff: /.test(told) && stray === 0, `widgets: columns add up to the total, and what-if solves it again and comes back (${mw0.cols.join(' + ')} = ${mw0.total}; rigid ${mw1.total}, twice as stiff ${mw2.total})`);
  await page.click('.cvm-bar[data-bar="motor-0"]'); const rowY = () => page.evaluate(() => document.querySelector('.cvm-bar[data-bar="motor-0"]').getBoundingClientRect().top), y0 = await rowY(); await page.click('.cvm-bar[data-bar="motor-0"]'); const y1 = await rowY(); await page.click('.cvm-bar[data-bar="motor-0"]'); await page.click('.cvm-one [data-what="0"]'); const rigid = await page.evaluate(() => ({ stray: [...document.querySelectorAll('.cvm-bar .t')].filter((t) => t.textContent.trim()).length, card: document.querySelector('.cvm-one').innerText.split('\n')[0], row: document.querySelector('.cvm-bar[data-bar="motor-0"] .v').innerText })); if (!(await page.locator('.cvm-bar.sub').count())) await page.click('.cvm-bar[data-bar="motor-0"]'); await page.locator('.cvm-bar.sub').first().click(); const barCard = (await page.locator('.cvm-one').innerText()).split('\n')[0]; await page.click('[data-what="reset"]');
  check(rigid.stray === 0 && /: 0 mm$/.test(rigid.card) && /^0 mm rigid/.test(rigid.row) && /: 0 mm$/.test(barCard.trim()), `widgets: a part made rigid moves nothing, in its row and its card, motor or bar (${rigid.card}; ${rigid.row}; ${barCard}; row ${Math.round(y0)} ${Math.round(y1)})`);
  const place = () => page.evaluate(() => { const b = document.querySelector('.cvm-one [data-what="0"]').getBoundingClientRect(), a = document.querySelector('.cvb-now').getBoundingClientRect(), f = document.querySelector('.cvm-foot').getBoundingClientRect(); return { y: b.top, seen: a.height > 0 && a.top > 60 && a.bottom <= f.top + 1, order: [...document.querySelectorAll('.cvm-bars [data-bar]:not(.sub)')].map((r) => r.dataset.bar).join() }; });
  const hid = await page.evaluate(() => document.querySelector('[data-bar="motor-0"]').getAttribute('aria-pressed')); if (hid !== 'true') await page.click('.cvm-bar[data-bar="motor-0"]'); const wide = () => page.evaluate(() => [...document.querySelectorAll('.cvm-bars > .cvm-bar:not(.sub)')].slice(0, 5).map((r) => [r.dataset.bar, [...r.querySelectorAll('.t i')].reduce((q, i) => q + i.getBoundingClientRect().width, 0)])), w0 = await wide(); const st0 = await place(); await page.click('.cvm-one [data-what="0"]'); const st1 = await place(); await page.click('.cvm-one [data-what="0.5"]'); const st2 = await place(); const wh = await wide(); await page.click('.cvm-one [data-what="1"]');
  const tint = () => page.evaluate(() => { const o = []; window.cadview.viewer.scene.traverse((m) => { if (m.isMesh && m.geometry.getAttribute('aBend')) o.push(m.material.color.getHexString()); }); return o; }), c0 = await tint(); await page.click('.cvm-one [data-what="0"]'); await page.click('[data-what="reset"]'); const c2 = await tint(); await page.click('[data-bar="motor-0"]'); const cPlain = await tint(); await page.click('[data-bar="motor-0"]'); await page.click('.cvm-one [data-what="0.5"]'); const cAsk = await tint(); await page.click('[data-what="reset"]');
  check(c0.join() === c2.join() && cPlain.length > 0 && cPlain.filter((c, i) => c !== cAsk[i]).length <= 2, `widgets: a what-if leaves the colours of the other parts alone (${cPlain.filter((c, i) => c !== cAsk[i]).length} of ${cPlain.length} changed)`);
  check(Math.abs(st1.y - st0.y) < 2 && Math.abs(st2.y - st0.y) < 2 && st1.seen && st2.seen && st1.order === st0.order && wh.every(([id, x], i) => Math.abs(x - w0[i][1] * (id === 'motor-0' ? 0.5 : 1)) < 4), `widgets: while something is asked the buttons and the rows stay put, and the answer is in sight (${st0.y} ${st1.y} ${st2.y})`);
  const cards3 = async () => page.evaluate(() => ({ card: document.querySelector('.cvm-one').innerText.replace(/\n/g, ' '), told: !document.querySelector('.cvb-now') || document.querySelector('.cvb-now').matches('[hidden], .none') ? '' : document.querySelector('.cvb-now').innerText.replace(/\n/g, ' '), row: document.querySelector('.cvm-bar[data-bar="motor-0"] .v').innerText, under: document.querySelector('.cvm-one').previousElementSibling?.dataset.bar })); if (!(await page.locator('.cvm-bar.sub').count())) await page.click('.cvm-bar[data-bar="motor-0"]'); const sub = await page.locator('.cvm-bar.sub').first().getAttribute('data-bar'); if ((await cards3()).under !== sub) await page.click(`.cvm-bar[data-bar="${sub}"]`); await page.click('.cvm-one [data-what="0"]'); const w1 = await cards3(); await page.click('[data-what="reset"]');
  const ticks = page.locator('.cvm-checks input'); await ticks.nth(0).click(); await ticks.nth(1).click(); const w2 = await cards3(); await ticks.nth(0).click(); await ticks.nth(1).click();
  check(/^The shoulder motor's (gears|bearing) made rigid: /.test(w1.told) && w1.under === sub && /: left out$/.test(w2.card.trim()) && w2.told === '' && /left out/.test(w2.row) && !/rigid/.test(w2.row), `widgets: what-if names the one bar asked, sits under its row, and is not offered for what is left out (${w1.told}; ${w2.card}; ${w2.row})`);
  await page.click('[data-page="stops"]'); await page.waitForSelector('.cvp-row'); const rows = await page.locator('.cvp-row').allInnerTexts(), pinsN = await page.locator('.cv-pin').count(); await page.click('[data-stop="sh-a"]'); await page.waitForTimeout(300); const oneS = await page.locator('.cvm-one').innerText(), on = await page.evaluate(() => { const v = window.cadview.viewer, s = v.toScreen(new v.THREE.Vector3(40, 0, 80)); return s[0] > 0 && s[1] > 0 && s[0] < 1280 && s[1] < 760; }); await page.locator('.cvm-one button', { hasText: 'Other end' }).click(); const oth = await page.evaluate(() => window.cadview.modules.state().stop); await page.click('[data-stop="el-a"]'); await page.click('[data-go="stress"]'); await page.waitForSelector('.cvt-back');
  check(rows.length === 2 && /2\.0 kN/.test(rows[0]) && /52 of 32 MPa, over its limit/.test(rows[1]) && pinsN === 2 && on && /2,000 N, from 80 N·m/.test(oneS) && /In the shape shown/i.test(oneS) && /Redrawn/i.test(oneS) && oth === 'sh-b' && await page.evaluate(() => window.cadview.modules.state().part === 'plate'), `widgets: the hard stops say how hard, on what, and lead to the stress (${rows.join('; ').replace(/\n/g, ' ')})`);
  await page.click('[data-page="moves"]'); await page.waitForSelector('.cvm-bars'); await page.click('[data-c="bone"]'); await page.waitForTimeout(200); const tw = await page.evaluate(() => { const n = (t) => parseFloat(t) || 0; return [n(document.querySelector('.cvm-say b').textContent), [...document.querySelectorAll('.cvm-bar:not(.sub) .v')].reduce((a, b) => a + n(b.textContent), 0)]; }); check(tw[0] > 0 && Math.abs(tw[0] - tw[1]) < 0.03 * tw[0] + 0.002, `widgets: a turn about one axis adds up (${tw})`); await page.click('[data-page="stress"]'); await page.waitForSelector('.cvt-dr');
  await page.click('.cvt-dr'); await page.waitForTimeout(300); check(await page.evaluate(() => { const s = window.cadview.modules.state(); return s.part === 'plate' && s.whole === 'push'; }), 'widgets: a card leads to its part and its load'); await page.evaluate(() => window.cadview.modules.close()); check(!errs.length, `widgets: no errors (${errs.join('; ') || 'none'})`); await ctx.close();
}
// Thermals with everything a solved airflow gives: pressure, the cooling coefficient, the chain of resistances, the solver's own faces on request
async function heatViews() {
  await Promise.all([false, true].map(async (dark) => {
    const L = `heat${dark ? ' dark' : ''}`, ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: dark ? 'dark' : 'light' }), page = await ctx.newPage(), errs = [], got = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (/shader|could not be opened/i.test(m.text())) errs.push(m.text()); }); page.on('request', (r) => got.push(r.url().split('/').pop()));
    await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/arm-heat.json&ui=full&mode=public`); await page.waitForFunction(() => window.cadview?.modules?.available().length); await page.evaluate(() => window.cadview.modules.open('thermals')); const b = (t) => page.locator('.cvm-panel button', { hasText: t }).first().click(), text = () => page.locator('.cvm-panel').innerText(), tip = async (p) => { await page.mouse.move(p[0] - 2, p[1]); await page.waitForTimeout(60); await page.mouse.move(...p); await page.waitForTimeout(300); return page.evaluate(() => document.querySelector('.cv-tip:not([hidden])')?.innerText || ''); }, on = (q) => page.evaluate((q) => { const v = window.cadview.viewer, r = v.canvas.getBoundingClientRect(), s = v.toScreen(new v.THREE.Vector3(...q)); return [s[0] + r.left, s[1] + r.top]; }, q);
    await page.waitForTimeout(300); await b('Airflow'); await page.waitForTimeout(700); await page.locator('.cvm-panel button.cvt-line').first().click(); await page.waitForTimeout(200); check(await page.locator('.cvm-panel svg.cvt-chart').count() === 2 && /8 m³\/h at 11 Pa/.test(await page.locator('.cvm-panel svg.cvt-chart').nth(1).innerHTML()), `${L}: a fan shows its pressure along the way and where it works`);
    await b('Pressure'); await page.waitForTimeout(700); const t1 = await tip(await on([-40, 40, 130])); check(/Pressures are less certain/.test(await text()) && !/Solved on one mesh/.test(await text()) && /11\.0 Pa/.test(t1) && /m\/s/.test(t1), `${L}: the level cut reads pressure, speed and temperature (${t1})`); check(!got.some((x) => /cells/.test(x)), `${L}: the solver's faces are not fetched before they are asked for`);
    await page.locator('.cvm-check input').first().click(); await page.waitForFunction(() => { const l = window.cadview.viewer; return !/Fetching/.test(document.querySelector('.cvm-panel').innerText); }); await page.waitForTimeout(300); const t2 = await tip(await on([-40, 42, 130])); check(got.includes('arm-heat-cells-cut.cvs') && /11\.\d Pa/.test(t2) && /2\.5 million cells/.test(await text()) && /Solved on one mesh/.test(await text()), `${L}: on the mesh each cell reads its own value, and the panel says how far the mesh is checked (${t2})`);
    await b('Cooling'); await page.waitForTimeout(200); await b('Cooling, W/m'); await page.waitForFunction(() => !/Fetching/.test(document.querySelector('.cvm-panel').innerText)); await page.evaluate(() => { const v = window.cadview.viewer; v.lookFrom([0, -1, 0.2]); v.fit(v.match(['Motors/Base/*'])); }); await page.waitForTimeout(700); const t3 = await tip(await on([0, -38.4, 40])), t4 = await tip(await on([33, -19, 40])); check(/cooling (19|20|21) W/.test(t3) && /air here is hotter/.test(t4), `${L}: the cooling coefficient, and grey where the air is the hotter one (${t3}; ${t4})`);
    check(/1\.5 °C\/W \(1\.2 to 1\.9\)/.test(await text()) && /mostly clamp to air, 67 %/.test(await text()), `${L}: what holds the heat back, with its range`); await page.evaluate(() => window.cadview.modules.close()); check(!errs.length, `${L}: no errors (${errs.join('; ') || 'none'})`); await ctx.close();
  }));
}
// what of some parts lies outside the view or under something: '' when all of it can be seen
const inView = (page, pat) => page.evaluate((pat) => {
  const v = window.cadview.viewer, T = v.THREE, r = v.canvas.getBoundingClientRect(), bad = [], over = ['.cvm-panel', '.cv-cube', '.cv-play'].map((q) => [q, document.querySelector(q)]).filter(([, e]) => e?.checkVisibility()).map(([q, e]) => [q, e.getBoundingClientRect()]);
  for (const k of v.match(pat)) { const it = v.items[k]; it.mesh.updateWorldMatrix(true, false); const P = it.g.geom.getAttribute('position'); for (let i = 0; i < P.count; i += 3) { const c = new T.Vector3().fromBufferAttribute(P, i).applyMatrix4(it.mesh.matrixWorld).project(v.camera), x = r.left + (c.x + 1) / 2 * r.width, y = r.top + (1 - c.y) / 2 * r.height, o = over.find(([, b]) => x > b.left && x < b.right && y > b.top && y < b.bottom); if (x < r.left || x > r.right || y < r.top || y > r.bottom) bad.push('outside'); else if (o) bad.push(o[0]); } }
  return [...new Set(bad)].join();
}, pat);
// How it works: the second page of Wiring takes a mechanism apart and puts it together, in both themes, and leaves nothing behind
async function worksPage() {
  await Promise.all([false, true].map((dark) => demo(`how it works ${dark ? 'dark' : 'light'}`, async (page) => {
    const S = () => page.evaluate(() => JSON.stringify(window.cadview.viewer.getState())), was = await S(), X = (n) => page.evaluate((n) => { const v = window.cadview.viewer, k = v.match('Cable clamps/Upper arm/* <' + n + '>')[0]; return v.items[k].holder.matrix.elements[12]; }, n), pins = () => page.evaluate(() => [...document.querySelectorAll('.cv-pin')].map((x) => x.textContent).join()), on = () => page.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length);
    await page.evaluate(() => window.cadview.modules.open('wiring')); await page.waitForTimeout(200); const all = await on(); await page.click('[data-page="works"]'); await page.waitForSelector('[data-one]'); check(await page.locator('[data-one]').count() === 2 && await page.locator('.cvw h4').count() === 2, 'how it works: a list by kind');
    await page.click('[data-one="grip"]'); await page.waitForTimeout(200); const x0 = await X(1), p0 = await pins(), n0 = await on(), wide = await page.evaluate(() => { const b = document.querySelector('.cvm-body'); return b.scrollWidth <= b.clientWidth; }); check(x0 === -30 && p0 === 'first grip,second grip' && n0 < all && wide, `how it works: apart first, every piece named, nothing else in the way, and it fits the panel (${x0}; ${p0}; ${n0} of ${all})`);
    check(await inView(page, 'Cable clamps/Upper arm/*') === '', 'how it works: all of it is in the free part of the view');
    await page.click('[data-step="0"]'); await page.waitForTimeout(100); const x1 = await X(1), cur = await page.locator('[aria-current="step"]').innerText().catch(() => ''); check(x1 === 0 && /second goes on/.test(cur), `how it works: one step at a time (${x1}; ${cur})`);
    await page.locator('.cvw-run input').fill('3'); await page.waitForTimeout(100); const st = await page.evaluate(() => window.cadview.modules.state()); check(await X(2) === 0 && await pins() === '' && st.at === 3, 'how it works: together, it is as the model has it');
    check(await inView(page, 'Cable clamps/Upper arm/*') === '', 'how it works: and still is when it is together');
    await page.locator('[data-act="cut"]').click(); const cut = await page.evaluate(() => window.cadview.viewer.state.axis !== 'off'); await page.locator('[data-act="cut"]').click(); check(cut && await page.evaluate(() => window.cadview.viewer.state.axis === 'off'), 'how it works: cut open, and whole again');
    await page.locator('.cvw-run input').fill('1.3'); await page.locator('.cvw-run input').dispatchEvent('change'); await page.locator('[data-act="where"]').click(); await page.waitForTimeout(500); const more = await on(), hash = await page.evaluate(() => location.hash); check(more === all, 'how it works: where it sits shows the whole machine');
    await page.click('[data-act="all"]'); await page.waitForTimeout(100); check(await X(1) === 0 && await page.locator('[data-one]').count() === 2, 'how it works: back to the list puts the parts back'); await page.click('[data-page="wires"]'); await page.waitForTimeout(200); check(await page.locator('[data-k="wires"]').count() === 1, 'how it works: and the wires are a click away');
    await page.click('[data-page="works"]'); await page.click('[data-one="plug"]'); await page.waitForTimeout(150); const a = await inView(page, 'Cables/Upper arm/*: plug power'); await page.locator('.cvw-run input').fill('1'); await page.waitForTimeout(150); const b = await inView(page, 'Cables/Upper arm/*: plug power'); check(a === '' && b === '', `how it works: a small part stays clear of the panel, the cube and the bars, apart and together (${a}; ${b})`);
    await page.click('[data-page="wires"]'); await page.waitForTimeout(300); const wide2 = await inView(page, 'Cables/*'); check(wide2 === '', `how it works: back at the wires the whole model is in view again (${wide2})`);
    await page.evaluate(() => window.cadview.modules.close()); await page.waitForTimeout(150); check(await S() === was && await page.evaluate(() => window.cadview.viewer.items.every((i) => !i.N && !i.vc)), 'how it works: leaves nothing behind');
    await page.goto('about:blank'); await page.goto(`http://127.0.0.1:${PORT}/${DEMO}public${hash}`); await page.waitForSelector('.cvw-step'); await page.waitForTimeout(200); const again = await page.evaluate(() => window.cadview.modules.state()); check(again.one === 'grip' && again.at === 1.3 && again.where === true, `how it works: a link opens it as it was (${JSON.stringify(again)})`);
    // opened from a link or reloaded while only a few parts show and it is cut open: the rest of the model is not lost
    await page.locator('[data-act="where"]').click(); await page.locator('[data-act="cut"]').click(); await page.waitForTimeout(500); await page.reload(); await page.waitForSelector('.cvw-step'); await page.waitForTimeout(300); const cutOn = () => page.evaluate(() => window.cadview.viewer.state.axis !== 'off'), few = await on(), c0 = await cutOn(); await page.locator('[data-act="where"]').click(); const w = await on(); await page.locator('[data-act="where"]').click(); await page.click('[data-act="all"]'); await page.waitForTimeout(150); const l = await on(), c1 = await cutOn(); await page.evaluate(() => window.cadview.modules.close()); await page.waitForTimeout(150); const end = await on(), c2 = await cutOn();
    check(few < all && c0 && w === all && l === all && !c1 && end === all && !c2, `how it works: after a reload every way out brings the whole model back, uncut (${few}, ${w}, ${l}, ${end} of ${all}; cut ${c0} ${c1} ${c2})`);
    // a section the reader had made is still theirs
    await page.evaluate(() => { const a = window.cadview; a.viewer.section({ normal: [0, 1, 0], at: 1, face: false }); return a.modules.open('wiring', { page: 'works' }); }); await page.click('[data-one="plug"]'); await page.waitForTimeout(100); const own = await cutOn(); await page.click('[data-act="all"]'); check(own && await cutOn(), 'how it works: a section the reader made stays');
  }, { dark })));
  // data that fits none of the parts, on a model without wires: no mode is offered
  const cx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), pg = await cx.newPage(); await pg.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&mode=public`); await pg.waitForFunction(() => window.cadview?.viewer?.items?.length);
  const offered = await pg.evaluate(() => { const m = window.cadview.modules.all.find((x) => x.id === 'mechanisms'), v = window.cadview.viewer, one = (parts) => [{ id: 'a', n: 'A', steps: [{ say: 'x', parts }] }]; return [m.available({ v, config: one(['Nope/*']) }), m.available({ v, config: one(['*']) }), m.available({ v })].join(); }); check(offered === 'false,true,false', `how it works: offered only when the model has the parts (${offered})`); await cx.close();
  // with motion: it plays by itself once, and stops together
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${PORT}/${DEMO}public`); await page.waitForFunction(() => window.cadview?.presets?.list.length); await page.evaluate(() => window.cadview.modules.open('wiring', { page: 'works' })); await page.click('[data-one="plug"]'); await page.waitForTimeout(500); const a = await page.evaluate(() => window.cadview.modules.state().at); await page.waitForFunction(() => document.querySelector('[data-act="play"]').textContent === 'Again' && window.cadview.modules.state().at === 1, null, { timeout: 15000 }).catch(() => {}); const t = await page.locator('[data-act="play"]').innerText();
  check(a === 0 && t === 'Again', `how it works: apart for a moment, then it goes together by itself (${a}, ${t})`); await ctx.close();
}
const explainChecks = () => [addressGoes(), worksPage(), stressPage(), widgets(), heatViews(), modulesOpenAndClose(), thermalsPage(), presetViews(), presetMenu(), wiringView(), explainFramed(), explainPhone(), slowStart(), leavingRestores(), darkAndCut(), wrongPattern(), otherTab(), otherVersion(), solvedShape(), onePanel(), looksAndFrames(), structuresAddsUp()];
async function modulesOpenAndClose() {
  await demo('modules', async (page) => {
    const S = () => page.evaluate(() => JSON.stringify(window.cadview.viewer.getState())), was = await S();
    for (const id of await page.evaluate(() => window.cadview.modules.available().map((m) => m.id))) {
      const r = await page.evaluate(async (id) => { const a = window.cadview, ok = await a.modules.open(id); await new Promise((f) => setTimeout(f, 300)); return { ok, text: document.querySelector('.cvm-panel').innerText.length, bad: /undefined|NaN|\bfalse\b/.test(document.querySelector('.cvm-panel').innerText), hash: location.hash }; }, id);
      await page.waitForTimeout(450); check(r.ok && r.text > 20 && !r.bad, `modules: ${id} opens with a panel`); check((await page.evaluate(() => location.hash)).includes('module=' + id), `modules: ${id} is in the address`);
      await page.keyboard.press('Escape'); await page.waitForTimeout(80);
      const left = await page.evaluate(() => { const v = window.cadview.viewer; return { layers: v.layers.length, col: v.items.filter((i) => i.vc).length, gh: v.items.filter((i) => i.gh).length, nudge: v.bodies.filter((b) => b.N).length, panel: !document.querySelector('.cvm-panel').hidden, inset: v.inset.r }; });
      check((await S()) === was && Object.values(left).every((x) => !x), `modules: ${id} leaves nothing behind (${JSON.stringify(left)})`);
    }
  });
}

// Thermals: the load changes the sentence, time warms the motors, every page draws, fits its panel and leaves nothing
async function thermalsPage() {
  for (const [size, dark] of [[[2560, 1300], false], [[390, 844], true]]) await demo(`thermals ${size[0]}`, async (page) => {
    const say = () => page.evaluate(() => document.querySelector('.cvt .cvm-say').textContent), tag = `thermals ${size[0]}:`;
    await page.evaluate(() => window.cadview.modules.open('thermals')); const first = await say(); check(/sets the limit.*minutes/.test(first), `${tag} opens on what stops it (${first})`);
    check((await page.locator('.cvt-row.lead').count()) === 1, `${tag} one joint is marked as the limit`);
    const near = await page.evaluate(() => { const v = window.cadview.viewer, ps = [...document.querySelectorAll('.cv-pin:not([hidden])')].map((d) => { const i = d.firstChild, s = d.lastChild; return { t: s.textContent, x: parseFloat(i.style.left), y: parseFloat(i.style.top), l: s.offsetLeft, u: s.offsetTop, w: s.offsetWidth, h: s.offsetHeight }; });
      const far = (p, q) => Math.hypot(p.l + p.w / 2 - q.x, p.u + p.h / 2 - q.y); return { n: ps.length, named: ps.every((p) => /^[^:]+: /.test(p.t)), own: ps.every((p) => ps.every((q) => far(p, p) <= far(p, q) + 1)), apart: ps.every((p, i) => ps.every((q, j) => i >= j || p.l + p.w <= q.l || q.l + q.w <= p.l || p.u + p.h <= q.u || q.u + q.h <= p.u)) }; });
    check(near.n > 0 && near.named && near.own && near.apart, `${tag} every label names its joint, sits nearest its own dot and covers no other (${JSON.stringify(near)})`);
    await page.locator('input[aria-label="Load held"]').fill('0'); check(/for good/.test(await say()), `${tag} with no load it holds for good (${await say()})`);
    await page.locator('input[aria-label="Load held"]').fill('3'); const col = () => page.evaluate(() => window.cadview.viewer.items.map((i) => i.vc || '').join()), hot = await col();
    await page.locator('input[aria-label="Time since cold"]').fill('100'); check((await col()) !== hot, `${tag} the motors change colour with time`);
    for (const [name, layers] of [['Airflow', 1], ['What stops it', 0]]) {
      await page.locator('.cvt-seg button', { hasText: name }).first().click(); await page.waitForTimeout(200);
      const r = await page.evaluate(() => { const p = document.querySelector('.cvm-body'); return { layers: window.cadview.viewer.layers.length, over: p.scrollWidth - p.clientWidth, bad: /undefined|NaN|null/.test(p.innerText) }; });
      check(r.layers === layers && r.over <= 1 && !r.bad, `${tag} ${name} draws and fits (${JSON.stringify(r)})`);
    }
    check(/^Calculated, not measured · from cold, straight out/.test(await page.locator('.cvt-cap').innerText()), `${tag} the view says how sure it is and in which conditions`);
    const st = await page.evaluate(async () => { const m = window.cadview.modules; await m.open('thermals', { load: 1, pose: 'bent', t: 120 }); return m.state(); }); check(st.load === 1 && st.pose === 'bent' && st.t === 120, `${tag} reopens as it was left (${JSON.stringify(st)})`);
    await page.evaluate(() => window.cadview.modules.close()); check((await page.locator('.cvt-cap').count()) === 0, `${tag} the caption goes with the module`);
  }, { size, dark });
}
// presets: each shows what it says, steps like slides, has a link that opens it, and leaves the view as it was
async function presetViews() {
  await demo('presets', async (page) => {
    const S = () => page.evaluate(() => JSON.stringify(window.cadview.viewer.getState())), was = await S();
    await page.evaluate(() => window.cadview.presets.open('elbow-clamps')); await page.waitForTimeout(500);
    const a = await page.evaluate(() => { const v = window.cadview.viewer, c = document.querySelector('.cv-cap'), of = (q) => v.match(q).map((k) => v.items[k]); return { say: c.innerText, solid: of(['Cables/*', 'Cable clamps/*']).every((i) => i.on && !i.gh), ghost: of(['Structure/*']).every((i) => i.on && i.gh > 0), off: of(['Covers/*']).every((i) => !i.on), pins: document.querySelectorAll('.cv-pin').length, hash: location.hash }; });
    check(/2 of 4/.test(a.say) && /each side of the joint/.test(a.say) && a.solid && a.ghost && a.off && a.pins === 2, `presets: shown, see-through and hidden parts, words and labels as written (${JSON.stringify(a)})`);
    check(a.hash.includes('preset=elbow-clamps') && !a.hash.includes('view='), 'presets: its link is in the address');
    await page.getByRole('button', { name: 'Next view' }).click(); await page.waitForTimeout(150);
    const b = await page.evaluate(() => ({ id: window.cadview.presets.active, q: window.cadview.viewer.joints.map((j) => j.q), gh: window.cadview.viewer.items.some((i) => i.gh) }));
    check(b.id === 'folded' && b.q[0] === -40 && b.q[1] === 110 && !b.gh, `presets: next goes on, posed (${JSON.stringify(b)})`);
    await page.getByRole('button', { name: 'Previous view' }).click(); await page.getByRole('button', { name: 'Previous view' }).click(); await page.waitForTimeout(300);
    check((await page.evaluate(() => window.cadview.presets.active + window.cadview.modules.current)) === 'wireswiring', 'presets: one that names a module opens it');
    await page.evaluate(() => window.cadview.presets.open('cut')); await page.waitForTimeout(250);
    check(await page.evaluate(() => window.cadview.modules.current === null && window.cadview.viewer.state.axis !== 'off' && window.cadview.viewer.cutLines.visible), 'presets: the next one closes the module and cuts the model');
    await page.keyboard.press('Escape'); await page.waitForTimeout(100); check((await S()) === was && await page.evaluate(() => document.querySelector('.cv-cap').hidden), 'presets: Esc puts everything back');
    await page.evaluate(() => { location.hash = '#preset=folded'; }); await page.waitForTimeout(300); check(await page.evaluate(() => window.cadview.presets.active) === 'folded', 'presets: a link clicked on the page opens it');
  }, { });
  await demo('presets by link', async (page) => { await page.waitForTimeout(300); check(await page.evaluate(() => window.cadview.presets.active === 'elbow-clamps' && window.cadview.viewer.items.some((i) => i.gh)), 'presets: a link opens the page on it'); }, { hash: '#preset=elbow-clamps', dark: true });
}
// the Explain menu: modules on top, a picture per preset that shows something, the view left alone; and writing one from the view
async function presetMenu() {
  await demo('explain menu', async (page) => {
    const S = () => page.evaluate(() => JSON.stringify(window.cadview.viewer.getState()) + document.querySelectorAll('.cv-sidehead button:disabled').length), was = await S();
    await page.locator('.cv-mb[aria-label="Explain"]').click(); await page.waitForFunction(() => [...document.querySelectorAll('.cv-explain img')].length === 4 && [...document.querySelectorAll('.cv-explain img')].every((i) => i.src && i.complete));
    const m = await page.evaluate(async () => { const spread = (i) => { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (Math.abs(d[k] - d[0]) + Math.abs(d[k + 1] - d[1]) + Math.abs(d[k + 2] - d[2]) > 60) n++; return n / (d.length / 4); };
      return { mods: document.querySelectorAll('.cv-exmod').length, groups: [...document.querySelectorAll('.cv-explain > i')].map((x) => x.textContent), ink: [...document.querySelectorAll('.cv-explain img')].map((i) => +spread(i).toFixed(3)), same: new Set([...document.querySelectorAll('.cv-explain img')].map((i) => i.src)).size }; });
    check(m.mods === 3 && m.groups.join() === 'Wiring,Pose,Inside' && m.ink.every((x) => x > 0.02) && m.same === 4, `explain menu: three modules, presets by topic, each with its own picture (${JSON.stringify(m)})`); check((await S()) === was, 'explain menu: making the pictures leaves the view alone');
    await page.locator('[data-preset="elbow-clamps"]').click(); await page.waitForTimeout(300); const shown = () => page.evaluate(() => { const v = window.cadview.viewer; return JSON.stringify([v.items.map((i) => +i.on), v.items.map((i) => i.gh), v.cam.q.toArray().map((x) => +x.toFixed(2)), v.cam.target.toArray().map((x) => Math.round(x)), Math.round(Math.log(v.cam.dist) * 8)]); }), a = await shown();
    await page.locator('.cv-mb[aria-label="Explain"]').click(); await page.getByRole('button', { name: '+ Copy this view as a preset' }).click(); await page.getByLabel('Name').fill('My view'); await page.getByLabel('What to look at').fill('Look here.');
    const j = JSON.parse(await page.locator('.cv-author textarea').inputValue()); check(j.id === 'my-view' && j.say === 'Look here.' && j.only.includes('Cables/*') && j.hide === undefined, `explain menu: a preset written from the view names groups (${JSON.stringify(j.only)})`);
    await page.evaluate((j) => { const p = window.cadview.presets; p.close(); p.set([j, { ...j, id: 'other' }]); return p.open('my-view'); }, j); await page.waitForTimeout(200); check((await shown()) === a, 'explain menu: and opens as the same view');
  }, { mode: 'internal' });
  const ctx = await browser.newContext(), page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&mode=public`); await page.waitForFunction(() => window.cadview?.viewer?.model); await page.waitForTimeout(300);
  check(await page.locator('.cv-mb[aria-label="Explain"]').isHidden(), 'explain menu: not there on a model with nothing to explain'); await ctx.close();
}
// wiring: one coat however many parts lie behind each other, the wires at full strength through it, a click follows one
async function wiringView() {
  for (const dark of [false, true]) await demo(`wiring ${dark ? 'dark' : 'light'}`, async (page) => {
    await page.evaluate(() => window.cadview.modules.open('wiring')); await page.waitForTimeout(300);
    const r = await page.evaluate(() => {
      const v = window.cadview.viewer, c = v.canvas, g = document.createElement('canvas'); g.width = c.width; g.height = c.height; const k = g.getContext('2d', { willReadFrequently: true });
      const shot = () => { v.renderNow(); k.drawImage(c, 0, 0); return k.getImageData(0, 0, g.width, g.height).data; }, far = (a, b) => { let m = 0, n = 0; for (let i = 0; i < a.length; i += 4) { const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (d > 2) n++; m = Math.max(m, d); } return [m, n]; };
      // the same place through everything, and through the outermost part alone: no darker
      const wires = v.match(['Cables/*', 'Cable clamps/*']), all = shot(); for (const i of wires) v.items[i].holder.visible = false; const glass = shot(); for (const it of v.items) it.holder.visible = false; const empty = shot(); v.refresh();
      let strong = 0; for (let i = 0; i < all.length; i += 4) if (all[i] - all[i + 2] > 90) strong++;
      return { glass: far(glass, empty), strong };
    });
    check(r.glass[0] > 12 && r.glass[0] < 110 && r.glass[1] > 5000, `wiring: the rest is faint but has a shape (at most ${r.glass[0]} of 255 off the background, over ${r.glass[1]} px)`); check(r.strong > 900, `wiring: the cable shows through at full strength (${r.strong} px)`);
    const at = await page.evaluate(() => { const v = window.cadview.viewer, it = v.items[v.match('Cables/Forearm/*: cable')[0]], r = v.canvas.getBoundingClientRect(); for (let f = 0.2; f < 0.9; f += 0.02) { const q = v.toScreen(new v.THREE.Vector3(300 + 180 * f, 28, 134).applyMatrix4(it.holder.matrix)); if (v.hitAt(q[0] + r.left, q[1] + r.top)?.it === it) return [q[0] + r.left, q[1] + r.top]; } return null; });
    await page.mouse.click(...at); await page.waitForTimeout(150); const f = await page.evaluate(() => ({ st: window.cadview.modules.state(), pin: document.querySelector('.cv-pin')?.textContent, sel: window.cadview.viewer.selection.length, measure: !document.querySelector('.cv-measure').hidden }));
    check(f.st.run === 'Arm cable' && f.pin === 'Arm cable' && !f.sel && !f.measure, `wiring: a click on a wire follows it and says its name (${JSON.stringify(f)})`);
    // its dot is on the cable itself, and rocking the model about the middle of the view never makes the label change sides
    const rock = await page.evaluate(() => {
      const v = window.cadview.viewer, V = v.THREE.Vector3, it = v.items[v.match('Cables/Forearm/*: cable')[0]], c0 = v.getState(), i = document.querySelector('.cv-pin i'), s = document.querySelector('.cv-pin span'), num = (k) => parseFloat(i.style[k]);
      const r = v.canvas.getBoundingClientRect(), hit = v.hitAt(num('left') + r.left, num('top') + r.top), { l, r: rr } = v.inset, mid = (l + v.host.clientWidth - rr) / 2, real = v.toScreen; let turns = 0, was = null, seen = 0;
      try { for (let n = 0; n < 31; n++) { v.toScreen = (q) => { const p = real(q); p[0] = mid + (n % 2 ? 25 : -25); return p; }; v.setState(c0); const right = s.offsetLeft > num('left'); if (was !== null && right !== was) turns++; was = right; seen++; } } finally { v.toScreen = real; v.setState(c0); }
      return { on: hit?.it?.p.g || null, turns, seen, moved: Math.round(mid) };
    });
    check(/Cables/.test(rock.on || ''), `wiring: the dot sits on the cable (${rock.on})`); check(rock.seen === 31 && rock.turns === 0, `wiring: the label keeps its side while its dot rocks about the middle (${rock.turns} changes in 30)`);
    await page.evaluate(() => { const v = window.cadview.viewer; v.setPose({ Forearm: 60 }); v.section({ normal: [0, 1, 0], at: 0, face: false }); }); await page.waitForTimeout(150); check(await page.evaluate(() => { const v = window.cadview.viewer; return v.cutLines.visible && v.cutFaint.visible && v.items.some((i) => i.gh); }), 'wiring: works posed and cut open');
    await page.locator('[data-k="clamps"]').dblclick(); await page.waitForTimeout(100); await page.locator('[data-p="Forearm"]').click(); const o = await page.evaluate(() => { const v = window.cadview.viewer; return { st: window.cadview.modules.state(), clamps: v.match('Cable clamps/*').every((k) => v.items[k].on), plugs: v.match('Cables/*plug*').some((k) => v.items[k].on) }; });
    check(o.st.show.join() === 'clamps' && o.st.place === 'Forearm' && o.clamps && !o.plugs, `wiring: clamps alone, one place (${JSON.stringify(o.st)})`);
    const hash = await page.evaluate(async () => { await new Promise((f) => setTimeout(f, 500)); return location.hash; }); await page.goto('about:blank'); await page.goto(`http://127.0.0.1:${PORT}/${DEMO}public${hash}`); await page.waitForFunction(() => window.cadview?.modules?.current); await page.waitForTimeout(200);
    check((await page.evaluate(() => JSON.stringify(window.cadview.modules.state()))) === JSON.stringify(o.st), 'wiring: a link opens it as it was');
  }, { dark });
}
// a page round the viewer opens a preset or a module by message
async function explainFramed() {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' }), page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${PORT}/index.html`);
  const r = await page.evaluate(async (src) => { document.body.innerHTML = `<iframe src="${src}" style="width:900px;height:600px"></iframe>`; const f = document.querySelector('iframe'), said = []; window.addEventListener('message', (e) => e.data?.cadview && said.push(e.data.cadview));
    const until = async (fn) => { for (let i = 0; i < 100; i++) { const x = said.find(fn); if (x) return x; await new Promise((r) => setTimeout(r, 50)); } return null; }, ask = (c) => { const id = Math.random(); f.contentWindow.postMessage({ cadview: { ...c, id } }, '*'); return until((x) => x.id === id); };
    const ready = await until((x) => x.event === 'explain-ready'), a = await ask({ do: 'preset', arg: 'folded' }), b = await ask({ do: 'module', arg: 'wiring' }); return { n: ready?.presets.length, mods: ready?.modules, a: a?.result, b: b?.result, last: said.filter((x) => x.event === 'explain').pop() }; }, `/${DEMO}public`);
  check(r.n === 4 && r.a === true && r.b === true && r.last.module === 'wiring' && r.last.preset === null, `explain by message: presets listed and opened, a module opened (${JSON.stringify(r)})`); await ctx.close();
}
// ---- what a module or preset may not break (the viewer's owner, 2026-12-25). Each was seen to fail with the code it guards taken out.
const everyModule = (page) => page.evaluate(() => window.cadview.modules.available().map((m) => m.id));
// a reader's own view (a part hidden, one see-through, posed, cut, parallel, an undo step) is there again after every module and preset
async function leavingRestores() {
  await demo('leaving', async (page) => {
    await page.evaluate(() => { const v = window.cadview.viewer; v.setPose({ Forearm: 35 }); v.section({ axis: 'y', at: 3 }); v.items[2].on = false; v.refresh(); v.setSeeThrough([4], true); v.turn(0.2, 0.1); });
    const S = () => page.evaluate(() => JSON.stringify([window.cadview.viewer.getState(), document.querySelector('.cv-sidehead .cv-ib').disabled])), was = await S(), bad = [];
    for (const id of await everyModule(page)) { await page.evaluate((id) => window.cadview.modules.open(id), id); await page.waitForTimeout(350); if ((await S()) === was) bad.push(id + ' did nothing'); await page.evaluate(() => window.cadview.modules.close()); if ((await S()) !== was) bad.push(id); }
    for (const id of ['elbow-clamps', 'wires', 'folded', 'cut']) { await page.evaluate((id) => window.cadview.presets.open(id), id); await page.waitForTimeout(150); await page.evaluate(() => window.cadview.presets.close()); if ((await S()) !== was) bad.push('preset ' + id); }
    check(!bad.length, `leaving: the reader's hidden, see-through, posed and cut view is back after every module and preset (${bad.join(', ') || 'all'})`);
    await page.evaluate(() => window.cadview.undoVis(false)); check(await page.evaluate(() => { const v = window.cadview.viewer; return !v.items[4].see && !v.items[2].on; }), 'leaving: undo goes back one step of the reader\'s own, not through what a preset hid');
  });
}
// every module on a dark page with the model cut open: it draws, the cut stays, and is there afterwards
async function darkAndCut() {
  await demo('dark and cut', async (page) => {
    await page.evaluate(() => window.cadview.viewer.section({ normal: [0, 1, 0], at: 0, face: false })); await page.waitForTimeout(150); const bad = [];
    for (const id of await everyModule(page)) {
      const r = await page.evaluate(async (id) => { const a = window.cadview, v = a.viewer; await a.modules.open(id); await new Promise((f) => setTimeout(f, 350)); const p = document.querySelector('.cvm-panel'), lum = (c) => { const [r, g, b] = c.match(/[\d.]+/g).map(Number); return (r + g + b) / 3; };
        const o = { ok: !a.modules.failed, cut: v.state.axis !== 'off' && (v.cutLines.visible || v.cutFaint.visible), panel: lum(getComputedStyle(p).backgroundColor), ink: lum(getComputedStyle(p.querySelector('.cvm-say')).color), pale: 0 };
        v.renderNow(); const c = document.createElement('canvas'); c.width = 200; c.height = 120; const g = c.getContext('2d'); g.drawImage(v.canvas, 0, 0, 200, 120); const d = g.getImageData(0, 0, 200, 120).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 660) n++; o.pale = n / 24000; a.modules.close(); o.after = v.state.axis !== 'off'; return o; }, id);
      if (!r.ok || !r.cut || !r.after || r.panel > 60 || r.ink < 180 || r.pale > 0.05) bad.push(id + JSON.stringify(r));
    }
    check(!bad.length, `dark and cut: every module works there (${bad.join('; ') || 'all'})`);
  }, { dark: true });
}
// Back, and the address edited with the page open, end where the address says: between two views, two modes, a preset and a
// plain view; also when the screen draws no frames (2026-12-28: the caption changed and the camera stayed behind).
async function addressGoes() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), page = await ctx.newPage(), errs = [], bad = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${PORT}/${DEMO}public`); await page.waitForFunction(() => window.cadview?.presets?.list.length); await page.waitForTimeout(700);
  const S = () => page.evaluate(() => { const a = window.cadview, c = a.viewer.cam; return { hash: location.hash, on: a.modules.current + '/' + a.presets.active + '/' + (document.querySelector('.cv-area').value || 'whole'), eye: [...c.q.toArray(), ...c.target.toArray(), c.dist], off: a.viewer.items.filter((i) => !i.on).map((i) => i.k).join() }; });
  const stops = [], keep = async (n, f) => { await page.evaluate(f); await page.waitForTimeout(1500); stops.push({ n, ...await S() }); };
  await keep('plain', () => {}); await keep('turned', () => { const v = window.cadview.viewer; v.turn(0.9, 0.3); v.items[2].on = false; v.refresh(); });
  await keep('mode', () => window.cadview.modules.open('wiring')); await keep('mode turned', () => window.cadview.viewer.turn(0.8, 0.2)); await keep('other mode', () => window.cadview.modules.open('thermals')); await page.evaluate(() => window.cadview.modules.close());
  await keep('preset', () => window.cadview.presets.open('folded')); await keep('other preset', () => window.cadview.presets.open('elbow-clamps')); await page.evaluate(() => window.cadview.presets.close());
  const area = await page.evaluate(() => [...document.querySelector('.cv-area').options].map((o) => o.value).filter(Boolean).pop()); await page.selectOption('.cv-area', area); await keep('area', () => {}); await keep('preset in an area', () => window.cadview.presets.open('folded'));
  const at = async (w, how) => { await page.waitForTimeout(1500); const x = await S(); if (x.on !== w.on) bad.push(`${how} ${w.n}: ${x.on}`); if (x.off !== w.off) bad.push(`${how} ${w.n}: other parts hidden`); if (x.eye.some((k, i) => Math.abs(k - w.eye[i]) > 2e-3 * (1 + Math.abs(w.eye[i])))) bad.push(`${how} ${w.n}: the camera is elsewhere`); };
  const path = [0, 1, 0, 2, 3, 4, 5, 6, 1, 5, 3, 6, 0, 8, 0, 8, 5, 8, 2, 7, 6, 7, 0].map((i) => stops[i]);
  for (const w of path) { await page.evaluate((h) => { location.hash = h; }, w.hash); await at(w, 'edited to'); }
  for (const w of path.slice(0, -1).reverse()) { await page.goBack(); await at(w, 'back to'); }
  await page.evaluate(() => { window.requestAnimationFrame = () => 0; }); await page.evaluate((h) => { location.hash = h; }, stops[5].hash); await at(stops[5], 'without frames, to');
  check(!bad.length && !errs.length, `address: edited, and Back, the camera, mode and parts are the ones it names (${[...bad, ...errs].join('; ') || path.length * 2 + ' moves'})`);
  // a link to the model with no mode open stays so on a page that starts in one
  await page.goto(`http://127.0.0.1:${PORT}/${ROVER}public`); await page.waitForFunction(() => window.cadview?.modules?.current === 'morphology'); await page.evaluate(() => window.cadview.modules.close()); await page.waitForTimeout(700); const plain = page.url();
  const p2 = await ctx.newPage(); await p2.goto(plain); await p2.waitForFunction(() => window.cadview?.viewer?.model); await p2.waitForTimeout(1200); const cur = await p2.evaluate(() => window.cadview.modules.current); check(/view=/.test(plain) && cur === null, `address: a link with no mode open opens none (${cur})`); await ctx.close();
}
// a pattern that matches nothing is said on screen, and the rest of the preset still shows
async function wrongPattern() {
  await demo('wrong pattern', async (page) => {
    const r = await page.evaluate(async () => { const a = window.cadview, say = console.warn; console.warn = () => {}; a.presets.set([{ id: 'x', n: 'X', say: 'Look.', only: ['Cables/*', 'Gone/*'], cam: { fit: ['Nowhere'] } }, { id: 'y', n: 'Y', say: 'Look.' }]); await a.presets.open('x'); const t = document.querySelector('.cv-cap').innerText, on = a.viewer.items.filter((i) => i.on).length; await a.presets.open('y'); console.warn = say; return { t, on, clean: document.querySelector('.cv-capskip').hidden, n: a.viewer.match('Cables/*').length }; });
    check(/Skipped.*Gone\/\*.*Nowhere/.test(r.t) && r.on === r.n && r.clean, `wrong pattern: a skipped line on screen, gone on the next one (${JSON.stringify(r)})`);
  });
}
// another version under an open module or preset: open again if it can be, else closed with the reader's view back
async function otherVersion() {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message)); await page.goto(`http://127.0.0.1:${PORT}/index.html?src=arm-versions.json&mode=public`); const ready = () => page.waitForFunction(() => window.cadview?.presets?.list.length); await ready();
  const go = async (n) => { await page.evaluate((n) => window.cadview.show('arm', n), n); await page.waitForTimeout(500); }, now = () => page.evaluate(() => { const a = window.cadview, v = a.viewer; return { v: v.model.v, m: a.modules.current, p: a.presets.active, off: v.items.filter((i) => !i.on).map((i) => i.k).join(), gh: v.items.filter((i) => i.gh).length, vc: v.items.filter((i) => i.vc).length, panel: !document.querySelector('.cvm-panel').hidden, in: v.inset.r }; });
  await go(1); await page.evaluate(() => { const v = window.cadview.viewer; v.items[1].on = false; v.refresh(); window.cadview.motion.start(); return window.cadview.modules.open('thermals'); }); check(!(await page.evaluate(() => window.cadview.motion.playing)), 'other version: opening a module stops a playing motion'); await go(2); const a = await now();
  check(a.v === 2 && !a.m && !a.panel && a.off === '1' && !a.gh && !a.vc && !a.in, `other version: a module without a study there closes and leaves the reader's view (${JSON.stringify(a)})`);
  await page.evaluate(() => window.cadview.modules.open('wiring', { run: 'Arm cable' })); await go(1); const b = await now(); check(b.v === 1 && b.m === 'wiring' && b.gh > 0 && (await page.evaluate(() => window.cadview.modules.state().run)) === 'Arm cable', `other version: one that has what it needs opens again as it was (${JSON.stringify(b)})`);
  await page.evaluate(() => window.cadview.modules.close()); check((await now()).off === '1', 'other version: and closing it then brings the reader\'s view back');
  await page.evaluate(() => window.cadview.presets.open('elbow-clamps')); await go(2); const c = await now(); check(c.v === 2 && c.p === 'elbow-clamps' && c.gh > 0, `other version: a preset stays (${JSON.stringify(c)})`); await page.evaluate(() => window.cadview.presets.close()); check((await now()).off === '1' && !errs.length, `other version: and closes to the reader's view (${errs.join() || 'no errors'})`); await ctx.close();
}
// another tab straight after changing modules: the address still named the module before, which was then tried on the new model
async function otherTab() {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' }), page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${PORT}/index.html?src=two-arms.json&mode=public`); await page.waitForFunction(() => window.cadview?.modules?.available().length);
  await page.evaluate(() => window.cadview.modules.open('structures')); await page.waitForTimeout(700);
  const r = await page.evaluate(async () => {
    const a = window.cadview, said = []; new MutationObserver((l) => { for (const m of l) { const t = m.target.textContent || ''; if (/has no .* study/.test(t) && t.length < 90) said.push(t); } }).observe(document.body, { subtree: true, childList: true, characterData: true });
    a.modules.close(); await a.modules.open('wiring'); await a.show('old', 1); await new Promise((f) => setTimeout(f, 900)); return { said, mod: a.modules.current, hash: location.hash.includes('module=wiring') && !location.hash.includes('structures') };
  });
  check(!r.said.length && r.mod === 'wiring' && r.hash, `other tab: the open module goes along, no other is tried (${JSON.stringify(r)})`); await ctx.close();
}
// solved on another shape: said by the parts' fingerprints, whatever the version numbers
async function solvedShape() {
  const cvs = (h) => { const j = Buffer.from(JSON.stringify(h)), n = Buffer.alloc(4); n.writeUInt32LE(j.length); return Buffer.concat([Buffer.from('CVS1'), n, j, Buffer.alloc((4 - j.length % 4) % 4)]); };
  await demo('solved shape', async (page) => {
    const parts = await page.evaluate(() => { const v = window.cadview.viewer; return Object.fromEntries(v.match('Cable clamps/*').map((k) => [(v.items[k].p.g + '/' + v.items[k].label), v.items[k].p.h])); }), keys = Object.keys(parts), foot = async (solved) => {
      await page.evaluate(({ bytes }) => { const a = window.cadview, m = a.modules.all.find((x) => x.id === 'thermals'); a.modules.close(); m._open ||= m.open; m._state ||= m.state; m.open = (c) => { c.panel.append(c.el('p', { text: 'x' })); }; m.state = () => ({}); const s = window.__src ||= a.modules.setSource; s?.({ thermals: URL.createObjectURL(new Blob([new Uint8Array(bytes)])) }); return a.modules.open('thermals'); }, { bytes: [...cvs({ format: 'cvs', module: 'thermals', known: 'simulated', solved: { shape: 'v99', ...solved } })] });
      return page.evaluate(() => [document.querySelector('.cvm-foot .cvm-warn')?.textContent || '', document.querySelector('.cvm-foot').textContent]); };
    const same = await foot({ parts }), one = await foot({ parts: { ...parts, [keys[1]]: 'other' } }), none = await foot({});
    check(keys.some((k) => /<2>$/.test(k)) && same[0] === '' && /has changed since/.test(one[0]) && none[0] === '' && /not known/.test(none[1]), `solved shape: a changed part is named by its fingerprint, an unchanged one on another version is not (${JSON.stringify([same[0], one[0], none[0]])})`);
  });
}
// a model with stress results: their panel makes way for a module's and comes back
async function onePanel() {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' }), page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${PORT}/index.html?src=stress-wires.json&mode=public`); await page.waitForFunction(() => window.cadview?.modules?.available().length); await page.waitForTimeout(200);
  const both = () => page.evaluate(() => [!document.querySelector('.cv-res').hidden, !document.querySelector('.cv-scale').hidden, !document.querySelector('.cvm-panel').hidden, window.cadview.viewer.state.result].join()), a = await both(); await page.evaluate(() => window.cadview.modules.open('wiring')); const b = await both(); await page.evaluate(() => window.cadview.modules.close()); const c = await both();
  check(a === 'true,true,false,0' && b === 'false,false,true,-1' && c === a, `one panel: stress results and a module never show together (${[a, b, c].join(' | ')})`); await ctx.close();
}
// colours by value through a theme switch, photo mode and Changes; small movements in the cut and the clip planes; frames that write nothing
async function looksAndFrames() {
  await demo('looks', async (page) => {
    const r = await page.evaluate(async () => {
      const a = window.cadview, v = a.viewer, wait = (t) => new Promise((f) => setTimeout(f, t)), k = v.match('Motors/Upper arm/*')[0], it = v.items[k], red = () => { const c = it.mesh.material.color; return it.mesh.material === it.vcM && c.r > 2 * c.g; }, o = {};
      v.setPartColor({ [k]: '#d02020' }); o.plain = red(); document.documentElement.dataset.theme = 'dark'; await wait(80); o.dark = red(); v.setPhoto(true); o.photo = red(); v.setPhoto(false); v.compare(null); o.changes = red(); v.setPartColor({ 'Cable clamps/Upper arm/*<2>': '#00f' }); o.second = v.items.filter((i) => i.vc).length; v.setPartColor(null); o.off = it.mesh.material === it.mat;
      v.section({ normal: [0, 0, 1], at: 130, face: false }); await wait(80); const seg = () => v.cutLines.geometry.attributes.instanceStart.data.array.slice(0, 4000).join(), was = seg(), far = v.camera.far; v.setBodyNudge({ Forearm: new v.THREE.Matrix4().makeTranslation(0, 0, 9) }); await wait(80); o.cut = seg() !== was; o.far = v.camera.far > far; v.setBodyNudge(null); await wait(80); o.back = seg() === was && v.camera.far === far;
      await wait(500); let writes = 0; const rep = history.replaceState; history.replaceState = (...x) => { writes++; return rep.apply(history, x); }; let n = 0, menus = 0; const mo = new MutationObserver((l) => { menus += l.length; }); mo.observe(document.querySelector('.cv-tools'), { subtree: true, attributes: true }); const off = v.onFrame(() => { n++; v.setPartColor({ [k]: n % 2 ? '#d02020' : '#2020d0' }); v.setBodyNudge({ Forearm: new v.THREE.Matrix4().makeTranslation(0, 0, n % 5) }); return true; });
      await wait(900); off(); mo.disconnect(); o.frames = n > 3; o.writes = writes; o.menus = menus; history.replaceState = rep; return o; });
    check(Object.entries(r).every(([k, x]) => (k === 'second' ? x === 1 : k === 'writes' || k === 'menus' ? x === 0 : x === true)), `looks: colours by value survive theme, photo mode and Changes; a nudge moves the cut and the clip planes; frames write no address and no menus (${JSON.stringify(r)})`);
  });
}
// a model that takes a while: the page must not write its empty view into the address first and then open on that
async function slowStart() {
  for (const hash of ['', '#module=wiring', '#preset=folded']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, reducedMotion: 'reduce' }), page = await ctx.newPage(); await page.route('**/arm-demo.cvz', async (r) => { await new Promise((f) => setTimeout(f, 1300)); await r.continue(); });
    await page.goto(`http://127.0.0.1:${PORT}/${DEMO}public${hash}`); await page.waitForTimeout(900); const early = await page.evaluate(() => location.hash);
    await page.waitForFunction(() => window.cadview?.presets?.list.length); await page.waitForTimeout(500);
    const r = await page.evaluate(() => { const v = window.cadview.viewer, d = new v.THREE.Vector3(0, 0, 1).applyQuaternion(v.cam.q); return { z: +d.z.toFixed(2), top: v.inset.t, on: window.cadview.modules.current || window.cadview.presets.active, bar: document.querySelector('.cv-tools').getBoundingClientRect().bottom - document.querySelector('.cv-view').getBoundingClientRect().top }; });
    check(early === hash && r.z < 0.9 && (!hash || (hash.endsWith(r.on) && r.top >= r.bar)), `slow start ${hash || 'plain'}: opens as asked, clear of the toolbar on a phone (address meanwhile “${early}”, ${JSON.stringify(r)})`); await ctx.close();
  }
}
async function explainPhone() {
  for (const size of [[390, 780], [1280, 700], [2560, 1300]]) await demo(`explain ${size[0]}`, async (page) => {
    const bad = []; await page.locator('.cv-mb[aria-label="Explain"]').click(); await page.waitForTimeout(400);
    bad.push(...await page.evaluate(() => { const p = document.querySelector('.cv-expop'), a = p.getBoundingClientRect(), q = document.querySelector('.cv-view').getBoundingClientRect(), out = []; if (a.left < q.left || a.right > q.right || a.bottom > q.bottom || p.scrollWidth > p.clientWidth + 1) out.push('menu outside');
      for (const c of p.querySelectorAll('button')) { c.scrollIntoView({ block: 'nearest' }); const k = c.getBoundingClientRect(); if (!c.contains(document.elementFromPoint(k.left + k.width / 2, k.top + k.height / 2))) out.push('menu covered: ' + c.textContent); } return out; })); await page.keyboard.press('Escape');
    for (const go of ["presets.open('elbow-clamps')", "presets.open('wires')", "modules.open('wiring')", "modules.open('thermals')"]) {
      await page.evaluate((go) => { const a = window.cadview; a.presets.close(); return new Function('a', 'return a.' + go)(a); }, go); await page.waitForTimeout(250);
      bad.push(...await page.evaluate((go) => { const out = [], q = document.querySelector('.cv-view').getBoundingClientRect(), box = (s) => { const e = document.querySelector(s); return e && !e.hidden && e.offsetParent !== null ? e.getBoundingClientRect() : null; };
        const seen = ['.cvm-panel', '.cv-cap', '.cv-play', '.cv-tools', '.cv-flip', '.cv-cube'].map((s) => [s, box(s)]).filter((x) => x[1]);
        for (const [s, r] of seen) if (r.left < q.left - 1 || r.right > q.right + 1 || r.top < q.top - 1 || r.bottom > q.bottom + 1) out.push(`${go}: ${s} outside`);
        for (const [s, a] of seen) for (const [t, b] of seen) if (s < t && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.push(`${go}: ${s} on ${t}`);
        for (const b of document.querySelectorAll('.cv-cap button, .cvm-head button')) { const r = b.getBoundingClientRect(); if (r.width && !b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))) out.push(`${go}: covered ${b.getAttribute('aria-label')}`); } return out; }, go));
      if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT.replace('.png', `-explain-${size[0]}-${go.replace(/\W+/g, '-')}.png`) });
    }
    check(!bad.length, `explain ${size.join(' x ')}: panel, caption and buttons inside and clear of each other (${bad.join('; ') || 'all'})`);
  }, { size });
}

// The modes of a machine that moves about (examples/record_demo.py): the bar, one moment for all, the cameras, trimming, and everything put back.
const ROVER = 'index.html?src=examples/record-demo.json&mode=';
async function modesOf(dark) {
  const errs = [], ctx = await browser.newContext({ viewport: dark ? { width: 2560, height: 1300 } : { width: 1280, height: 720 }, colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' }), page = await ctx.newPage(), L = dark ? 'modes dark 2560' : 'modes 1280'; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/${ROVER}public`); await page.waitForFunction(() => window.cadview?.modules?.current === 'morphology');
  const bar = await page.evaluate(() => [...document.querySelectorAll('.cv-mode')].map((b) => b.dataset.mode).join()); check(bar === 'morphology,actuation,dynamics,heat,playback,cfd,team,story,own', `${L}: the bar has the modes asked for, in order, without the one that has no study (${bar})`);
  const go = async (id) => { await page.locator(`.cv-mode[data-mode="${id}"]`).click(); await page.waitForFunction((x) => window.cadview.modules.current === x && !document.querySelector('.cvm-wait'), id); await page.waitForTimeout(80); };
  const first = await page.evaluate(() => { window.cadview.modules.close(); const c = window.cadview.viewer.cam; return [...c.q.toArray(), c.dist]; });
  await go('playback'); await page.evaluate(() => { const S = window.cadview.modules.stage; S.clock.set(1); S.clock.trim(0.5, 3); });
  const a = await page.evaluate(() => { const v = window.cadview.viewer; v.turn(0.3, 0.1); return { q: v.cam.q.toArray(), d: v.cam.dist }; }); await go('dynamics');
  const b = await page.evaluate(() => { const v = window.cadview.viewer, S = window.cadview.modules.stage; return { q: v.cam.q.toArray(), d: v.cam.dist, t: S.clock.t, a: S.clock.a, arm: v.joints[0].q }; });
  check(a.q.every((x, i) => Math.abs(x - b.q[i]) < 1e-3) && Math.abs(a.d - b.d) < 1 && b.t === 1 && b.a === 0.5, `${L}: the next mode keeps the camera, the moment and the trim (${JSON.stringify([b.t, b.a])})`);
  check(Math.abs(b.arm - 50) < 0.5, `${L}: the joints stand as recorded at that moment (${b.arm.toFixed(2)})`);
  // a quarter of the circle: turned by 90 degrees; the hull's own matrix says so, and picking finds it there
  const m = await page.evaluate(() => { const A = window.cadview, v = A.viewer, S = A.modules.stage; S.setCam('follow'); S.clock.trim(0, 4); S.clock.set(1); const M = v.bodies[0].M.elements, r = v.canvas.getBoundingClientRect(), s = v.toScreen(new v.THREE.Vector3(0, 0, 0)), h = v.hitAt(s[0] + r.left, s[1] + r.top); return { x: [M[0], M[1], M[2]], hit: h?.it.p.n, at: [M[12], M[13], M[14]] }; });
  check(Math.abs(m.x[1] - 1) < 0.02 && m.hit === 'Hull' && m.at.every((x) => Math.abs(x) < 1e-6), `${L}: turned as recorded, kept in the middle, and picked where it is drawn (${JSON.stringify(m)})`);
  const floor = () => page.evaluate(() => { const v = window.cadview.viewer, g = [], lines = []; [...v.layers].forEach((o) => o.traverse((x) => { if (x.isMesh && x.material.uniforms?.cell) g.push(x.position.z); if (x.isLineSegments && !x.isLineSegments2) lines.push(x); })); const S = window.cadview.modules.stage, k = S.records.h.m || 1000; let low = 1e9; for (let i = 0; i < S.record.n; i++) low = Math.min(low, S.record.pos[3 * i + 2]); return [g[0], low * k + Math.min(...v.items.map((i) => i.lo.z)), lines.length]; }), f0 = await floor();
  await page.evaluate(() => { const S = window.cadview.modules.stage, P = S.record.pos; window._z = P.slice(); for (let i = 0; i < S.record.n; i++) P[3 * i + 2] = 0.05 * i / S.record.n + 0.02; S.load(S.record.id); S.clock.trim(0, 4); S.clock.set(1); }); const f1 = await floor(); await page.evaluate(() => { const S = window.cadview.modules.stage; S.record.pos.set(window._z); S.load(S.record.id); S.clock.trim(0, 4); S.clock.set(1); }); check([f0, f1].every((f) => Math.abs(f[0] - f[1]) < 1 && !f[2]) && f1[0] - f0[0] > 10, `${L}: it stands on the floor, also on a run that climbs (${[f0, f1].map((f) => f.map((x) => x.toFixed(0)).join()).join(' | ')})`);
  const cams = await page.evaluate(() => { const A = window.cadview, v = A.viewer, S = A.modules.stage, out = {}; for (const c of ['still', 'follow', 'chase', 'ground', 'path']) { S.setCam(c); S.clock.set(2.2); const p = v.toScreen(new v.THREE.Vector3().setFromMatrixPosition(v.bodies[0].M)), w = v.canvas.clientWidth, h = v.canvas.clientHeight; out[c] = p[0] > 0 && p[0] < w && p[1] > 0 && p[1] < h; } S.setCam('ground'); S.clock.set(2); v.turn(0.4, 0); S.clock.set(2.01); out.letGo = S.cam; return out; });
  check(['still', 'follow', 'chase', 'ground', 'path'].every((c) => cams[c]) && cams.letGo === 'follow', `${L}: every camera has it in view, and the watcher's lets go when turned by hand (${JSON.stringify(cams)})`);
  await go('heat'); const other = () => page.evaluate(() => [window.cadview.modules.stage.on, document.querySelector('.cvm-foot').textContent, document.querySelector('.cvm-body').textContent, !!document.querySelector('.cvm-body canvas'), window.cadview.modules.failed]), o1 = await other(), none = (o) => !o[0] && /another run/.test(o[1]) && /^No numbers/.test(o[2]) && !/\d/.test(o[2]) && !o[3] && !o[4];
  await page.evaluate(() => window.cadview.modules.close()); await page.evaluate(() => window.cadview.modules.open('heat', { at: 0.5 })); const o2 = await other(); check(none(o1) && none(o2), `${L}: a study of another run gets no clock and no numbers, from another mode or by itself (${o1[2]})`);
  await go('actuation'); const box = await page.evaluate(() => { const q = document.querySelector('.cv-view').getBoundingClientRect(), R = ['.cvs-bar', '.cvm-panel', '.cv-tools', '.cv-triad'].map((s) => [s, document.querySelector(s).getBoundingClientRect()]), out = []; for (const [s, r] of R) if (r.left < q.left - 1 || r.right > q.right + 1 || r.bottom > q.bottom + 1) out.push(s + ' outside'); for (const [s, x] of R) for (const [t, y] of R) if (s < t && x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1) out.push(s + ' on ' + t); return out; }); check(!box.length, `${L}: bar, panel and tools inside and clear of each other (${box.join('; ') || 'all'})`);
  // what a record does not say is not made up
  const gap = await page.evaluate(async () => { const S = window.cadview.modules.stage; S.load('short'); S.clock.set(0.5); const r = [...document.querySelectorAll('.cvk-bar b')].map((b) => b.textContent); S.load('circle'); S.clock.set(1); return { r, bad: /undefined|NaN/.test(document.querySelector('.cvm-panel').innerText) }; }); check(gap.r[1].startsWith('–') && !gap.bad, `${L}: a motor the record says nothing about shows a dash (${gap.r.join(', ')})`);
  await go('dynamics'); check(await page.evaluate(() => /A guess/.test(document.querySelector('.cvm-foot').textContent)), `${L}: a mode drawn from the record alone says how its numbers are known`);
  await page.evaluate(() => window.cadview.modules.stage.setCam('still')); await go('playback'); check(await page.evaluate(() => window.cadview.modules.stage.cam === 'follow'), `${L}: the playback mode starts moving`);
  await page.evaluate(() => window.cadview.modules.stage.pickCam('still')); await go('dynamics'); await go('playback'); check(await page.evaluate(() => window.cadview.modules.stage.cam === 'still'), `${L}: unless you held it still there`);
  await go('morphology'); const wide = await page.evaluate(() => { const b = document.querySelector('.cvm-body'), r = b.getBoundingClientRect(); return [b.scrollWidth - b.clientWidth, Math.max(...[...b.querySelectorAll('*')].map((e) => e.getBoundingClientRect().right)) - r.right]; }); check(wide[0] <= 0 && wide[1] <= 0, `${L}: the panel's words and weights fit its column (${wide.map(Math.round)})`);
  await go('cfd'); const air = await page.evaluate(async () => { const m = window.cadview.modules, t = () => document.querySelector('.cvc-bar .cvs-time').textContent, a = t(); await new Promise((r) => setTimeout(r, 500)); const b = t(); m.module.seek(1); return { still: a === b, end: t(), layers: window.cadview.viewer.layers.length, glob: 'cfdSeek' in window }; }); check(air.still && air.end === '0.833 s' && air.layers === 1 && !air.glob, `${L}: the air waits when less motion is asked for, and goes to any moment (${JSON.stringify(air)})`);
  await go('actuation'); check(await page.evaluate(() => !document.querySelector('.cvc-bar')), `${L}: its bar goes with it`);
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT.replace('.png', `-modes-${dark ? 'dark' : 'light'}.png`) });
  const last = await page.evaluate(() => { const A = window.cadview; A.modules.close(); const v = A.viewer, c = v.cam; return { c: [...c.q.toArray(), c.dist], layers: v.layers.length, M: v.bodies[0].M.elements.every((x, i) => x === (i % 5 ? 0 : 1)), bar: !document.querySelector('.cvs-bar')?.offsetParent, col: v.items.some((it) => it.vc) }; });
  check(last.c.every((x, i) => Math.abs(x - first[i]) < 1e-5) && !last.layers && last.M && last.bar && !last.col, `${L}: closing puts back the camera, the place, the colours, and takes everything out (${JSON.stringify(last.c.map((x) => +x.toFixed(3)))})`);
  check(!errs.length, `${L}: no errors (${errs.slice(0, 2).join(' | ') || 'none'})`); await ctx.close();
}

// parts of a design by themselves, a team's own results, and a mode the project brings (areas.js, modules/brief.js)
async function modesAreas() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }), page = await ctx.newPage(), errs = [], got = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('request', (r) => got.push(r.url().split('/').pop()));
  await page.goto(`http://127.0.0.1:${PORT}/${ROVER}public`); await page.waitForFunction(() => window.cadview?.modules?.current === 'morphology');
  const seen = () => page.evaluate(() => { const v = window.cadview.viewer; return v.items.filter((it) => v.shown(it) && !it.gh).map((it) => it.p.g).join(); }), go = async (id) => { await page.locator(`.cv-mode[data-mode="${id}"]`).click(); await page.waitForFunction((x) => window.cadview.modules.current === x && !document.querySelector('.cvm-wait'), id); await page.waitForTimeout(80); };
  check(await page.evaluate(async () => { const s = () => { const n = document.querySelector('.cv-notice'), r = n?.getBoundingClientRect(); return !!r && r.width > 60 && r.right <= innerWidth && document.querySelectorAll('.cv-notice').length === 1 && n.scrollWidth <= n.clientWidth + 1; }, a = s(); await window.cadview.modules.open('dynamics'); const b = s(); await window.cadview.modules.open('morphology'); return a && b; }), 'modes: a warning about the model stays in sight');
  { const w = []; for (const px of [1280, 1180, 1100]) { await page.setViewportSize({ width: px, height: 720 }); await page.waitForTimeout(120); w.push(await page.evaluate(() => { document.querySelector('.cv-notice').textContent = 'A long warning about this model that would take a good part of the bar if it were let to'; const l = document.querySelector('.cv-modelist'), n = document.querySelector('.cv-notice'); return l.scrollWidth - l.clientWidth <= 0 || n.offsetWidth <= 152; })); } await page.setViewportSize({ width: 1280, height: 720 }); check(w.every(Boolean), `modes: a long warning gives way before the modes do (${w})`); }
  const all = await seen(); check(!got.includes('record-demo.own.js') && !got.includes('record-demo.brief.json') && !got.includes('record-demo.cfd.cvs'), 'areas: nothing of a mode is fetched before it is opened');
  await go('team'); const t = await page.evaluate(() => ({ t: document.querySelector('.cvm-body').innerText, a: document.querySelectorAll('.cvm-body a').length, s: document.querySelector('.cv-area').value }));
  check(await seen() === 'Crane,Crane' && t.s === 'crane' && /made up/.test(t.t) && /Camera: not looked at/.test(t.t) && /old/.test(t.t) && !t.a, `areas: a mode shows its own part of the design, what its team wrote and how old that is, and no unsafe link (${await seen()})`);
  await page.selectOption('.cv-area', 'camera'); const l = await seen(); await page.click('.cv-arearest'); const f = await page.evaluate(() => window.cadview.viewer.items.filter((it) => it.gh).length); check(l === 'Camera' && f === 8, `areas: another part from the list, and the rest faintly (${l}, ${f} faint)`);
  await page.click('.cv-arearest'); await page.evaluate(() => window.cadview.modules.close()); check(await seen() === all, 'areas: closing the mode brings all of it back');
  await page.selectOption('.cv-area', 'crane'); await go('dynamics'); const kept = await seen(); await page.evaluate(() => window.cadview.modules.close()); check(kept === 'Crane,Crane' && await seen() === kept, `areas: the part you chose stays from mode to mode (${kept})`);
  await page.waitForTimeout(600); const url = page.url(); check(/area=crane/.test(url), 'areas: the link carries it'); const p2 = await ctx.newPage(); await p2.goto(url); await p2.waitForFunction(() => window.cadview?.modules?.available().length); await p2.waitForTimeout(400); check(await p2.evaluate(() => document.querySelector('.cv-area').value) === 'crane', 'areas: and the link opens on it'); await p2.close();
  await page.selectOption('.cv-area', ''); await go('own'); const own = await page.evaluate(() => [document.querySelector('.cvm-say').textContent, window.cadview.viewer.layers.length]); await page.evaluate(() => window.cadview.modules.close()); check(/comes from the project/.test(own[0]) && own[1] === 1 && await page.evaluate(() => !window.cadview.viewer.layers.length), 'areas: a mode the project brings opens, draws, and leaves nothing');
  // the page behind a mode, and the way back to how it opened
  await go('morphology'); await page.locator('.cv-two button', { hasText: 'Details' }).click(); const det = () => page.evaluate(() => { const p = document.querySelector('.cvd-page'); if (!p || p.hidden) return null; const r = p.getBoundingClientRect(), v = document.querySelector('.cv-view').getBoundingClientRect(); return { covers: Math.abs(r.width - v.width) < 2 && Math.abs(r.height - v.height) < 2, wide: p.scrollWidth - p.clientWidth, links: [...p.querySelectorAll('a')].map((a) => a.href).join(), raw: !p.querySelector('.cvd-led small b'), ink: [...p.querySelectorAll('canvas')].every((c) => c.width > 100), say: p.querySelector('.cvd-say')?.textContent, mark: /\{A:/.test(p.textContent) || undefined }; }), d1 = await det();
  check(!got.includes('never.png'), 'details: a colour in the file is a colour, and fetches nothing');
  check(d1?.covers && d1.wide <= 0 && d1.links === 'https://example.com/' && d1.raw && d1.ink, `details: covers the 3-D, fits, and shows text as text (${JSON.stringify(d1)})`);
  await go('playback'); const d2 = await det(); await go('actuation'); const d3 = await det(); await go('story'); const d4 = await det(), sw = await page.locator('.cv-two').count(); await go('playback'); await page.locator('.cv-two button', { hasText: '3D' }).click(); check(d2?.say === 'One circle.' && !d3 && d4?.say === 'How it came to be.' && !d4.mark && !sw && !await det(), 'details: stay on from mode to mode where there are any, a story is only its page, and 3D brings the model back');
  // pictures, plots and folded tables; and the switch, on a window too narrow for every mode
  await go('dynamics'); await page.locator('.cv-two button', { hasText: 'Details' }).click(); await page.waitForTimeout(500);
  const vis = await page.evaluate(() => { const p = document.querySelector('.cvd-page'), im = [...p.querySelectorAll('.cvd-shot img')]; return { src: im.map((i) => i.src.split('/').pop()), n: ['.cvd-pin', '.cvd-big', '.cvd-span', '.cvd-key', '.cvd-stk', '.cvd-dots i', '.cvd-cards > div', '.cvd-chk > div', '.cvd-fold'].map((q) => p.querySelectorAll(q).length).join(), shut: !p.querySelector('.cvd-fold').open, wide: p.scrollWidth - p.clientWidth }; });
  check(vis.n === '1,1,1,1,1,10,2,2,1' && vis.shut && vis.wide <= 0 && vis.src[0] === 'record-demo.a.png' && vis.src.length === 1 && !got.includes('never.png'), `details: every kind of block draws, tables stay folded, a clip is still when less motion is asked for, and no picture comes from elsewhere (${JSON.stringify(vis)})`);
  await page.locator('.cvd-shot img').first().click(); const play = await page.evaluate(() => document.querySelector('.cvd-shot img').src.split('/').pop()); const cvs = page.locator('.cvd-c canvas').first(); await cvs.scrollIntoViewIfNeeded(); const cb = await cvs.boundingBox(); await page.mouse.move(cb.x + 46 + (cb.width - 58) / 2, cb.y + cb.height / 2); const tip = await page.evaluate(() => document.querySelector('.cvd-tip:not([hidden])')?.textContent || ''); check(play === 'record-demo.b.png' && /^2 s\nCrane {2}−8$/.test(tip), `details: a click plays a clip, and a chart reads out the value under the pointer (${play}, ${JSON.stringify(tip)})`);
  for (const [w, h] of [[1000, 700], [390, 780]]) { await page.setViewportSize({ width: w, height: h }); await go('actuation'); await go('dynamics'); const q = await page.evaluate(() => { const r = document.querySelector('.cv-two').getBoundingClientRect(), m = document.querySelector('.cv-mode[aria-pressed="true"]').getBoundingClientRect(); return [r.left, r.right, r.bottom, m.left, m.right].map(Math.round).concat(innerWidth, innerHeight); }); check(q[0] >= 0 && q[1] <= q[5] && q[2] <= q[6] && q[3] >= -1 && q[4] <= q[5] + 1, `details: the switch and the open mode are in sight at ${w} px (${q})`); }
  await page.setViewportSize({ width: 1280, height: 720 }); await page.locator('.cv-two button', { hasText: '3D' }).click();
  await go('morphology'); await page.click('.cv-defview'); await page.waitForTimeout(400); const cam = () => page.evaluate(() => { const v = window.cadview.viewer; return { c: v.cam.q.toArray().concat(v.cam.dist), n: v.items.filter((i) => v.shown(i) && !i.see).length, cut: v.state.axis, nor: v.state.normal ? v.state.normal.toArray().map((x) => Math.round(x)).join() : '', ex: v.state.explode, q: v.joints[0].q, a: document.querySelector('.cv-area').value, m: window.cadview.modules.current }; }), c0 = await cam();
  await page.selectOption('.cv-area', 'camera'); await page.evaluate(() => { const v = window.cadview.viewer; v.turn(1, 0.4); v.zoom(0.4); v.section({ axis: 'x' }); v.items[3].on = false; v.items[0].on = false; v.setJoint('Crane', 40); v.refresh(); }); const mess = await cam(); await page.click('.cv-defview'); await page.waitForTimeout(400); const over = await page.evaluate(() => { const b = document.querySelector('.cv-banner').getBoundingClientRect(); return ['.cv-chip', '.cv-tools'].filter((s) => { const r = document.querySelector(s).getBoundingClientRect(); return b.left < r.right && r.left < b.right && b.top < r.bottom && r.top < b.bottom; }).join(); }); check(!over, `default view: its message covers no bar (${over || 'none'})`); const c1 = await cam(), like = (x, y) => x.c.every((k, i) => Math.abs(k - y.c[i]) < 1e-3) && x.n === y.n && x.cut === y.cut && x.q === y.q && x.a === y.a && x.m === y.m;
  await page.locator('.cv-banner button', { hasText: 'Undo' }).first().click(); await page.waitForTimeout(400); const c2 = await cam(); check(!like(mess, c0) && like(c1, c0), `default view: everything back as it opened, the mode still open (${JSON.stringify([c0.n, c1.n, c1.cut, c1.q, c1.a, c1.m])})`); check(c2.q === mess.q && c2.a === mess.a && c2.n === mess.n && c2.cut !== 'off' && c2.nor === mess.nor, `default view: one click takes it back (${JSON.stringify([mess.n, c2.n, c2.cut, c2.q, c2.a])})`);
  await page.selectOption('.cv-area', ''); const far = async () => page.evaluate(() => window.cadview.viewer.cam.dist), w0 = await far(); await go('actuation'); const w1 = await far(); await go('dynamics'); const w2 = await far(); check(w1 < 0.8 * w0 && w2 > 1.25 * w1, `modes: one that goes close to its own parts, then the whole again (${[w0, w1, w2].map(Math.round)})`);
  await page.setViewportSize({ width: 1000, height: 720 }); await page.waitForTimeout(150); await go('morphology'); const s2 = await page.evaluate(() => document.querySelector('.cv-two').getBoundingClientRect().right); check(s2 <= 1000, `modes: the 3D and Details switch stays in view at 1000 px (${s2})`); await page.setViewportSize({ width: 1280, height: 720 }); await page.waitForTimeout(150);
  await page.selectOption('.cv-area', ''); const xs = () => page.evaluate(() => [...document.querySelectorAll('.cv-chip > *')].filter((e) => e.offsetWidth).map((e) => Math.round(e.getBoundingClientRect().right)).join()), x0 = await xs(); await page.selectOption('.cv-area', 'crane'); const x1 = await xs(); check(x0 === x1, `areas: picking a part moves nothing in the title bar (${x0} | ${x1})`);
  check(!errs.length, `areas: no errors (${errs[0] || 'none'})`); await ctx.close();
}

// the clip tool on the example: every shot comes out, the model fills a still, and labels fall inside the picture
async function clips() {
  try { execFileSync('which', ['img2webp']); } catch { console.log('skip clips: img2webp is not installed (brew install webp)'); return; }
  const d = mkdtempSync(tmpdir() + '/cadview-clips-'), run = (...a) => new Promise((k) => execFile('node', ['scripts/clips.mjs', d, 'examples/record-demo.shots.mjs', ...a], { cwd: new URL('..', import.meta.url).pathname }, (e, out, err) => k({ ok: !e, out: out + err })));
  try {
    for (const f of readdirSync(new URL('../examples/', import.meta.url)).filter((x) => x.startsWith('record-demo.'))) copyFileSync(new URL('../examples/' + f, import.meta.url), d + '/' + f); copyFileSync(new URL('../dist/cadview.js', import.meta.url), d + '/cadview.js');
    writeFileSync(d + '/index.html', '<!DOCTYPE html><meta charset="utf-8"><body style="margin:0"><cad-view src="record-demo.json" ui="full" mode="public" style="display:block;height:100vh"></cad-view><script type="module" src="cadview.js"></script>');
    const r = await run(), p = r.ok ? JSON.parse(readFileSync(d + '/pics/pics.json', 'utf8')) : {}, z = (n) => { try { return statSync(d + '/pics/' + n).size; } catch { return 0; } };
    check(r.ok && z('drive.webp') > 5 * z('drive.still.webp') && z('drive.still.webp') > 500 && z('sizes.webp') > 500 && z('crane.webp') > 500 && p.sizes.bar.w > 30 && p.sizes.pins[0].x > 50 && p.sizes.pins[0].x < 100, `clips: every shot of the example comes out, the model fills the picture (${r.ok ? JSON.stringify(p.sizes) : r.out.slice(0, 200)})`);
  } finally { rmSync(d, { recursive: true, force: true }); }
}

// a reload with a mode open comes back to it, and what the mode hid or faded does not become the reader's own view
async function reloadInMode() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }), page = await ctx.newPage(), out = [];
  for (const id of ['structures', 'thermals', 'wiring']) {
    await page.goto(`http://127.0.0.1:${PORT}/package.json`); await page.goto(`http://127.0.0.1:${PORT}/${DEMO}public`); await page.waitForFunction(() => window.cadview?.modules?.available().length); await page.waitForTimeout(300);
    const look = () => page.evaluate(() => { const v = window.cadview.viewer; return [v.items.filter((i) => v.shown(i)).length, v.items.filter((i) => i.gh || i.see).length, v.state.axis].join(); }), was = await look(); await page.evaluate((x) => window.cadview.modules.open(x), id); await page.waitForTimeout(900);
    await page.reload(); await page.waitForFunction((x) => window.cadview?.modules?.current === x && !document.querySelector('.cvm-wait'), id); await page.waitForTimeout(500); await page.evaluate(() => window.cadview.modules.close()); await page.waitForTimeout(200); const now = await look(); out.push([id, was, now, was === now]);
  }
  await page.goto(`http://127.0.0.1:${PORT}/package.json`); await page.goto(`http://127.0.0.1:${PORT}/${ROVER}public`); await page.waitForFunction(() => window.cadview?.modules?.current === 'morphology'); await page.waitForTimeout(300); await page.evaluate(() => { const v = window.cadview.viewer; v.items[0].on = false; v.refresh(); v.section({ axis: 'x' }); }); await page.waitForTimeout(700); await page.reload(); await page.waitForFunction(() => window.cadview?.modules?.current === 'morphology'); await page.waitForTimeout(500);
  const kept = await page.evaluate(() => { const v = window.cadview.viewer; return !v.items[0].on && v.state.axis !== 'off'; }); check(kept, 'address: what you hid and cut yourself in a mode is still so after a reload');
  const cam = []; for (const id of ['morphology', 'dynamics', 'playback', 'team']) { await page.evaluate(async (x) => { const A = window.cadview, v = A.viewer; await A.modules.open(x); A.modules.stage.clock?.pause(); v.turn(0.5, 0.2); v.zoom(0.8); }, id); await page.waitForTimeout(700); const at = () => page.evaluate(() => { const c = window.cadview.viewer.cam; return [...c.q.toArray(), ...c.target.toArray(), c.dist]; }), x = await at(); await page.reload(); await page.waitForFunction((k) => window.cadview?.modules?.current === k && !document.querySelector('.cvm-wait'), id); await page.waitForTimeout(500); const y = await at(); cam.push([id, x.every((k, i) => Math.abs(k - y[i]) < 1e-2 * (1 + Math.abs(k)))]); }
  check(cam.every((x) => x[1]), `address: a reload keeps the camera in every mode (${cam.map((x) => x.join(' ')).join(', ')})`);
  check(out.every((x) => x[3]), `address: a reload in a mode, then closing it, shows the model as before (${out.map((x) => `${x[0]} ${x[1]} ${x[2]}`).join('; ')})`); await ctx.close();
}

// the browser's Back leaves the page, also after looking at another model; a link to a model opens it
async function backLeaves() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(), url = `http://127.0.0.1:${PORT}/${ROVER}public`; await page.goto(`http://127.0.0.1:${PORT}/package.json`); await page.goto(url); await page.waitForFunction(() => window.cadview?.modules?.current); await page.waitForTimeout(600);
  await page.locator('.cv-tabs button', { hasText: 'Two bodies' }).click(); await page.waitForFunction(() => window.cadview.viewer.model.title === 'Two bodies'); await page.waitForTimeout(600); const link = page.url(); await page.goBack(); const left = page.url().endsWith('package.json');
  await page.goto(link); await page.waitForFunction(() => window.cadview?.viewer?.model); await page.waitForTimeout(400); const t = await page.evaluate(() => window.cadview.viewer.model.title); check(left && t === 'Two bodies', `address: Back leaves the page after another model, and the link opens that model (${left}, ${t})`); await ctx.close();
}

// a page that loads the viewer by a click, with the pointer left where a menu then appears: the menu stays shut until it moves
async function restingPointer() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(); await page.goto(`http://127.0.0.1:${PORT}/${ROVER}public`); await page.waitForFunction(() => window.cadview?.viewer?.model); const at = await page.evaluate(() => { const r = document.querySelector('.cv-menu').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, new URL(document.querySelector('script[type=module][src]').src).href]; });
  await page.goto(`http://127.0.0.1:${PORT}/package.json`); await page.setContent(`<style>body{margin:0}</style><button style="position:fixed;inset:0;width:100%" onclick="this.remove(); const v = document.createElement('cad-view'); for (const [k, x] of [['src', '/examples/record-demo.json'], ['ui', 'full'], ['mode', 'public'], ['style', 'display:block;height:100vh']]) v.setAttribute(k, x); document.body.append(v); import('${at[2]}');">Open</button>`);
  await page.mouse.click(at[0], at[1]); await page.waitForSelector('.cv-menu'); await page.waitForTimeout(1200); const open = () => page.evaluate(() => [...document.querySelectorAll('.cv-pop')].filter((e) => !e.hidden).length), a = await open(); await page.mouse.move(at[0] + 2, at[1] + 1); await page.waitForTimeout(400); const b = await open(); check(!a && b === 1, `menus: one that appears under a resting pointer waits for it to move (${a}, then ${b})`); await ctx.close();
}

// two bodies with no parent go along together, and a note stays on its part while it moves
async function modesMoving() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(() => localStorage.setItem('cadview.notes.waiting', JSON.stringify([{ key: 'a', model: 'Rover', part: 'Boom', group: 'Crane', at: [250, 0, 120], text: 'here', status: 'open' }])));
  await page.goto(`http://127.0.0.1:${PORT}/${ROVER}internal&sketchpad=${DEAD}`); await page.waitForFunction(() => window.cadview?.modules?.current === 'morphology'); await page.waitForFunction(() => document.querySelector('.cv-notepin'), null, { timeout: 9000 });
  const n = await page.evaluate(async () => { const A = window.cadview, v = A.viewer; await A.modules.open('playback'); const S = A.modules.stage, out = []; for (const t of [0.3, 0.8, 1.4]) { S.clock.set(t); const it = v.items.find((i) => i.p.n === 'Boom' && i.p.g === 'Crane'), q = v.toScreen(new v.THREE.Vector3(250, 0, 120).applyMatrix4(it.holder.matrix)), m = new DOMMatrix(getComputedStyle(document.querySelector('.cv-notepin')).transform), e = document.querySelector('.cv-notepin'); out.push(Math.hypot(m.e + e.offsetWidth / 2 - q[0], m.f + e.offsetHeight / 2 - q[1])); } return out; });
  check(n.every((x) => x < 2), `modes: a note stays on its part while it moves (${n.map((x) => x.toFixed(1))} px off)`);
  await page.goto(`http://127.0.0.1:${PORT}/${ROVER}public&model=two`); await page.waitForFunction(() => window.cadview?.viewer?.model?.title === 'Two bodies' && window.cadview.modules.available().length);
  const b = await page.evaluate(async () => { const A = window.cadview, v = A.viewer; await A.modules.open('dynamics'); A.modules.stage.setCam('follow'); A.modules.stage.clock.set(0.7); const M = v.bodies.map((x) => x.M.elements.map((y) => +y.toFixed(5)).join()), turned = v.bodies[0].M.elements[0] < 0.999; A.modules.close(); return { same: M[0] === M[1], turned, back: v.bodies.every((x) => x.M.elements.every((y, i) => y === (i % 5 ? 0 : 1))) }; });
  check(b.same && b.turned && b.back, `modes: two root bodies move as one and come back (${JSON.stringify(b)})`); check(!errs.length, `modes moving: no errors (${errs[0] || 'none'})`); await ctx.close();
}

// A turn is about the point under the pointer; off the model, with the cube and with the arrows, about the middle of
// what is shown, however often the model was turned about a far tip before (2026-12-26: it swung out of view).
async function turnsAboutModel() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }), page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${PORT}/index.html?src=examples/arm-demo.cvz&ui=full&sketchpad=${DEAD}`); await page.waitForFunction(() => window.cadview?.viewer?.items?.length); await page.waitForTimeout(300);
  const look = () => page.evaluate(() => { const v = window.cadview.viewer, T = v.THREE, b = new T.Box3(), r = v.canvas.getBoundingClientRect(), px = (p) => { const q = p.clone().project(v.camera); return [r.left + (q.x + 1) / 2 * r.width, r.top + (1 - q.y) / 2 * r.height]; };
    let tip = null, far = 0; for (const it of v.items) b.expandByObject(it.mesh); const c = b.getCenter(new T.Vector3());
    for (let y = r.top + 60; y < r.bottom - 60; y += 12) for (let x = r.left + 60; x < r.right - 60; x += 12) { if (document.elementFromPoint(x, y) !== v.canvas) continue; const h = v.pointAt?.(x, y); if (h?.p) { const d = h.p.distanceTo(c); if (d > far) { far = d; tip = [x, y]; } } }
    let free = null; for (let y = r.top + 90; y < r.bottom - 90 && !free; y += 20) for (let x = r.right - 200; x > r.left + 200; x -= 20) if (document.elementFromPoint(x, y) === v.canvas && !v.pointAt?.(x, y)?.p) { free = [x, y]; break; }
    const k = document.querySelector('.cv-cube').getBoundingClientRect(); return { mid: px(c), tip, free, off: v.cam.target.distanceTo(c), cube: [k.left + k.width / 2, k.top + k.height / 2] }; });
  const drag = async ([x, y], dx, dy) => { await page.mouse.move(x, y); await page.mouse.down({ button: 'right' }); for (let i = 1; i <= 6; i++) await page.mouse.move(x + dx * i / 6, y + dy * i / 6); await page.mouse.up({ button: 'right' }); await page.waitForTimeout(450); };
  for (const ortho of [false, true]) {
    await page.evaluate((o) => { const v = window.cadview.viewer; v.setOrtho(o); v.view('iso'); }, ortho); for (let i = 0; i < 3; i++) { const a = await look(); await drag(a.tip, 90, 25); }
    const L = `turning${ortho ? ', parallel' : ''}`, d = (p, q) => Math.hypot(p.mid[0] - q.mid[0], p.mid[1] - q.mid[1]); let a = await look(); check(a.tip && a.free, `${L}: a far tip and a free spot found`); await drag(a.free, -240, 50); let b = await look(); check(d(a, b) < 3, `${L}: a drag beside the model turns it about its middle (from ${a.mid.map(Math.round)}, moved ${d(a, b).toFixed(1)} px)`);
    a = b; await page.mouse.move(...a.cube); await page.mouse.down(); await page.mouse.move(a.cube[0] + 40, a.cube[1] + 10, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(450); b = await look(); check(d(a, b) < 3, `${L}: so does the view cube (${d(a, b).toFixed(1)} px)`);
    a = b; await page.mouse.move(...a.free); await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(450); b = await look(); check(d(a, b) < 3, `${L}: and the arrow keys (${d(a, b).toFixed(1)} px)`);
  }
  // close in on the far tip, the middle out of view: a turn from a free spot keeps what is in the middle of the view there
  const z = await page.evaluate(async () => { const v = window.cadview.viewer, T = v.THREE; v.setOrtho(false); v.view('iso'); const it = v.items.reduce((a, b) => (b.center.distanceTo(v.cam.C) > a.center.distanceTo(v.cam.C) ? b : a)); v.fit([it.k]); v.cam.target.addScaledVector(new T.Vector3(0, 0, 1).applyQuaternion(v.cam.q), -0.8 * v.cam.R); v.cam.dist += 0.8 * v.cam.R; v.place(); const m = new T.Box3().setFromObject(it.mesh).getCenter(new T.Vector3()), px = () => { const q = m.clone().project(v.camera); return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight]; }, a = px(); await new Promise((r) => setTimeout(r, 450)); for (let i = 0; i < 6; i++) v.turn(0.1, 0.03, v.restPivot?.()); const b = px(); return Math.hypot(a[0] - b[0], a[1] - b[1]); });
  check(z < 150, `turning: zoomed in on a far part, it stays in the view (${z.toFixed(0)} px)`); check(!errs.length, `turning: no errors (${errs[0] || 'none'})`); await ctx.close();
}

try {
  if (LIVE) {
    const up = await fetch('http://127.0.0.1:8779/api/ping').then((r) => r.ok).catch(() => false);
    console.log(`live: ${LIVE}; sketches server on this computer ${up ? 'running' : 'not running'}`);
    await run('live', { width: 2560, height: 1300 }, LIVE, true, { headers: accessHeaders(), expect: up ? 'server' : 'browser' });
    await run('live', { width: 1280, height: 800 }, LIVE, true, { headers: accessHeaders(), expect: up ? 'server' : 'browser' });
  } else if (ONLY === 'explain') await Promise.all(explainChecks());
  else if (ONLY === 'modes') await Promise.all([clips(), backLeaves(), reloadInMode(), restingPointer(), modesAreas(), modesOf(false), modesOf(true), modesMoving()]);
  else if (ONLY === 'heat') await heatViews();
  else if (ONLY === 'widgets') await widgets();
  else if (ONLY === 'stress') await stressPage();
  else if (ONLY === 'turn') await turnsAboutModel();
  else {
  const solo = `http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&sketchpad=${DEAD}`;
  // side by side, each in its own browser context; the timed one alone, after them
  await Promise.all([
    run('standalone', { width: 1280, height: 800 }, solo, false),
    run('standalone', { width: 2560, height: 1300 }, solo, false),
    run('framed', { width: 2560, height: 1300 }, `http://localhost:${PORT}/frame-outer.html`, true),
    run('framed', { width: 1100, height: 760 }, `http://localhost:${PORT}/frame-outer.html`, true),
    fullScreen(),
    thinWalls(),
    widths(),
    menus(),
    layoutAndViews(),
    results(),
    notes(),
    strayWords(),
    groupTabs(),
    splitDesign(),
    darkLongAndCut(),
    motions(),
    mirroredAndPale(),
    readyMadePage(),
    turnsAboutModel(),
    threeDX('3dx page:', solo),
    threeDX('3dx article:', `http://127.0.0.1:${PORT}/article.html`),
  ]);
  await Promise.all([clips(), backLeaves(), reloadInMode(), restingPointer(), modesAreas(), modesOf(false), modesOf(true), modesMoving()]);
  await Promise.all(explainChecks());           // after them: the timed ones above fail when the machine is too busy
  await versionsAndModes();
  }
} finally { await browser.close(); server.close(); }
console.log(fails.length ? `\n${fails.length} failed` : '\nall passed');
process.exit(fails.length ? 1 : 0);

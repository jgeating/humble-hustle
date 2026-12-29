// Stills and looping clips for a page's Details, filmed from the page's own 3-D with nothing but the model in shot.
// usage: node scripts/clips.mjs SITE_DIR SHOTS.mjs [--out DIR] [--peek DIR] [name ...]
//   SITE_DIR  a page made by `python -m cadview page`; pictures go to SITE_DIR/pics unless --out says otherwise
//   SHOTS.mjs exports `SHOTS`, a list of shots (below); names on the command line film only those that start so
//   --peek    also keeps the first and middle frame of each as PNG, to look at before showing anyone
// A shot: { name, mode, state, record, t: [from, to], n, fps, w, h, look: [x, y, z], at: [x, y, z], span, turn, js, each, q, wait, pins, bar }
//   mode, state   the mode to open and its settings; record, t: the record to load and the stretch of it to play
//   n, fps        frames and pace; n 1 is a still. The loop plays n / fps seconds: say on the page how much slower that is
//   look, at, span  the camera: a direction, the point in the middle, how much of the model shows across the shorter side;
//                 without `at` the model fills the picture (a record keeps its own camera)
//   turn          swings the camera to and fro by this many radians over the loop
//   js, each      page script run once, and before every frame (u: 0 to 1 through the loop, i: the frame).
//                 It has v (the viewer), M (the modes), S (the stage) and only('pattern', ...), which hides all other parts
//   pins          [{ at, t, on, s }] labels: a model point, its words, the body it rides on, side 'l' or 'r'
//   bar           { a, b, t } a measured span between two model points
// Needs `img2webp` (brew install webp) and Chrome. Writes NAME.webp, NAME.still.webp and pics.json { NAME: { w, h, n, pins, bar } }, where labels are in
// per cent of the picture, ready for a `pic` block. Shoot on a light ground: words on a picture are dark on light.
import { chromium } from 'playwright-core';
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
const argv = process.argv.slice(2), opt = (n) => { const i = argv.indexOf(n); return i < 0 ? null : argv.splice(i, 2)[1]; }, outArg = opt('--out'), peek = opt('--peek'), [siteArg, list, ...want] = argv;
if (!siteArg || !list) { console.error('usage: node scripts/clips.mjs SITE_DIR SHOTS.mjs [--out DIR] [--peek DIR] [name ...]'); process.exit(2); }
const site = path.resolve(siteArg) + '/', out = path.resolve(outArg || site + 'pics') + '/', { SHOTS } = await import(pathToFileURL(path.resolve(list))), shots = SHOTS.filter((j) => !want.length || want.some((w) => j.name.startsWith(w)));
fs.mkdirSync(out, { recursive: true }); if (peek) fs.mkdirSync(peek, { recursive: true });
const TYPE = { html: 'text/html', js: 'text/javascript', json: 'application/json', webp: 'image/webp' };
const srv = http.createServer((q, r) => { const f = path.join(site, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html')); if (!f.startsWith(site)) { r.writeHead(404); r.end(); return; } fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1');
await new Promise((k) => srv.once('listening', k));
const chrome = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu'] }), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clips-')), info = {}; let failed = 0;
const J = JSON.stringify, two = 'await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));';
async function shoot(j) {
  const w = j.w || 640, h = j.h || 420, n = j.n || 1, bad = [], p = await chrome.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: n > 1 ? 1.25 : 2, colorScheme: 'light' }); p.on('pageerror', (e) => bad.push(e.message.slice(0, 300)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction(() => (window.H = document.querySelector('cad-view')?.app)?.viewer?.model, null, { timeout: 30000 });
  await p.evaluate(`(async () => { const v = window.v = H.viewer, M = window.M = H.modules, S = window.S = M.stage;
    window.only = (...p) => { const w = new Set(v.match(p)); for (const it of v.items) it.on = w.has(it.k); v.setResult(v.state.result ?? -1); };
    ${j.mode ? `await M.open(${J(j.mode)}, ${J(j.state || {})});` : ''} ${j.record ? `S.load(${J(j.record)});` : ''}
    const c = v.renderer.domElement, s = document.createElement('style'); c.dataset.clip = '1'; c.parentElement.dataset.clip = '1';
    s.textContent = '* { visibility: hidden !important; transition: none !important; } canvas[data-clip] { visibility: visible !important; } [data-clip] { position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100vh !important; max-width: none !important; max-height: none !important; z-index: 99; }'; document.head.append(s);
    ${j.js || ''}; await new Promise((r) => setTimeout(r, ${+j.wait || 700})); v.setInset(); ${j.look ? `v.lookFrom(${J(j.look)});` : ''}
    ${j.at ? `for (let i = 0; i < 3; i++) { v.frameAt(${J(j.at)}, ${+j.span}); await new Promise((r) => requestAnimationFrame(r)); }` : j.record || j.t ? '' : 'v.fit();'} window.Q0 = v.cam.q.clone(); })()`);
  const files = []; for (let i = 0; i < n; i++) {
    await p.evaluate(`(async () => { const u = ${i / n}, i = ${i}; ${j.t ? `S.clock.set(${+j.t[0]} + ${j.t[1] - j.t[0]} * u);` : ''} ${j.each || ''}; ${j.turn ? `v.cam.q.copy(Q0).premultiply(new v.THREE.Quaternion().setFromAxisAngle(new v.THREE.Vector3(0, 0, 1), ${+j.turn} * Math.sin(2 * Math.PI * u) / 2)); v.place();` : ''} v.redraw(); ${two} })()`);
    const f = `${tmp}/${j.name}-${String(i).padStart(4, '0')}.png`; await p.screenshot({ path: f }); files.push(f); }
  const [pins, bar] = await p.evaluate(([P, B]) => { const at = (q, on) => { const a = new v.THREE.Vector3(...q), b = on && v.bodies.find((x) => x.n === on); if (b) a.applyMatrix4(b.M); a.project(v.camera); return [+(50 + 50 * a.x).toFixed(1), +(50 - 50 * a.y).toFixed(1)]; }; const a = B && at(B.a), b = B && at(B.b); return [P?.map((q) => { const [x, y] = at(q.at, q.on); return { x, y, t: q.t, s: q.s }; }), B && { x: Math.min(a[0], b[0]), w: +Math.abs(b[0] - a[0]).toFixed(1), y: a[1], t: B.t }]; }, [j.pins || null, j.bar || null]);
  if (peek) for (const [k, i] of [[0, 0], [1, n >> 1]]) if (n > 1 || !k) fs.copyFileSync(files[i], `${peek}/${j.name}-${k}.png`);
  const webp = (list, to, q) => execFileSync('img2webp', ['-loop', '0', '-lossy', '-q', String(q), '-m', '4', '-d', String(Math.round(1000 / (j.fps || 20))), ...list, '-o', to], { stdio: 'ignore' });
  webp(files, `${out}${j.name}.webp`, j.q || 72); if (n > 1) webp(files.slice(0, 1), `${out}${j.name}.still.webp`, 76);
  info[j.name] = { w, h, n, pins: pins || undefined, bar: bar || undefined }; if (bad.length) failed++; console.log(j.name, n, Math.round(fs.statSync(`${out}${j.name}.webp`).size / 1024) + ' kB', bad.slice(0, 2).join(' ')); await p.close();
}
const queue = [...shots]; await Promise.all([...Array(4)].map(async () => { for (let j; (j = queue.shift());) try { await shoot(j); } catch (e) { failed++; console.log(j.name, 'FAILED', e.message.slice(0, 400)); } }));
await chrome.close(); srv.close(); fs.rmSync(tmp, { recursive: true }); const pj = out + 'pics.json', old = fs.existsSync(pj) ? JSON.parse(fs.readFileSync(pj)) : {}; fs.writeFileSync(pj, J({ ...old, ...info }, null, 1)); process.exitCode = failed ? 1 : 0;

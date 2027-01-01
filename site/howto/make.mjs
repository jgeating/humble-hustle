// Remakes the pictures and the "Try it" links of the how-to-use page (/libraries/how-to-use/) from the real library pages.
//   python3 -m http.server 4413 --directory ../libraries      serve the libraries as they are in this checkout (from site/), then
//   node howto/make.mjs [lesson-id ...]                        all lessons, or only the ones named; writes public/howto/*.webp and howto/made.json
//   node howto/make.mjs --check http://127.0.0.1:<port>        opens every "Try it" link on a served site/dist and checks it shows what its lesson says
// LIBS=<address> for a library server elsewhere; SITE=<address> of a served site/dist, needed only for lessons with "site": true (the data and suggest pages).
//
// lessons.json holds the words and, for each lesson:
//   page    a library folder, as in share.js; or path: a page of the site with no shared view
//   state   the view, exactly as that page's shared.get() gives it (share.js); product ids in sl.i are written in full here. The link and the
//           picture both come from this, so they always show the same thing.
//   expect  words that must be on the page after the link opens; the run stops when they are missing
//   do      extra steps for the picture only (a menu opened, a name pointed at): ["click"|"hover"|"open"|"top", selector], ["fill", selector, text], ["wheel", selector, turns]
//   shot    what the picture shows: of (selectors, their boxes joined), max [width, height], size [width, height] of the window
//           public: true shows the page under its public address (the Share panel prints it)
//   phone   another shot for narrow screens, when the first is too wide to read there
//   mark    outlines on the real elements: [selector, number or "", space around it]
// Change a library page and its lesson no longer fits? Edit lessons.json and run this again. Look at every picture before you commit it.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '../public/howto'), MADE = join(HERE, 'made.json');
const LIBS = (process.env.LIBS || 'http://127.0.0.1:4413').replace(/\/$/, ''), SITE = (process.env.SITE || '').replace(/\/$/, '');
const { start, groups } = JSON.parse(readFileSync(join(HERE, 'lessons.json'), 'utf8'));
const lessons = [start, ...groups.flatMap((g) => g.lessons)];
let made = {}; try { made = JSON.parse(readFileSync(MADE, 'utf8')); } catch { /* first run */ }
const args = process.argv.slice(2), check = args[0] === '--check' ? args[1]?.replace(/\/$/, '') : null, only = check ? [] : args;
const bad = only.filter((id) => !lessons.some((l) => l.id === id)); if (bad.length) throw new Error(`No lesson called ${bad.join(', ')}`);
const folder = (lib) => (lib === 'actuators' ? 'explorer/' : lib === 'companies' ? 'actuators/companies/' : /^(shops|vendors)$/.test(lib) ? `${lib}/` : `${lib}/explorer/`);

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const newPage = async (o = {}) => { const p = await (await browser.newContext({ colorScheme: 'light', ...o })).newPage(); p.setDefaultTimeout(6000); return p; };
const ready = (f) => f.waitForFunction(() => window.SHARE && document.querySelector('.sh-b') && !document.querySelector('.sh-b').disabled, null, { timeout: 30000 });
const shows = async (f, l) => { for (const t of l.expect || []) await f.waitForFunction((t) => document.body.innerText.toLowerCase().includes(t.toLowerCase()) || [...document.querySelectorAll('input')].some((i) => i.value.toLowerCase().includes(t.toLowerCase())), t, { timeout: 8000 }).catch(() => { throw new Error(`${l.id}: "${t}" is not on the page`); }); };

// the code for a view, without the date, so no "made with an older library" note shows
const encode = (p, l) => p.evaluate(async (st) => {
  if (st.sl && Array.isArray(st.sl.i)) {
    const ids = st.sl.i, code = SHARE.picks.put(ids.map((id) => ({ id }))); st = { ...st, sl: { ...st.sl, i: code } };
  }
  return SHARE.encode(st);
}, l.state || {});

async function open(p, l, size, narrow = false) { // narrow: a phone folds the filters away, so the words are not checked there
  await p.setViewportSize({ width: size[0], height: size[1] });
  await p.goto('about:blank');
  if (l.path) { if (!SITE) return null; await p.goto(SITE + l.path); await shows(p, l); return ''; }
  await p.goto(`${LIBS}/${folder(l.page)}`); await ready(p);
  const code = await encode(p, l);
  let at = `${LIBS}/${folder(l.page)}`;
  if (l.shot.public) { // the Share panel prints the address it is on: serve this folder under the public name, so the picture shows what a visitor gets
    at = `https://humblehustle.dev/local/${folder(l.page)}`; await p.route('https://humblehustle.dev/local/**', async (r) => { const u = new URL(r.request().url()), x = await fetch(LIBS + u.pathname.slice('/local'.length)); r.fulfill({ status: x.status, contentType: x.headers.get('content-type') || undefined, body: Buffer.from(await x.arrayBuffer()) }); });
  }
  await p.goto('about:blank'); await p.goto(`${at}#v=${code}`); await ready(p);
  await p.locator('.sh-say').getByText('Shared view opened.', { exact: true }).waitFor(); if (!(await p.locator('dialog[open]').count())) await p.locator('.sh-say button[aria-label="Close"], .sh-say button').last().click();
  await p.waitForTimeout(900); if (!narrow) await shows(p, l);
  return code;
}
async function steps(p, l) {
  for (const [what, sel, x] of l.do || []) {
    const e = p.locator(sel).first();
    if (what === 'click') await e.click(); else if (what === 'hover') await e.hover(); else if (what === 'fill') await e.fill(x); else if (what === 'open') { if (!(await e.evaluate((d) => d.open))) await e.locator('summary').first().click(); }
    else if (what === 'top') await e.evaluate((n) => n.scrollIntoView({ block: 'start' })); else if (what === 'wheel') { await e.hover(); for (let i = 0; i < Math.abs(x); i++) { await p.mouse.wheel(0, x > 0 ? -120 : 120); await p.waitForTimeout(60); } }
    else throw new Error(`${l.id}: no step called ${what}`);
    await p.waitForTimeout(450);
  }
}
const box = async (p, sel, id) => { const b = await p.locator(sel).first().boundingBox(); if (!b) throw new Error(`${id}: nothing to show at ${sel}`); return b; };
async function shoot(p, l, s, name) {
  const bs = []; for (const q of s.of) bs.push(await box(p, q, l.id));
  const pad = s.pad ?? 8, V = p.viewportSize(), x0 = Math.max(0, Math.min(...bs.map((b) => b.x)) - pad), y0 = Math.max(0, Math.min(...bs.map((b) => b.y)) - pad);
  let w = Math.min(V.width, Math.max(...bs.map((b) => b.x + b.width)) + pad) - x0, h = Math.min(V.height, Math.max(...bs.map((b) => b.y + b.height)) + pad) - y0;
  if (s.max) { w = Math.min(w, s.max[0]); h = Math.min(h, s.max[1]); }
  w = Math.floor(w); h = Math.floor(h);
  const marks = []; for (const [q, n, gap = 3] of s.mark || l.mark || []) marks.push({ ...(await box(p, q, l.id)), n, gap });
  await p.evaluate((ms) => { // drawn over the page, on the elements themselves
    const host = document.querySelector('dialog[open]') || document.body;
    for (const m of ms) { const d = document.createElement('div'); d.className = 'howto-mark'; d.style.cssText = `position:fixed;z-index:9999;pointer-events:none;left:${m.x - m.gap}px;top:${m.y - m.gap}px;width:${m.width + 2 * m.gap}px;height:${m.height + 2 * m.gap}px;box-sizing:border-box;border:3px solid #d9480f;border-radius:10px`;
      if (m.n !== '') { const b = document.createElement('b'); b.textContent = m.n; b.style.cssText = 'position:absolute;left:-12px;top:-12px;width:26px;height:26px;border-radius:50%;background:#d9480f;color:#fff;font:700 15px/26px system-ui;text-align:center'; if (m.width < 30) { b.style.left = `${m.width / 2 + m.gap - 16}px`; b.style.top = '-30px'; } else if (m.height < 30) { b.style.left = '-31px'; b.style.top = `${m.height / 2 + m.gap - 16}px`; } else if (m.x < 24) b.style.left = '4px'; /* never over a short name */ d.append(b); } host.append(d); }
  }, marks);
  await p.waitForFunction(() => [...(document.querySelector('dialog[open]') || document).querySelectorAll('img')].every((i) => { const b = i.getBoundingClientRect(); return !b.width || b.bottom < 0 || b.top > innerHeight || (i.complete && i.naturalWidth); }), null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(400);
  const png = await p.screenshot({ clip: { x: x0, y: y0, width: w, height: h } });
  await p.evaluate(() => document.querySelectorAll('.howto-mark').forEach((e) => e.remove()));
  const small = await blank.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0);
    for (let q = 0.82; ; q -= 0.08) { const u = c.toDataURL('image/webp', q); if (u.length * 0.75 < 100e3 || q < 0.4) return u; } }, 'data:image/png;base64,' + png.toString('base64'));
  writeFileSync(join(OUT, name), Buffer.from(small.split(',')[1], 'base64')); const kb = statSync(join(OUT, name)).size / 1000; if (kb > 120) throw new Error(`${name} is ${kb.toFixed(0)} kB: show less in it`);
  return { file: name, w, h };
}

if (check) {
  const p = await newPage({ viewport: { width: 1500, height: 900 } }); let n = 0, wrong = 0; await p.goto(`${check}/libraries/how-to-use/`);
  const links = await p.$$eval('[data-try]', (a) => a.map((x) => [x.dataset.try, x.href]));
  for (const [id, href] of links) {
    const l = lessons.find((x) => x.id === id); n++;
    try {
      await p.goto('about:blank'); await p.goto(href); let f = p;
      if (l.page) { const h = await p.waitForSelector('iframe'); f = await h.contentFrame(); await ready(f); const say = f.locator('.sh-say span'); await say.waitFor(); const t = await say.textContent(); if (t !== 'Shared view opened.') throw new Error(`${id}: the page says "${t}"`); }
      await shows(f, l); console.log('ok  ', id);
    } catch (e) { wrong++; console.log('FAIL', id, e.message.split('\n')[0]); }
  }
  await browser.close(); console.log(`${n - wrong} of ${n} links open what their lesson says`); process.exit(wrong || n !== lessons.length ? 1 : 0);
}

const p = await newPage({ deviceScaleFactor: 2 }), blank = await newPage(); let failed = 0;
for (const l of lessons) {
  if (only.length && !only.includes(l.id)) continue;
  try {
    const size = l.shot.size || [1100, 760], code = await open(p, l, size); if (code === null) { console.log('skip', l.id, '(give SITE=)'); continue; }
    await steps(p, l); const out = { ...(code ? { code } : {}), img: await shoot(p, l, l.shot, `${l.id}.webp`) };
    if (l.phone) { if (l.phone.size || l.phone.do) { await open(p, l, l.phone.size || size, !!l.phone.size); await steps(p, { ...l, do: l.phone.do || l.do }); } out.phone = await shoot(p, l, l.phone, `${l.id}-phone.webp`); }
    made[l.id] = out; console.log('made', l.id, out.img.w, out.img.h, `${(statSync(join(OUT, out.img.file)).size / 1000).toFixed(0)} kB`);
  } catch (e) { failed++; console.log('FAIL', l.id, e.message.split('\n')[0]); }
}
await browser.close();
writeFileSync(MADE, JSON.stringify(Object.fromEntries(lessons.filter((l) => made[l.id]).map((l) => [l.id, made[l.id]])), null, 1) + '\n');
process.exit(failed ? 1 : 0);

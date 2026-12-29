// The publishing gate: opens every page of the built site (dist/) in a real browser and fails if a page
// breaks one of the site's rules (qa/RULES.md). Run by the deploy workflow before anything goes live, and
// by hand:   npm run build && npm run qa        (add -- --shots to keep screenshots in qa/out/)
//
// A page embedded in a frame is checked as part of the page that shows it. qa/baseline.json lists the
// violations that existed when a rule was added; they are reported but do not fail. The list may only
// shrink: fix one, delete its line. A violation not in the baseline fails the gate.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(process.argv.find((a) => a.startsWith('--dist='))?.slice(7) || join(here, '../dist')); // --dist=<folder>: check another build
const SHOTS = process.argv.includes('--shots'), UPDATE = process.argv.includes('--update-baseline');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);

// what a page may load from outside the site, and where a public page may never link
const ALLOWED_HOSTS = ['challenges.cloudflare.com', 'comments.humblehustle.dev', 'photos.humblehustle.dev'];
const PRIVATE_LINK = /claude\.ai\/|lab\.humblehustle\.dev|localhost|127\.0\.0\.1|^file:|\/Users\//i;
const BUDGET_KB = { first: 1500, parse: 8000 }; // downloaded before the page is usable, as the host sends it (text compressed)
const TEXT = /json|javascript|css|html|svg|xml|text\//; // what GitHub Pages gzips
// desktop first, the phone is a bonus the gate does not check (owner, 2026-12-22): a laptop and a large monitor
const VIEWS = [{ name: 'desktop', width: 1280, height: 800 }, { name: 'wide', width: 2560, height: 1440 }];

// The gate runs twice: here, then on GitHub's Linux machines before the deploy. There letters are wider and Chrome fetches lazy pictures
// from further down the page, so a page could pass here and fail there: six failed runs, each an email to the owner (2026-12-28).
// Off Linux the gate therefore also measures both ways itself.
const LIKE_GITHUB = process.platform !== 'linux', LAZY_PX = 3000, WIDE_LETTERS = '*:not(code):not(pre) { font-family: Verdana, "DejaVu Sans", sans-serif !important; }';

if (!existsSync(join(dist, 'index.html'))) { console.error('qa: no dist/. Run `npm run build` first.'); process.exit(2); }

// ── a static server for dist/ ───────────────────────────────────────────────
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml', '.md': 'text/plain; charset=utf-8', '.csv': 'text/csv' };
const weigh = new Map(); // file → { raw kB, kB as the host sends it }
const sizeOf = (url) => { let p = join(dist, decodeURIComponent(new URL(url).pathname)); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html'); return weigh.get(p) || { raw: 0, kb: 0 }; };
const kbOf = (url) => { const p = join(dist, decodeURIComponent(new URL(url).pathname)); return existsSync(p) && statSync(p).isFile() ? statSync(p).size / 1024 : 0; }; // a picture nobody asked for yet
const server = createServer((req, res) => {
  let p = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(dist)) { res.writeHead(403).end(); return; }
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); return; }
  const body = readFileSync(p), type = MIME[extname(p)] || 'application/octet-stream';
  // sizes are measured here, not in the browser, which cannot hand back very large bodies
  if (!weigh.has(p)) weigh.set(p, { raw: body.length / 1024, kb: (TEXT.test(type) ? gzipSync(body).length : body.length) / 1024 });
  res.writeHead(200, { 'content-type': type, 'content-length': body.length }).end(body);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' })); // CI: bundled Chromium; a laptop: its Chrome
const found = []; // { page, view, rule, detail }
const sizes = [];
const flag = (page, view, rule, detail) => found.push({ page, view, rule, detail: String(detail).slice(0, 220) });

// ── the pages: every link of the sidebar, plus the home page ────────────────
const ctx0 = await browser.newContext();
const p0 = await ctx0.newPage();
await p0.goto(origin + '/');
let pages = await p0.$$eval('#sidebar a[href]', (as) => [...new Set(as.map((a) => new URL(a.href)).filter((u) => u.origin === location.origin).map((u) => u.pathname))]);
await ctx0.close();
pages = ['/', ...pages.filter((p) => p !== '/' && !p.endsWith('.xml'))];
// and every 3-D tab: the sidebar links a page, not its tabs, and an empty viewer looks like a finished page to a script (2026-12-25)
const TOOLS = [], TABS = []; // TABS: the other tabs of a project, for the same reason
{ const walk = (d, at) => { for (const e of readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) walk(join(d, e.name), `${at}${e.name}/`); else if (e.name === 'index.html') { const h = readFileSync(join(d, e.name), 'utf8'); if (h.includes('class="tool"')) TOOLS.push(at); else if (h.includes('id="sidebar"') && !at.endsWith('/comments/')) TABS.push(at); } /* comments talk to a live service that refuses a test copy */ }; walk(join(dist, 'projects'), '/projects/'); }
pages.push(...[...TABS, ...TOOLS].filter((p) => !pages.includes(p)));
if (only) pages = pages.filter((p) => p.includes(only));

for (const path of pages) {
  for (const view of VIEWS) {
    const ctx = await browser.newContext({ viewport: { width: view.width, height: view.height }, colorScheme: 'dark' });
    const pg = await ctx.newPage();
    const reqs = [], errors = [];
    let usableAt = null, loaded = false; pg.once('load', () => { loaded = true; }); // a 3-D tab is up at its load event; its model comes after, behind its own bar
    pg.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    pg.on('pageerror', (e) => errors.push(e.message));
    pg.on('response', (r) => {
      const u = new URL(r.url());
      if (u.protocol === 'data:' || u.protocol === 'blob:') return;
      reqs.push({ url: r.url(), host: u.host, status: r.status(), ...(u.origin === origin ? sizeOf(r.url()) : { raw: 0, kb: 0 }), late: usableAt !== null || (loaded && TOOLS.includes(path)) });
    });
    await pg.goto(origin + path, { waitUntil: 'load' });
    const frameEl = await pg.$('iframe.embed');
    const frame = frameEl ? await frameEl.contentFrame() : null;

    // R-load: the loading veil goes away, in the shell and in the frame
    try {
      await pg.waitForFunction(() => !document.querySelector('.hb-loading'), null, { timeout: 15000 });
      if (frame) await frame.waitForFunction(() => document.readyState === 'complete' && !document.querySelector('.hb-loading'), null, { timeout: 15000 });
    } catch { flag(path, view.name, 'load', 'still showing "Loading…" after 15 s'); }
    usableAt = Date.now();
    await pg.waitForTimeout(400);

    // R-errors, R-requests, R-budget
    for (const e of [...new Set(errors)].slice(0, 3)) flag(path, view.name, 'errors', e);
    for (const r of reqs) {
      if (r.status >= 400) flag(path, view.name, 'requests', `${r.status} ${r.url.replace(origin, '')}`);
      if (r.host !== new URL(origin).host && !ALLOWED_HOSTS.includes(r.host)) flag(path, view.name, 'outside', `loads from ${r.host}`);
    }
    let first = reqs.filter((r) => !r.late).reduce((s, r) => s + r.kb, 0);
    if (LIKE_GITHUB) for (const f of [pg, frame].filter(Boolean)) {
      const soon = await f.evaluate((px) => [...document.querySelectorAll('img[loading=lazy]')].filter((i) => !i.complete && i.checkVisibility() && i.getClientRects().length && i.getBoundingClientRect().left < innerWidth + px && i.getBoundingClientRect().top < innerHeight + px).map((i) => i.currentSrc || i.src), LAZY_PX);
      for (const u of new Set(soon)) if (u.startsWith(origin) && !reqs.some((r) => r.url === u)) first += kbOf(u);
    }
        const big = reqs.slice().sort((a, b) => b.kb - a.kb)[0];
    if (view.name === 'desktop') sizes.push({ page: path, first_kb: Math.round(first), top: reqs.filter((r) => !r.late).sort((a, b) => b.kb - a.kb).slice(0, 4).map((r) => `${r.url.replace(origin, '').split('/').slice(-2).join('/')} ${Math.round(r.kb)}`).join(', '), biggest: big ? `${big.url.replace(origin, '')} ${Math.round(big.kb)} kB` : '' });
    const data = reqs.filter((r) => !r.late && /\.json(\?|$)/.test(r.url)).reduce((n, r) => n + r.raw, 0);
    if (data > BUDGET_KB.parse) flag(path, view.name, 'budget', `${Math.round(data)} kB of JSON to parse before the page is usable (limit ${BUDGET_KB.parse})`);
    if (first > BUDGET_KB.first) flag(path, view.name, 'budget', `${Math.round(first)} kB before the page is usable (limit ${BUDGET_KB.first}); biggest ${big.url.replace(origin, '')} ${Math.round(big.kb)} kB`);

    // R-tool: a 3-D tab shows its model, opens each of its modes, and its data names nothing private
    if (TOOLS.includes(path)) {
      const up = await pg.waitForFunction(() => document.querySelector('.tool cad-view')?.app?.viewer?.model && document.querySelector('.cv-mode'), null, { timeout: 30000 }).then(() => true, () => false);
      if (!up) flag(path, view.name, 'tool', 'the 3-D model did not appear within 30 s');
      else {
        const bad = await pg.evaluate(async () => { const m = document.querySelector('.tool cad-view').app.modules, out = []; for (const b of [...document.querySelectorAll('.cv-mode')].map((x) => x.dataset.mode)) { await m.open(b); await new Promise((r) => setTimeout(r, 250)); if (m.failed || m.current !== b || /could not be/.test(document.querySelector('.cvm-body').innerText)) out.push(b); } return out; });
        if (bad.length) flag(path, view.name, 'tool', `modes that did not open: ${bad.join(', ')}`);
        for (const e of [...new Set(errors)].slice(0, 3)) flag(path, view.name, 'errors', e);
        for (const r of reqs) if (r.status >= 400) flag(path, view.name, 'requests', `${r.status} ${r.url.replace(origin, '')}`); else if (r.host !== new URL(origin).host && !ALLOWED_HOSTS.includes(r.host)) flag(path, view.name, 'outside', `loads from ${r.host}`);
        const dir = join(dist, dirname(await pg.$eval('.tool', (b) => b.dataset.src)));
        for (const f of readdirSync(dir)) { const b = readFileSync(join(dir, f)), t = (b[0] === 0x1f && b[1] === 0x8b ? gunzipSync(b) : b).toString('latin1'); if (PRIVATE_LINK.test(t)) flag(path, view.name, 'private', `${f} names a private address`); }
      }
    }

    // R-shell: one sidebar; the site adds no tabs around a framed page
    const shell = await pg.evaluate(() => ({
      sidebars: document.querySelectorAll('#sidebar').length, tabs: document.querySelectorAll('.tabs a').length, h1: [...document.querySelectorAll('main h1')].map((h) => h.textContent.trim()),
      navTitle: document.querySelector('main')?.dataset.pageName || document.querySelector('#sidebar .kids a.on')?.textContent.trim() || '',
      overflow: document.documentElement.scrollWidth - innerWidth, lang: document.documentElement.lang, title: document.title,
      bg: (() => { for (const e of [document.body, document.documentElement]) { const c = getComputedStyle(e).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; } return 'none'; })(), font: getComputedStyle(document.body).fontFamily.split(',')[0].trim(),
      accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
    }));
    if (shell.sidebars !== 1) flag(path, view.name, 'shell', `${shell.sidebars} sidebars`);
    if (frame && shell.tabs) flag(path, view.name, 'layers', `site tab bar (${shell.tabs} tabs) around a framed page`);
    if (frame && shell.h1.length) flag(path, view.name, 'layers', `site title "${shell.h1[0]}" above a framed page that has its own`);
    if (!frame && shell.h1.length !== 1) flag(path, view.name, 'title', `${shell.h1.length} h1 headings`);
    if (shell.overflow > 1) flag(path, view.name, 'overflow', `page is ${shell.overflow}px wider than the screen`);
    if (!shell.lang) flag(path, view.name, 'a11y', 'no lang on <html>');
    // R-bar: one row across the top: the site's corner, then the page's bar (handbook/site/methods/top-bar.md)
    const corner = await pg.evaluate(() => { const c = innerWidth > 860 ? document.querySelector('.sb-head') : document.querySelector('.topbar'), r = c?.getBoundingClientRect();
      const h = document.querySelector('.page-head'), hr = h?.getBoundingClientRect(), t = h?.querySelector('h1');
      return { c: r && [Math.round(r.top), Math.round(r.height), Math.round(r.right)], h: hr && [Math.round(hr.top), Math.round(hr.height), Math.round(parseFloat(getComputedStyle(h).paddingLeft))], t: t && getComputedStyle(t).fontSize }; });
    if (!corner.c || corner.c[0] !== 0 || Math.abs(corner.c[1] - 52) > 1) flag(path, view.name, 'bar', `the site's corner is ${corner.c ? corner.c.slice(0, 2).join('px at ') + 'px high' : 'missing'}`);
    if (!frame && corner.h) {
      if (corner.h[0] !== 0 || Math.abs(corner.h[1] - 52) > 1) flag(path, view.name, 'bar', `page bar at ${corner.h[0]}px, ${corner.h[1]}px high (one row of 52px at the top)`);
      if (corner.t !== '15px') flag(path, view.name, 'bar', `page name at ${corner.t}, the bar's is 15px`);
    }

    // links anywhere on the page (the lab link of the footer is the one allowed private link)
    const links = async (f, skipFooter) => f.$$eval('a[href]', (as, skip) => as.filter((a) => !(skip && a.closest('.sb-foot'))).map((a) => a.getAttribute('href')), skipFooter);
    for (const h of [...new Set([...(await links(pg, true)), ...(frame ? await links(frame, false) : [])])]) if (PRIVATE_LINK.test(h)) flag(path, view.name, 'private-link', h);

    if (frame && (await frame.$('#sidebar'))) { flag(path, view.name, 'shell', 'the frame shows the site itself, not the embedded page'); await ctx.close(); continue; }
    if (frame) {
      const f = await frame.evaluate(() => {
        const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
        const navs = [...document.querySelectorAll('nav, [role=tablist]')].filter((e) => vis(e) && !(e.matches('[role=tablist]') && e.closest('aside'))); // tabs inside a side pane switch that pane, not the page
        const head = document.querySelector('header');
        return {
          // the page's name: [data-hb-title] if the page marks one (a content site with article headings), else its h1
          h1: (document.querySelector('[data-hb-title]') ? [document.querySelector('[data-hb-title]')] : [...document.querySelectorAll('h1')].filter(vis)).map((h) => h.textContent.replace(/\s+/g, ' ').trim()),
          navs: navs.length, navLabels: navs.map((n) => n.textContent.replace(/\s+/g, ' ').trim().slice(0, 60)),
          resets: [...document.querySelectorAll('.hb-reset')].filter(vis).length,
          siteLinks: head ? [...head.querySelectorAll('a[href]')].filter(vis).map((a) => a.getAttribute('href')).filter((h) => !h.startsWith('#')) : [],
          overflow: document.documentElement.scrollWidth - innerWidth, lang: document.documentElement.lang,
          bg: (() => { for (const e of [document.body, document.documentElement]) { const c = getComputedStyle(e).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; } return 'none'; })(), font: getComputedStyle(document.body).fontFamily.split(',')[0].trim(),
          noAlt: [...document.images].filter((i) => vis(i) && !i.hasAttribute('alt')).length,
          noName: [...document.querySelectorAll('button, [role=button]')].filter((b) => vis(b) && !(b.textContent.trim() || b.getAttribute('aria-label') || b.title)).length,
          styleKb: Math.round([...document.querySelectorAll('style')].filter((s) => !/hb-/.test(s.textContent.slice(0, 200))).reduce((n, s) => n + s.textContent.length, 0) / 1024),
        };
      });
      // R-bar: the app's bar is at the top, the bar's height and type
      const bar = await frame.evaluate(() => { const b = document.querySelector('.hb-appbar'); if (!b) return null; const r = b.getBoundingClientRect(), t = b.querySelector('[data-hb-title], h1');
        return { top: Math.round(r.top), h: Math.round(r.height), pl: Math.round(parseFloat(getComputedStyle(b).paddingLeft)), t: t && getComputedStyle(t).fontSize }; });
      if (!bar) flag(path, view.name, 'bar', 'no app bar: the page has no <header> for its name and views');
      else {
        if (bar.top !== 0) flag(path, view.name, 'bar', `app bar starts ${bar.top}px down; it belongs at the top`);
        if (bar.h < 48 || bar.h > 56) flag(path, view.name, 'bar', `app bar is ${bar.h}px high (52)`);
        if (bar.t !== '15px') flag(path, view.name, 'bar', `page name at ${bar.t}, the bar's is 15px`);
      }
      // R-layers: besides the sidebar a page has one bar: its name and its own views
      if (f.navs > 1) flag(path, view.name, 'layers', `${f.navs} navigation bars in the page: ${f.navLabels.join(' | ')}`);
      if (f.resets !== 1) flag(path, view.name, 'reset', `${f.resets} Reset view buttons (the site adds one to the page's <header>)`);
      if (f.siteLinks.length) flag(path, view.name, 'layers', `page header links away from the page: ${f.siteLinks.slice(0, 3).join(', ')}`);
      // R-title: one heading, the same words as the sidebar
      if (f.h1.length !== 1) flag(path, view.name, 'title', `${f.h1.length} page names in the page (one h1, or one [data-hb-title])`);
      else if (f.h1[0].toLowerCase() !== shell.navTitle.toLowerCase()) flag(path, view.name, 'title', `page calls itself "${f.h1[0]}", nav.ts names it "${shell.navTitle}"`);
      // R-style: the page looks like the site: same background, same typeface, no stylesheet of its own
      if (f.bg !== shell.bg) flag(path, view.name, 'style', `background ${f.bg}, the site's is ${shell.bg}`);
      if (f.font.replace(/["']/g, '') !== shell.font.replace(/["']/g, '')) flag(path, view.name, 'style', `typeface ${f.font}, the site's is ${shell.font}`);
      if (f.overflow > 1) flag(path, view.name, 'overflow', `framed page is ${f.overflow}px wider than its frame`);
      if (f.noAlt) flag(path, view.name, 'a11y', `${f.noAlt} images without alt text`);
      if (f.noName) flag(path, view.name, 'a11y', `${f.noName} buttons without a name`);
      if (!f.lang) flag(path, view.name, 'a11y', 'framed page has no lang on <html>');
      // R-theme: the page follows the light/dark switch
      if (view.name === 'desktop') {
        await pg.evaluate(() => { localStorage.setItem('theme', 'light'); });
        await pg.reload({ waitUntil: 'load' });
        const fr2 = await (await pg.$('iframe.embed')).contentFrame();
        await fr2.waitForFunction(() => document.readyState === 'complete' && !document.querySelector('.hb-loading'), null, { timeout: 15000 }).catch(() => {});
        await fr2.waitForFunction(() => !/Loading/.test(document.body.innerText.slice(0, 600)), null, { timeout: 6000 }).catch(() => {}); // the picture must show the page, not its loading line
        const BG = () => { for (const e of [document.body, document.documentElement]) { const c = getComputedStyle(e).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; } return 'none'; };
        const light = await fr2.evaluate(BG), siteLight = await pg.evaluate(BG);
        if (light === f.bg) flag(path, view.name, 'theme', 'does not follow the light/dark switch');
        else if (light !== siteLight) flag(path, view.name, 'style', `light background ${light}, the site's is ${siteLight}`);
        if (SHOTS) { mkdirSync(join(here, 'out'), { recursive: true }); await pg.screenshot({ path: join(here, 'out', `${path.replace(/\W+/g, '_') || 'home'}_light.png`) }); }
        await pg.evaluate(() => { localStorage.setItem('theme', 'dark'); });
        await pg.reload({ waitUntil: 'load' });
        await pg.waitForTimeout(1500);
      }
    }
    if (SHOTS) { mkdirSync(join(here, 'out'), { recursive: true }); await pg.screenshot({ path: join(here, 'out', `${path.replace(/\W+/g, '_') || 'home'}_${view.name}.png`) }); }
    if (SHOTS && !frame && view.name === 'desktop') { // a light picture of every site page too, not only the framed ones
      await pg.evaluate(() => { localStorage.setItem('theme', 'light'); }); await pg.reload({ waitUntil: 'load' }); await pg.waitForTimeout(400);
      await pg.screenshot({ path: join(here, 'out', `${path.replace(/\W+/g, '_') || 'home'}_light.png`) });
      await pg.evaluate(() => { localStorage.setItem('theme', 'dark'); });
    }
    // R-overflow once more, with letters as wide as on GitHub's machines
    if (LIKE_GITHUB && !found.some((x) => x.page === path && x.view === view.name && x.rule === 'overflow')) {
      const fe = await pg.$('iframe.embed'), fr = fe ? await fe.contentFrame() : null;
      for (const f of [pg, fr].filter(Boolean)) await f.addStyleTag({ content: WIDE_LETTERS }).catch(() => {});
      await pg.waitForTimeout(250);
      for (const f of [pg, fr].filter(Boolean)) {
        const w = await f.evaluate(() => { const over = document.documentElement.scrollWidth - innerWidth; if (over <= 1) return null;
          const e = [...document.querySelectorAll('body *')].filter((x) => x.getBoundingClientRect().right > innerWidth + 1).pop(); return [over, e ? `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : ''} "${e.textContent.trim().slice(0, 40)}"` : '']; });
        if (w) flag(path, view.name, 'overflow', `${f === pg ? 'page' : 'framed page'} is ${w[0]}px too wide with the wider letters of GitHub's machines: ${w[1]}`);
      }
    }
    await ctx.close();
  }
}
// R-links: the address bar and a framed page share one #hash (the shell does this; one page proves it)
if (pages.includes('/workflows/ecad/')) {
  const path = '/workflows/ecad/', pg = await browser.newPage(), hash = () => pg.evaluate(() => [location.hash, document.querySelector('iframe.embed').contentWindow.location.hash]);
  const same = (h) => pg.waitForFunction((x) => location.hash === x && document.querySelector('iframe.embed')?.contentWindow.location.hash === x, h, { timeout: 5000 }).then(() => true, () => false);
  await pg.goto(`${origin}${path}#phase-2`, { waitUntil: 'load' });
  if (!(await same('#phase-2'))) flag(path, 'desktop', 'links', `opened at #phase-2, address bar and frame show ${await hash()}`);
  await pg.evaluate(() => { document.querySelector('iframe.embed').contentWindow.location.hash = 'phase-3'; });
  if (!(await same('#phase-3'))) flag(path, 'desktop', 'links', `moved to #phase-3 in the frame, address bar and frame show ${await hash()}`);
  await pg.goBack();
  if (!(await same('#phase-2'))) flag(path, 'desktop', 'links', `Back from #phase-3 leads to ${await hash().catch(() => 'another page')}`);
  await pg.evaluate(() => { location.hash = 'start'; });
  if (!(await same('#start')) || !(await pg.evaluate(() => document.querySelector('iframe.embed').contentWindow.location.pathname.startsWith('/embed/')))) flag(path, 'desktop', 'links', 'typing #start in the address bar does not open that part of the page');
  await Promise.all([pg.waitForEvent('framenavigated'), pg.frameLocator('iframe.embed').locator('.hb-reset').click()]);
  if (!(await same(''))) flag(path, 'desktop', 'reset', `after Reset view, address bar and frame show ${await hash()}`);
  await pg.close();
}
// R-sidebar: folded to icons, it opens over the page on hover and folds again
{
  const pg = await browser.newPage({ viewport: { width: 1280, height: 800 } }), state = () => pg.evaluate(() => [Math.round(document.getElementById('sidebar').getBoundingClientRect().width), [...document.querySelectorAll('#sidebar .sec-link .label')].some((e) => e.offsetWidth > 0), Math.round(document.querySelector('main').getBoundingClientRect().left)]);
  await pg.goto(origin + '/'); await pg.evaluate(() => localStorage.setItem('hb-rail', '1')); await pg.reload(); await pg.mouse.move(900, 400); await pg.waitForTimeout(400);
  const shut = await state(); await pg.mouse.move(25, 100); await pg.waitForTimeout(600); const open = await state(); await pg.mouse.move(900, 400); await pg.waitForTimeout(600); const again = await state();
  if (shut[1] || !open[1] || open[0] < 200 || open[2] !== shut[2] || again[0] !== shut[0]) flag('/', 'desktop', 'sidebar', `folded ${shut}, hovered ${open}, left ${again} (width, names shown, page edge)`);
  await pg.close();
}
await browser.close(); server.close();

// ── report ──────────────────────────────────────────────────────────────────
const key = (v) => `${v.rule} | ${v.page} | ${v.detail.replace(/\d+(\.\d+)? ?(kB|px)/g, 'N').replace(/rgba?\([^)]*\)/g, 'C')}`;
const uniq = new Map(); for (const v of found) { const k = key(v); uniq.has(k) ? uniq.get(k).views.add(v.view) : uniq.set(k, { ...v, views: new Set([v.view]) }); }
const basePath = join(here, 'baseline.json');
const baseline = new Set(existsSync(basePath) ? JSON.parse(readFileSync(basePath, 'utf8')).known : []);
if (UPDATE) { writeFileSync(basePath, JSON.stringify({ note: 'Violations that existed when their rule was added. Reported, not failing. This list may only shrink.', known: [...uniq.keys()].sort() }, null, 1) + '\n'); console.log(`baseline written: ${uniq.size} known violations`); process.exit(0); }
const fresh = [...uniq.entries()].filter(([k]) => !baseline.has(k)), old = [...uniq.entries()].filter(([k]) => baseline.has(k));
const gone = [...baseline].filter((k) => !uniq.has(k));
const line = ([, v]) => `  [${v.rule}] ${v.page}  ${v.detail}  (${[...v.views].join(', ')})`;
console.log(`\nqa: ${pages.length} pages × ${VIEWS.length} screens.`);
console.log('\nPage weight before usable (desktop):'); for (const s of sizes.sort((a, b) => b.first_kb - a.first_kb).slice(0, 12)) console.log(`  ${String(s.first_kb).padStart(6)} kB  ${s.page}   ${s.top}`);
if (old.length) { console.log(`\nKnown, to fix (${old.length}):`); old.forEach((e) => console.log(line(e))); }
if (gone.length) console.log(`\nFixed since the baseline (${gone.length}); delete these lines from qa/baseline.json:\n  ${gone.join('\n  ')}`);
writeFileSync(join(here, 'report.json'), JSON.stringify({ pages, sizes, violations: [...uniq.values()].map((v) => ({ ...v, views: [...v.views], known: baseline.has(key(v)) })) }, null, 1));
if (fresh.length) { console.log(`\nFAIL: ${fresh.length} new violation(s):`); fresh.forEach((e) => console.log(line(e))); console.log('\nRules: site/qa/RULES.md'); process.exit(1); }
console.log(`\nPASS: no new violations.${old.length ? ` ${old.length} known ones remain.` : ''}`);

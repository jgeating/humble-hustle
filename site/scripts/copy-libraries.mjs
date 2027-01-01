// After astro build: copy the library explorers into dist/libraries/ and other embedded pages into
// dist/embed/, and give each one the site's light/dark switch. The sources in the repo are never edited.
import { cpSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { resolve, dirname, basename, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const here = dirname(fileURLToPath(import.meta.url));
const src = resolve(here, '../../libraries');
const dst = resolve(here, '../dist/libraries');
const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
if (!existsSync(src)) { console.error(`no libraries at ${src}`); process.exit(1); }

// not for readers: folders, then files the builds use and no page loads
const skip = new Set(['__pycache__', '.DS_Store', '.gitignore', 'drops', 'prompts', 'reviews', 'tools', 'work', 'recad', 'dashboard', 'skills',
  'registry.json', 'ids.json', 'clone_candidates.json']);
const inputs = (p) => /^(?!explorer\/)(actuators\/companies|[^/]+)\/[^/]+\.json$/.test(relative(src, p).split(sep).join('/')); // <library>/<name>.json: build inputs; what pages load sits in data/ or explorer/
const wholeData = (p) => /^(?!shops\/|vendors\/)[^/]+\/data\/[^/]+\.json$/.test(relative(src, p).split(sep).join('/')); // the full record files: pages load the split copy in explorer/ (shops and vendors do load data/)
const unread = new Set(['shops/data/shops.json', 'shops/data/image_check.json']); // 14 MB the shop page never loads: it reads shops_list.json and shops_detail/
// Photos moved to photos.humblehustle.dev (common/tools/photos_host.py): <library>/photos_hosted.txt names each one that is confirmed there.
// Those are not copied, and the pages' data gets their full address. A photo not on the list yet ships with the site, so nothing can go missing.
const PHOTO_HOST = 'https://photos.humblehustle.dev', hosted = new Map();
for (const lib of readdirSync(src)) { const f = join(src, lib, 'photos_hosted.txt'); if (existsSync(f)) hosted.set(lib, new Set(readFileSync(f, 'utf8').split('\n').filter(Boolean))); }
const isHosted = (p) => { const [lib, dir, name] = relative(src, p).split(sep); return dir === 'photos' && !!hosted.get(lib)?.has(name); };
const ownIndex = resolve(src, 'index.html'); // the site's own /libraries/ page replaces it
cpSync(src, dst, { recursive: true, force: false, filter: (p) => p !== ownIndex && !isHosted(p) && !skip.has(basename(p)) && !inputs(p) && !wholeData(p) && !unread.has(relative(src, p).split(sep).join('/')) && !/\.(py|pyc|sh|md|txt|jsonl|mjs)$/.test(p) /* working notes stay in the repository */ });

// single-file pages shown in a tab (nav.ts `embed: 'embed/...'`)
const EMBEDS = {}; // 'cad/workflows.html': 'cad-workflows.html' returns when Workflows → Agentic MCAD is released (nav.ts RELEASED)
for (const [from, to] of Object.entries(EMBEDS)) {
  const f = resolve(here, '../..', from);
  if (existsSync(f)) cpSync(f, resolve(here, '../dist/embed', to)); else console.log(`skip ${from}: not in this checkout`);
}
// multi-file pages: the page plus the folders it links to, copied to dist/embed/<to>/
const EMBED_DIRS = { pcba: { to: 'pcba', files: ['index.html', 'img', 'hubs'] } };
for (const [from, { to, files }] of Object.entries(EMBED_DIRS)) {
  const d = resolve(here, '../..', from);
  if (!existsSync(resolve(d, 'index.html'))) { console.log(`skip ${from}/: not in this checkout`); continue; }
  for (const f of files) if (existsSync(resolve(d, f))) cpSync(resolve(d, f), resolve(here, '../dist/embed', to, f), { recursive: true });
}
const NO_THEME = [resolve(here, '../dist/embed/pcba/hubs')]; // dark-only snapshots that open in their own tab: a light/dark switch would do nothing

// Pictures: a library keeps its thumbnails as data URIs inside thumbs.json ({ img: { <hash>: "data:image/webp;base64,…" } }),
// which every reader would download whole (megabytes, and it barely compresses). Here each picture becomes
// a file, thumbs/<hash>.webp beside the JSON, and the JSON keeps its address, so a browser fetches only the
// pictures it shows. The explorers put the value straight into <img src>, so they need no change.
let pics = 0;
const unpack = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { unpack(p); continue; }
    if (f !== 'thumbs.json' && f !== 'thumbs_motors.json') continue; // the motor page has a list of its own
    const t = JSON.parse(readFileSync(p, 'utf8'));
    if (!t.img) continue;
    for (const [h, v] of Object.entries(t.img)) {
      const m = /^data:image\/([a-z0-9+]+);base64,(.+)$/s.exec(v);
      if (!m || !/^[\w-]+$/.test(h)) continue;
      const name = `thumbs/${h}.${m[1].replace('jpeg', 'jpg').replace('svg+xml', 'svg')}`;
      mkdirSync(join(dir, 'thumbs'), { recursive: true });
      writeFileSync(join(dir, name), Buffer.from(m[2], 'base64'));
      t.img[h] = name; pics++;
    }
    writeFileSync(p, JSON.stringify(t));
  }
};
unpack(dst);

// the hosted photos' addresses, in the data the library's pages load (the actuator and motor pages sit in explorer/)
let moved = 0;
const readdress = (dir, lib, names) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { readdress(p, lib, names); continue; }
    if (!f.endsWith('.json')) continue;
    const s = readFileSync(p, 'utf8');
    const out = s.replace(/"photos\/([0-9a-f]+\.webp)"/g, (m, name) => (names.has(name) ? (moved++, `"${PHOTO_HOST}/${lib}/${name}"`) : m));
    if (out !== s) writeFileSync(p, out);
  }
};
for (const [lib, names] of hosted) readdress(join(dst, lib === 'actuators' ? 'explorer' : `${lib}/explorer`), lib, names);
if (hosted.size) console.log(`${moved} photo addresses point at ${PHOTO_HOST} (${[...hosted.keys()].join(', ')})`);

// theme.js must run before first paint, so it goes straight after <head>; columns.js (drag a header's edge to resize) waits.
const ver = createHash('sha256').update(readFileSync(resolve(here, '../public/theme.js'))).digest('hex').slice(0, 8); // a new theme.js gets a new address, so no reader keeps an old copy
const tag = `<script src="${base}/theme.js?v=${ver}"></script><script src="${base}/columns.js" defer></script><script src="${base}/traffic.js" defer></script>`; // traffic.js: counts views (traffic/README.md)
let n = 0;
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (NO_THEME.some((d) => p === d || p.startsWith(d + sep))) continue;
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html') && p !== join(dst, 'index.html')) {
      const html = readFileSync(p, 'utf8');
      if (/\/theme\.js["?]/.test(html)) continue;
      const out = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (m) => `${m}\n${tag}`) : `${tag}\n${html}`;
      writeFileSync(p, out); n++;
    }
  }
};
walk(dst); if (existsSync(resolve(here, '../dist/embed'))) walk(resolve(here, '../dist/embed'));
console.log(`copied libraries and embeds; theme switch added to ${n} page(s); ${pics} pictures unpacked from thumbs.json`);

// GitHub Pages caps a site at 1 GB; stop well before it (photos, data, video and models all count).
const CAP_MB = 900, size = (d) => readdirSync(d, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? size(join(d, e.name)) : statSync(join(d, e.name)).size), 0);
const mb = Math.round(size(resolve(here, '../dist')) / 1e6);
console.log(`whole site: ${mb} MB (limit ${CAP_MB})`);
if (mb > CAP_MB) { console.error(`the site is ${mb} MB, over ${CAP_MB}: GitHub Pages stops at 1 GB`); process.exit(1); }

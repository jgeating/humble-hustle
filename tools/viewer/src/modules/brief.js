// Brief: one team's newest result beside the part it is about: a sentence, a few numbers, what is open. The data is a small JSON
// file that team keeps (MODULES.md, "Brief"), read again each time the mode opens, so it is never older than the file.
import { icon } from './kit.js';
import morphology from './morphology.js';
import * as making from './making.js';
// a mode in the index picks one by name (`icon`)
const ICONS = { page: '<rect x="3" y="2" width="10" height="12" rx="1.5"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3"/>', overview: '<rect x="2" y="2.5" width="5" height="5" rx="1"/><rect x="9" y="2.5" width="5" height="5" rx="1"/><rect x="2" y="9" width="12" height="4.5" rx="1"/>', stop: '<path d="M5.2 2h5.6L14 5.2v5.6L10.8 14H5.2L2 10.8V5.2zM5 8h6"/>',
  make: '<path d="M8 2v6M5.5 5.5h5L9.4 9H6.6zM2.5 13.5h11M8 9v2.5"/>', chip: '<rect x="4" y="4" width="8" height="8" rx="1"/><path d="M6.5 1.8V4M9.5 1.8V4M6.5 12v2.2M9.5 12v2.2M1.8 6.5H4M1.8 9.5H4M12 6.5h2.2M12 9.5h2.2"/>', load: '<path d="M8 2v8M5 7l3 3 3-3M2.5 13.5h11"/>', pad: '<rect x="1.5" y="4.5" width="13" height="7.5" rx="3.5"/><path d="M5 6.8v3M3.5 8.3h3M10.8 7.3h.01M12 9.3h.01"/>', decide: '<path d="M3 8.5 6.5 12 13 4.5"/>' };
const pic = (n) => icon(ICONS[n] || ICONS.page);
const safe = (u, base) => { try { const x = new URL(u, base); return /^https?:$/.test(x.protocol) ? x.href : null; } catch (e) { return null; } };
const at = (o, path) => (path ? path.split('.').reduce((x, k) => x?.[k], o) : o);
// how old a date is, in words, once it is worth saying
export function age(d, now = Date.now()) { const t = Date.parse(d); if (!Number.isFinite(t)) return ''; const n = Math.floor((now - t) / 864e5); return n < 7 ? '' : n < 14 ? 'a week old' : n < 60 ? `${Math.floor(n / 7)} weeks old` : `${Math.floor(n / 30)} months old`; }
// one line of a list, however that team writes it: a sentence, [head, words], { head, result } { d: a date, t } or { t: a time, msg }: [head, words]
const item = (x) => (typeof x === 'string' ? ['', x] : Array.isArray(x) ? [x[0], x[1] || ''] : [x?.head || x?.d || x?.n || (x?.msg ? String(x.t || '').slice(0, 10) : ''), x?.result || x?.msg || x?.t || x?.line || '']);
// e: the mode's entry in the index { id, n, file, at, lists, root, icon, tip }; base: what its file name is relative to
export function brief(e, base) {
  const url = e.file ? safe(e.file, base) : null; let run = 0, inside = false, plans = false;
  return {
    id: e.id, name: e.n || e.id, tip: e.tip || (e.file ? 'The newest result, and what is still open' : ''), icon: pic(e.icon), needsStudy: false, available: () => !!url || !!e.page,
    css: '.cvm-brief-n { display:grid; grid-template-columns:minmax(0,1fr) fit-content(46%); gap:6px 12px; margin:0; } .cvm-brief-n dt { color:var(--cv-muted); } .cvm-brief-n dd { margin:0; font-weight:640; text-align:right; } .cvm-brief-img { width:100%; border-radius:8px; display:block; } .cvm-brief ul { margin:0; padding-left:17px; display:grid; gap:5px; } .cvm-brief { display:grid; gap:10px; } .cvm-inside summary { cursor:pointer; font-weight:600; padding:4px 0; } .cvi { display:grid; gap:8px; } .cvi-one { display:grid; grid-template-columns:92px minmax(0,1fr); gap:4px 10px; border:1px solid var(--cv-line); border-left:4px solid #d98e3f; border-radius:9px; padding:8px; } .cvi-one.blocks { border-left-color:#b3122e; } .cvi-one img { width:92px; height:70px; object-fit:contain; border-radius:6px; display:block; background:#fff; } .cvi-one b { line-height:1.25; } .cvi-one p { margin:0; font-size:12.5px; line-height:1.35; } .cvi-one .wide { grid-column:1/-1; } .cvi-one small { color:var(--cv-muted); }',
    async open(ctx, study, state) {
      const { el, panel } = ctx; if (!url) return;
      // Overview with Morphology inside it (`"with": "morphology"`): the machine moves at once; its sizes, weights and joints wait in a fold
      if (e.with === 'morphology') { const top = el('div'), inner = el('div', { class: 'cvm-brief' }); panel.append(top, el('details', { class: 'cvm-inside' }, el('summary', { text: e.withName || 'Sizes, weights and moving it by hand' }), inner)); inside = inPlace = true; if (!document.getElementById('cvm-morphology')) { const s = document.createElement('style'); s.id = 'cvm-morphology'; s.textContent = morphology.css; document.head.append(s); } morphology.open({ ...ctx, panel: inner, lead: top, config: ctx.configOf('morphology') }, null, state?.shape || {}); }
      const my = ++run, wait = el('p', { class: 'cvm-wait', text: 'Loading…' }); if (inside) panel.querySelector('.cvm-inside').before(wait); else panel.append(wait); let all; try { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${r.status} ${r.statusText}`); all = await r.json(); } catch (x) { if (my === run) wait.textContent = `This could not be read: ${x.message}`; return; }
      if (my !== run) return; const h = at(all, e.at) || {}, old = age(h.updated || h.date || all.updated), root = new URL(e.root || '.', url), img = h.img && safe(h.img, root), lists = e.lists || [{ n: 'Still open', from: 'open' }], box = el('div', { class: 'cvm-brief' });
      if (h.line) box.append(el('p', { class: 'cvm-say', text: h.line }));
      if (h.numbers?.length) box.append(el('dl', { class: 'cvm-brief-n' }, ...h.numbers.flatMap((n) => [el('dt', { text: n.l, 'data-tip': n.tip || null }), el('dd', { text: n.v, 'data-tip': n.tip || null })])));
      const issues = await issuesOf(e, all, h, base); if (my !== run) return; if (issues) box.append(el('h4', { text: 'Open issues, worst first' }), issueList(ctx, issues));
      if (img) box.append(el('img', { class: 'cvm-brief-img', src: img, alt: h.alt || '', loading: 'lazy' }));
      for (const l of lists) { const x = (at(all, l.from) ?? h[l.from] ?? []).map(item).filter(([a, b]) => a || b).slice(0, l.most || 40); if (x.length) box.append(el('h4', { text: l.n }), el('ul', {}, ...x.map(([a, b]) => el('li', {}, a ? el('b', { text: b ? a + ': ' : a }) : null, b)))); }
      const links = (h.links || []).map((l) => [l.t, safe(l.href, root)?.replace(location.origin + '/', '/')]).filter(([, u]) => u); if (links.length) box.append(el('p', {}, ...links.flatMap(([t, u], i) => [i ? ' · ' : '', el('a', { href: u, target: '_blank', rel: 'noopener', text: t })])));
      box.append(el('small', { class: old ? 'cvm-warn' : '', style: old ? '' : 'color:var(--cv-muted)', text: [h.sure, h.basis && `done on ${h.basis}`, h.date || all.date || String(all.updated || '').slice(0, 10), old].filter(Boolean).join(' · ') })); wait.replaceWith(box);
      // Making: the parts to make and their plans, under this team's own words
      if (e.with === 'making' && e.plans) { const u = safe(e.plans, base); let L; try { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(String(r.status)); L = await r.json(); } catch (x) { if (my === run) panel.append(el('p', { class: 'cvm-warn', text: `The plans could not be read: ${x.message}` })); return; } if (my !== run) return; plans = true; making.open({ ...ctx, panel }, Array.isArray(L) ? L : L.making || [], state?.making || {}); if (e.plansFirst !== false) panel.prepend(panel.lastChild); }
    },
    tap(...a) { return plans ? making.tap(...a) : false; }, hint(...a) { return plans ? making.hint(...a) : ''; },
    close() { run++; if (inside) morphology.close(); inside = inPlace = false; if (plans) making.close(); plans = false; }, state() { return inside ? { shape: morphology.state() } : plans ? { making: making.state() } : {}; },
  };
}
// The one to five worst open issues, each with a picture or a place to go to. From the brief's own file, or a file beside it (`issues: "x.json"`).
async function issuesOf(e, all, h, base) {
  let L = h.issues || all.issues, root = e.file ? new URL('.', new URL(e.file, base)) : base; if (typeof e.issues === 'string') { const u = safe(e.issues, base); try { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(String(r.status)); const j = await r.json(); L = Array.isArray(j) ? j : j.issues; root = new URL('.', u); } catch (x) { console.warn(`cadview: issues: ${x.message}`); return null; } }
  if (!Array.isArray(L) || !L.length) return null; return { L: [...L].sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99)), root };
}
function issueList(ctx, { L, root }) {
  const { el, btn, v } = ctx, box = el('div', { class: 'cvi' }); let open = null, more = false; const KIND = { blocks: 'Stops work', risk: 'Risk', open: 'Not decided' };
  const spot = (x) => { open = open === x ? null : x; if (inPlace) morphology.hold?.(); ctx.quietly(() => { v.unghost(); if (open) { v.setPose(Object.fromEntries(v.joints.map((j) => [j.body, j.home]))); v.ghost(['*'], 0.08, v.match(open.spot.parts || [])); } }); ctx.pins(open ? [{ on: open.spot.on, at: open.spot.at, t: open.n }] : []); const ks = open ? v.match(open.spot.parts || []) : []; if (open && ks.length) { v.fit(ks); v.cam.dist *= 1.6; v.place(); } else v.fit(); draw(); };
  const draw = () => box.replaceChildren(...L.slice(0, more ? L.length : 5).map((x, i) => { const src = x.img && safe(x.img, root); return el('div', { class: `cvi-one ${x.kind || ''}`, 'data-issue': x.id }, src ? el('a', { href: src, target: '_blank', rel: 'noopener', 'data-tip': x.cap || 'See the picture larger' }, el('img', { src, alt: x.cap || x.n, loading: 'lazy' })) : el('span'), el('div', {}, el('small', { text: `${i + 1} · ${KIND[x.kind] || 'Open'}${x.known ? `, ${x.known}` : ''}` }), el('br'), el('b', { text: x.n })), el('p', { class: 'wide', text: x.say }), x.closes ? el('small', { class: 'wide', text: `Closes it: ${x.closes}` }) : null,
    el('div', { class: 'cvm-chips wide' }, x.spot ? btn(open === x ? 'Back to all of it' : 'Show where', null, { 'aria-pressed': String(open === x), 'data-act': 'spot', onclick: () => spot(x) }) : null, x.go ? btn('See the numbers', null, { 'data-act': 'go', onclick: () => ctx.go(x.go.mode, x.go.state) }) : null)); }), ...(L.length > 5 && !more ? [btn(`${L.length - 5} more`, null, { onclick: () => { more = true; draw(); } })] : []));
  draw(); return box;
}
let inPlace = false;
// Project: a mode whose code lives with the project, not in the viewer: fetched the first time it is opened, from the same site only.
export function project(e, base, hasStudy) {
  let url = null; try { const x = new URL(e.js, base); if (x.origin === location.origin) url = x.href; } catch (x) { /* not an address */ }
  let m = null, open = 0;
  return {
    id: e.id, name: e.n || e.id, tip: e.tip || '', icon: pic(e.icon), needsStudy: hasStudy, available: () => !!url, ...(e.stage ? { stage: e.stage } : {}),
    async open(ctx, study, state) { const my = ++open; const x = (await import(url)).default; if (my !== open) return; m = x; if (m.css && !document.getElementById('cvm-' + e.id)) { const s = document.createElement('style'); s.id = 'cvm-' + e.id; s.textContent = m.css; document.head.append(s); } await m.open(ctx, study, state); },
    close() { open++; const x = m; m = null; x?.close?.(); }, state() { return m?.state?.() || {}; }, tick(t, r) { m?.tick?.(t, r); }, tap(...a) { return m?.tap?.(...a); }, key(e) { return m?.key?.(e); }, hint(...a) { return m?.hint?.(...a); },
  };
}

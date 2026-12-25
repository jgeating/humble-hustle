// Brief: one team's newest result beside the part it is about: a sentence, a few numbers, what is open. The data is a small JSON
// file that team keeps (MODULES.md, "Brief"), read again each time the mode opens, so it is never older than the file.
import { icon } from './kit.js';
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
  const url = e.file ? safe(e.file, base) : null; let run = 0;
  return {
    id: e.id, name: e.n || e.id, tip: e.tip || (e.file ? 'The newest result, and what is still open' : ''), icon: pic(e.icon), needsStudy: false, available: () => !!url || !!e.page,
    css: '.cvm-brief-n { display:grid; grid-template-columns:minmax(0,1fr) fit-content(46%); gap:6px 12px; margin:0; } .cvm-brief-n dt { color:var(--cv-muted); } .cvm-brief-n dd { margin:0; font-weight:640; text-align:right; } .cvm-brief-img { width:100%; border-radius:8px; display:block; } .cvm-brief ul { margin:0; padding-left:17px; display:grid; gap:5px; } .cvm-brief { display:grid; gap:10px; }',
    async open({ el, panel }) {
      if (!url) return; const my = ++run, wait = el('p', { class: 'cvm-wait', text: 'Loading…' }); panel.append(wait); let all; try { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${r.status} ${r.statusText}`); all = await r.json(); } catch (x) { if (my === run) wait.textContent = `This could not be read: ${x.message}`; return; }
      if (my !== run) return; const h = at(all, e.at) || {}, old = age(h.updated || h.date || all.updated), root = new URL(e.root || '.', url), img = h.img && safe(h.img, root), lists = e.lists || [{ n: 'Still open', from: 'open' }], box = el('div', { class: 'cvm-brief' });
      if (h.line) box.append(el('p', { class: 'cvm-say', text: h.line }));
      if (h.numbers?.length) box.append(el('dl', { class: 'cvm-brief-n' }, ...h.numbers.flatMap((n) => [el('dt', { text: n.l, 'data-tip': n.tip || null }), el('dd', { text: n.v, 'data-tip': n.tip || null })])));
      if (img) box.append(el('img', { class: 'cvm-brief-img', src: img, alt: h.alt || '', loading: 'lazy' }));
      for (const l of lists) { const x = (at(all, l.from) ?? h[l.from] ?? []).map(item).filter(([a, b]) => a || b).slice(0, l.most || 40); if (x.length) box.append(el('h4', { text: l.n }), el('ul', {}, ...x.map(([a, b]) => el('li', {}, a ? el('b', { text: b ? a + ': ' : a }) : null, b)))); }
      const links = (h.links || []).map((l) => [l.t, safe(l.href, root)?.replace(location.origin + '/', '/')]).filter(([, u]) => u); if (links.length) box.append(el('p', {}, ...links.flatMap(([t, u], i) => [i ? ' · ' : '', el('a', { href: u, target: '_blank', rel: 'noopener', text: t })])));
      box.append(el('small', { class: old ? 'cvm-warn' : '', style: old ? '' : 'color:var(--cv-muted)', text: [h.sure, h.basis && `done on ${h.basis}`, h.date || all.date || String(all.updated || '').slice(0, 10), old].filter(Boolean).join(' · ') })); wait.replaceWith(box);
    },
    close() { run++; }, state() { return {}; },
  };
}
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

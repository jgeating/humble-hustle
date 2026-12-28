// Wiring: the cables, plugs and clamps in plain colours, everything else faint, one wire at a time to follow. Needs no study:
// it works from the parts' names. The index entry, the presets file or the model's header can say which parts are which:
//   "wiring": { "wires": ["Cables/*"], "plugs": ["Cables/*plug*"], "clamps": ["Cable clamps/*"],
//               "runs": [{ "n": "Power to the motors", "parts": ["Cables/*power*"] }] }
// Every field is optional; what is left out is worked out here. A run is what a click follows from end to end.
import { onPart } from '../pins.js';
import * as how from './works.js';
const icon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c4 0 3.2-9 6.5-9s2.5 9 6.5 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="1.9" cy="12.5" r="1.5" fill="currentColor"/><circle cx="14.1" cy="12.5" r="1.5" fill="currentColor"/></svg>';
const CLAMP = /\b(cable|wire|wiring|cord|harness)[ -]*(clamp|clip|grip|tie|saddle|anchor|holder|guide)s?\b|\bstrain[ -]*relief|\bgrommets?\b|\bcable glands?\b/i;
const TIE = /\b(saddles?|clips?|clamps?|ties?|grips?|anchors?)\b/i, WIRE = /\b(cables?|cabling|wires?|wiring|harness(es)?|looms?|connectors?|leads)\b/i, PLUG = /\b(plugs?|connectors?|sockets?|headers?|receptacles?|terminals?|mate)\b/i;
const KINDS = [['wires', 'Wires', '#e98a00', '#ffab2e'], ['plugs', 'Plugs', '#c2378f', '#f07cc4'], ['clamps', 'Clamps', '#1f6fd6', '#5aa2ff']];
const words = (s) => (s || '').replace(/_/g, ' ');

// which parts are wires, plugs and clamps: by the names of their groups, else (no such group) by their own names
export function sort(v, config) {
  const c = config || {}, out = { wires: new Set(), plugs: new Set(), clamps: new Set() }, by = (re, f) => v.items.filter((it) => re.test(words(f(it)))).map((it) => it.k);
  const group = (it) => it.p.g, name = (it) => it.p.n, find = (re) => { const g = by(re, group); return g.length ? g : by(re, name); };
  out.clamps = new Set(c.clamps ? v.match(c.clamps) : find(CLAMP));
  if (!c.clamps) for (const k of find(WIRE)) if (TIE.test(words(v.items[k].p.n))) out.clamps.add(k);       // tie-downs kept in the wiring group
  out.wires = new Set((c.wires ? v.match(c.wires) : find(WIRE)).filter((k) => !out.clamps.has(k)));
  out.plugs = new Set((c.plugs ? v.match(c.plugs) : [...out.wires].filter((k) => PLUG.test(words(v.items[k].p.n))))); for (const k of out.plugs) out.wires.delete(k);
  return out;
}
// "Elbow: motor power 2" is the motor power wire at the elbow: the same name in another place is the same run
const plain = (n) => { const s = words(n).replace(/^[^:]*:\s*/, '').replace(/[\s#<(]*\d+[>)]*$/, '').trim(); return s ? s[0].toUpperCase() + s.slice(1) : n; };
// a name as a reader wants it: upper_shoulder reads Upper shoulder
const tidy = (n) => { const s = n.replace(/_+/g, ' ').trim(); return s ? s[0].toUpperCase() + s.slice(1) : n; };
const placeOf = (it) => (it.p.g || '').split('/').filter(Boolean).slice(1).pop() || it.listedWith?.n || '';

let s = null, page = 'wires';
// the same, as a mode of its own, for a model that has mechanisms and no wires
export const works = { id: 'mechanisms', name: 'How it works', tip: 'See small parts come together, step by step', needsStudy: false, icon: '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5h12M2 10.5h12M5 3v5M11 8v5"/></svg>',
  available: ({ v, config }) => !!config?.length && !sort(v).wires.size && how.known(v, config).length > 0, open: (ctx, _, state) => how.open(ctx, ctx.config, state), close: how.close, state: how.state, tap: how.tap, hint: how.hint };
export default {
  id: 'wiring', name: 'Wiring', icon, tip: 'See through everything but the cables, and follow one wire at a time', needsStudy: false,
  available({ v, config }) { return sort(v, config).wires.size > 0; },
  css: `.cvm-key { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; } .cv .cvm-key button { display: grid; gap: 4px; justify-items: start; padding: 8px 9px; text-align: left; }
    .cvm-key i { width: 100%; height: 5px; border-radius: 3px; background: var(--k); } .cvm-key small { color: var(--cv-muted); font-size: 11.5px; }
    .cv .cvm-key button[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); } .cv .cvm-key button[aria-pressed="false"] { opacity: .5; }`,

  open(ctx, _, state) {
    const { v, el, btn, panel, config } = ctx, list = how.known(v, ctx.configOf('mechanisms')); page = list.length && state.page === 'works' ? 'works' : 'wires';
    if (list.length) panel.append(el('div', { class: 'cv-seg cvm-pages', role: 'group', 'aria-label': 'Page' }, ...[['wires', 'Wires'], ['works', 'How it works']].map(([id, n]) => btn(n, null, { 'data-page': id, 'aria-pressed': String(id === page), onclick: () => { if (id === page) return; const back = page === 'works'; ctx.again({ page: id }).then(() => { if (back && page === 'wires') { v.lookFrom([0.6, -1, 0.5], [0, 0, 1]); v.fit(); } }); } }))));
    if (page === 'works') return how.open(ctx, ctx.configOf('mechanisms'), state);
    const sets = sort(v, config), all = [...sets.wires, ...sets.plugs, ...sets.clamps], every = new Set(all);
    const kindOf = new Map(); for (const [k] of KINDS) for (const p of sets[k]) kindOf.set(p, k);
    // runs: the author's list, then what is left by name; only wires and plugs, longest first
    const runs = [], taken = new Set();
    for (const r of config?.runs || []) { const ks = v.match(r.parts).filter((k) => every.has(k) && !taken.has(k)); if (ks.length) { runs.push({ n: r.n, ks, say: r.say }); ks.forEach((k) => taken.add(k)); } }
    const byName = new Map(); for (const k of [...sets.wires]) if (!taken.has(k)) { const n = plain(v.items[k].p.n); byName.set(n, [...(byName.get(n) || []), k]); }
    if (!config?.runs) runs.push(...[...byName].map(([n, ks]) => ({ n, ks })).sort((a, b) => b.ks.length - a.ks.length));
    const places = [...new Set(all.map((k) => placeOf(v.items[k])).filter(Boolean))], order = v.bodies.map((b) => b.n); places.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    s = { ctx, sets, all, kindOf, runs, places, on: new Set(state.show || KINDS.map((x) => x[0])), run: runs.find((r) => r.n === state.run) || null, place: places.includes(state.place) ? state.place : '', faint: state.faint ?? 0.07, rim: {}, hot: null };

    panel.append(s.say = el('p', { class: 'cvm-say' }),
      el('div', { class: 'cvm-key', role: 'group', 'aria-label': 'Show' }, ...KINDS.filter(([k]) => sets[k].size).map(([k, n]) => btn('', `Show or hide the ${n.toLowerCase()}. Double-click: only these`, { label: n, 'data-k': k, onclick: () => { s.on.has(k) ? s.on.delete(k) : s.on.add(k); if (!s.on.size) s.on = new Set(KINDS.map((x) => x[0])); draw(); }, ondblclick: () => { s.on = new Set([k]); draw(); } }))));
    if (places.length > 1) panel.append(el('h4', { text: 'One place' }), s.where = el('div', { class: 'cvm-chips' }, ...['', ...places].map((p) => btn(p ? tidy(p) : 'All', null, { 'data-p': p, onclick: () => go(p) }))));
    if (runs.length > 1) panel.append(el('h4', { text: 'Follow one' }), s.list = el('div', { class: 'cvm-list' }, ...runs.slice(0, 9).map((r) => btn(r.n, null, { onclick: () => follow(s.run === r ? null : r), onpointerenter: () => glow(r), onpointerleave: () => glow(null) }))));
    panel.append(el('label', { class: 'cv-sl cvm-faint', 'data-tip': 'How much of everything else you see' }, 'Everything else', el('input', { type: 'range', min: 0, max: 0.3, step: 0.01, value: s.faint, 'aria-label': 'How much of everything else you see', oninput: (e) => { s.faint = +e.target.value; draw(); } })));
    for (const b of panel.querySelectorAll('.cvm-key button')) { const [k, n] = KINDS.find((x) => x[0] === b.dataset.k); b.textContent = ''; b.append(el('i'), el('span', { text: n }), el('small', { text: sets[k].size })); }
    ctx.onTheme(() => draw()); ctx.on('hover', (ref) => { if (!ref) glow(null); else if (every.has(ref.k)) glow(runs.find((r) => r.ks.includes(ref.k)) || null); });
    if (state.place) go(state.place); else draw();
  },
  close() { s = null; how.close(); },
  state() { if (page === 'works') return { page, ...how.state() }; if (!s) return {}; const o = {}; if (s.on.size < KINDS.length) o.show = [...s.on]; if (s.run) o.run = s.run.n; if (s.place) o.place = s.place; if (s.faint !== 0.07) o.faint = s.faint; return o; },
  // a click on a wire follows it, on anything else lets go; faces are not measured here
  tap(ref) { if (page === 'works') return how.tap(ref); if (!s) return false; const r = ref && s.runs.find((x) => x.ks.includes(ref.k)); if (ref && !r) { label(ref.k); return true; } follow(r && r !== s.run ? r : null, ref?.k); return true; },
  hint(ref) { if (page === 'works') return how.hint(ref); if (!s) return ''; const it = s.ctx.v.items[ref.k], r = s.runs.find((x) => x.ks.includes(ref.k)); return r ? `${r.n} · click to follow it` : it.label || it.p.n; },
};

const inPlace = (k) => !s.place || placeOf(s.ctx.v.items[k]) === s.place;
function draw() {
  const { ctx, sets } = s, { v } = ctx, dark = ctx.theme() === 'dark', T = v.THREE, bg = v.scene.background, col = {}, keep = [];
  for (const [k, , light, night] of KINDS) {
    const c = dark ? night : light; ctx.panel.querySelector(`[data-k="${k}"]`)?.style.setProperty('--k', c); ctx.panel.querySelector(`[data-k="${k}"]`)?.setAttribute('aria-pressed', String(s.on.has(k)));
    for (const p of sets[k]) { if (!s.on.has(k) && !s.run?.ks.includes(p)) continue; keep.push(p); const back = (s.run && !s.run.ks.includes(p)) || !inPlace(p); col[p] = back ? '#' + new T.Color(c).lerp(bg, k === 'clamps' && s.run && inPlace(p) ? 0.55 : 0.78).getHexString() : c; }
  }
  for (const b of s.list?.children || []) b.setAttribute('aria-pressed', String(b.textContent === s.run?.n)); for (const b of s.where?.children || []) b.setAttribute('aria-pressed', String(b.dataset.p === s.place));
  s.say.textContent = s.run ? s.run.say || (s.runs.length < 2 ? '' : `${s.run.n}: ${s.run.ks.length} ${s.run.ks.length === 1 ? 'piece' : 'pieces'}${s.places.length > 1 ? `, ${new Set(s.run.ks.map((k) => placeOf(v.items[k]))).size} places` : ''}.`) : s.runs.length < 2 ? '' : 'Click a wire to follow it through the whole model.'; s.say.hidden = !s.say.textContent;
  const show = new Set(keep), hidden = s.faint <= 0, ours = new Set(s.all);
  ctx.quietly(() => {
    for (const it of v.items) { if (ours.has(it.k)) it.on = show.has(it.k); else if (hidden && !s.hid) { it.was = it.on; it.on = false; } else if (!hidden && s.hid) it.on = it.was; }
    s.hid = hidden; v.setPartColor(col, { bare: [...sets.wires] }); v.ghost(['*'], s.faint || 0.01, keep);
  });
  rims('body', [...sets.wires].filter((k) => show.has(k)), 1.4, (k) => col[k]); halos(s.run); ctx.changed();
}
function follow(r, k) { s.run = r; draw(); label(r ? k ?? r.ks[Math.floor(r.ks.length / 2)] : undefined, r?.n); }
function label(k, t) { const { ctx } = s, it = k !== undefined && ctx.v.items[k]; ctx.pins(it ? [{ k, at: onPart(ctx.v, k), t: t || it.label || it.p.n }] : []); }
function go(p) { s.place = p; draw(); const ks = p ? s.all.filter(inPlace) : null; s.ctx.v.fit(ks); }
function glow(r) { if (!s || r === s.hot) return; s.hot = r; halos(r || s.run); }
// A rim of a few pixels round some parts, whatever the zoom: it keeps a thin wire readable on a whole machine (in its own
// colour), and marks the run you follow.
function rims(name, ks, px, colour) {
  for (const off of s.rim[name] || []) off(); const { ctx } = s, { v } = ctx, T = v.THREE, size = { value: new T.Vector2() }, mats = new Map(), w = (px * v.renderer.getPixelRatio() * 2).toFixed(2);
  const mat = (c) => { if (mats.has(c)) return mats.get(c); const m = new T.MeshBasicMaterial({ color: c, side: T.BackSide, clippingPlanes: [v.clip] }); mats.set(c, m); m.customProgramCacheKey = () => 'cvm-rim' + w;
    m.onBeforeCompile = (sh) => { sh.uniforms.size = size; sh.vertexShader = 'uniform vec2 size;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
    { vec2 d = ( projectionMatrix * vec4( normalize( normalMatrix * normal ), 0.0 ) ).xy * size; float l = length( d ); if ( l > 1e-6 ) gl_Position.xy += d / l * ${w} / size * gl_Position.w; }`); }; return m; };
  s.rim[name] = ks.filter((k) => v.items[k].on).map((k) => { const m = new T.Mesh(v.items[k].g.geom, mat(colour(k))); m.onBeforeRender = (g) => g.getDrawingBufferSize(size.value); return ctx.addLayer(m, { on: k }); });
}
function halos(r) { rims('run', r?.ks || [], 3, () => (s.ctx.theme() === 'dark' ? '#ffffff' : '#2a1800')); }

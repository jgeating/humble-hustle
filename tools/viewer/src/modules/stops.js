// The Hard stops page of Structures: where each joint's stop takes its hit, how hard it pushes, and what that does to the parts there. The
// study's `stops` (MODULES.md, Structures) give the place, the direction and the force; the stress on a part itself is its skin's `whole` load.
import { vec } from './chain.js';
import { pageTabs } from './loads.js';

let s = null;
const kN = (x) => (x >= 1000 ? `${(x / 1000).toFixed(1)} kN` : `${Math.round(x)} N`), plain = (n) => n.replace(/,? (one|other) end$/, '');
export const css = `.cvp-list { display: grid; gap: 1px; margin: 0 -6px; } .cv .cvp-row { display: grid; grid-template-columns: 1fr auto; gap: 1px 8px; text-align: left; white-space: normal; background: none; border-color: transparent; padding: 6px 7px; font-weight: 450; line-height: 1.25; } .cv .cvp-row:hover { background: var(--cv-soft); } .cv .cvp-row[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); }
  .cvp-row b { font-weight: 620; } .cvp-row small { grid-column: 1 / -1; color: var(--cv-muted); } .cvp-row small.bad, .cvp-t td.bad { color: #b3122e; font-weight: 600; } .cvp-t { width: 100%; border-collapse: collapse; font-size: 12.5px; } .cvp-t td, .cvp-t th { text-align: left; padding: 4px 6px 4px 0; border-top: 1px solid var(--cv-line); vertical-align: top; font-weight: 400; } .cvp-t th { color: var(--cv-muted); border-top: 0; } .cvp-t td + td { white-space: nowrap; }`;

export function open(ctx, study, state) {
  const { v, el, panel } = ctx, h = study.header, by = new Map(); for (const q of h.stops) (by.get(q.joint) || by.set(q.joint, []).get(q.joint)).push(q);
  s = { ctx, h, L: [...by.values()], pick: null, end: 0, off: [] }; const at = s.L.findIndex((e) => e.some((q) => q.id === state.stop)); if (at >= 0) { s.pick = s.L[at]; s.end = s.pick.findIndex((q) => q.id === state.stop); }
  panel.append(pageTabs(ctx, 'stops', h), el('p', { class: 'cvm-say', text: h.stopsSay?.line || 'How hard each joint can push on its stop.' }), s.list = el('div', { class: 'cvp-list' }), s.one = el('div', { class: 'cvm-one', hidden: true }), h.stopsSay?.note ? el('small', { style: 'color:var(--cv-muted)', text: h.stopsSay.note }) : '');
  ctx.quietly(() => v.setPose(Object.fromEntries(v.joints.map((j) => [j.body, j.home])))); ctx.onTheme(draw); draw(); frame();
}
export function close() { for (const f of s?.off || []) f(); s = null; }
export const state = () => (s ? { page: 'stops', ...(s.pick ? { stop: s.pick[s.end].id } : {}) } : {});
export const hint = () => (s ? 'Click a stop to look closer' : '');
export function tap(ref) { if (!s) return false; const e = ref && s.L.find((x) => x.some((q) => s.ctx.v.match(q.parts).includes(ref.k))); choose(e && e !== s.pick ? e : null); return true; }

const here = (x) => String(x.version || '').split(/[^\w.]+/).includes(String(s.h.solved?.shape || '').replace(/^version\s*/i, ''));       // is this number about the shape on the screen?
const worst = (q) => (q.stress || []).filter(here).sort((a, b) => b.mpa / b.limit - a.mpa / a.limit)[0];
function choose(e) { s.pick = e; s.end = 0; draw(); frame(); s.ctx.changed(); }
function frame() { const { v } = s.ctx, q = s.pick?.[s.end]; if (!q) { v.lookFrom([0.55, -1, 0.45], [0, 0, 1]); v.fit(); return; } const m = v.match(q.parts); v.lookFrom(vec.add(q.dir.map((x) => -0.35 * x), vec.add(outward(q), [0, 0, 0.45]))); v.fit(m); }
// from the outside of the joint, on the side the stop is on
function outward(q) { const { v } = s.ctx, c = new v.THREE.Vector3(), b = new v.THREE.Box3(); for (const it of v.items) if (it.p.k === q.on || it.body?.n === q.on) b.expandByObject(it.mesh); if (b.isEmpty()) return [0.4, -1, 0]; b.getCenter(c); const d = vec.add(q.at, c.toArray(), -1); return vec.norm(d) > 1 ? vec.unit(d) : [0.4, -1, 0]; }
function draw() {
  if (!s) return; const { v, el, btn, addLayer } = s.ctx, T = v.THREE, R = v.cam.R; for (const f of s.off.splice(0)) f(); const all = [...new Set(s.h.stops.flatMap((q) => v.match(q.parts)))], lit = s.pick ? v.match(s.pick[s.end].parts) : all; s.ctx.quietly(() => { v.unghost(); v.ghost(['*'], 0.07, lit); });
  const mat = () => new T.MeshBasicMaterial({ color: s.ctx.theme() === 'dark' ? '#ffffff' : '#111827', depthTest: false, transparent: true }), show = s.pick ? [s.pick[s.end]] : s.L.map((e) => e[0]), most = Math.max(...s.h.stops.map((q) => q.force_N)), near = s.pick ? 0.3 : 1;
  for (const q of show) { const len = R * 0.17 * near * (0.45 + 0.55 * q.force_N / most), w = R * 0.0048 * near, g = new T.Group(), m = mat(), rod = new T.Mesh(new T.CylinderGeometry(w, w, len * 0.72, 14), m), head = new T.Mesh(new T.ConeGeometry(w * 3, len * 0.28, 18), m); rod.position.y = -len * 0.64; head.position.y = -len * 0.14; g.add(rod, head); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...vec.unit(q.dir))); g.position.set(...q.at); g.traverse((x) => { x.renderOrder = 50; }); s.off.push(addLayer(g, { on: q.on })); }
  s.ctx.pins(show.map((q) => ({ on: q.on, at: q.at, t: `${s.pick ? '' : `${plain(q.n)}: `}${kN(q.force_N)}` })));
  s.list.replaceChildren(...s.L.map((e) => btn('', null, { class: 'cvp-row', 'data-stop': e[0].id, 'aria-pressed': String(e === s.pick), onclick: () => choose(e === s.pick ? null : e) })));
  for (const [i, b] of [...s.list.children].entries()) { const q = s.L[i][0], x = worst(q), bad = x && x.mpa > x.limit; b.append(el('b', { text: plain(q.n) }), el('span', { text: kN(q.force_N) }), el('small', { class: bad ? 'bad' : '', text: x ? `${x.part}: ${x.mpa} of ${x.limit} MPa${bad ? ', over its limit' : ''}` : 'no stress worked out for the shape shown' })); }
  const q = s.pick?.[s.end]; s.one.hidden = !q; if (!q) { v.redraw(); return; }
  const table = (list, head) => (list.length ? [el('table', { class: 'cvp-t' }, el('tr', {}, el('th', { text: head }), el('th', { text: 'MPa' }), el('th', { text: 'limit' })), ...list.map((x) => el('tr', { 'data-tip': x.sure || null }, el('td', { text: x.part }), el('td', { class: x.mpa > x.limit ? 'bad' : '', text: String(x.mpa) }), el('td', { text: String(x.limit) }))))] : []), old = (q.stress || []).filter(here), next = (q.stress || []).filter((x) => !here(x));
  s.one.replaceChildren(el('div', {}, el('b', { text: q.n }), `: ${Math.round(q.force_N).toLocaleString('en-US')} N, from ${Math.round(q.torque_Nmm / 1000)} N·m, ${q.from}.`), ...table(old, 'In the shape shown'), ...table(next, 'Redrawn, not in this model'), ...(q.hit ? [el('small', { text: q.hit })] : []),
    el('div', { class: 'cvm-chips' }, ...(s.pick.length > 1 ? [btn('Other end of its travel', 'The stop at the other end', { onclick: () => { s.end = (s.end + 1) % s.pick.length; draw(); frame(); s.ctx.changed(); } })] : []), ...(q.skin && q.whole && s.h.skins?.some((k) => k.n === q.skin) ? [btn('See the stress', 'This hit on the part it loads most', { 'data-go': 'stress', onclick: () => s.ctx.again({ page: 'stress', part: q.skin, whole: q.whole }) })] : []))); v.redraw();
}

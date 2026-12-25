// Morphology: what the machine is made of and how big it is. From the parts themselves (their weights, `kg`), and what the model's
// index says: sizes to draw, things of known size to stand beside it, where the balance point is.
import * as THREE from '../three.js';
import { kit, icon, kitCSS } from './kit.js';
import { fmt, LINES } from '../strip.js';
let S = null;
const COL = ['#4f7cac', '#d98e3f', '#5aa17f', '#b86a8b', '#8877b8', '#b9a03c', '#6f8189', '#c0604d', '#4aa3b5', '#94a35a', '#a37b5a', '#7f7f7f'];
export default {
  id: 'morphology', name: 'Morphology', tip: 'Shape, sizes, what weighs what, and how it moves', icon: icon('<path d="M8 2 2 6.5l2.3 7h7.4L14 6.5z"/><path d="M8 2v5M2 6.5 8 7l6-.5"/>'), needsStudy: false, css: kitCSS,
  available: ({ v, config }) => !!config || v.items.some((it) => it.p.kg),
  open(ctx, study, st) {
    const { v, el, btn, panel } = ctx, h = ctx.config || {}, k = kit(ctx); let by = st.by || 'plain', pick = null; const say = el('p', { class: 'cvm-say', text: h.say || '' }), list = el('div', { style: 'display:grid;gap:4px' });
    const groupOf = (it) => { for (const g of h.groups || []) if (g.ks.has(it.k)) return g.n; return (it.p.g || 'Other').split('/').slice(-1)[0]; }; for (const g of h.groups || []) g.ks = new Set(v.match(g.parts));
    const sums = new Map(); for (const it of v.items) { const n = groupOf(it), s = sums.get(n) || { n, kg: 0, ks: [] }; s.kg += it.p.kg || 0; s.ks.push(it.k); sums.set(n, s); } const G = [...sums.values()].sort((a, b) => b.kg - a.kg), tot = G.reduce((a, g) => a + g.kg, 0), bare = v.items.filter((it) => it.p.kg === undefined).length;
    const paint = () => { const m = {}; if (by === 'weight') G.forEach((g, i) => { for (const x of g.ks) m[x] = COL[i % COL.length]; }); v.setPartColor(by === 'weight' ? m : null); if (pick) v.ghost(['*'], 0.06, pick.ks); else v.unghost(); };
    const draw = () => { list.replaceChildren(...G.filter((g) => g.kg > 0.0005 * tot).map((g, i) => { const b = btn('', 'Show only this', { class: 'cvk-bar', style: 'border:0;background:none;padding:2px 0;height:auto;font:inherit;font-size:12.5px;text-align:left', 'aria-pressed': String(pick === g), onclick: () => { pick = pick === g ? null : g; paint(); draw(); } }); b.append(el('span', { text: g.n, style: pick && pick !== g ? 'opacity:.45' : '' }), el('i', {}, el('i', { style: `width:${100 * g.kg / G[0].kg}%;background:${by === 'weight' ? COL[i % COL.length] : 'var(--cv-accent)'}` })), el('b', { text: `${fmt(g.kg, g.kg < 1 ? 2 : 1)} kg` })); return b; })); };
    const dims = new THREE.Group(), mark = (a, b) => { const g = new THREE.LineSegmentsGeometry(), A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), n = new THREE.Vector3(Math.abs(d.x) > Math.abs(d.z) ? 0 : 1, 0, Math.abs(d.x) > Math.abs(d.z) ? 1 : 0).multiplyScalar(0.02 * v.cam.R), p = []; const seg = (x, y) => p.push(...x.toArray(), ...y.toArray()); seg(A, B); for (const q of [A, B]) seg(q.clone().sub(n), q.clone().add(n)); g.setPositions(p); const l = new THREE.LineSegments2(g, new THREE.LineMaterial({ color: '#0e7c74', linewidth: 2 })); l.frustumCulled = false; dims.add(l); };
    let sized = st.sized ?? true, beside = st.beside ?? false; for (const d of h.sizes || []) mark(d.a, d.b); ctx.addLayer(dims);
    const comps = new THREE.Group(); let shapes = []; for (const c of h.beside || []) { const m = figure(c); m.position.set(...c.at); comps.add(m); shapes.push({ at: [c.at[0], c.at[1], c.at[2] + (c.top || 0)], t: c.n }); } ctx.addLayer(comps);
    const labels = () => { dims.visible = sized; comps.visible = beside; ctx.pins([...(sized ? (h.sizes || []).map((d) => ({ at: d.a.map((x, i) => (x + d.b[i]) / 2), t: d.t })) : []), ...(sized && h.balance ? [{ at: h.balance, t: 'balance point' }] : []), ...(beside ? shapes : [])]); v.redraw(); };
    const tog = (n, get, set) => { const b = btn(n, null, { 'aria-pressed': String(get()), onclick: () => { set(!get()); b.setAttribute('aria-pressed', String(get())); labels(); ctx.changed(); } }); return b; };
    if (h.pose) v.setPose(h.pose); if (h.facts) panel.append(say, el('div', { class: 'cvk-big' }, ...h.facts.map(([n, x, u]) => el('div', {}, el('small', { text: n }), el('b', { text: x }), el('span', { text: u ? ' ' + u : '' }))))); else panel.append(say);
    panel.append(el('div', { class: 'cvm-chips' }, ...((h.sizes || []).length ? [tog('Sizes', () => sized, (x) => { sized = x; })] : []), ...((h.beside || []).length ? [tog('Beside a person', () => beside, (x) => { beside = x; if (x) v.fit(); })] : []), ...(tot ? [tog('Colour by weight', () => by === 'weight', (x) => { by = x ? 'weight' : 'plain'; paint(); draw(); })] : [])), ...(tot ? [el('h4', { text: `What weighs what: ${fmt(tot, 1)} kg${bare ? `, ${bare} parts not weighed` : ''}` }), list] : []));
    // moving it by hand: ready poses, then the joints one by one
    if (v.joints.length) { const box = el('div', { style: 'display:grid;gap:3px' }), one = () => { box.replaceChildren(...v.joints.map((j) => { const o = el('b', { text: `${Math.round(j.q)}°` }), s = el('input', { type: 'range', min: Math.max(-90, j.lo), max: Math.min(90, j.hi), step: 1, value: j.q, 'aria-label': j.n, oninput: () => { v.setJoint(j.body, +s.value); o.textContent = `${s.value}°`; } }); return el('label', { class: 'cvk-bar' }, el('span', { text: j.n.replace(/ \([\w-]+\)$/, '') }), s, o); })); }; one(); panel.append(el('h4', { text: 'Move it' }), el('div', { class: 'cvm-chips' }, ...(h.poses || []).map((p) => btn(p.n, null, { onclick: () => { v.setPose(p.pose); one(); } }))), box); }
    paint(); draw(); labels(); v.lookFrom(h.look || [0.7, -1.5, 0.45]); v.fit(); S = { by: () => by, sized: () => sized, beside: () => beside, k };
  },
  close() { S?.k.stop(); S = null; }, state() { return S ? { by: S.by(), sized: S.sized(), beside: S.beside() } : {}; },
};
// a plain grey figure of a known height, or a flat outline: only there to show how big things are
function figure(c) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: c.c || '#9aa8ad', roughness: 0.9, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  if (c.kind === 'person') { const s = c.height / 1750, add = (geo, x, y, z, rx = 0, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x * s, y * s, z * s); o.rotation.set(rx, ry, 0); o.scale.setScalar(s); g.add(o); }, cyl = (r1, r2, l) => new THREE.CylinderGeometry(r1, r2, l, 20); add(new THREE.SphereGeometry(105, 24, 18), 0, 0, 1640); add(cyl(52, 58, 110), 0, 0, 1500, Math.PI / 2); add(cyl(190, 150, 540), 0, 0, 1185, Math.PI / 2); add(new THREE.SphereGeometry(158, 20, 14), 0, 0, 900); for (const k of [-1, 1]) { add(new THREE.SphereGeometry(66, 16, 12), k * 200, 0, 1410); add(cyl(48, 34, 640), k * 232, 0, 1100, Math.PI / 2); add(cyl(82, 50, 860), k * 88, 0, 440, Math.PI / 2); add(new THREE.SphereGeometry(56, 14, 10), k * 88, -45, 34); } }
  else if (c.outline) { const p = [], o = c.outline; for (let i = 1; i + 1 < o.length; i++) p.push(o[0][0], 0, o[0][1], o[i][0], 0, o[i][1], o[i + 1][0], 0, o[i + 1][1]); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); q.computeVertexNormals(); g.add(new THREE.Mesh(q, m)); }
  return g;
}
void LINES;

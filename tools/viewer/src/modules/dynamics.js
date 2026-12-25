// Dynamics: what pushes the machine at this moment, and what it does about it. Arrows on the model, the same numbers over time beside it.
import { Arrows, heat, HEAT } from '../arrows.js';
import { kit, icon, kitCSS } from './kit.js';
import { fmt } from '../strip.js';
const HUES = ['#2f7fc1', '#d1495b', '#2a9d6a', '#8a6d3b', '#7a63c9', '#c98a1b'];
let S = null;
export default {
  id: 'dynamics', name: 'Dynamics', tip: 'Forces and movement at each moment of a run', icon: icon('<path d="M3 13 12 4M12 4H7.5M12 4v4.5M3 13h4"/>'),
  stage: { cam: 'still' }, css: kitCSS,
  available: ({ files }) => !!files?.record,
  open(ctx, study, st) {
    const { v, el, panel, stage } = ctx, F = stage.records, k = kit(ctx), has = (id) => F.list.some((f) => f.vec?.[id]), all = Object.keys(F.h.vectors || {}).filter(has), show = new Set(st.show || [...all.filter((x) => !F.vector(x).off), 'weight']), C = { weight: '#5b6b73', ...Object.fromEntries(all.map((x, i) => [x, F.vector(x).c || HUES[i % HUES.length]])) }, R = v.cam.R; let scale = 1;
    // a vector may say: c its colour, thick, front (over the parts), scale (drawn longer), len (model units for each unit: a speed), off (not at first)
    const vecs = all, most = Math.max(1, ...F.list.map((f) => Math.max(...(F.h.scaleBy || all.filter((x) => !F.vector(x).len)).filter((x) => f.vec?.[x]).slice(0, 1).map((x) => { const a = F.study.array(f.vec[x]); let m = 0; for (let i = 0; i < a.length; i += 3) m = Math.max(m, Math.hypot(a[i], a[i + 1], a[i + 2])); return m; })))), root = v.bodies.find((b) => !b.parent)?.n, A = {};
    const size = Object.fromEntries(vecs.map((id) => [id, F.vector(id).scale || 1])), note = el('small', { style: 'color:var(--cv-muted)' });             // small forces are drawn on a longer scale, and the panel says so
    for (const id of vecs) { const n = Math.max(...F.list.map((f) => (f.vec?.[id] ? F.study.array(f.vec[id]).shape[1] : 0))); A[id] = new Arrows(n, { r: R * 0.0055 * (F.vector(id).thick || 1), color: C[id], over: !!F.vector(id).front }); ctx.addLayer(A[id].group, F.vector(id).on === 'world' ? {} : { on: F.vector(id).on }); }
    A.weight = new Arrows(1, { r: R * 0.0065, color: C.weight, over: true }); ctx.addLayer(A.weight.group);
    const chips = el('div', { class: 'cvm-chips', role: 'group', 'aria-label': 'Arrows' }), names = { weight: 'Weight', ...Object.fromEntries(vecs.map((x) => [x, F.vector(x).group || F.vector(x).n])) }, draw = () => { chips.replaceChildren(...[...vecs, 'weight'].map((id) => { const b = ctx.btn(names[id], null, { 'aria-pressed': String(show.has(id)), onclick: () => { if (show.has(id)) show.delete(id); else show.add(id); draw(); stage.show(); ctx.changed(); } }); b.prepend(el('i', { style: `display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:5px;background:${C[id]}` })); return b; })); for (const id in A) A[id].group.visible = show.has(id); const long = vecs.filter((id) => show.has(id) && size[id] !== 1); note.hidden = !long.length; note.textContent = long.map((id) => `${names[id]}: drawn ${size[id]} times longer.`).join(' '); };
    const sc = el('input', { type: 'range', min: 0.3, max: 3, step: 0.05, value: 1, 'aria-label': 'Arrow length', oninput: () => { scale = +sc.value; stage.show(); } }), say = el('p', { class: 'cvm-say' }), g = F.h.charts || [];
    panel.append(say, chips, el('label', { class: 'cvm-row' }, 'Arrow length', sc), note);
    const cell = (F.h.cells || [['Speed', 'speed', 'm/s'], ['Turning', 'spin', '°/s']]).filter(([, id]) => F.h.channels[id]); panel.append(k.big(cell.map(([n, id, u]) => [n, () => fmt(k.val(id)), u])));
    const groups = new Map(); for (const [id, c] of Object.entries(F.h.channels)) groups.set(c.group, [...(groups.get(c.group) || []), id]); const want = F.h.dynamics || [...groups.keys()].slice(0, 4); for (const n of want) if (groups.get(n)) panel.append(k.chart(n, groups.get(n)));
    stage.setLines((groups.get(want[0]) || Object.keys(F.h.channels).slice(0, 1)).map((id) => ({ id, n: F.channel(id).short || F.channel(id).n })));
    draw(); S = { ctx, k, A, show, say, len: (id, m) => m / most * R * 0.62 * (size[id] || 1) * scale, F, W: new v.THREE.Vector3(), most };
  },
  tick(t, f) {
    const { A, k, F, len, say, ctx } = S, st = ctx.stage, p = [0, 0, 0], a = [0, 0, 0]; k.tick();
    for (const id in A) if (id !== 'weight') { const n = f.many(id); for (let j = 0; j < A[id].n; j++) { if (j >= n) { A[id].set(j, p, [0, 0, 0]); continue; } f.arrow(id, j, t, a); const m = Math.hypot(...a), s = m ? (F.vector(id).len ? m * F.vector(id).len : len(id, m)) / m : 0; A[id].set(j, f.from(id, j, t), a.map((x) => x * s)); } if (F.vector(id).on === 'world') { const T = ctx.v.THREE; A[id].group.matrixAutoUpdate = false; A[id].group.matrix.copy(new T.Matrix4().extractRotation(st.W)).setPosition(new T.Vector3().setFromMatrixPosition(st.N)); A[id].group.matrixWorldNeedsUpdate = true; } }
    const w = f.value('weight', t), T = ctx.v.THREE, q = new T.Vector3(0, 0, -1).applyMatrix4(new T.Matrix4().extractRotation(st.W)), o = new T.Vector3(0, 0, 0).applyMatrix4(st.N); if (w) A.weight.set(0, o.toArray(), q.multiplyScalar(len('weight', w)).toArray());
    const g = f.value('g', t); if (g !== null) { const h = f.phases.find((x) => t >= x.t && t < x.to); say.textContent = `${F.h.pushed || 'Pushed with'} ${fmt(g, 1)} times its weight${h ? `. ${h.n}.` : '.'}`; }
  },
  close() { S?.k.stop(); S = null; }, state() { return S ? { show: [...S.show] } : {}; }, needsStudy: false,
};

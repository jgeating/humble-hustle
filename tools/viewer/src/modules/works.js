// How it works: a clamp, a plug or any small mechanism, pulled apart and put together again one step at a time, from the parts
// themselves. The steps are the project's (`mechanisms`, MODULES.md); this only plays them. Wiring shows it as its second page; a
// model without wires gets it as a mode of its own.
import * as THREE from '../three.js';

const KINDS = { clamp: 'Clamps', connector: 'Connectors', other: 'Other' };
const COL = ['#23a39a', '#e0702e', '#5b8fd6', '#d9b13b', '#b86a8b', '#6aa84f', '#8877b8', '#c0604d'];
const ease = (f) => { f = Math.min(1, Math.max(0, f)); return f * f * (3 - 2 * f); };
export const css = `.cvw { display: grid; grid-template-columns: minmax(0, 1fr); gap: 9px; } .cvw-steps { display: grid; gap: 1px; margin: 0 -6px; } .cv .cvw-step { display: grid; grid-template-columns: 12px 1fr; gap: 0 9px; align-items: baseline; text-align: left; white-space: normal; background: none; border-color: transparent; padding: 6px 7px; font-weight: 450; line-height: 1.3; }
  .cv .cvw-step:hover { background: var(--cv-soft); } .cv .cvw-step[aria-current="step"] { background: var(--cv-soft); color: var(--cv-ink); font-weight: 600; } .cvw-step i { width: 11px; height: 11px; border-radius: 3px; background: var(--k); } .cvw-run { display: flex; gap: 6px; align-items: center; } .cvw-run input { flex: 1; min-width: 0; } .cv .cvw-run button { min-width: 60px; flex: none; }
  .cvw small { color: var(--cv-muted); } .cvw-draft { border-left: 4px solid #d98e3f; padding: 5px 9px; background: var(--cv-soft); border-radius: 0 8px 8px 0; font-size: 12.5px; } .cvw-row { display: grid; } .cvw-row small { font-weight: 400; }`;

// a move, some of it (r from 0 to 1): so far along `by`, turned so much about an axis through `about`
function part(m, r) {
  const M = new THREE.Matrix4(); if (!m) return M; const b = m.by || [0, 0, 0], t = m.turn, o = m.about || [0, 0, 0];
  if (t) M.makeTranslation(...o).multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(t[0], t[1], t[2]).normalize(), t[3] * r * Math.PI / 180)).multiply(new THREE.Matrix4().makeTranslation(-o[0], -o[1], -o[2]));
  return M.premultiply(new THREE.Matrix4().makeTranslation(b[0] * r, b[1] * r, b[2] * r));
}
// Where a part stands at moment u (0: pulled apart, steps.length: together): its place in the model, with every move that is still to
// come taken back, the last one first. A `press` goes out and comes back inside its own step. steps: [{ ks, move, press }]
export function placeAt(steps, k, u) {
  const M = new THREE.Matrix4(), i = Math.min(steps.length - 1, Math.floor(u)), f = u - i;
  for (let j = steps.length - 1; j >= i; j--) { const s = steps[j]; if (!s.ks.includes(k) || !s.move) continue; const r = j > i ? 1 : 1 - ease(f / 0.65); if (r) M.premultiply(part(s.move, r).invert()); }
  const p = steps[i]; if (p.press && p.ks.includes(k)) { const g = ease(f / 0.32) * (1 - ease((f - 0.5) / 0.32)); if (g) M.premultiply(part(p.press, g)); }
  return M;
}
// the ones this model has the parts for; a pattern that matches nothing is said in the console, never drawn wrongly
const told = new Set();
export function known(v, list) {
  const hit = (p, m, what) => { const ks = v.match(p), t = `cadview: "${m.n}", ${what}: nothing is called ${[].concat(p).join(', ')}`; if (p?.length && !ks.length && !told.has(t)) { told.add(t); console.warn(t); } return ks; };
  return (Array.isArray(list) ? list : []).map((m) => { const steps = (m.steps || []).map((s, i) => ({ ...s, ks: hit(s.parts, m, `step ${i + 1}`) })).filter((s) => s.ks.length), own = [...new Set(steps.flatMap((s) => s.ks))]; return { ...m, steps, own, still: hit(m.with, m, 'with').filter((k) => !own.includes(k)) }; }).filter((m) => m.steps.length);
}

let s = null;
export function open(ctx, list, state = {}) {
  const { el, panel } = ctx; if (!document.getElementById('cvm-works-page')) { const e = document.createElement('style'); e.id = 'cvm-works-page'; e.textContent = css; document.head.append(e); }
  s = { ctx, L: known(ctx.v, list), one: null, u: 0, run: 0, wait: 0, where: false, cut: false, step: null, was: ctx.v.items.map((it) => it.on), box: el('div', { class: 'cvw' }) }; panel.append(s.box);
  ctx.onFrame((dt) => { if (!s?.run) return false; if (s.wait > 0) { s.wait -= dt; return true; } const n = s.one.steps.length, i = Math.min(n - 1, Math.floor(s.run < 0 ? Math.max(0, s.u - 1e-6) : s.u)); s.u += s.run * Math.min(dt, 0.1) / (s.one.steps[i].s || 2.2); if (s.u >= n || s.u <= 0) { s.u = Math.min(n, Math.max(0, s.u)); s.run = 0; ctx.changed(); } pose(); return true; });
  ctx.onTheme(() => s?.one && paint());
  const m = s.L.find((x) => x.id === state.one); if (m) choose(m, state); else { look(); draw(); ctx.v.fit(); }
}
export function close() { s = null; }
export const state = () => (s?.one ? { one: s.one.id, at: +s.u.toFixed(2), ...(s.where ? { where: true } : {}), ...(s.cut ? { cut: true } : {}) } : {});
export const hint = (ref) => { if (!s || !ref) return ''; if (s.one) { const q = s.one.steps.findLast((x) => x.ks.includes(ref.k)); return q?.n || ''; } const m = s.L.find((x) => x.own.includes(ref.k)); return m ? `${m.n} · click to see how it works` : ''; };
export function tap(ref) { if (!s) return false; if (s.one) { const i = ref ? s.one.steps.findIndex((x) => x.ks.includes(ref.k)) : -1; if (i >= 0) play(i); return true; } const m = ref && s.L.find((x) => x.own.includes(ref.k)); if (m) choose(m); return true; }

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function choose(m, st) {
  const { v } = s.ctx; s.one = m; s.run = 0; s.where = !!st?.where; s.cut = !!(st?.cut && m?.cut); s.u = Math.min(m?.steps.length || 0, Math.max(0, st?.at ?? 0)); s.step = null; s.wait = 0;
  if (m) s.ctx.quietly(() => v.resetPose()); cut(); look(); draw(); if (!m) { nudge(null); v.lookFrom([0.6, -1, 0.5], [0, 0, 1]); v.fit(); s.ctx.pins([]); } else { frame(); pose(); if (!st && !calm()) { s.run = 1; s.wait = 1.4; } run(); }          // apart for a moment first, with every piece named
  let e = s.box; while (e && e !== s.ctx.view) { e.scrollTop = 0; e = e.parentElement; } s.ctx.changed();
}
// one frame that holds it both apart and together, so the picture stands still while the parts move
function frame() {
  const { v } = s.ctx, m = s.one; v.lookFrom(m.from || [0.7, -1, 0.5], m.up || [0, 0, 1]); if (s.where) return v.fit();
  const u = s.u, ks = m.fit ? v.match(m.fit) : [...m.own, ...m.still]; s.u = m.steps.length; nudge(m); const there = v.boxOf(ks); s.u = 0; nudge(m); v.fit(ks, there); v.cam.dist *= 1.18; v.place(); s.u = u;          // with room for the bar at the foot and the cube
}
function nudge(m) { const o = {}; if (m) for (const k of m.own) o[k] = placeAt(m.steps, k, s.u); s.ctx.v.setPartNudge(m ? o : null); }
// what is on the screen: this one and what it holds, its surroundings as glass; or all of the machine as glass, to see where it sits
function look() {
  const { v } = s.ctx, m = s.one, keep = m ? [...m.own, ...m.still] : s.L.flatMap((x) => x.own), glass = m && !s.where ? v.match(m.glass) : [];
  s.ctx.quietly(() => { v.items.forEach((it, k) => { it.on = !m || s.where ? s.was[k] || keep.includes(k) : keep.includes(k) || glass.includes(k); }); v.unghost(); if (!m || s.where) v.ghost(['*'], 0.07, keep); else if (glass.length) v.ghost(glass, 0.1, keep); }); paint();
}
function paint() { const m = s.one, c = {}; if (m) for (const [p, x] of Object.entries(m.colors || {})) for (const k of s.ctx.v.match(p)) c[k] = x; if (m) for (const [i, q] of m.steps.entries()) for (const k of q.ks) c[k] ??= colour(m, i); s.ctx.v.setPartColor(m ? c : null); }
// a piece keeps one colour, however many steps it is in
const colour = (m, i) => { const first = m.steps.findIndex((q) => q.ks[0] === m.steps[i].ks[0]), seen = new Set(); for (let j = 0; j < first; j++) seen.add(m.steps[j].ks[0]); return m.steps[first].color || COL[seen.size % COL.length]; };
// a section the reader made is left alone until this one is asked for
function cut() { const c = s.one?.cut, on = !!(s.cut && c); if (!on && !s.sliced) return; s.sliced = on; s.ctx.quietly(() => s.ctx.v.section(on ? { normal: c.normal, at: c.at, flip: c.flip, face: false } : null)); }
function play(i) { if (calm()) { s.u = i + 1; s.run = 0; } else { s.u = i; s.run = 1; } pose(); run(); s.ctx.changed(); }

function pose() {
  const m = s.one, n = m.steps.length; nudge(m); if (s.bar) s.bar.value = s.u; const i = s.u <= 0 ? -1 : s.u >= n ? n : Math.floor(s.u); if (i === s.step) return; s.step = i;
  s.rows.forEach((b, j) => (j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
  // apart: every piece has its name; moving: only the one that moves; together: none, so the thing itself can be seen
  const seen = new Set(), L = i < 0 ? m.steps.filter((q) => q.n && !seen.has(q.ks[0]) && seen.add(q.ks[0])) : i < n ? [m.steps[i]] : []; s.ctx.pins(L.filter((q) => q.n).map((q) => ({ k: q.ks[0], t: q.n }))); run();
}
function run() { if (!s.go) return; const n = s.one.steps.length; s.go.textContent = s.run ? 'Pause' : s.u >= n ? 'Again' : 'Play'; s.apart.disabled = s.u <= 0; }

function draw() {
  const { el, btn } = s.ctx, m = s.one; s.go = s.bar = null;
  if (!m) {
    const kinds = Object.keys(KINDS).map((k) => [k, s.L.filter((x) => (KINDS[x.kind] ? x.kind : 'other') === k)]).filter(([, L]) => L.length);
    s.box.replaceChildren(el('p', { class: 'cvm-say', text: 'Pick one to see its parts come together, step by step.' }), ...kinds.flatMap(([k, L]) => [...(kinds.length > 1 ? [el('h4', { text: KINDS[k] })] : []), el('div', { class: 'cvm-list' }, ...L.map((x) => { const b = btn('', null, { class: 'cvw-row', label: `${x.n}: how it works`, 'data-one': x.id, onclick: () => choose(x) }); b.append(el('b', { text: x.n }), ...(x.at ? [el('small', { text: x.at })] : [])); return b; }))])); return;
  }
  s.rows = m.steps.map((q, i) => { const b = btn('', 'Play this step', { class: 'cvw-step', label: `Step ${i + 1}: ${q.say}`, 'data-step': i, style: `--k:${colour(m, i)}`, onclick: () => play(i) }); b.append(el('i'), el('span', { text: q.say })); return b; });
  s.go = btn('Play', null, { 'data-act': 'play', onclick: () => { if (s.run) s.run = 0; else { if (s.u >= m.steps.length) s.u = 0; s.run = 1; } pose(); run(); s.ctx.changed(); } });
  s.apart = btn('Take apart', 'Run it backwards', { 'data-act': 'apart', onclick: () => { if (calm()) { s.u = 0; s.run = 0; } else s.run = -1; pose(); run(); s.ctx.changed(); } });
  s.bar = el('input', { type: 'range', min: 0, max: m.steps.length, step: 0.01, value: s.u, 'aria-label': 'How far it is put together', oninput: (e) => { s.run = 0; s.u = +e.target.value; pose(); run(); }, onchange: () => s.ctx.changed() });
  const tick = (n, tip, k, then) => el('label', { class: 'cvm-check', 'data-tip': tip }, el('input', { type: 'checkbox', checked: s[k] || null, 'data-act': k, onchange: (e) => { s[k] = e.target.checked; then(); s.ctx.changed(); } }), n);
  s.box.replaceChildren(el('div', {}, btn('‹ All', 'Back to the list', { 'data-act': 'all', onclick: () => choose(null) })), el('b', { text: m.n }), ...(m.say ? [el('p', { class: 'cvm-say', text: m.say })] : []), ...(m.draft ? [el('div', { class: 'cvw-draft', text: m.draft })] : []),
    el('div', { class: 'cvw-run' }, s.go, s.bar, s.apart), el('div', { class: 'cvw-steps' }, ...s.rows),
    tick('Show where it sits', 'The whole machine as glass round it', 'where', () => { look(); frame(); pose(); }), ...(m.cut ? [tick('Cut it open', 'See inside', 'cut', cut)] : []), ...(m.also ? [el('small', { text: m.also })] : []), ...(m.source ? [el('small', { text: m.source })] : []));
}

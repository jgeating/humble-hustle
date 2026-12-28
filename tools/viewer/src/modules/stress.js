// The Stress page of Structures: solved stress on the parts' own surfaces, for any load and pose, one part or all of them.
// The study's `skins` (MODULES.md, Structures) hold six stress components per point for the same nine unit loads chain.js adds up,
// so a pose or a load is a sum; von Mises is taken after the sum (it cannot be added), in the shader, so the load can come and go.
// A part with no skin is never coloured: it is faint, and called not solved. Nothing here names a project.
import { chain, vec } from './chain.js';
import { bentModel } from './bent.js';
import { arrows, wave, pageTabs } from './loads.js';
import { creased, mises, sum } from './skins.js';
import { RAMP, OVER } from '../viewer.js';

const NICE = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
const STATUS = { holds: 'Holds', marginal: 'Just holds', fails: 'Fails', 'not judged': 'Not judged' };
const mpa = (x) => (x >= 99.5 ? String(Math.round(x)) : x >= 9.95 ? x.toFixed(0) : x >= 0.095 ? x.toFixed(1) : x > 0 ? 'under 0.1' : '0'), share = (x) => (x < 0.01 ? 'under 1 %' : `${Math.round(100 * x)} %`);
const top = (x) => { const p = 10 ** Math.floor(Math.log10(Math.max(x, 1e-3))); return [1, 1.5, 2, 3, 4, 5, 6, 8, 10].map((k) => k * p).find((k) => k >= x * 0.999); };

const bare = (x) => String(x || '').replace(/^version\s*/i, '');
let s = null;
export const css = `.cvt-ramp { display: grid; gap: 2px; font-size: 11.5px; color: var(--cv-muted); } .cvt-ramp > i { height: 10px; border-radius: 4px; display: block; } .cvt-ramp > div { display: flex; justify-content: space-between; }
  .cvt-key { display: flex; gap: 4px 14px; flex-wrap: wrap; font-size: 11.5px; color: var(--cv-muted); } .cvt-key i { display: inline-block; width: 14px; height: 10px; border-radius: 2px; margin-right: 5px; vertical-align: -1px; }
  .cvt-top { display: flex; align-items: center; gap: 8px; } .cvt-top b { font-weight: 650; } .cv .cvt-load { width: 100%; min-width: 0; padding: 7px 8px; font-weight: 600; } .cvt-list { display: grid; gap: 1px; margin: 0 -6px; } .cvt-note { color: var(--cv-muted); font-size: 12px; }
  .cvt-drive { display: grid; gap: 5px; } .cv .cvt-dr { display: grid; grid-template-columns: 1fr auto; gap: 1px 8px; text-align: left; white-space: normal; padding: 7px 9px; font-weight: 450; line-height: 1.25; border: 1px solid var(--cv-line); border-left: 4px solid var(--cv-accent); background: var(--cv-soft); } .cv .cvt-dr.bad { border-left-color: #b3122e; }
  .cvt-dr small { grid-column: 1; color: var(--cv-muted); font-size: 11.5px; } .cvt-dr em { grid-column: 2; grid-row: 1 / 3; align-self: center; font-style: normal; font-weight: 650; font-size: 12px; } .cvt-dr.bad em { color: #b3122e; } .cvt-dr b { grid-column: 1; font-size: 14px; } .cvt-dr span { grid-column: 1 / -1; font-size: 12px; } .cvt-dr i { grid-column: 1 / -1; height: 5px; border-radius: 3px; background: var(--cv-line); overflow: hidden; margin-top: 2px; } .cvt-dr u { display: block; height: 100%; background: var(--cv-accent); } .cvt-dr.bad u { background: #b3122e; }`;

export function open(ctx, study, state) {
  const { v, el, btn, panel } = ctx, h = study.header, X = {}; for (const b of h.bars) if (b.X) X[b.id] = study.array(b.X); const C = chain(h, X), T = v.THREE;
  const skins = h.skins.flatMap((q, i) => {
    const k = v.match(q.parts)[0], bar = h.bars.find((b) => b.id === q.bar) || { id: null, body: q.body }; if (k === undefined) return [];
    const c = creased(study.array(q.P), study.array(q.T)), its = v.match(q.parts); const x = { ...q, ...c, i, k, its, bar, n: q.n, S: q.S && study.array(q.S), kS: q.S && study.array(q.k), pre: q.pre && study.array(q.pre), kp: q.pre && study.array(q.prek), un: q.unsure && study.array(q.unsure), mat: q.mat && study.array(q.mat), P0: study.array(q.P) };
    x.bend = bar.bends?.find((b) => v.match(b.parts).includes(k)); x.lim = (p) => (x.mat ? q.mats[x.mat[p]].limit : q.limit) / (h.margin || 1); x.dress = (g) => dress(T, x, g); x.edges = outline(v, its) || x.edges; x.ev = null; return [x];
  });
  s = { ctx, h, C, skins, study, case: h.cases.find((c) => c.id === (state.case || h.open)) || h.cases[0], whole: null, part: null, run: !!state.run && !matchMedia('(prefers-reduced-motion: reduce)').matches, bend: !!state.bend, bolts: !state.loose, scale: ['load', 'limit'].includes(state.scale) ? state.scale : 'fine', t: 0, own: false, solved: new Map(skins.flatMap((q) => q.its.map((k) => [k, q]))), seen: v.items.map((it) => it.on) };
  s.part = skins.find((q) => q.n === state.part) || null; s.whole = s.part?.whole?.find((w) => w.case === state.whole) || null;
  s.M = bentModel({ v, addLayer: ctx.addLayer, chain: C, study, sets: new Map(), skins: skins.map((q) => ({ ...q, bar: q.bar })) }); s.M.groups.forEach((g, i) => { skins[i].g = g; });
  const check = (n, tip, on, set) => { const i = el('input', { type: 'checkbox', checked: on(), onchange: (e) => { set(e.target.checked); again(); } }), t = el('span', { text: n }), l = el('label', { class: 'cvm-check', 'data-tip': tip }, i, t); l.set = (n2, off) => { t.textContent = n2; i.checked = on(); i.disabled = !!off; }; return l; };
  const seg = (list, label, get, put) => { const b = el('div', { class: 'cv-seg', role: 'group', 'aria-label': label }, ...list.map(([id, n, tip]) => btn(n, tip || null, { 'data-id': id, onclick: () => { put(id); again(); } }))); b.draw = () => { for (const x of b.children) x.setAttribute('aria-pressed', String(x.dataset.id === get())); }; return b; };
  const newest = h.skins.reduce((a, q) => ((q.date || '') > (a.date || '') ? q : a), {}); if (newest.date) ctx.about({ ...h, solved: { ...h.solved, date: newest.date, run: newest.run || h.solved?.run } });          // the foot speaks of the stress, not of the older solve the chart rests on
  panel.append(pageTabs(ctx, 'stress', h), s.head = el('div', { class: 'cvt-top' }), s.driveBox = el('div', { class: 'cvt-drive' }), s.say = el('p', { class: 'cvm-say', 'aria-live': 'polite' }), s.note = el('p', { class: 'cvt-note' }),
    s.cases = el('select', { class: 'cvt-load', 'aria-label': 'Load', onchange: (e) => choose(e.target.value) }),
    s.ramp = el('div', { class: 'cvt-ramp' }), s.marks = el('div', { class: 'cvt-key' }),
    el('div', { class: 'cvm-two' }, el('span', { text: 'Load' }), s.runSeg = seg([['still', 'Held', 'The load stays on'], ['run', 'On and off', 'The load comes on and goes off, and the stress with it']], 'Load held or moving', () => (s.run && !s.whole ? 'run' : 'still'), (id) => { s.run = id === 'run'; s.t = 0; })),
    el('div', { class: 'cvm-two' }, el('span', { text: 'Colours to' }), s.fullSeg = seg([['fine', 'Detail', 'Spread over the ordinary stress, so lightly loaded parts show their pattern; hotter spots all get the last colour'], ['load', 'Peak', 'The highest stress under this load'], ['limit', 'Limit', 'The limit of the part closest to its own']], 'What the end of the colours stands for', () => s.scale, (id) => { s.scale = id; })),
    el('div', { class: 'cvm-checks' }, s.meshBox = check('Show the mesh', 'The lines of the mesh, over the colours', () => s.mesh, (on) => { s.mesh = on; }), s.meshNote = el('small', { class: 'cvt-note' }), s.bendBox = check('Show it bending', 'How the parts give way under the load, drawn larger than it is. Not the joints moving.', () => s.bend, (on) => { s.bend = on; }), s.boltBox = skins.some((q) => q.pre) && check('Bolts tightened', 'Count the stress that tightening the bolts leaves in the clamps', () => s.bolts, (on) => { s.bolts = on; })),
    s.listHead = el('h4', { class: 'cvm-head2', text: 'Closest to the limit first' }), s.list = el('div', { class: 'cvt-list' }), s.rest = el('p', { class: 'cvt-note' }));
  ctx.onTheme(() => again()); ctx.on('pose', () => { if (!s || s.posing) return; s.own = true; again(); });
  pose(state.pose); look(); again(); if (state.part === undefined && !s.part) frame(); else if (s.part) frame();
  let turned = 0; ctx.on('frame', () => { if (!s?.part || turned) return; turned = setTimeout(() => { turned = 0; if (s?.part && hidden() !== s.far) label(); }, 120); });
  let last = null; ctx.onFrame((dt) => { if (!s) return false; const go = s.run && !s.whole; if (go) s.t += dt; const k = go ? wave(s.t) : 1; if (!go && last === s.key) return false; last = s.key; for (const q of s.skins) q.u.uK.value = k; s.M.scale(s.bend ? k * s.amp : 0, 0); return true; });
}
export function close() { s = null; }
export function state() { if (!s) return {}; const o = { case: s.case.id }; if (s.part) o.part = s.part.n; if (s.whole) o.whole = s.whole.case; if (s.run) o.run = 1; if (s.bend) o.bend = 1; if (!s.bolts) o.loose = 1; if (s.scale !== 'fine') o.scale = s.scale; if (s.own) o.pose = Object.fromEntries(s.ctx.v.joints.map((j) => [j.body, j.q])); return o; }
export const hint = () => (s ? (s.part ? 'Click the part to read the stress there' : 'Click a part to see it by itself') : '');
export function tap(ref, e) {
  if (!s) return false; const x = e && s.M.hit(e.x, e.y), q = x && s.solved.get(x.k);
  if (!q) { const it = !s.part && ref && s.ctx.v.items[ref.k]; if (it) s.ctx.say(`${it.p.n}: not solved`); return true; }
  if (!s.part) { pick(q); return true; } if (!colored(q)) return true; s.read = { q, p: nearest(q, e) }; label(); return true;
}

// the drawing's own edges, clean where the solved mesh is ragged; and, only when asked for, the solved point nearest to each of their ends
function outline(v, its) {
  const out = []; for (const k of its) { const it = v.items[k], e = it.g.edgesOf().getAttribute('instanceStart').data.array, x = it.p.x || [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; for (let i = 0; i < e.length; i += 3) for (let r = 0; r < 3; r++) out.push(x[4 * r] * e[i] + x[4 * r + 1] * e[i + 1] + x[4 * r + 2] * e[i + 2] + (x[4 * r + 3] || 0)); }
  return out.length ? Float32Array.from(out) : null;
}
const ends = (q) => (q.ev ||= Uint32Array.from({ length: q.edges.length / 3 }, (_, i) => { let best = 1e30, p = 0; for (let j = 0; j < q.P0.length; j += 3) { const d = (q.P0[j] - q.edges[3 * i]) ** 2 + (q.P0[j + 1] - q.edges[3 * i + 1]) ** 2 + (q.P0[j + 2] - q.edges[3 * i + 2]) ** 2; if (d < best) { best = d; p = j / 3; } } return p; }));
export function readout(x, y) {
  const h = s?.M.face(x, y); if (!h) return ''; const q = s.solved.get(h.k), name = q.label || q.n; if (!q.now || !colored(q)) return `${name}: not solved for this load`; const p = h.i.map((i) => q.src[i]), k = s.run && !s.whole ? q.u.uK.value : 1;
  if (k !== 1) return `${name} · stop the load to read it`; const x0 = p.reduce((a, i, n) => a + h.w[n] * q.now(i), 0), mv = s.whole && !s.whole.disp ? null : s.M.moved(h), un = p.some((i) => q.un?.[i]);
  return `${mpa(x0)} MPa, ${share(x0 / q.lim(p[0]))} of its limit${mv === null ? '' : ` · moves ${mv >= 0.0995 ? mv.toFixed(2) : mv >= 0.00095 ? mv.toFixed(3) : 'under 0.001'} mm`}${un ? ' · not to be trusted here' : ''} · ${name}`;
}
// What drives the design: the worst of every load and every part at once, against its limit. Loads on a part by itself count too.
// Movement: the load nearest its own limit; with no limits set, the largest.
function drivers() {
  if (s.drive) return s.drive; const out = []; const { v } = s.ctx;
  for (const c of s.h.cases) { const res = s.C.solve({ ...c, pose: { ...Object.fromEntries(v.joints.map((j) => [j.body, j.home])), ...c.pose } }, { est: 'likely' });
    for (const q of s.skins) if (q.S) { const S = sum(q.S, q.kS, res.L[q.bar.body]), b = q.pre; let use = -1, x = 0, i = 0; for (let p = 0; p < S.length / 6; p++) { if (q.un?.[p]) continue; const a = (k) => S[6 * p + k] + (b ? b[6 * p + k] * q.kp[k] / 32767 : 0), m = mises(a(0), a(1), a(2), a(3), a(4), a(5)), f = m / q.lim(p); if (f > use) { use = f; x = m; i = p; } } out.push({ q, c, use, x, lim: q.lim(i), at: [...q.P0.subarray(3 * i, 3 * i + 3)] }); }
    out.push({ move: c.read === 'turn' ? null : vec.norm(res.t), c }); }
  for (const q of s.skins) for (const w of q.whole || []) if (w.peak !== undefined) out.push({ q, w, use: w.peak * (s.h.margin || 1) / (w.limit ?? q.limit), x: w.peak, lim: (w.limit ?? q.limit) / (s.h.margin || 1), at: w.at });
  const st = out.filter((o) => o.q).sort((a, b) => b.use - a.use), N = s.h.need || {}, lim = (o) => N[o.c.id], some = out.some((o) => o.move && lim(o)), mv = out.filter((o) => o.move && (!some || lim(o))).sort((a, b) => (some ? b.move / lim(b) - a.move / lim(a) : b.move - a.move)); return (s.drive = { hit: st.find((o) => o.w), use: st.find((o) => o.c), all: st, move: mv[0] });
}
const colored = (q) => !!(s.whole ? q === s.part : q.S);
function pose(own) { const { v } = s.ctx, q = own || s.case.pose || {}; s.own = !!own; s.posing = true; v.setPose(Object.fromEntries(v.joints.map((j) => [j.body, q[j.body] ?? j.home]))); s.posing = false; }
function frame() {
  const { v } = s.ctx, q = s.part, p = q?.peak?.at;
  if (p) { const n = outward(q, p), mid = [0, 0, 0]; for (let j = 0; j < q.P.length; j++) mid[j % 3] += 3 * q.P[j] / q.P.length;
    const out = s.res.P[q.bar.body].R.map((r) => vec.dot(r, vec.unit(vec.add(p, mid, -1)))); for (const d of clearViews(q, p, n, vec.unit(vec.add(vec.add(n, out, 0.5), [0.12, -0.2, 0.3])))) { v.lookFrom(d); v.fit(q.its); if (!hidden()) return; } }          // from the eye itself, not only along the direction
  else if (!q && s.case.look) v.lookFrom(s.case.look, [0, 0, 1]); v.fit(q ? q.its : [...s.solved.keys()]);
}
function choose(id) { const [kind, x] = [id.slice(0, 2), id.slice(2)]; s.read = null; s.t = 0; if (kind === 'w:') s.whole = s.part.whole.find((y) => y.case === x); else if (kind === 'c:') { s.case = s.h.cases.find((y) => y.id === x); s.whole = null; pose(); } again(); frame(); }
// which way the surface faces at a place, in room axes; on a sharp edge, between the faces that meet there
function outward(q, at) {
  let best = 1e30, n = [0, 0, 0]; for (let j = 0; j < q.P.length; j += 3) { const d = (q.P[j] - at[0]) ** 2 + (q.P[j + 1] - at[1]) ** 2 + (q.P[j + 2] - at[2]) ** 2; if (d > best + 1e-6) continue; if (d < best - 1e-6) { best = d; n = [0, 0, 0]; } n = vec.add(n, [q.N[j], q.N[j + 1], q.N[j + 2]]); }
  return s.res.P[q.bar.body].R.map((r) => vec.dot(r, vec.unit(n)));
}
// is a place on a part in plain sight along a direction (room axes)? The part itself is all that can hide it: it is alone on the screen
function seen(q, at, n, d) {
  const { v } = s.ctx, T = v.THREE, P = s.res.P[q.bar.body], o = vec.add(vec.add(P.R.map((r) => vec.dot(r, at)), P.c), n, 1e-3 * v.cam.R), ray = new T.Raycaster(new T.Vector3(...o), new T.Vector3(...d)), side = q.g.mat.side; q.g.geom.boundingSphere = q.g.geom.boundingBox = null; q.g.mat.side = T.DoubleSide;
  const hit = ray.intersectObject(q.g.mesh, false).length; q.g.mat.side = side; return !hit;
}
// directions from which the peak is in plain sight, nearest to the one wanted first: it may lie deep in a pocket
function clearViews(q, at, n, want) {
  const all = [want]; for (let i = 0; i < 160; i++) { const z = 1 - (2 * i + 1) / 160, r = Math.sqrt(1 - z * z), a = 2.399963 * i; all.push([r * Math.cos(a), r * Math.sin(a), z]); }
  const near = all.map((d) => [vec.dot(d, want) + 0.6 * vec.dot(d, n) - (Math.abs(d[2]) > 0.95 ? 0.3 : 0), d]).sort((a, b) => b[0] - a[0]); const out = []; for (const [, d] of [[9, want], ...near]) if (vec.dot(d, n) > 0.12 && seen(q, at, n, d) && out.push(d) > 11) break; return out.length ? out : [want];
}
function pick(q) { s.part = q; s.whole = q && !q.S ? q.whole?.[0] || null : null; s.read = null; look(); again(); frame(); let e = s.head; while (e && e !== s.ctx.view) { e.scrollTop = 0; e = e.parentElement; } }
// what is on screen: every solved part's own surface, the rest faint; or one part and nothing else
function look() { const { v } = s.ctx; s.ctx.quietly(() => { v.items.forEach((it, k) => { it.on = s.part ? s.part.its.includes(k) : s.seen[k]; }); v.unghost?.(); v.ghost(['*'], 0.06); }); for (const q of s.skins) q.g.mesh.visible = q.g.line.visible = !s.part || q === s.part; }

function dress(T, q, g) {
  const n = q.src.length, geom = g.geom, at = (name, size) => { const a = new T.BufferAttribute(new Float32Array(n * size), size); geom.setAttribute(name, a); return a; }; q.a = { l0: at('aL0', 3), l1: at('aL1', 3), p0: at('aP0', 3), p1: at('aP1', 3), x: at('aX', 3) };
  q.u = { uK: { value: 1 }, uB: { value: 1 }, uW: { value: 0 }, uHi: { value: 1 }, uOn: { value: 1 } };
  if (q.pre) q.src.forEach((p, i) => { for (let k = 0; k < 3; k++) { q.a.p0.array[3 * i + k] = q.pre[6 * p + k] * q.kp[k] / 32767; q.a.p1.array[3 * i + k] = q.pre[6 * p + 3 + k] * q.kp[3 + k] / 32767; } });
  q.src.forEach((p, i) => { q.a.x.array[3 * i + 1] = q.un?.[p] ? 1 : 0; q.a.x.array[3 * i + 2] = q.lim(p) ?? 1e30; });
  const hex = (c) => { const k = new T.Color(c); return `vec3(${[k.r, k.g, k.b].map((x) => x.toFixed(5)).join()})`; }, base = g.mat.onBeforeCompile, m = RAMP.length - 1; g.mat.metalness = 0; g.mat.roughness = 0.8; g.mat.color.set('#ffffff'); g.mat.customProgramCacheKey = () => 'cvm-stress';
  g.mat.onBeforeCompile = (sh) => {
    base(sh); Object.assign(sh.uniforms, q.u);
    sh.vertexShader = `attribute vec3 aL0, aL1, aP0, aP1, aX; uniform float uK, uB, uW; varying vec3 vX;
      float vonMises( vec3 a, vec3 b ) { vec3 d = a - a.yzx; return sqrt( max( 0.0, 0.5 * dot( d, d ) + 3.0 * dot( b, b ) ) ); }\n` + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vX = vec3( uW > 0.5 ? aX.x : vonMises( uK * aL0 + uB * aP0, uK * aL1 + uB * aP1 ), aX.yz );');
    sh.fragmentShader = `uniform float uHi, uOn; varying vec3 vX;
      vec3 ramp( float t ) { vec3 c = ${hex(RAMP[0])}; ${RAMP.slice(1).map((c, i) => `c = mix( c, ${hex(c)}, clamp( t * ${m}.0 - ${i}.0, 0.0, 1.0 ) );`).join(' ')} return c; }\n` + sh.fragmentShader.replace('#include <opaque_fragment>', `{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        vec3 c = uOn < 0.5 ? vec3( 0.55 ) : vX.x > vX.z ? ${hex(OVER)} : ramp( clamp( vX.x / uHi, 0.0, 1.0 ) ); if ( uOn > 0.5 && vX.y > 0.5 && mod( gl_FragCoord.x + gl_FragCoord.y, 12.0 ) < 5.0 ) c = vec3( 0.62 );
        outgoingLight = c * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`);
  };
}

function again() {
  if (!s) return; const { C, h, ctx } = s, { v } = ctx, c = { ...s.case, pose: Object.fromEntries(v.joints.map((j) => [j.body, j.q])) }, res = s.res = C.solve(c, { est: 'likely' }), q1 = s.part; s.tip = res.O[h.bodies.length - 1];
  // one part by itself bends about its own near end; the rest of the arm does not carry it out of the picture
  s.M.set(q1 ? { ...res } : res, q1 ? (b) => b.id === q1.bar.id : () => true, null);
  let hi = 0; const some = [];
  for (const q of s.skins) {
    const w = s.whole && q === q1 ? s.whole : null, on = colored(q); q.u.uOn.value = on ? 1 : 0; q.u.uW.value = w ? 1 : 0; q.u.uB.value = s.bolts && q.pre ? 1 : 0; q.peak = null; if (!on) continue; if (q1 && q !== q1) continue;
    const n = q.P0.length / 3; let val; q.now = null;
    if (w) { const r = s.study.array(w.vm); val = (p) => w.a + (w.b - w.a) * r[p] / 65535; q.src.forEach((p, i) => { q.a.x.array[3 * i] = val(p); }); q.a.x.needsUpdate = true; }
    else {
      const S = sum(q.S, q.kS, res.L[q.bar.body]), b = q.u.uB.value; q.src.forEach((p, i) => { for (let k = 0; k < 3; k++) { q.a.l0.array[3 * i + k] = S[6 * p + k]; q.a.l1.array[3 * i + k] = S[6 * p + 3 + k]; } }); q.a.l0.needsUpdate = q.a.l1.needsUpdate = true;
      const at = b ? (p, k) => S[6 * p + k] + q.pre[6 * p + k] * q.kp[k] / 32767 : (p, k) => S[6 * p + k]; val = (p) => mises(at(p, 0), at(p, 1), at(p, 2), at(p, 3), at(p, 4), at(p, 5));
    }
    q.high = 0; q.now = val; let best = -1, use = -1, i = 0, all = 0; for (let p = 0; p < n; p++) { const x = val(p); if (x > all) all = x; if (p % 7 === 0) some.push(x); if (q.un?.[p]) continue; const f = x / (q.lim(p) || 1e30); if (f > use) { use = f; best = x; i = p; } }
    q.high = all; q.peak = w?.peak !== undefined ? { x: w.peak, at: w.at, use: w.peak * (h.margin || 1) / (w.limit ?? q.limit), said: w.peakNote || '' } : { x: Math.max(best, 0), at: [...q.P0.subarray(3 * i, 3 * i + 3)], use: Math.max(use, 0), lim: q.lim(i) }; q.peak.lim ??= (w?.limit ?? q.limit) / (h.margin || 1); hi = Math.max(hi, q.peak.x);
  }
  const on = s.skins.filter((q) => q.peak).sort((a, b) => b.peak.use - a.peak.use), first = on[0], lim = first?.peak.lim ?? 1; s.first = first; some.sort((a, b) => a - b); s.hi = s.scale === 'limit' ? lim : top((s.scale === 'fine' ? some[Math.floor(0.95 * some.length)] : hi) || 1); for (const q of s.skins) q.u.uHi.value = s.hi;
  // how much larger the bending is drawn: a part by itself to its own size, all of them to the movement at the end
  if (s.whole?.disp) { const R = res.P[q1.bar.body]?.R || [[1, 0, 0], [0, 1, 0], [0, 0, 1]], d = s.study.array(s.whole.disp), k = s.whole.k, turn = (p) => { const x = [0, 1, 2].map((j) => d[3 * p + j] * k[j] / 32767); return R.map((r) => vec.dot(r, x)); }; q1.src.forEach((p, i) => q1.g.bend.array.set(turn(p), 3 * i)); q1.g.bend.needsUpdate = true; ends(q1).forEach((p, i) => q1.g.lb.array.set(turn(p), 3 * i)); q1.g.lb.needsUpdate = true; }
  let most = 0; if (q1) { const a = q1.g.bend.array; for (let i = 0; i < a.length; i += 3) most = Math.max(most, Math.hypot(a[i], a[i + 1], a[i + 2])); } else most = vec.norm(res.t);
  const size = q1 ? q1.g.geom.boundingSphere?.radius || rad(q1) : v.cam.R * 2; s.amp = most > 0 ? NICE.filter((x) => x <= 0.1 * size / most).pop() || 1 : 1; s.flat = !(most > 0) || (s.whole && !s.whole.disp) || (!s.whole && q1 && !q1.S);
  s.arrowOff?.(); s.arrowOff = null; if (!q1) arrows(c, s); draw(on); label(); s.key = {}; v.redraw(); ctx.changed();
}
const rad = (q) => { let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < q.P0.length; i++) { lo[i % 3] = Math.min(lo[i % 3], q.P0[i]); hi[i % 3] = Math.max(hi[i % 3], q.P0[i]); } return vec.norm(vec.add(hi, lo, -1)); };

function draw(on) {
  const { el, btn } = s.ctx, { h, first, part: q, whole: w } = s, f = first?.peak;
  driveCard(); for (const x of s.skins) net(x); meshNote();
  s.head.hidden = !q; s.head.replaceChildren(...(q ? [btn('‹ All parts', 'Back to the whole assembly', { class: 'cvt-back', onclick: () => pick(null) }), el('b', { text: q.label || q.n })] : []));
  const load = w ? w.n : s.own ? `${s.case.n}, in this pose` : s.case.n, name = (x) => x.label || x.n; s.say.textContent = '';
  if (q && !colored(q)) s.say.append(`${load}: `, el('b', { text: 'not solved for this load.' })); else if (f) s.say.append(`${load}: `, q ? '' : `${name(first)} is closest to its limit, at `, el('b', { text: `${mpa(f.x)} of ${Math.round(f.lim)} MPa` }), `, ${share(f.use)}.`, w?.status && !(w.verdict || '').startsWith(STATUS[w.status]) ? ` ${STATUS[w.status] || w.status}.` : '', w?.verdict ? ` ${w.verdict}` : '');
  const say = []; if (f?.said) say.push(f.said[0].toUpperCase() + f.said.slice(1).replace(/\.$/, '') + '.'); if (w?.shape && bare(w.shape) !== bare(h.solved?.shape)) say.push(`Solved on ${w.shape}.`); if (!w && s.case.stressSay) say.push(s.case.stressSay); if (w) say.push('Solved whole, so it is shown held.');
  const bolts = q ? [q] : s.skins.filter((x) => x.S); if (!w && bolts.some((x) => !x.pre)) say.push(q ? 'Bolt tightening not included.' : s.boltBox ? 'Bolt tightening is counted only in the parts it was solved for.' : 'Bolt tightening not included.'); if (!w && q?.pre && s.bolts && q.preSay) say.push(q.preSay); if (h.margin && f) say.push(`Limits are yield with a margin of ${h.margin}.`); s.note.textContent = say.join(' ');
  const mine = q?.whole || [], opt = (id, n) => el('option', { value: id, text: n }), arm = h.cases.map((x) => opt('c:' + x.id, x.n));
  s.cases.replaceChildren(...(s.own ? [opt('own', `${s.case.n}, in this pose`)] : []), ...(mine.length ? [el('optgroup', { label: 'Loads on the whole' }, ...arm), el('optgroup', { label: 'This part by itself' }, ...mine.map((x) => opt('w:' + x.case, x.short || x.n)))] : arm)); s.cases.value = w ? 'w:' + w.case : s.own ? 'own' : 'c:' + s.case.id;
  // a high number at a spot not to be trusted never stands there without its reason: all of it for one part, its first sentence for the whole
  const high = Math.max(0, ...on.map((x) => x.high)), loud = high > 1.05 * (f?.x || 0) && on.find((x) => x.high === high), said = (q || loud)?.unsureWhy, why = said ? (q ? said : said.match(/^.*?[.](?= |$)/)?.[0] || said) : loud ? 'the number depends on the mesh.' : '';
  const lims = [...new Set(on.map((x) => `${(x.limitName || 'limit').replace(/ yield$/, '')} ${Math.round(x.peak.lim)}`))]; s.ramp.hidden = !f; s.ramp.replaceChildren(el('i', { style: `background:linear-gradient(90deg,${RAMP.join(',')})` }), el('div', {}, ...[0, 0.5, 1].map((x) => el('span', { text: `${+(s.hi * x).toPrecision(3)}${x === 1 ? ` MPa${s.scale === 'load' ? '' : ' and over'}` : ''}` }))));
  s.marks.hidden = !f; s.marks.replaceChildren(el('span', {}, el('i', { style: `background:${OVER}` }), `past the limit (${lims.slice(0, 2).join('; ')}${lims.length > 2 ? '; …' : ''})`), ...((q ? [q] : on).some((x) => x.un) ? [el('span', { 'data-tip': h.unsureSay || 'Sharp corners and places where the load is let in: the number depends on the mesh' }, el('i', { style: 'background:repeating-linear-gradient(135deg,#9e9e9e 0 3px,#4fb0c6 3px 6px)' }), `not to be trusted, left out of the peaks${loud ? `; reads up to ${mpa(high)} MPa ${q ? 'there' : `on the ${name(loud)[0].toLowerCase()}${name(loud).slice(1)}`}` : ''}${why ? `: ${why}` : ''}`)] : []));
  s.runSeg.draw(); s.fullSeg.draw(); s.runSeg.children[1].disabled = !!w; s.bendBox.set(`Show it bending${s.flat ? '' : `, ${s.amp} × larger`}`, s.flat); if (s.boltBox) s.boltBox.hidden = !!w || !!(q && !q.pre);
  s.listHead.hidden = s.list.hidden = s.rest.hidden = !!q; const big = Math.max(...on.map((x) => x.peak.use), 1e-9);
  const few = !s.all && on.length > 14 ? on.slice(0, 10) : on; s.list.replaceChildren(...(q ? [] : few.map((x) => { const b = el('button', { class: 'cvm-bar', type: 'button', 'data-part': x.n, 'data-tip': 'See this part by itself', onclick: () => pick(x) }, el('span', { class: 'n' }, name(x)), el('span', { class: 'v' }, `${mpa(x.peak.x)} MPa `, el('small', { text: share(x.peak.use) })), el('span', { class: 't' }, el('i', { style: `width:${100 * x.peak.use / big}%` }))); b.style.setProperty('--k', x.peak.use > 1 ? OVER : 'var(--cv-accent)'); return b; })), ...(!q && few !== on ? [btn(`All ${on.length} parts`, null, { class: 'cvt-more', onclick: () => { s.all = true; draw(on); } })] : []));
  const only = s.skins.filter((x) => !x.S), rest = s.ctx.v.items.length - s.solved.size; s.rest.textContent = [only.length && `Solved only by themselves: ${only.map(name).join(', ')}.`, rest > 0 && `${rest} other parts are not solved, and are drawn faint.`].filter(Boolean).join(' ');
  if (only.length) s.rest.append(' ', ...only.map((x) => btn(name(x), 'See this part by itself', { 'data-part': x.n, onclick: () => pick(x) })));
}
// a place on a skin as it is drawn: moved with the bending while the load is held
function drawn(q, at) {
  if (!s.bend || (s.run && !s.whole)) return at; const P = q.P, R = s.res.P[q.bar.body].R, b = q.g.bend.array; let best = 1e30, i = 0; for (let j = 0; j < P.length; j += 3) { const d = (P[j] - at[0]) ** 2 + (P[j + 1] - at[1]) ** 2 + (P[j + 2] - at[2]) ** 2; if (d < best) { best = d; i = j; } }
  return at.map((x, k) => x + s.amp * (R[0][k] * b[i] + R[1][k] * b[i + 1] + R[2][k] * b[i + 2]));
}
// the peak turned away from the reader as the view turns: the label says so rather than point at a plain spot
function hidden() {
  const { v } = s.ctx, q = s.part, p = q?.peak?.at; if (!p) return false; const P = s.res.P[q.bar.body], w = vec.add(P.R.map((r) => vec.dot(r, p)), P.c), e = v.camera.position.toArray(), f = v.state.ortho ? v.camera.getWorldDirection(new v.THREE.Vector3()).negate().toArray() : vec.unit(vec.add(e, w, -1));
  return !seen(q, p, outward(q, p), f);
}
// a wire net over the coloured surface: the triangles as they are, bent with it
const solver = (q) => q.meshIs === 'solver' || s.h.meshIs === 'solver';
function net(q) {
  const u = s.M.u, T = s.ctx.v.THREE, own = q.wires && !s.bend; if (!s.mesh && !q.net) return;
  if (s.mesh && s.h.meshFile && !solver(q) && !q.wires) fetchMesh();
  if (!q.net) { const m = new T.MeshBasicMaterial({ color: '#111827', wireframe: true, transparent: true, opacity: 0.45, depthWrite: false, clippingPlanes: [s.ctx.v.clip], polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); m.onBeforeCompile = (sh) => { sh.uniforms.kBend = u; sh.vertexShader = 'uniform float kBend; attribute vec3 aBend;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed += kBend * aBend;'); }; q.net = new T.Mesh(q.g.geom, m); q.net.frustumCulled = false; q.net.renderOrder = 4; q.net.raycast = () => {}; q.g.mesh.add(q.net); }
  q.net.visible = !!s.mesh && !own; if (q.wires) { const P = s.res.P[q.bar.body], M = new T.Matrix4().set(...P.R[0], P.c[0], ...P.R[1], P.c[1], ...P.R[2], P.c[2], 0, 0, 0, 1); q.wires.matrix.copy(M); q.wires.matrixWorldNeedsUpdate = true; q.wires.visible = !!s.mesh && own; }
}
// the solver's surface edges, for the parts that are not drawn on them: a file of its own, fetched when the mesh is first asked for
async function fetchMesh() {
  if (s.meshAsked) return; s.meshAsked = true; const me = s; let f; try { f = await s.ctx.beside(s.h.meshFile); } catch (e) { if (s === me) { s.meshFailed = e.message; meshNote(); } return; } if (s !== me) return; const T = s.ctx.v.THREE;
  for (const x of f.header.meshes) { const q = s.skins.find((k) => k.n === x.n); if (!q || solver(q)) continue; const g = new T.BufferGeometry(), l = new T.LineSegments(g, new T.LineBasicMaterial({ color: '#111827', transparent: true, opacity: 0.5, depthWrite: false, clippingPlanes: [s.ctx.v.clip] })); g.setAttribute('position', new T.BufferAttribute(Float32Array.from(f.array(x.P)), 3)); g.setIndex(new T.BufferAttribute(Uint32Array.from(f.array(x.E)), 1)); l.matrixAutoUpdate = false; l.frustumCulled = false; l.renderOrder = 4; l.raycast = () => {}; l.visible = false; q.g.mesh.add(l); q.wires = l; }
  again();
}
// which mesh is on the screen, and how fine it is
function meshNote() {
  const q = s.part, L = q ? [q] : s.skins.filter((x) => x.S), n = L.filter((x) => solver(x) || x.wires).length; s.meshNote.hidden = !s.mesh; if (!s.mesh) return;
  s.meshNote.textContent = [s.meshFailed && `The solver's mesh could not be loaded: ${s.meshFailed}`, q ? (solver(q) ? 'These are the solver’s own faces.' : q.wires && !s.bend ? 'The lines are the solver’s own mesh.' : 'These are the triangles drawn, coarser than the ones solved.') : n === L.length && !s.bend ? 'The lines are the solver’s own mesh.' : s.bend && n > L.filter(solver).length ? 'While it bends, some parts show the triangles drawn, coarser than the ones solved.' : n ? `${n} of ${L.length} parts show the solver’s own mesh, the rest the triangles drawn.` : 'These are the triangles drawn, coarser than the ones solved.', q?.meshSay, !q && s.h.meshSay].filter(Boolean).join(' ');
}
function driveCard() {
  const { el, btn } = s.ctx, box = s.driveBox; box.hidden = !!s.part; if (s.part) return; const d = drivers(), row = (o, head) => { if (!o) return null; const bad = o.use > 1, name = o.q.label || o.q.n;
    const b = btn('', 'Show it on the part', { class: 'cvt-dr' + (bad ? ' bad' : ''), onclick: () => { if (o.w) { s.part = o.q; s.whole = o.w; } else { s.case = o.c; s.whole = null; s.part = o.q; pose(); } s.read = null; look(); again(); frame(); } }); b.append(el('small', { text: head }), el('b', { text: name }), el('span', { text: `${o.w ? o.w.short || o.w.n : o.c.n}: ${mpa(o.x)} of ${Math.round(o.lim)} MPa` }), el('i', {}, el('u', { style: `width:${Math.min(100, 100 * o.use)}%` })), el('em', { text: bad ? `${Math.round(100 * (o.use - 1))} % over its limit` : `${share(o.use)} of its limit` })); return b; };
  const m = d.move, need = s.h.need?.[m?.c.id] ?? s.h.need?.move, mb = m && btn('', 'See which parts it comes from', { class: 'cvt-dr' + (need && m.move > need ? ' bad' : ''), onclick: () => s.ctx.again({ page: 'moves', case: m.c.id }) }); if (mb) { const r = s.C.solve(m.c, { est: 'likely' }), known = s.h.bars.filter((b) => r.share[b.id] !== undefined), part = (f) => Math.round(100 * known.filter(f).reduce((a, b) => a + r.share[b.id], 0) / r.total), guess = part((b) => b.known !== 'simulated'), whole = s.h.motorKinds ? part((b) => s.h.motorKinds.includes(b.kind)) : 0; mb.append(el('small', { text: 'Stiffness' }), el('b', { text: `${m.move.toFixed(2)} mm at the tool` }), el('span', { text: `${m.c.n}; ${whole > guess ? `the motors are ${whole} % of it, and ${guess} % is their gears and bearings, estimated` : `${guess} % of it from the motors’ gears and bearings, estimated`}` }), el('em', { text: need ? `${need} mm is allowed` : 'No limit set yet' })); }
  box.replaceChildren(el('h4', { class: 'cvm-head2', text: 'What drives the design' }), ...[row(d.hit, 'Strength, worst hit'), row(d.use, 'Strength, in use'), mb].filter(Boolean), s.h.nextDrivers ? el('details', { class: 'cvt-next' }, el('summary', { text: s.h.nextDrivers.n || 'In the redrawn parts, not in this model' }), el('ol', {}, ...s.h.nextDrivers.rows.map((x) => el('li', { text: x })))) : '');
}
function label() {
  const L = [], q = s.first, far = s.far = hidden(), worst = !s.part && drivers().hit, on = (x) => s.h.bodies[x.bar.body]?.n; if (worst && worst.use > 1) L.push({ on: on(worst.q), at: worst.at, away: 2.6, t: `Most at risk: ${worst.q.label || worst.q.n}, ${Math.round(100 * (worst.use - 1))} % over in ${(worst.w.short || worst.w.n).toLowerCase()}` }); else if (q?.peak?.at) L.push({ on: on(q), at: drawn(q, q.peak.at), t: `${mpa(q.peak.x)} MPa${s.part ? `, the peak${far ? ', on the far side' : ''}` : `, ${q.label || q.n}`}` });
  if (s.read && s.read.q.now) { const { q: r, p } = s.read; L.push({ on: on(r), at: drawn(r, [...r.P0.subarray(3 * p, 3 * p + 3)]), t: `${mpa(r.now(p))} MPa here${r.un?.[p] ? ', not to be trusted' : ''}` }); } s.ctx.pins(L);
}
// the solved point of a part nearest to a place on the screen, on the side that faces the reader
function nearest(q, e) { const { v } = s.ctx, x = s.M.hit(e.x, e.y).p, g = q.g.pos.array; let best = 1e30, p = 0; for (let i = 0; i < q.src.length; i++) { const d = (g[3 * i] - x.x) ** 2 + (g[3 * i + 1] - x.y) ** 2 + (g[3 * i + 2] - x.z) ** 2; if (d < best) { best = d; p = q.src[i]; } } v.redraw(); return p; }

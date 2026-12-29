// Thermals (MODULES.md): what stops the machine from holding more, or for longer. Three pages: what stops it (every joint
// against its limit, at any load, pose and moment), the air, and the cooling. The model is thermalmodel.js, what is drawn
// in the scene thermalair.js; every name and number comes from the study (cadview/thermals.py writes it).
import { all, at, near, mins, forGood, torqueOf } from './thermalmodel.js';
import { streams, slice, skin, fly, ramp, css, gradient, cellMesh, valueOf } from './thermalair.js';

const icon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.2 9.4V3.2a1.8 1.8 0 0 1 3.6 0v6.2a3.2 3.2 0 1 1-3.6 0z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><path d="M8 6v5" stroke="currentColor" stroke-width="1.4"/></svg>';
const PAGES = [['limit', 'What stops it'], ['air', 'Airflow'], ['cool', 'Cooling']], R = Math.round, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const svg = (tag, a = {}, ...kids) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, x] of Object.entries(a)) if (x !== undefined && x !== null) e.setAttribute(k, x); e.append(...kids.filter((k) => k !== null && k !== undefined)); return e; };
const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8 13 8l-8.5 5.2z" fill="currentColor"/></svg>', PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor"/></svg>';
let s = null;

export default {
  id: 'thermals', name: 'Thermals', icon, tip: 'What stops it from holding more, or longer',
  css: `.cvm-panel[data-id="thermals"] { width: 384px; } .cv-modsheet .cvm-panel[data-id="thermals"] { width: auto; max-height: 52%; }
  .cvt-seg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2px; padding: 2px; border-radius: 9px; background: var(--cv-soft); } .cv .cvt-seg button { background: none; border-color: transparent; padding: 7px 4px; }
  .cv .cvt-seg button[aria-pressed="true"] { background: var(--cv-panel); color: var(--cv-ink); border-color: var(--cv-line); font-weight: 650; }
  .cvt-cap { position: absolute; left: 86px; right: calc(64px + var(--cv-modw)); bottom: calc(14px + var(--cv-modh) + var(--cv-caph)); z-index: 2; text-align: center; pointer-events: none; font-size: 12.5px; line-height: 1.35; color: var(--cv-muted); } .cvt-cap b { color: var(--cv-ink); font-weight: 650; }
  .cvt { display: grid; gap: 10px; } .cvt .cvm-say { font-size: 16px; line-height: 1.35; font-weight: 560; min-height: 0; } .cvt small, .cvt-dim { color: var(--cv-muted); font-size: 11.5px; }
  .cvt-head, .cvt-bars { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; } .cvt-head { color: var(--cv-muted); font-size: 11.5px; padding: 0 8px; margin-bottom: -6px; }
  .cvt-rows { display: grid; gap: 1px; } .cv .cvt-row { display: grid; gap: 4px; width: 100%; text-align: left; white-space: normal; background: none; border: 1.5px solid transparent; border-radius: 9px; padding: 5px 7px 6px; font-weight: 400; line-height: 1.25; }
  .cv .cvt-row:hover { background: var(--cv-soft); } .cv .cvt-row.lead { border-color: var(--hot); background: color-mix(in srgb, var(--hot) 8%, transparent); }
  .cvt-row .top { display: flex; align-items: baseline; gap: 7px; } .cvt-row .top b { font-size: 13px; font-weight: 620; } .cvt-row .top small { flex: 1; white-space: nowrap; } .cvt-row .top span { font-weight: 620; } .cvt-row .top span.dim { font-weight: 400; color: var(--cv-muted); font-size: 12px; }
  .cvt-bar { position: relative; height: 9px; border-radius: 3px; background: color-mix(in srgb, var(--cv-muted) 18%, transparent); overflow: visible; } .cvt-bar i { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 3px; } .cvt-bar u { position: absolute; top: 3.5px; height: 2px; background: var(--cv-ink); opacity: .75; }
  .cvt-bar i + i { border-radius: 0 3px 3px 0; } .cvt-bar.none { background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--cv-muted) 30%, transparent) 0 3px, transparent 3px 7px); } .cvt-bars small { display: block; margin-top: 2px; }
  .cvt-key { display: flex; gap: 12px; flex-wrap: wrap; color: var(--cv-muted); font-size: 11.5px; } .cvt-key i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 5px; vertical-align: -1px; }
  .cvt-set { display: flex; align-items: center; gap: 9px; } .cvt-set input { flex: 1; min-width: 0; } .cvt-set output { font-weight: 650; min-width: 3.6em; text-align: right; } .cvt-set > span { min-width: 34px; color: var(--cv-muted); font-size: 12px; } .cv .cvt-set button { padding: 5px 7px; } .cvt-set button svg { width: 14px; height: 14px; display: block; }
  .cvt-chart { display: block; width: 100%; touch-action: none; cursor: ew-resize; } .cvt-chart text { font: 11px var(--cv-f); fill: var(--cv-muted); } .cvt-chart .strong { fill: var(--cv-ink); font-weight: 620; }
  .cvt-scale { display: grid; gap: 3px; } .cvt-scale i { height: 8px; border-radius: 3px; } .cvt-scale div { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--cv-muted); }
  .cv .cvt-line { display: grid; grid-template-columns: 116px 1fr; gap: 3px 10px; align-items: center; width: 100%; text-align: left; white-space: normal; font-weight: 400; background: none; border-color: transparent; padding: 5px 7px; line-height: 1.25; } .cv button.cvt-line:hover { background: var(--cv-soft); } .cv .cvt-line[aria-pressed="true"] { background: var(--cv-soft); border-color: var(--cv-muted); color: var(--cv-ink); }
  .cvt-line b { font-weight: 600; font-size: 12.5px; } .cvt-line svg { width: 100%; display: block; overflow: visible; } .cvt-line svg text { font: 600 11.5px var(--cv-f); fill: var(--cv-ink); } .cvt-line svg .dim { font-weight: 400; fill: var(--cv-muted); }`,

  open(ctx, study, state) {
    const { el, btn, panel, v } = ctx, H = study.header, load = H.load;
    s = { ctx, study, H, page: 'limit', load: clamp(state.load ?? load.at, 0, load.max), pose: H.poses.some((p) => p.id === state.pose) ? state.pose : H.poses[0].id, t: state.t ?? null, colour: state.colour === 'speed' || (state.colour === 'pressure' && H.pressures) ? state.colour : 'temp', mesh: !!state.mesh && !!H.cells, fan: state.fan ?? null, back: !!state.back, cut: !!state.cut, by: state.by === 'temp' || (state.by === 'h' && H.cells) ? state.by : 'flux',
      follow: state.t === undefined, joint: null, playing: false, run: true, layer: [], still: matchMedia('(prefers-reduced-motion: reduce)').matches };
    s.pages = PAGES.filter(([k]) => k === 'limit' || (k === 'air' ? H.air : H.skin || H.help));
    if (s.pages.some(([k]) => k === state.page)) s.page = state.page;
    s.motors = [...new Set(H.joints.flatMap((j) => v.match(j.parts || [])))];
    if (s.pages.length > 1) panel.append(s.nav = el('div', { class: 'cvt-seg', role: 'group', 'aria-label': 'Page' }, ...s.pages.map(([k, n]) => btn(n, null, { 'data-k': k, onclick: () => { s.page = k; page(); } }))));
    panel.append(s.box = el('div', { class: 'cvt' })); (v.canvas.parentNode || v.host).append(s.cap = el('div', { class: 'cvt-cap' }));      // on the view itself, so a screenshot carries it
    if (s.still) s.run = false;
    ctx.onTheme(() => { if (s) page(true); }); ctx.onFrame(frame); s.dark = () => ctx.theme() === 'dark'; solve(); page('open');
  },
  close() { s?.cap.remove(); s = null; },
  state() { if (!s) return {}; const o = { page: s.page, load: s.load, pose: s.pose }; if (s.page === 'limit' && s.t !== null) o.t = R(s.t); if (s.page === 'air') Object.assign(o, { colour: s.colour, back: s.back, cut: s.cut }, s.fan !== null ? { fan: s.fan } : {}); if (s.page === 'cool') o.by = s.by; if (s.mesh) o.mesh = 1; return o; },
  // the metal under the pointer: how hot, and how much heat it gives the air there
  readout(x, y) {
    if (s?.cellG) return cellAt(x, y); if (s?.page === 'air' && s.cut) return cutAt(x, y);
    if (!s?.skinG) return ''; const { v } = s.ctx, T = v.THREE, r = v.canvas.getBoundingClientRect(), ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), v.camera); const h = ray.intersectObjects(s.skinG.children, false).find((q) => v.clip.distanceToPoint(q.point) >= 0); if (!h) return '';
    const g = h.object, P = g.geometry.getAttribute('position'), c = [h.face.a, h.face.b, h.face.c], q = c.map((i) => new T.Vector3().fromBufferAttribute(P, i)), w = new T.Vector3(); T.Triangle.getBarycoord(h.point, ...q, w); const at = (a) => a[c[0]] * w.x + a[c[1]] * w.y + a[c[2]] * w.z, j = s.H.joints.find((k) => k.id === g.userData.joint);
    return `${at(g.userData.temp).toFixed(0)} °C · gives the air ${Math.round(at(g.userData.flux))} W/m²${j ? ` · ${j.n}` : ''}`;
  },
  tap(ref) { if (!s || !ref) return false; const j = s.H.joints.find((x) => s.ctx.v.match(x.parts || []).includes(ref.k)); if (j) go(j); return !!j; },
  hint(ref) { const j = s && s.H.joints.find((x) => s.ctx.v.match(x.parts || []).includes(ref.k)); return j ? `${j.n} motor · click to look closer` : ''; },
};

// ---- shared
const heat = (f) => css(ramp('heat', s.dark(), f)), airC = (t) => css(ramp('temp', s.dark(), t)), num = (x, d = 0) => (+x.toFixed(d)).toString(), nm = (x) => num(x, x < 20 ? 1 : 0), tight = (t) => t.replace(/(\d) (°C|W|m³\/h|min|%)/g, '$1\u00a0$2'), poseOf = () => s.H.poses.find((p) => p.id === s.pose);
// which of winding and housing is nearer to its own limit, and how warm it is
const worst = (j, x) => { const w = (x.winding - s.H.room) / (j.limits[0] - s.H.room) >= (x.housing - s.H.room) / (j.limits[1] - s.H.room); return { wind: w, name: w ? 'copper' : 'housing', c: w ? x.winding : x.housing, lim: j.limits[w ? 0 : 1] }; };
// what the machine holds for ever in this pose: every joint with a known load must hold it. [worst, likely, best]
function good() { return (s.goods ||= {})[s.pose] ||= ['worst', 'likely', 'best'].map((kase) => Math.min(...s.H.joints.filter((j) => j.torque?.[s.pose]).map((j) => forGood(j, { pose: s.pose, kase, room: s.H.room })))); }
// heat is not the only limit: the torque the maker rates the motor for, beside what it could hold on heat
function rating(load) { const t = s.H.joints.filter((j) => j.torque?.[s.pose] && j.rated).map((j) => ({ j, q: torqueOf(j, s.pose, load) })).sort((a, b) => b.q / b.j.rated - a.q / a.j.rated)[0]; return t ? ` That is ${nm(t.q)} N·m at the ${t.j.n.toLowerCase()}; the maker rates it for ${t.j.rated} N·m.` : ''; }
const span = (a, b) => (a === null && b === null ? '' : a !== null && b !== null ? (mins(a) === mins(b) ? '' : `${mins(a)} to ${mins(b)}`) : `at least ${mins(a ?? b)}`);
function solve() {
  const first = all(s.H, s.pose, s.load, 600), m = first.lead?.likely.min ?? null; s.end = clamp(m === null ? 60 : Math.ceil(m * 1.6 / 10) * 10, 20, 240) * 60;
  s.r = all(s.H, s.pose, s.load, s.end); s.stop = s.r.lead?.likely.min === null || !s.r.lead ? Infinity : s.r.lead.likely.min * 60; if (s.t === null || s.follow !== false) s.t = Math.min(s.stop, s.end);
}
const now = (row, kase = 'likely') => { const r = row[kase], cap = r.min === null ? Infinity : r.min * 60, t = Math.min(s.t, s.stop, cap); const x = at(r, t); return cap <= Math.min(s.t, s.stop) + 1 ? { ...x, winding: r.end.winding, housing: r.end.housing } : x; };
const blue = () => (s.dark() ? '#4a96f0' : '#2a78d6');
const wipe = () => { s.skinG = s.cellG = null; s.asked = (s.asked || 0) + 1; for (const off of s.layer.splice(0)) off(); };
function page(keep = false) {
  const { ctx, H } = s, { v } = ctx; for (const b of s.nav?.children || []) b.setAttribute('aria-pressed', String(b.dataset.k === s.page)); wipe(); s.joint = null; s.playing = false; s.box.textContent = '';
  if (s.page !== 'limit') { s.pose = (H.poses.find((p) => p.id === (H.air?.pose || H.poses[0].id)) || H.poses[0]).id; solve(); }      // the air was solved in one pose only
  setPose(); ({ limit: limitPage, air: airPage, cool: coolPage })[s.page](); paint();
  if (keep !== true || s.cutOn !== (s.page === 'air' && s.cut)) view(keep); ctx.changed();
}
function setPose() { const { v } = s.ctx, set = Object.fromEntries(v.joints.map((j) => [j.body, j.home])); Object.assign(set, poseOf().pose); s.ctx.quietly(() => v.setPose(set)); }
function view(keep) {
  const { v } = s.ctx, cut = s.page === 'air' && s.cut, was = s.cutOn; s.cutOn = cut;
  s.ctx.quietly(() => { if (cut) v.section({ normal: [0, 0, 1], at: s.H.cut.z }); else if (was) v.section(null); });
  if (cut) return; s.off?.(); if (keep === 'open') v.fit(); else if (!keep) s.off = fly(v, () => v.fit(), s.still);
}
function go(j) {
  const { v } = s.ctx, back = s.joint === j.id; s.joint = back ? null : j.id; const ks = v.match(j.parts || []); s.off?.();
  const near = back ? null : v.items.filter((it) => ks.some((k) => v.items[k].p.g.split('/').pop() === it.p.g.split('/').pop())).map((it) => it.k).filter((k) => ks.includes(k)); s.off = fly(v, () => { v.fit(near); if (near) { v.cam.dist *= 2.1; v.place(); } }, s.still); paint();
}
// what every picture from this module must say about itself
function caption() {
  const { H } = s, { el } = s.ctx, w = s.page === 'limit' ? `from cold, ${poseOf().cap || poseOf().say || poseOf().n.toLowerCase()}, ${s.load ? `${num(s.load, 1)} ${H.load.unit}${H.load.with ? ` ${H.load.with}` : ''}` : 'no load'}, room ${H.room} °C${poseOf().solved === false ? '; cooling solved straight out only' : ''}` : s.page === 'air' ? H.air.about : H.skin?.about; s.cap.textContent = '';
  s.cap.append(el('b', { text: H.known === 'measured' ? 'Measured' : 'Calculated, not measured' }), w ? ` · ${w}` : '');
}
function paint() {
  const { ctx, H, r } = s, { v } = ctx, col = {}, keep = [];
  for (const row of r.rows) for (const p of row.j.parts || []) { const n = row.likely ? near(row.j, now(row), H.room) : null; col[p] = n === null || s.page === 'air' ? (s.dark() ? '#59625f' : '#b9c0be') : heat(n); keep.push(p); }
  const skinOn = s.page === 'cool' && H.skin; ctx.quietly(() => { v.setPartColor(skinOn ? null : col); v.ghost(['*'], s.page === 'air' ? 0.05 : 0.07, skinOn ? [] : keep); });
  if (s.page === 'limit') pins(); caption();
}

// ---- page 1: what stops it
function limitPage() {
  const { el, btn } = s.ctx, { H } = s, L = H.load; s.rows = new Map();
  const range = el('input', { type: 'range', min: 0, max: L.max, step: L.step || 0.1, value: s.load, 'aria-label': 'Load held', oninput: (e) => { s.load = +e.target.value; s.follow = true; s.playing = false; solve(); update(); } });
  s.box.append(s.say = el('p', { class: 'cvm-say', 'aria-live': 'polite' }),
    el('div', { class: 'cvt-set' }, el('span', { text: 'Load', 'data-tip': L.with ? `${L.with[0].toUpperCase()}${L.with.slice(1)}` : null }), range, s.loadOut = el('output')), s.goodOut = el('small', { style: 'margin-top:-6px' }),
    H.poses.length > 1 ? s.poses = el('div', { class: 'cvt-seg', role: 'group', 'aria-label': 'Pose' }, ...H.poses.map((p) => btn(p.n, p.solved ? 'The airflow was solved in this pose' : 'Same cooling assumed; only the load on the joints changes', { 'data-k': p.id, onclick: () => { s.pose = p.id; s.follow = true; s.playing = false; solve(); setPose(); update(); s.off?.(); s.off = fly(s.ctx.v, () => s.ctx.v.fit(), s.still); } }))) : '',
    el('div', { class: 'cvt-head' }, el('span', { text: 'How much of its limit is used' }), el('span', { class: 'cvt-key', style: 'gap:9px' }, el('span', {}, el('i', { style: `background:${blue()}` }), 'heat to the air'), el('span', {}, el('i', { style: `background:${heat(0.62)}` }), 'stays in'))),
    el('div', { class: 'cvt-rows' }, ...H.joints.map((j) => { const d = el('button', { type: 'button', class: 'cvt-row', 'data-tip': j.note || 'Click to look closer; again to go back', onclick: () => go(j) }); s.rows.set(j.id, d); return d; })),
    s.chart = svg('svg', { class: 'cvt-chart', viewBox: '0 0 352 128', role: 'img' }),
    el('div', { class: 'cvt-set' }, s.play = btn('', 'Watch it warm up from cold', { label: 'Play from cold', onclick: () => { if (s.playing) s.playing = false; else { s.playing = true; if (s.t >= Math.min(s.stop, s.end) - 1) s.t = 0; } tick(); } }),
      s.scrub = el('input', { type: 'range', min: 0, max: 1000, 'aria-label': 'Time since cold', oninput: (e) => seek(e.target.value / 1000 * s.end) }), s.clock = el('output')),
    ...[H.after, H.model].filter(Boolean).map((t) => el('small', { text: t })), about());
  const drag = (e) => { const b = s.chart.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 352; seek((x - 30) / 314 * s.end); };
  s.chart.onpointerdown = (e) => { s.chart.setPointerCapture(e.pointerId); drag(e); }; s.chart.onpointermove = (e) => { if (e.buttons) drag(e); }; update();
}
function seek(t) { s.t = clamp(t, 0, Math.min(s.stop, s.end)); s.follow = s.t >= Math.min(s.stop, s.end); s.playing = false; tick(); }
function sentence() {
  const { H, r } = s, L = r.lead, load = s.load ? `${num(s.load, 1)} ${H.load.unit}` : 'its own weight', where = poseOf().say || poseOf().n.toLowerCase(); if (!L) return H.say;
  const [a, b] = [L.worst.min, L.best.min], n = L.j.n.toLowerCase(), about = span(a, b);
  if (L.likely.min === null) { return `It holds ${load} ${where} for good on heat alone${a !== null ? `, though in the worst case only ${mins(a)} minutes` : ''}. The ${n} motor comes nearest its limit.`; }
  return `The ${n} motor sets the limit: ${load} ${where} for ${L.likely.min >= 50 ? `about an hour or more${a !== null && a < 50 ? `, or ${mins(a)} minutes at worst` : ''}` : `about ${mins(L.likely.min)} minutes${about ? ` (${about})` : ''}`}.`;
}
function update() {
  const { H } = s; s.say.textContent = sentence(); s.loadOut.textContent = `${num(s.load, 1)} ${H.load.unit}`; const g = good(); s.goodOut.textContent = Number.isFinite(g[1]) ? `For good, on heat alone: about ${num(g[1], 1)} ${H.load.unit} (${num(g[0], 1)} to ${num(g[2], 1)}).${rating(g[1])}` : ''; for (const b of s.poses?.children || []) b.setAttribute('aria-pressed', String(b.dataset.k === s.pose)); drawChart(); tick(); s.ctx.changed();
}
function verdict(row) { const r = row.likely; if (!r) return ['not simulated', 1]; if (r.torque === null) return ['load not worked out', 1]; if (r.min === null) return [row.worst.min === null ? 'for good (heat)' : `${mins(row.worst.min)} min or more`, 0]; return [r.min >= 50 ? 'an hour or more' : `${mins(r.min)} min (${span(row.worst.min, row.best.min) || mins(r.min)})`, 0]; }
function tick() {
  const { H, r } = s, { el } = s.ctx, top = Math.max(60, ...r.rows.filter((x) => x.likely).map((x) => x.likely.end.made + 5)), dark = s.dark();
  for (const row of r.rows) {
    const j = row.j, d = s.rows.get(j.id), [say, dim] = verdict(row), lead = row === r.lead; d.classList.toggle('lead', lead); d.style.setProperty('--hot', heat(1)); d.textContent = '';
    d.append(el('div', { class: 'top' }, el('b', { text: j.n }), el('small', { text: row.likely && row.likely.torque !== null ? `${nm(row.likely.torque)} N·m, ${R(row.likely.torque / j.rated * 100)} % of rated` : '' }), el('span', { class: dim ? 'dim' : '', text: say })));
    if (!row.likely) { d.append(el('div', { class: 'cvt-bars' }, el('div', { class: 'cvt-bar none' }), el('div', { class: 'cvt-bar none' }))); continue; }
    const x = now(row), n = near(j, x, H.room), lo = near(j, now(row, 'best'), H.room), hi = near(j, now(row, 'worst'), H.room), hot = worst(j, x), out = Math.min(x.out, x.made), pct = (f) => clamp(f * 100, 0, 100).toFixed(1) + '%';
    d.append(el('div', { class: 'cvt-bars' },
      el('div', {}, el('div', { class: 'cvt-bar' }, el('i', { style: `width:${pct(n)};background:${heat(n)}` }), el('u', { style: `left:${pct(Math.min(lo, hi))};width:${pct(Math.abs(hi - lo))}` })), el('small', { text: `${R(n * 100)} %: ${hot.name} ${R(hot.c)} of ${hot.lim} °C` })),
      el('div', {}, el('div', { class: 'cvt-bar' }, el('i', { style: `width:${pct(out / top)};background:${blue()}` }), el('i', { style: `left:calc(${pct(out / top)} + 1.5px);width:${pct(Math.max(0, x.made - out) / top)};background:${heat(0.62)}` })), el('small', { text: `makes ${R(x.made)} W, air takes ${R(out)}` }))));
  }
  const t = Math.min(s.t, s.stop), x = 30 + t / s.end * 314; s.cursor?.setAttribute('transform', `translate(${x.toFixed(1)} 0)`); s.scrub.value = t / s.end * 1000; s.clock.textContent = t >= s.stop - 1 ? `${mins(s.stop / 60)} min${span(r.lead.worst.min, r.lead.best.min) ? ` (${span(r.lead.worst.min, r.lead.best.min)})` : ''}` : `${R(t / 60)} min`; s.play.innerHTML = s.playing ? PAUSE : PLAY; s.play.setAttribute('aria-label', s.playing ? 'Pause' : 'Play from cold');
  paint();
}
function drawChart() {
  const { H, r } = s, L = r.lead, W = 352, X = (sec) => 30 + sec / s.end * 314, C = s.chart, hot = heat(0.85); C.textContent = ''; s.cursor = null; if (!L) return;
  const wind = L.likely.by ? L.likely.by !== 'housing' : worst(L.j, L.likely.end).wind, lim = L.j.limits[wind ? 0 : 1], top = lim * 1.12, Y = (c) => 108 - (c - H.room) / (top - H.room) * 98, key = wind ? 'w' : 'h';
  const pts = (run, k) => { const o = []; run.curve[k].forEach((c, i) => { const t = i * run.every; if (run.min === null || t <= run.min * 60) o.push([X(t), Y(c)]); }); if (run.min !== null) o.push([X(run.min * 60), Y(lim)]); return o.filter((p) => p[0] <= X(s.end) + 0.1); };
  const path = (p) => 'M' + p.map((q) => q.map((z) => z.toFixed(1)).join()).join('L');
  C.setAttribute('aria-label', `${L.j.n} ${wind ? 'copper' : 'housing'} temperature from cold`);
  for (const c of [H.room, Math.round((H.room + lim) / 2 / 10) * 10]) C.append(svg('line', { x1: 30, x2: 344, y1: Y(c), y2: Y(c), stroke: 'var(--cv-line)' }), svg('text', { x: 25, y: Y(c) + 4, 'text-anchor': 'end' }, `${c}°`));
  const step = [5, 10, 15, 30, 60].find((m) => s.end / 60 / m <= 6.5) || 60; for (let m = 0; m <= s.end / 60; m += step) C.append(svg('text', { x: X(m * 60), y: 123, 'text-anchor': !m ? 'start' : X(m * 60) > 325 ? 'end' : 'middle' }, !m ? 'cold' : m + step > s.end / 60 ? `${m} min` : `${m}`));
  const hi = pts(L.worst, key), lo = pts(L.best, key); C.append(svg('path', { d: path([...hi, ...(L.worst.min !== null && L.best.min === null ? [[X(s.end), Y(lim)]] : []), ...lo.slice().reverse()]) + 'Z', fill: hot, opacity: 0.16 }));
  for (const row of r.rows) if (row !== L && row.likely) C.append(svg('path', { d: path(pts({ ...row.likely, min: s.stop < Infinity ? s.stop / 60 : null, curve: row.likely.curve }, 'w').slice(0, s.stop < Infinity ? -1 : undefined)), fill: 'none', stroke: 'var(--cv-muted)', 'stroke-width': 1, opacity: 0.5 }));
  C.append(svg('line', { x1: 30, x2: 344, y1: Y(lim), y2: Y(lim), stroke: 'var(--cv-ink)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }), svg('text', { x: 344, y: Y(lim) - 4, 'text-anchor': 'end', class: 'strong' }, `${wind ? 'copper' : 'housing'} limit ${lim} °C`), svg('path', { d: path(pts(L.likely, key)), fill: 'none', stroke: hot, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }));
  C.append(s.cursor = svg('g', {}, svg('line', { y1: Y(top), y2: 108, stroke: 'var(--cv-ink)', 'stroke-width': 1.2 }), svg('circle', { cy: 108, r: 4.5, fill: 'var(--cv-ink)' })));
}
const roomy = () => s.ctx.v.host.clientWidth >= 700;       // a phone gets one label, not seven
const spot = (j) => { const k = s.ctx.v.match(j.parts || [])[0]; return k === undefined ? { at: j.at, on: j.on } : { k }; };      // the middle of its motor
function pins() {
  const { r, ctx } = s, done = s.t >= s.stop - 1; ctx.pins(r.rows.filter((x) => x.likely && (roomy() || x === r.lead)).map((row) => { const x = now(row), lead = row === r.lead; return { ...spot(row.j), t: tight(`${row.j.n}: ${worst(row.j, x).name} ${R(worst(row.j, x).c)} °C${lead && done ? ', has to stop' : ''}`) }; }));
}
function frame(dt) {
  if (!s) return false; let draw = false;
  if (s.playing && s.page === 'limit') { s.t = Math.min(s.t + dt * s.end / 9, s.stop, s.end); if (s.t >= Math.min(s.stop, s.end)) s.playing = false; tick(); draw = true; }
  if (s.air && s.run && s.page === 'air' && !s.cut) { s.air.tick(dt); draw = true; } return draw;
}

const day = (t) => `${+t.slice(8, 10)}\u00a0${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[t.slice(5, 7) - 1]}\u00a0${t.slice(0, 4)}`;
// which numbers these are; the shell says which parts have changed since the solve
function about() {
  const { H } = s, { el } = s.ctx, n = H.numbers, out = [];
  if (n) out.push(`Joint numbers: ${n.shape}, updated ${day(n.updated)}, ${n.updated.slice(11, 16)}.`);
  return el('small', { text: out.join(' ') });
}

// ---- page 2: the air
const scale = (name, [a, b], unit, tip) => { const { el } = s.ctx; return el('div', { class: 'cvt-scale', 'data-tip': tip }, el('i', { style: `background:${gradient(name, s.dark())}` }), el('div', {}, el('span', { text: `${a} ${unit}` }), el('span', { text: `${b} ${unit} and more` }))); };
const seg = (label, list, get, set) => { const { el, btn } = s.ctx; const d = el('div', { class: 'cvt-seg', role: 'group', 'aria-label': label }, ...list.map(([k, n, tip]) => btn(n, tip, { 'aria-pressed': String(get() === k), onclick: () => { set(k); page(true); } }))); return d; };
function airPage() {
  const { el, btn, v, addLayer } = s.ctx, { H, study } = s, A = H.air, dark = s.dark(), at0 = (c) => 6 + (c - H.room) / 27 * 176;
  s.air = null; if (s.colour === 'pressure') { s.cut = true; s.back = false; } if (s.cut && H.cut && s.mesh && H.cells?.cut) cutCells(); else if (s.cut && H.cut) s.layer.push(addLayer(slice(v, study, { colour: s.colour, dark })));
  else { s.air = streams(v, study, { colour: s.colour, fan: s.fan, back: s.back, dark }); if (s.air) { s.layer.push(addLayer(s.air.object)); if (!s.run) s.air.clock = 0.37; } }
  const breathe = s.back ? 'intake' : s.cut ? 'cut' : 'fans';
  s.box.append(el('p', { class: 'cvm-say', text: A.say }),
    seg('Show', [['fans', 'From the fans'], ...(study.array(A.back).some((x) => x) ? [['intake', 'What it breathes', 'Traced back from the warmest fan\'s intake']] : []), ...(H.cut ? [['cut', 'Level cut', 'A flat slice through the middle, seen from above']] : [])], () => breathe, (k) => { s.back = k === 'intake'; s.cut = k === 'cut'; s.fan = null; if (!s.cut && s.colour === 'pressure') s.colour = 'temp'; }),
    seg('Colour', [['temp', 'Temperature'], ['speed', 'Speed'], ...(H.pressures ? [['pressure', 'Pressure', 'On the level cut']] : [])], () => s.colour, (k) => { s.colour = k; }), s.colour === 'temp' ? scale('temp', A.scale, '°C') : s.colour === 'speed' ? scale('speed', A.speeds, 'm/s') : scale('speed', H.pressures, 'Pa', 'Above the room’s own pressure'), s.colour === 'pressure' && H.fanwork?.sure ? el('small', { class: 'cvt-sure', text: H.fanwork.sure }) : '', s.cut && H.cells?.cut ? meshBox() : '',
    el('h4', { text: 'Air into each fan, and out again' }),
    el('div', {}, ...A.fans.map((f, i) => { const x = at0(f.c), y = at0(f.out); return btn('', `Show only this fan's air`, { class: 'cvt-line', label: f.n, 'aria-pressed': String(s.fan === i), onclick: () => { s.fan = s.fan === i ? null : i; s.cut = s.back = false; if (s.colour === 'pressure') s.colour = 'temp'; page(true); } }); })),
    s.fan !== null && H.fanwork?.fans[A.fans[s.fan].id] ? fanWork(A.fans[s.fan]) : '', ...(A.notes || []).map((t) => el('small', { text: t })), el('small', { text: `Room ${H.room} °C. In: simulated, averaged. Out: by hand, from the heat it picks up.` }));
  s.box.querySelectorAll('.cvt-line').forEach((b, i) => { const f = A.fans[i], x = at0(f.c), y = at0(f.out), tone = (c) => airC((c - A.scale[0]) / (A.scale[1] - A.scale[0]));
    b.append(el('span', {}, el('b', { text: f.n }), el('br'), el('small', { text: `${num(f.m3h, 1)} m³/h, ${num(f.speed, 1)} m/s`, 'data-tip': f.note })), svg('svg', { viewBox: '0 0 206 34' }, svg('line', { x1: at0(H.room), x2: at0(H.room), y1: 12, y2: 32, stroke: 'var(--cv-muted)', 'stroke-dasharray': '2 2' }), svg('line', { x1: x, x2: y, y1: 24, y2: 24, stroke: tone((f.c + f.out) / 2), 'stroke-width': 3, opacity: 0.55 }), svg('circle', { cx: x, cy: 24, r: 5, fill: tone(f.c) }), svg('circle', { cx: y, cy: 24, r: 5, fill: tone(f.out) }), svg('text', { x, y: 13, 'text-anchor': 'middle' }, `${num(f.c)}°`), svg('text', { x: y, y: 13, 'text-anchor': 'middle' }, `${f.out}°`))); });
  if (!s.cut) s.box.append(el('div', { class: 'cvt-set' }, btn('', 'Stop or start the air', { label: s.run ? 'Pause the air' : 'Move the air', onclick: (e) => { s.run = !s.run; e.currentTarget.innerHTML = s.run ? PAUSE : PLAY; } }), el('small', { text: `The dashes move with the solved air, slowed ${A.slow} times.` }))), s.box.lastChild.firstChild.innerHTML = s.run ? PAUSE : PLAY;
  s.box.append(...[H.shape_note].filter(Boolean).map((t) => el('small', { text: t })), about());
  s.ctx.pins([...(s.cut ? H.cut.labels || [] : []), ...A.fans.filter((f, i) => (s.back ? f.id === A.warmest : s.fan === null || s.fan === i)).map((f) => ({ at: f.at, on: f.on, down: f.down, t: tight(!roomy() ? `${num(f.m3h)} m³/h` : `${f.n}: ${num(f.m3h)} m³/h, ${num(f.c)} °C in`) }))]);
}

// ---- page 3: the cooling
function coolPage() {
  const { el, v, addLayer } = s.ctx, { H, study } = s, K = H.skin, js = H.joints.filter((j) => j.heat && j.cases), dark = s.dark();
  if (K) { if (s.by === 'h' || (s.mesh && H.cells)) skinCells(); else { s.skinG = skin(v, study, { by: s.by, dark }); s.layer.push(addLayer(s.skinG)); } s.box.append(el('p', { class: 'cvm-say', text: K.say }), seg('Colour', [['flux', 'Heat into the air'], ['temp', H.cells ? 'Temperature' : 'Surface temperature'], ...(H.cells ? [['h', 'Cooling, W/m²K', 'The cooling coefficient: heat given to the air for each degree the metal is above the air its fan breathes in']] : [])], () => s.by, (k) => { s.by = k; }), H.cells ? meshBox() : '', s.by === 'h' ? el('div', {}, scale('heat', [0, 60], 'W/m²K'), el('small', { text: 'Grey: the air there is hotter than the metal.' })) : s.by === 'flux' ? scale('heat', K.fluxes, 'W/m²', K.tip) : scale('heat', K.temps, '°C')); if (K.note) s.box.append(el('small', { text: K.note })); }
  if (H.resistance) s.box.append(chainBox());
  // watts taken away per degree above the room, at the heat of the airflow run. Where that heat was only assumed there is nothing to compare.
  const known = js.filter((j) => j.run_w && j.compare !== false && !('fixed' in j.heat)), rest = js.filter((j) => !known.includes(j)), top = Math.max(...known.map((j) => j.cases.best[0]));
  if (known.length) s.box.append(el('h4', { text: 'Watts the air takes per degree above the room' }), el('div', {}, ...known.map((j) => { const [lo, c, hi] = ['worst', 'likely', 'best'].map((k) => j.cases[k][0]), w = 84 / top;
    return el('div', { class: 'cvt-line' }, el('span', {}, el('b', { text: j.n }), el('br'), el('small', { text: `${R(j.run_w)} W warms it ${R(j.run_w / c)} °C` })), svg('svg', { viewBox: '0 0 206 20' }, svg('rect', { x: 0, y: 5, width: c * w, height: 10, rx: 2, fill: blue() }), svg('line', { x1: lo * w, x2: hi * w, y1: 10, y2: 10, stroke: 'var(--cv-ink)', 'stroke-width': 1.5 }), svg('text', { x: hi * w + 7, y: 14 }, `${num(c, 1)} W/°C`, svg('tspan', { class: 'dim' }, num(lo, 1) === num(hi, 1) ? '' : ` ${num(lo, 1)} to ${num(hi, 1)}`)))); })),
    rest.length ? el('small', { text: `Not compared: ${rest.map((j) => j.n.toLowerCase()).join('; ')}. Their heat in the run was assumed.` }) : '');
  if (H.help) { const h = H.help, j = H.joints.find((x) => x.id === h.joint), hi = Math.max(...h.rows.flatMap((x) => [x.min, x.hi || 0]).flat()), X = (m) => 2 + m / hi * 92;
    const draw = (kind) => h.rows.filter((x) => x.kind === kind).map((x) => { const many = Array.isArray(x.min), a = many ? x.min[0] : Math.min(h.base, x.min), b = many ? x.min[1] : Math.max(h.base, x.min); return el('div', { class: 'cvt-line', 'data-tip': x.how }, el('span', { text: x.n }), svg('svg', { viewBox: '0 0 206 22' }, svg('line', { x1: X(h.base), x2: X(h.base), y1: 0, y2: 22, stroke: 'var(--cv-muted)', 'stroke-dasharray': '2 2' }), svg('rect', { x: X(a), y: 6, width: Math.max(3, X(b) - X(a)), height: 10, rx: 2, fill: kind !== 'unknown' ? 'var(--cv-accent)' : 'var(--cv-muted)' }), x.lo ? svg('line', { x1: X(x.lo), x2: X(x.hi || hi), y1: 11, y2: 11, stroke: 'var(--cv-ink)', 'stroke-width': 1.5, opacity: 0.7 }) : null, svg('text', { x: Math.max(X(b), x.lo ? X(x.hi || hi) : 0) + 6, y: 15 }, many ? `${R(a)} to ${R(b)} min` : `${x.t || R(x.min)} min`, many ? null : svg('tspan', { class: 'dim' }, ` (${span(x.lo, x.hi ?? null)})`)))); });
    s.box.append(el('h4', { text: `What would help the ${j.n.toLowerCase()} hold ${h.load} ${H.load.unit} longer than ${R(h.base)} minutes (${span(h.lo, h.hi)})` }), el('div', {}, ...draw('change')), ...(h.rows.some((x) => x.kind === 'ask') ? [el('h4', { text: 'Or ask less of it' }), el('div', {}, ...draw('ask'))] : []), el('h4', { text: 'What we don\'t know yet' }), el('div', {}, ...draw('unknown')), el('small', { text: 'Estimated by hand, one change at a time. Hover a line for how.' })); }
  if (H.shape_note) s.box.append(el('small', { text: H.shape_note })); s.box.append(about());
  s.ctx.pins(K ? js.map((j) => { const p = K.pieces.filter((x) => x.joint === j.id), m = p.find((x) => x.kind === 'clamp'), sum = p.reduce((q, x) => q + x.w, 0); return m && sum >= 10 && (roomy() || j.id === H.help?.joint) ? { ...spot(j), t: tight(`${j.n}: about ${R(m.w / sum * 10) * 10} % through the clamp`) } : null; }).filter(Boolean) : []);
}

// ---- the solver's own faces (cells), fetched when asked for
function meshBox() { const { el } = s.ctx, C = s.H.cells; return el('div', {}, el('label', { class: 'cvm-check', 'data-tip': C.say || 'The faces of the cells the solver worked with, none left out' }, el('input', { type: 'checkbox', checked: s.mesh, onchange: (e) => { s.mesh = e.target.checked; page(true); } }), el('span', { text: `Show the solver's mesh${C.count ? ` (${num(C.count / 1e6, 1)} million cells in all)` : ''}` })), s.mesh && C.sure ? el('small', { class: 'cvt-sure', text: C.sure }) : ''); }
const wait = (n, of) => { s.loadSay ||= s.ctx.el('small'); s.loadSay.textContent = n < of ? `Fetching the solver's faces: ${n} of ${of}` : ''; if (n < of && !s.loadSay.parentNode) s.box.prepend(s.loadSay); if (n >= of) s.loadSay.remove(); };
async function skinCells() {
  const my = s.asked, { v, addLayer, beside } = s.ctx, T = v.THREE, C = s.H.cells, L = Object.entries(C.skins), G = new T.Group(), dark = s.dark(), by = s.by, K = s.H.skin; s.cellG = G; s.layer.push(addLayer(G)); let n = 0; wait(0, L.length);
  await Promise.all(L.map(async ([id, file]) => { let c; try { c = await beside(file); } catch (e) { if (s?.asked === my) { s.loadSay.textContent = `The solver's faces could not be loaded: ${e.message}`; } return; } if (!s || s.asked !== my) return; const h = valueOf(c, 'h'), t = valueOf(c, 'temp'), ref = C.href[id];
    const get = by === 'temp' ? (f) => { const x = t(f); return x === null ? null : (x - K.temps[0]) / (K.temps[1] - K.temps[0]); } : by === 'h' ? (f) => { const x = h(f); return x === null || x < -0.05 ? null : x / 60; } : (f) => { const x = h(f), y = t(f); return x === null || y === null || x < -0.05 ? null : Math.sqrt(Math.max(0, x * (y - ref) / K.fluxes[1])); };
    const m = cellMesh(v, c, { get, name: 'heat', dark, lines: s.mesh }); m.userData.id = id; m.userData.h = h; m.userData.t = t; G.add(m); wait(++n, L.length); v.redraw(); }));
}
async function cutCells() {
  const my = s.asked, { v, addLayer, beside } = s.ctx, H = s.H, A = H.air, k = s.colour, lim = k === 'speed' ? A.speeds : k === 'pressure' ? H.pressures : A.scale; wait(0, 1); const G = new v.THREE.Group(); s.cellG = G; s.layer.push(addLayer(G)); let c; try { c = await beside(H.cells.cut); } catch (e) { if (s?.asked === my) s.loadSay.textContent = `The solver's faces could not be loaded: ${e.message}`; return; } if (!s || s.asked !== my) return;
  const x = valueOf(c, k), air = valueOf(c, 'air'), m = cellMesh(v, c, { get: (f) => (!air(f) ? null : x(f) === null ? null : (x(f) - lim[0]) / (lim[1] - lim[0])), name: k === 'temp' ? 'temp' : 'speed', dark: s.dark(), lines: s.mesh, z: H.cut.z - 0.4 }); Object.assign(m.userData, { cut: true, air, t: valueOf(c, 'temp'), p: valueOf(c, 'pressure'), u: valueOf(c, 'speed') }); G.add(m); wait(1, 1); v.redraw();
}
const rayAt = (x, y) => { const { v } = s.ctx, r = v.canvas.getBoundingClientRect(), q = new v.THREE.Raycaster(); q.setFromCamera(new v.THREE.Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), v.camera); return q; };
const airSay = (t, u, p) => [t !== null && `air ${t.toFixed(0)} °C`, u !== null && `${u.toFixed(2)} m/s`, p !== null && p !== undefined && `${p.toFixed(1)} Pa`].filter(Boolean).join(' · ');
function cellAt(x, y) {
  const h = rayAt(x, y).intersectObjects(s.cellG.children, false).find((q) => s.ctx.v.clip.distanceToPoint(q.point) >= -1); if (!h) return ''; const u = h.object.userData, f = u.cell(h.faceIndex);
  if (u.cut) return u.air(f) ? airSay(u.t(f), u.u(f), u.p(f)) : `metal ${u.t(f)?.toFixed(0)} °C`; const c = u.h(f), t = u.t(f), p = s.H.skin.pieces.find((q) => q.id === u.id), j = s.H.joints.find((k) => k.id === p?.joint);
  return `${t.toFixed(0)} °C · ${c === null ? '' : c < -0.05 ? 'the air here is hotter than the metal' : `cooling ${c.toFixed(c < 10 ? 1 : 0)} W/m²K`}${j ? ` · ${j.n}` : ''}`;
}
function cutAt(x, y) {
  const C = s.H.cut, { v } = s.ctx, q = rayAt(x, y).ray, p = q.intersectPlane(new v.THREE.Plane(new v.THREE.Vector3(0, 0, 1), -C.z), new v.THREE.Vector3()); if (!p) return ''; const air = s.study.array(C.air), T = s.study.array(C.temp), U = s.study.array(C.speed), P = C.p && s.study.array(C.p), [ny, nx] = T.shape, i = R((p.x - C.x0) / C.step), j = R((p.y - C.y0) / C.step); if (i < 0 || j < 0 || i >= nx || j >= ny || !air[j * nx + i]) return ''; const k = j * nx + i; return airSay(T[k], U[k], P ? P[k] : null);
}
// where a fan works on its own curve, and how its pressure is used up on the way
function fanWork(f) {
  const { el } = s.ctx, W = s.H.fanwork.fans[f.id], w = 350, top = 1.12 * Math.max(...(W.curve || []).map((q) => q[1]), ...(W.path?.hi || [0]), W.at?.[1] || 0), line = (P, X, Y) => 'M' + P.map((q) => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join('L'), box = el('div', {}, el('h4', { text: `${f.n} fan: how its push is used` })), Y = (p) => 96 - clamp(p, 0, top) / top * 84, blue2 = blue();
  const ax = (label, max, X, u) => [svg('path', { d: 'M42 10V96H344', fill: 'none', stroke: 'var(--cv-line)' }), svg('text', { x: 38, y: 18, 'text-anchor': 'end' }, `${num(top)} Pa`), svg('text', { x: 38, y: 99, 'text-anchor': 'end' }, '0'), svg('text', { x: 344, y: 112, 'text-anchor': 'end' }, `${num(max)} ${u}`), svg('text', { x: 42, y: 112 }, label)];
  if (W.path) { const p = W.path, max = p.s.at(-1), X = (x) => 42 + x / max * 302, band = [...p.s.map((x, i) => [x, p.hi[i]]), ...p.s.map((x, i) => [x, p.lo[i]]).reverse()]; box.append(svg('svg', { class: 'cvt-chart', viewBox: `0 0 ${w} 118`, role: 'img', 'aria-label': 'Pressure along the way from the fan', style: 'cursor:default' }, ...ax('pressure, from the fan outwards', max, X, 'mm'), svg('path', { d: line(band, X, Y) + 'Z', fill: blue2, opacity: 0.18 }), svg('path', { d: line(p.s.map((x, i) => [x, p.p[i]]), X, Y), fill: 'none', stroke: blue2, 'stroke-width': 2.4 }))); }
  if (W.curve) { const max = Math.max(...W.curve.map((q) => q[0])), X = (x) => 42 + x / max * 302; box.append(svg('svg', { class: 'cvt-chart', viewBox: `0 0 ${w} 118`, role: 'img', 'aria-label': 'Where the fan works on its curve', style: 'cursor:default' }, ...ax('what the fan can do, and what the path takes', max, X, 'm³/h'), svg('path', { d: line(W.curve, X, Y), fill: 'none', stroke: 'var(--cv-ink)', 'stroke-width': 1.8 }), W.system ? svg('path', { d: line(W.system.filter((q) => q[0] <= max && q[1] <= top), X, Y), fill: 'none', stroke: 'var(--cv-muted)', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }) : null, W.at ? svg('circle', { cx: X(W.at[0]), cy: Y(W.at[1]), r: 5, fill: heat(0.85) }) : null, W.at ? svg('text', { class: 'strong', x: X(W.at[0]) + 4, y: Y(W.at[1]) + 30 }, `${num(W.at[0], 1)} m³/h at ${num(W.at[1], 1)} Pa`) : null)); }
  box.append(el('small', { text: [W.say, s.H.fanwork.say, s.H.fanwork.sure].filter(Boolean).join(' ') })); return box;
}
// what holds the heat back, step by step from the copper to the room
function chainBox() {
  const { el } = s.ctx, Q = s.H.resistance, L = s.H.joints.filter((j) => Q.joints[j.id]), box = el('div', {}, el('h4', { text: 'What holds the heat back, degrees for each watt' })), tone = { inside: 'var(--cv-muted)', contact: '#8877b8', fix: '#b8add6', air: '#c9b48a', out: blue() }, names = new Map();
  for (const j of L) { const r = Q.joints[j.id], sum = r.steps.reduce((a, x) => a + x.likely, 0); let x = 0; const bars = r.steps.map((q) => { names.set(q.of, q.n); const w = q.likely / sum * 200, g = svg('rect', { x, y: 3, width: Math.max(0.5, w - 1), height: 12, rx: 2, fill: tone[q.of] || 'var(--cv-muted)', ...(q.known === 'guess' ? { 'fill-opacity': 0.55 } : {}) }, svg('title', {}, `${q.n}: ${num(q.likely, 2)} °C/W${q.lo !== q.hi ? ` (${num(q.lo, 2)} to ${num(q.hi, 2)})` : ''}, ${q.known}`)); x += w; return g; }); const big = r.steps.reduce((a, q) => (q.likely > a.likely ? q : a));
    box.append(el('div', { class: 'cvt-line' }, el('span', {}, el('b', { text: j.n }), el('br'), el('small', { text: `${num(r.total[1], 1)} °C/W (${num(r.total[0], 1)} to ${num(r.total[2], 1)})` })), el('div', {}, svg('svg', { viewBox: '0 0 206 18' }, ...bars), el('small', { text: `mostly ${big.n.toLowerCase()}, ${R(100 * big.likely / sum)} %` })))); }
  box.append(el('div', { class: 'cvt-key' }, ...[...names].map(([k, n]) => el('span', {}, el('i', { style: `background:${tone[k] || 'var(--cv-muted)'}` }), n.toLowerCase()))), Q.say ? el('small', { text: Q.say }) : ''); return box;
}

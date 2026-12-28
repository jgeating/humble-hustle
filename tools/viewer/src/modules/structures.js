// Structures: the assembly bending under a load, and a chart of what the movement at the tool comes from. The study holds solved
// unit loads per body (MODULES.md, Structures); chain.js adds them up, bent.js draws them. Nothing here names a project.
import { chain, fraction, vec } from './chain.js';
import { bentModel } from './bent.js';
import { arrows, pageTabs, wave } from './loads.js';
import * as stress from './stress.js';
import * as stops from './stops.js';

const icon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3v10M2 6c5 0 8 1.5 11.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 4v4M11.8 6.4l1.7 1.8 1.7-1.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// the eye never stands alone on a second line: it keeps the last word with it
const withEye = (n) => { const i = n.lastIndexOf(' ') + 1, e = document.createElement('span'); e.style.whiteSpace = 'nowrap'; e.append(n.slice(i), eye()); return [n.slice(0, i), e]; };
const eye = () => { const s = document.createElement('span'); s.className = 'cvm-eye'; s.dataset.tip = 'The output encoder sees at least part of this: a motor’s gears, not its bearing'; s.innerHTML = '<svg viewBox="0 0 16 16" aria-label="seen by the output encoder" role="img"><path d="M1.5 8C3.5 4.8 5.6 3.5 8 3.5S12.5 4.8 14.5 8c-2 3.2-4.1 4.5-6.5 4.5S3.5 11.2 1.5 8Z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>'; return s; };
const NICE = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000];
const EST = [['stiff', 'Stiff'], ['likely', 'Likely'], ['soft', 'Soft']];
const HUE = { light: { sim: '#2a78d6', est: '#eb6834', rest: '#c3c9cb' }, dark: { sim: '#3987e5', est: '#d95926', rest: '#59646a' } };
const SUB = { stress, stops }; let s = null, page = 'moves';

export default {
  id: 'structures', name: 'Structures', icon, tip: 'How it bends under load, and which part is to blame',
  // the model's own stress results (FORMAT.md, Results) step aside: one answer on screen at a time
  css: `.cv-hasmod:has(.cvm-panel[data-id="structures"]:not([hidden])) :is(.cv-res, .cv-scale) { display: none !important; }
    .cvm-say b { font-weight: 700; } .cvm-cases { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; } .cv .cvm-cases button { padding: 8px 6px; font-size: 12px; font-weight: 450; white-space: normal; line-height: 1.15; }
    .cv .cvm-cases button[aria-pressed="true"] { background: color-mix(in srgb, var(--cv-accent) 16%, transparent); color: var(--cv-accent); border-color: transparent; font-weight: 600; }
    .cv-modsheet .cvm-cases { display: flex; overflow-x: auto; margin: 0 -14px; padding: 0 14px 4px; } .cv.cv-modsheet .cvm-cases button { white-space: nowrap; flex: none; padding: 8px 10px; } .cv-modsheet .cvm-sure { display: none; }
    .cvm-bars { display: grid; gap: 1px; margin: 0 -6px; } .cv .cvm-bar { display: grid; grid-template-columns: 1fr auto; gap: 3px 8px; width: 100%; text-align: left; background: none; border-color: transparent; padding: 5px 6px; white-space: normal; font-weight: 450; line-height: 1.2; align-items: center; }
    .cv .cvm-bar:hover, .cv .cvm-bar.hot { background: var(--cv-soft); } .cv .cvm-bar[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); font-weight: 600; } .cvm-bar.sub { padding-left: 18px !important; font-size: 12px !important; }
    .cvm-bar .t { grid-column: 1 / -1; position: relative; height: 9px; } .cvm-bar.sub .t { height: 7px; } .cvm-bar .t i { position: absolute; left: 0; top: 0; bottom: 0; min-width: 2px; border-radius: 0 4px 4px 0; background: var(--k); }
    .cvm-bar .t u { position: absolute; top: 50%; height: 1.5px; margin-top: -.75px; background: var(--cv-ink); } .cvm-bar .t u::before, .cvm-bar .t u::after { content: ''; position: absolute; top: -3px; height: 7.5px; width: 1.5px; background: var(--cv-ink); } .cvm-bar .t u::before { left: 0; } .cvm-bar .t u::after { right: 0; }
    .cvm-bar.off { opacity: .42; } .cvm-bar.off .t i { background: none; border: 1px dashed var(--k); box-sizing: border-box; } .cvm-bar .v small { color: var(--cv-muted); font-weight: 400; } .cvm-bar .n::before { content: attr(data-a); display: inline-block; width: 12px; color: var(--cv-muted); font-size: 10px; } .cvm-bar .n { padding-left: 12px; text-indent: -12px; } .cvm-bar .n > * { text-indent: 0; } .cvm-bar .n::before { text-indent: 0; } .cvm-bar.sub .n { padding-left: 0; text-indent: 0; } .cvm-bar.sub .n::before { width: 0; }
    .cvm-eye { display: inline-block; vertical-align: -2px; margin-left: 5px; color: var(--cv-muted); } .cvm-eye svg { width: 13px; height: 13px; display: block; }
    .cvm-legend { display: flex; flex-wrap: wrap; gap: 3px 12px; color: var(--cv-muted); font-size: 11.5px; } .cvm-legend i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 5px; background: var(--k); }
    .cvm-two { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; } .cvm-two .cv-seg button { padding: 6px 8px; font-size: 12px; font-weight: 450; }
    .cvm-one { background: var(--cv-soft); border-radius: 8px; padding: 9px 10px; display: grid; gap: 5px; font-size: 12.5px; } .cvm-one a { color: var(--cv-accent); font-weight: 600; } .cvm-one small { color: var(--cv-muted); }
    .cvm-sure { color: var(--cv-muted); font-size: 12px; margin-top: -5px !important; } .cvm-sure:empty { display: none; } .cvm-check small, .cvm-play small { color: var(--cv-muted); } .cvm-checks { display: grid; gap: 6px; } .cvm-play { font-size: 12.5px; } .cvm-pages { justify-self: start; } ${stress.css} ${stops.css} .cvt-next summary { cursor: pointer; font-weight: 600; font-size: 12.5px; } .cvt-next ol { margin: 6px 0 0; padding-left: 20px; display: grid; gap: 5px; font-size: 12.5px; }`,

  async open(ctx, study, state) {
    page = state.page === 'stops' && study.header.stops?.length ? 'stops' : study.header.skins?.length && state.page !== 'moves' ? 'stress' : 'moves'; if (page !== 'moves') { SUB[page].open(ctx, study, state); return; }
    const { v, el, btn, panel } = ctx, h = byPart(study.header), X = {}; for (const b of h.bars) if (b.X) X[b.id] = study.array(b.X);
    const C = chain(h, X), sets = new Map(), partBar = new Map(), used = new Set();
    for (const bar of h.bars) if (bar.bends?.length) sets.set(bar.id, { bar, chunks: bar.bends.map((bend) => ({ bend, parts: v.match(bend.parts).filter((k) => !used.has(k) && used.add(k)) })) });
    for (const b of h.bars) for (const k of v.match(b.parts)) (partBar.get(k) || partBar.set(k, []).get(k)).push(b);
    s = { ctx, h, C, sets, partBar, used, case: h.cases.find((c) => c.id === state.case) || h.cases[0], est: state.est || 'likely', off: new Set(state.off || []), play: !!state.play, bar: null, hot: null, open: new Set(state.open || []), run: state.still ? false : !matchMedia('(prefers-reduced-motion: reduce)').matches, real: !!state.real, t: 0, own: false, arrow: null, weigh: [] };
    s.bar = byId(state.bar); s.result = v.state.result; if (s.result >= 0) { v.setResult(-1); ctx.sync(); }
    ctx.quietly(() => { for (const it of v.items) it.on = used.has(it.k); v.ghost(['*'], 0.05); });
    s.bent = bentModel({ v, addLayer: ctx.addLayer, chain: C, study, sets });

    const seg = (list, tip, get, put) => el('div', { class: 'cv-seg', role: 'group', 'aria-label': tip }, ...list.map(([id, n]) => btn(n, null, { 'data-id': id, onclick: () => { put(id); again(); } })));
    const check = (n, small, on, set, tip) => el('label', { class: 'cvm-check', 'data-tip': tip }, el('input', { type: 'checkbox', checked: on, onchange: (e) => { set(e.target.checked); again(); } }), el('span', {}, n, ' ', el('small', { text: small })));
    const toggle = (part, n, tip) => check(n, 'estimated', !s.off.has(part), (on) => (on ? s.off.delete(part) : s.off.add(part)), tip);
    const has = (p) => h.bars.some((b) => b.part === p);
    if (h.skins?.length || h.stops?.length) panel.append(pageTabs(ctx, 'moves', h)); panel.append(s.say = el('p', { class: 'cvm-say', 'aria-live': 'polite' }), s.sure = el('p', { class: 'cvm-sure' }),
      el('div', { class: 'cvm-cases', role: 'group', 'aria-label': 'Load' }, ...h.cases.map((c) => btn(c.n, null, { 'data-c': c.id, onclick: () => pick(c) }))),
      s.head = el('h4', { class: 'cvm-head2' }),
      s.legend = el('div', { class: 'cvm-legend' }, el('span', {}, el('i', { class: 'sim' }), 'metal, simulated'), el('span', {}, el('i', { class: 'est' }), 'motors, estimated'), el('span', {}, eye(), ' encoder sees at least part of it')),
      s.bars = el('div', { class: 'cvm-bars' }), s.one = el('div', { class: 'cvm-one', hidden: true }),
      el('h4', { text: 'Count in' }), el('div', { class: 'cvm-checks' }, has('gear') && toggle('gear', 'Motor gears', 'The twist of the gears inside each motor'), has('bearing') && toggle('bearing', 'Motor bearings', 'The tilt of each motor’s output bearing'),
        h.joints.some((j) => j.play) && check('Free play', 'maker’s figure, not checked', s.play, (on) => { s.play = on; }, 'Slack in the gears: each joint can rattle this far with no load')),
      s.rattle = el('p', { class: 'cvm-play', hidden: true }),
      el('div', { class: 'cvm-two' }, el('span', { text: 'Motors are' }), s.estSeg = seg(EST, 'How stiff the motors are taken to be', () => s.est, (id) => { s.est = id; })),
      el('div', { class: 'cvm-two' }, s.go = btn('', null, { onclick: () => { s.run = !s.run; ctx.changed(); label(); } }), s.sizeSeg = el('div', { class: 'cv-seg', role: 'group', 'aria-label': 'How large the movement is drawn' }, btn('', null, { 'data-id': 'big', onclick: () => { s.real = false; again(); } }), btn('True size', null, { 'data-id': 'real', onclick: () => { s.real = true; again(); } }))));
    ctx.onTheme(() => { paint(); chart(); }); ctx.on('pose', () => { if (!s || s.posing) return; s.own = true; again(); });
    pose(state.pose); again(); frame();
    let last = -1; ctx.onFrame((dt) => {
      if (s.run) s.t += dt; const k = s.run ? wave(s.t) : 1, p = s.play ? (s.run ? Math.sin(s.t * 7) : 1) : 0; if (!s.run && last === s.key) return false; last = s.key;
      s.bent.scale(k * s.amp, p * s.amp); const m = vec.add(vec.add(s.tip, s.res.t, k * s.amp), s.rat, p * s.amp); s.arrow?.position.set(...m); return true;
    });
  },
  close() { stress.close(); stops.close(); if (s?.result >= 0) s.ctx.v.setResult(s.result); s = null; },
  state() {
    if (page !== 'moves') return SUB[page].state(); if (!s) return {}; const o = { case: s.case.id }; if (s.h.skins?.length || s.h.stops?.length) o.page = 'moves'; if (s.est !== 'likely') o.est = s.est; if (s.off.size) o.off = [...s.off]; if (s.play) o.play = 1; if (s.bar) o.bar = s.bar.id || s.bar.kind; if (s.open.size) o.open = [...s.open]; if (!s.run) o.still = 1; if (s.real) o.real = 1; if (s.own) o.pose = Object.fromEntries(s.ctx.v.joints.map((j) => [j.body, j.q])); return o;
  },
  readout(x, y) { if (page !== 'moves') return SUB[page].readout?.(x, y) || ''; const h = s?.bent.face(x, y); if (!h) return ''; const d = s.bent.moved(h); const n = s.bar && (s.bar.id ? s.h.bars.find((b) => b.id === s.bar.id) : s.h.kinds.find((k) => k.id === s.bar.kind)).n; return `Moves ${mm(d)} mm here${n ? `, from the ${low(n).replace(/^the /, '')} alone` : ''} · ${h.g.bar.n}`; },
  tap(ref, e) { if (page !== 'moves') return SUB[page].tap(ref, e); if (!s) return false; const x = e && s.bent.hit(e.x, e.y); if (!x) { if (s.bar) choose(null); return true; }
    // a motor is one part and several bars: its largest
    const bs = (s.partBar.get(x.k) || [x.bar]).filter(counted), b = bs.sort((a, c) => (s.res.share[c.id] || 0) - (s.res.share[a.id] || 0))[0] || x.bar; choose(s.bar?.id === b.id ? null : b, x.k); return true; },
  hint() { return page !== 'moves' ? SUB[page].hint() : s ? 'Click a part for its share' : ''; },
};

// one row a part: each piece of metal by itself, each motor with its gears and its bearing inside it
function byPart(h) {
  const kinds = [], bars = h.bars.map((b) => { const id = b.joint === undefined ? `part-${b.id}` : `motor-${b.joint}`, n = b.joint === undefined ? b.n : h.joints[b.joint].n.replace(/( motor)?$/i, ' motor'); if (!kinds.some((k) => k.id === id)) kinds.push({ id, n }); return { ...b, kind: id }; }); return { ...h, bars, kinds };
}
// a choice is a bar of the study, or a whole kind of them: { kind }
const byId = (id) => (id ? s.h.bars.find((b) => b.id === id) || (s.h.kinds.some((k) => k.id === id) ? { kind: id } : null) : null);
const counted = (b) => !s.off.has(b.part), of = (c) => (b) => (c.id ? b.id === c.id : b.kind === c.kind) && (c.id || counted(b));
const mm = (x) => (x >= 9.95 ? x.toFixed(1) : x >= 0.0995 ? x.toFixed(2) : x >= 0.00095 ? x.toFixed(3) : x > 1e-9 ? 'under 0.001' : '0'), num = (x) => (s.case.read === 'turn' ? `${mm(x * 180 / Math.PI)}°` : `${mm(x)} mm`);
const low = (n) => (/^[A-Z][a-z]/.test(n) ? n[0].toLowerCase() + n.slice(1) : n);

function pose(own) { const { v } = s.ctx; s.own = false; const q = own || s.case.pose || {}, all = Object.fromEntries(v.joints.map((j) => [j.body, q[j.body] ?? j.home])); s.posing = true; v.setPose(all); s.posing = false; if (own) s.own = true; }
function pick(c) { s.case = c; s.t = 0; pose(); again(); frame(); }
function frame() { const { v } = s.ctx; if (s.case.look) v.lookFrom ? v.lookFrom(s.case.look, [0, 0, 1]) : null; v.fit([...s.used]); }
// the case in the pose on screen
const now = () => ({ ...s.case, pose: Object.fromEntries(s.ctx.v.joints.map((j) => [j.body, j.q])) });

function again() {
  if (!s) return; const { C, h } = s, c = now(), on = s.bar || s.hot ? of(s.hot || s.bar) : counted;
  const best = s.res = C.solve(c, { on: counted, est: s.est }); s.lo = C.solve(c, { on: counted, est: 'stiff' }); s.hi = C.solve(c, { on: counted, est: 'soft' }); s.tip = best.O[h.bodies.length - 1];
  const shown = on === counted ? best : C.solve(c, { on, est: s.est }), pl = s.play && on === counted ? C.play(c, best.dir) : null; s.pl = C.play(c, best.dir);
  s.rat = (pl?.joints || []).reduce((t, j) => vec.add(t, vec.cross(j.r, vec.add(s.tip, j.o, -1))), [0, 0, 0]);
  // one factor for a load, so that switching something off is seen as less movement; a single bar gets its own
  const full = C.solve(c, { est: s.est }), size = vec.norm(on === counted ? full.t : shown.t) + (pl ? pl.half : 0), turn = c.read === 'turn' ? vec.norm(on === counted ? full.r : shown.r) * 200 : 0, want = 0.1 * s.ctx.v.cam.R * 2 / Math.max(size, turn, 1e-6);
  s.big = NICE.filter((x) => x <= want).pop() || 1; s.amp = s.real ? 1 : s.big; s.res = best; s.shown = shown; const res = { ...best, t: shown.t, r: shown.r }; s.bent.set(res, on, pl); s.res = res; s.key = {};
  s.total = best.total; arrows(c, s); paint(); chart(); label(); s.ctx.changed();
}

// Each part's colour says how much of the movement it makes; hue says simulated metal or estimated motor.
function paint() {
  const { v } = s.ctx, T = v.THREE, H = HUE[s.ctx.theme()], share = s.res.share, sum = (bs) => bs.reduce((a, b) => a + Math.max(0, share[b.id] || 0), 0), mine = s.hot || s.bar, lit = mine && of(mine), rest = new T.Color(H.rest);
  const about = new Map([...s.sets.values()].map(({ bar }) => { const ks = s.bent.groups.find((g) => g.bar === bar)?.runs.map((r) => r.k) || [], all = new Set(ks.flatMap((k) => s.partBar.get(k) || [])); all.add(bar); return [bar.id, [...all].filter(counted)]; }));
  const top = Math.max(...[...about.values()].map(sum), 1e-12);
  s.bent.color((bar) => {
    const bs = about.get(bar.id), est = bs.filter((b) => b.known !== 'simulated'), hue = sum(est) > sum(bs) / 2 ? H.est : H.sim;
    if (lit) { const m = [...(s.h.bars.filter((b) => lit(b) && about.get(bar.id).concat(bar).includes(b)))]; return { color: m.length ? (m[0].known !== 'simulated' ? H.est : H.sim) : H.rest }; }
    return { color: '#' + rest.clone().lerp(new T.Color(hue), Math.min(1, 0.06 + 0.94 * Math.sqrt(sum(bs) / top))).getHexString() };
  });
  for (const [c, k] of [['sim', H.sim], ['est', H.est]]) s.legend.querySelector('.' + c).style.setProperty('--k', k);
}

function chart() {
  const { el } = s.ctx, { h, res, lo, hi } = s, H = HUE[s.ctx.theme()], all = h.bars.filter((b) => res.share[b.id] !== undefined), sum = (r, bs) => bs.reduce((a, b) => a + (r.share[b.id] || 0), 0), total = s.total, focus = document.activeElement?.dataset?.bar;
  // one bar a part (owner, 2026-12-28): each piece of metal by itself, each motor with its gears and bearing inside it
  const kinds = h.kinds.map((k) => { const bs = all.filter((b) => b.kind === k.id); const c = bs.some(counted) ? bs.filter(counted) : bs; return { ...k, bs, x: sum(res, c), lo: sum(lo, c), hi: sum(hi, c), on: bs.some(counted) }; }).filter((k) => k.bs.length).sort((a, b) => b.x - a.x);
  const max = Math.max(...kinds.map((k) => Math.max(k.x, k.hi)), 1e-12), pct = (x) => `${Math.max(0, 100 * x / max)}%`;
  const row = (x, sel, name, sub) => {
    const est = x.known !== 'simulated', a = Math.min(x.lo, x.hi), b = Math.max(x.lo, x.hi), on = s.bar && (sel.id ? s.bar.id === sel.id : !s.bar.id && s.bar.kind === sel.kind), id = sel.id || sel.kind, part = x.on ? x.x > 0 && x.x < 0.01 * total ? (x.x < 0.0005 * total ? 'under 0.1 %' : `${Math.min(0.9, 100 * x.x / total).toFixed(1)} %`) : `${Math.round(100 * x.x / total)} %` : 'left out';
    const d = el('button', { class: `cvm-bar${sub ? ' sub' : ''}${x.on ? '' : ' off'}`, type: 'button', 'aria-pressed': String(!!on), 'data-bar': id, 'data-tip': est && x.on ? `${num(a)} to ${num(b)} from stiff to soft motors` : '',
      onclick: () => { if (!sub) { s.open.has(id) ? s.open.delete(id) : s.open.add(id); } choose(on ? null : sel); }, onpointerenter: (e) => { if (e.pointerType === 'mouse') hot(sel); }, onpointerleave: () => hot(null) },
    el('span', { class: 'n', 'data-a': sub || x.bs?.length < 2 ? '' : s.open.has(id) ? '▾' : '▸' }, ...(x.seen ? withEye(name) : [name])), el('span', { class: 'v' }, num(x.x), ' ', el('small', { text: part })), el('span', { class: 't' }, el('i', { style: `width:${pct(x.x)}` }), est && x.on && b - a > max * 0.02 && el('u', { style: `left:${pct(a)};width:calc(${pct(b)} - ${pct(a)})` })));
    d.style.setProperty('--k', est ? H.est : H.sim); return d;
  };
  s.head.textContent = s.case.read === 'turn' ? 'Where the turn comes from' : 'Where the movement comes from'; s.bars.textContent = '';
  // parts that hardly count wait in one last row; one that is picked always shows
  const small = kinds.filter((k) => k.x < 0.01 * total && k.on), few = small.length > 3 && !s.all ? small.filter((k) => !(s.bar && (s.bar.kind === k.id || k.bs.some((b) => b.id === s.bar.id)))) : [], more = new Set(few);
  for (const k of kinds.filter((x) => !more.has(x))) {
    s.bars.append(row({ ...k, known: k.bs[0].known, seen: k.bs.some((b) => b.seen) }, k.bs.length === 1 ? { id: k.bs[0].id, kind: k.id } : { kind: k.id }, k.n));
    if (s.open.has(k.id) && k.bs.length > 1) for (const b of k.bs.slice().sort((p, q) => res.share[q.id] - res.share[p.id])) if (Math.abs(res.share[b.id]) > total * 0.0005) s.bars.append(row({ x: res.share[b.id], lo: lo.share[b.id], hi: hi.share[b.id], on: counted(b), known: b.known, seen: b.seen }, { id: b.id, kind: b.kind }, b.n, true));
  }
  if (few.length) s.bars.append(el('button', { class: 'cvm-bar cvm-small', type: 'button', onclick: () => { s.all = true; chart(); } }, el('span', { class: 'n', 'data-a': '▸' }, `${few.length} more parts, each under 1 %`), el('span', { class: 'v' }, num(few.reduce((a, k) => a + k.x, 0)))));
  if (s.all && small.length > 3) s.bars.append(el('button', { class: 'cvm-bar cvm-small', type: 'button', onclick: () => { s.all = false; chart(); } }, el('span', { class: 'n', 'data-a': '▾' }, 'Hide the parts under 1 %'), el('span', { class: 'v' })));
  if (focus) s.bars.querySelector(`[data-bar="${focus}"]`)?.focus();
  // the one sentence
  const c = s.case, live = all.filter(counted), first = live.slice().sort((a, b) => res.share[b.id] - res.share[a.id])[0], big = first && res.share[first.id] / total, out = [s.off.has('gear') && 'gears', s.off.has('bearing') && 'bearings'].filter(Boolean);
  s.say.textContent = ''; const say = s.own ? `In this pose, ${low(c.own || c.say)}` : c.say;
  s.say.append(`${say} `, el('b', { text: num(total) }), first ? `; ${fraction(big)} of that is the ${low(first.n)}.` : '.', out.length ? ` Motor ${out.join(' and ')} left out.` : '');
  s.tot = [s.lo.total, s.hi.total]; const [a, b] = [Math.min(...s.tot), Math.max(...s.tot)];
  const seen = live.filter((q) => q.seen).reduce((t, q) => t + res.share[q.id], 0) / total;
  s.sure.textContent = b - a > total * 0.01 ? `Between ${num(a).replace(/ mm|°/, '')} and ${num(b)}, depending on how stiff the motors really are.` : '';
  s.legend.lastChild.lastChild.textContent = ` encoder sees part of it (the motors’ gears): ${Math.round(100 * seen)} % in all`;
  s.rattle.hidden = !s.play; s.rattle.textContent = ''; if (s.play) { const p = h.joints.find((j) => j.play).play; s.rattle.append('On top, unloaded: the tool can rattle ', el('b', { text: `± ${num(s.pl.half)}` }), ` if every joint is at the end of its ${Math.round(p.deg * 60)} arcmin of play. Not part of the bars.`); }
  one();
  for (const x of s.ctx.panel.querySelectorAll('[data-c]')) x.setAttribute('aria-pressed', String(x.dataset.c === c.id && !s.own)); for (const x of s.estSeg.children) x.setAttribute('aria-pressed', String(x.dataset.id === s.est));
  for (const x of s.sizeSeg.children) x.setAttribute('aria-pressed', String((x.dataset.id === 'real') === s.real)); s.sizeSeg.firstChild.textContent = `${s.big} × larger`; s.sizeSeg.firstChild.hidden = s.big <= 1;
}

// the chosen bar in words, and its own stress result if there is one
function one() {
  const { el } = s.ctx, b = s.bar?.id && s.h.bars.find((x) => x.id === s.bar.id); s.one.hidden = !b; s.one.textContent = ''; if (!b) return;
  const x = s.res.share[b.id], a = Math.min(s.lo.share[b.id], s.hi.share[b.id]), z = Math.max(s.lo.share[b.id], s.hi.share[b.id]), r = (s.h.stress || []).filter((q) => q.bar === b.id);
  s.one.append(el('div', {}, el('b', { text: b.n }), `: ${num(x)}`, b.known === 'simulated' ? ', simulated' : `, estimated (${num(a).replace(/ mm|°/, '')} to ${num(z)})`), el('small', { text: b.seen ? 'The motor’s output encoder can see this, so the controller could correct it.' : 'The motor’s output encoder cannot see this.' }));
  if (b.joint !== undefined) return;
  if (s.h.skins?.length) { const q = s.h.skins.filter((x) => x.bar === b.id); s.one.append(q.length ? el('small', { text: 'Its stress: ' }) : el('small', { text: 'Its stress is not solved.' }), ...q.map((x) => s.ctx.btn(x.label || x.n, 'See the stress on this part', { 'data-stress': x.n, onclick: () => s.ctx.again({ page: 'stress', part: x.n, case: s.case.id }) }))); return; }
  if (!r.length) s.one.append(el('small', { text: 'No stress result for this part.' }));
  for (const q of r) {
    const mark = { holds: 'Holds', marginal: 'Just holds', fails: 'Fails' }[q.status];
    s.one.append(el('small', {}, el('b', { text: `Stress, ${q.n}: ` }), [mark && mark + '.', q.say, q.shape && `Solved on ${q.shape}.`].filter(Boolean).join(' ')));
    if (q.file) s.one.append(el('a', { href: `${location.pathname}?src=${encodeURIComponent(q.file)}&ui=full`, target: '_blank', rel: 'noopener', text: 'See the stress on the part' }));
  }
}
function choose(b, k) { s.bar = b; s.hot = null; if (b?.id && !s.open.has(b.kind) && k !== undefined) s.open.add(b.kind); s.t = 0; again(); if (b?.id) s.bars.querySelector(`[data-bar="${b.id}"]`)?.scrollIntoView({ block: 'nearest' }); }
// pointing at a bar lights its parts; the movement stays until it is clicked
function hot(b) { if (!s) return; s.hot = b; paint(); }

function label() {
  if (!s) return; const { h } = s, f = (s.case.read === 'turn' ? vec.norm(s.shown.r) : vec.norm(s.shown.t)) < 1e-9 ? 'nothing to draw' : s.amp === 1 ? 'true size' : `drawn ${s.amp} × larger`, b = s.bar, n = b && (b.id ? h.bars.find((x) => x.id === b.id).n : h.kinds.find((k) => k.id === b.kind).n), x = s.case.read === 'turn' ? vec.norm(s.shown.r) : vec.norm(s.shown.t);
  s.ctx.pins([{ on: h.bodies.at(-1).n, at: h.tip.o, t: `${b ? `${n} alone: ` : ''}${num(x)}, ${f}` }]); s.go.textContent = s.run ? 'Pause' : 'Play'; s.key = {};
}

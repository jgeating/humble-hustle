// Structures: the assembly bending under a load, and a chart of what the movement at the tool comes from. The study holds solved
// unit loads per body (MODULES.md, Structures); chain.js adds them up, bent.js draws them. Nothing here names a project.
import { chain, fraction, vec } from './chain.js';
import { bentModel } from './bent.js';
import { arrows, pageTabs, wave, low, byPart } from './loads.js';
import { BY, columns, css as cssB } from './breakdown.js';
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
    .cvm-bar.off { opacity: .42; } .cvm-bar.rigid .n, .cvm-bar.rigid .v { color: var(--cv-muted); } .cvm-bar.off .t i { background: none; border: 1px dashed var(--k); box-sizing: border-box; } .cvm-bar .v small { color: var(--cv-muted); font-weight: 400; } .cvm-bar .n::before { content: attr(data-a); display: inline-block; width: 12px; color: var(--cv-muted); font-size: 10px; } .cvm-bar .n { padding-left: 12px; text-indent: -12px; } .cvm-bar .n > * { text-indent: 0; } .cvm-bar .n::before { text-indent: 0; } .cvm-bar.sub .n { padding-left: 0; text-indent: 0; } .cvm-bar.sub .n::before { width: 0; }
    .cvm-eye { display: inline-block; vertical-align: -2px; margin-left: 5px; color: var(--cv-muted); } .cvm-eye svg { width: 13px; height: 13px; display: block; }
    .cvm-legend { display: flex; flex-wrap: wrap; gap: 3px 12px; color: var(--cv-muted); font-size: 11.5px; } .cvm-legend i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 5px; background: var(--k); }
    .cvm-two { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; } .cvm-two .cv-seg button { padding: 6px 8px; font-size: 12px; font-weight: 450; }
    .cvm-one { background: var(--cv-soft); border-radius: 8px; padding: 9px 10px; display: grid; gap: 5px; font-size: 12.5px; } .cvm-one a { color: var(--cv-accent); font-weight: 600; } .cvm-one small { color: var(--cv-muted); }
    .cvm-sure { color: var(--cv-muted); font-size: 12px; margin-top: -5px !important; } .cvm-sure:empty { display: none; } .cvm-check small, .cvm-play small { color: var(--cv-muted); } .cvm-checks { display: grid; gap: 6px; } .cvm-play { font-size: 12.5px; } .cvm-pages { justify-self: start; } ${cssB} ${stress.css} ${stops.css} .cvt-next summary { cursor: pointer; font-weight: 600; font-size: 12.5px; } .cvt-next ol { margin: 6px 0 0; padding-left: 20px; display: grid; gap: 5px; font-size: 12.5px; }`,

  async open(ctx, study, state) {
    page = state.page === 'stops' && study.header.stops?.length ? 'stops' : study.header.skins?.length && state.page !== 'moves' ? 'stress' : 'moves'; if (page !== 'moves') { SUB[page].open(ctx, study, state); return; }
    const { v, el, btn, panel } = ctx, h = byPart(study.header), X = {}; for (const b of h.bars) if (b.X) X[b.id] = study.array(b.X);
    const C = chain(h, X), sets = new Map(), partBar = new Map(), used = new Set();
    for (const bar of h.bars) if (bar.bends?.length) sets.set(bar.id, { bar, chunks: bar.bends.map((bend) => ({ bend, parts: v.match(bend.parts).filter((k) => !used.has(k) && used.add(k)) })) });
    for (const b of h.bars) for (const k of v.match(b.parts)) (partBar.get(k) || partBar.set(k, []).get(k)).push(b);
    s = { ctx, h, C, sets, partBar, used, case: h.cases.find((c) => c.id === state.case) || h.cases[0], est: state.est || 'likely', off: new Set(state.off || []), play: !!state.play, bar: null, hot: null, open: new Set(state.open || []), what: new Map(Object.entries(state.what || {})), run: state.still ? false : !matchMedia('(prefers-reduced-motion: reduce)').matches, real: !!state.real, t: 0, own: false, arrow: null, weigh: [] };
    s.bar = byId(state.bar); s.result = v.state.result; if (s.result >= 0) { v.setResult(-1); ctx.sync(); }
    ctx.quietly(() => { for (const it of v.items) it.on = used.has(it.k); v.ghost(['*'], 0.05); });
    s.bent = bentModel({ v, addLayer: ctx.addLayer, chain: C, study, sets });

    const seg = (list, tip, get, put) => el('div', { class: 'cv-seg', role: 'group', 'aria-label': tip }, ...list.map(([id, n]) => btn(n, null, { 'data-id': id, onclick: () => { put(id); again(); } })));
    const check = (n, small, on, set, tip) => el('label', { class: 'cvm-check', 'data-tip': tip }, el('input', { type: 'checkbox', checked: on, onchange: (e) => hold(e, '.cvm-checks', () => { set(e.target.checked); again(); }) }), el('span', {}, n, ' ', el('small', { text: small })));
    const toggle = (part, n, tip) => check(n, 'estimated', !s.off.has(part), (on) => (on ? s.off.delete(part) : s.off.add(part)), tip);
    const has = (p) => h.bars.some((b) => b.part === p);
    if (h.skins?.length || h.stops?.length) panel.append(pageTabs(ctx, 'moves', h)); panel.append(s.say = el('p', { class: 'cvm-say', 'aria-live': 'polite' }), s.sure = el('p', { class: 'cvm-sure' }),
      h.cases.length > 8 ? (s.menu = el('select', { class: 'cvt-load', 'aria-label': 'Load', onchange: (e) => pick(h.cases.find((c) => c.id === e.target.value)) }, ...h.cases.map((c) => el('option', { value: c.id, text: c.n })))) : el('div', { class: 'cvm-cases', role: 'group', 'aria-label': 'Load' }, ...h.cases.map((c) => btn(c.n, null, { 'data-c': c.id, onclick: () => pick(c) }))),
      s.head = el('h4', { class: 'cvm-head2' }),
      s.legend = el('div', { class: 'cvm-legend' }, el('span', {}, el('i', { class: 'ours' }), h.sections ? 'we make' : 'metal'), el('span', {}, el('i', { class: 'bought' }), h.sections ? 'bought' : 'motors’ gears and bearings'), el('span', {}, el('i', { class: 'bought cvb-est' }), 'striped: estimated'), el('span', {}, eye(), ' encoder sees at least part of it')),
      s.cols = el('div', { class: 'cvb' }), s.what1 = el('div', { class: 'cvb-now', hidden: true }), s.one = el('div', { class: 'cvm-one', hidden: true }), s.bars = el('div', { class: 'cvm-bars' }),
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
    if (page !== 'moves') return SUB[page].state(); if (!s) return {}; const o = { case: s.case.id }; if (s.h.skins?.length || s.h.stops?.length) o.page = 'moves'; if (s.est !== 'likely') o.est = s.est; if (s.off.size) o.off = [...s.off]; if (s.play) o.play = 1; if (s.bar) o.bar = s.bar.id || s.bar.kind || `section:${s.bar.section}`; if (s.what.size) o.what = Object.fromEntries(s.what); if (s.open.size) o.open = [...s.open]; if (!s.run) o.still = 1; if (s.real) o.real = 1; if (s.own) o.pose = Object.fromEntries(s.ctx.v.joints.map((j) => [j.body, j.q])); return o;
  },
  readout(x, y) { if (page !== 'moves') return SUB[page].readout?.(x, y) || ''; const h = s?.bent.face(x, y); if (!h) return ''; const d = s.bent.moved(h); const n = alone() && nameOf(s.bar); return `Moves ${mm(d)} mm here${n ? `, from the ${low(n).replace(/^the /, '')} alone` : ''} · ${h.g.bar.n}`; },
  tap(ref, e) { if (page !== 'moves') return SUB[page].tap(ref, e); if (!s) return false; const x = e && s.bent.hit(e.x, e.y); if (!x) { if (s.bar) choose(null); return true; }
    // a motor is one part and several bars: its largest
    const bs = (s.partBar.get(x.k) || [x.bar]).filter(counted), b = bs.sort((a, c) => (s.res.share[c.id] || 0) - (s.res.share[a.id] || 0))[0] || x.bar; choose(s.bar?.id === b.id ? null : b, x.k); return true; },
  hint() { return page !== 'moves' ? SUB[page].hint() : s ? 'Click a part for its share' : ''; },
};

// one row a part: each piece of metal by itself, each motor with its gears and its bearing inside it
// a choice is a bar of the study, or a whole kind of them: { kind }
const byId = (id) => (id ? s.h.bars.find((b) => b.id === id) || (s.h.kinds.some((k) => k.id === id) ? { kind: id } : (s.h.sections || []).some((c) => `section:${c.id}` === id) ? { section: id.slice(8) } : null) : null);
const nameOf = (b) => (b.id ? s.h.bars.find((x) => x.id === b.id) : b.section ? s.h.sections.find((c) => c.id === b.section) : s.h.kinds.find((k) => k.id === b.kind)).n;
// a part picked is shown by itself; once something is asked of it (what if it were rigid?), the whole thing shows the answer
const alone = () => (asking() ? null : s.bar);
const counted = (b) => (s.off.has(b.part) ? 0 : s.what.get(b.id) ?? 1), is = (c) => (b) => (c.id ? b.id === c.id : c.section ? b.section === c.section : b.kind === c.kind), of = (c) => (b) => (is(c)(b) ? (c.id ? 1 : counted(b)) : 0);
// how much of the movement is this bar's: nothing once it is made rigid; what is left out keeps its amount, shown faded
const left = (b) => s.off.has(b.part), amount = (r, b) => (s.what.get(b.id) === 0 && !left(b) ? 0 : r.share[b.id] || 0);
// is anything asked of a part that counts? What is left out answers nothing
const asking = () => s.what.size > 0 && s.h.bars.some((b) => s.what.has(b.id) && !left(b));
const mm = (x) => (x >= 9.95 ? x.toFixed(1) : x >= 0.0995 ? x.toFixed(2) : x >= 0.00095 ? x.toFixed(3) : x > 1e-9 ? 'under 0.001' : '0'), num = (x) => (s.case.read === 'turn' ? `${mm(x * 180 / Math.PI)}°` : `${mm(x)} mm`);

function pose(own) { const { v } = s.ctx; s.own = false; const q = own || s.case.pose || {}, all = Object.fromEntries(v.joints.map((j) => [j.body, q[j.body] ?? j.home])); s.posing = true; v.setPose(all); s.posing = false; if (own) s.own = true; }
function pick(c) { s.case = c; s.t = 0; pose(); again(); frame(); }
function frame() { const { v } = s.ctx; if (s.case.look) v.lookFrom ? v.lookFrom(s.case.look, [0, 0, 1]) : null; v.fit([...s.used]); }
// the case in the pose on screen
const now = () => ({ ...s.case, pose: Object.fromEntries(s.ctx.v.joints.map((j) => [j.body, j.q])) });

function again() {
  if (!s) return; const { C, h } = s, c = now(), on = alone() ? of(alone()) : counted;
  const best = s.res = C.solve(c, { on: counted, est: s.est }); s.lo = C.solve(c, { on: counted, est: 'stiff' }); s.hi = C.solve(c, { on: counted, est: 'soft' }); s.tip = best.O[h.bodies.length - 1];
  const shown = on === counted ? best : C.solve(c, { on, est: s.est }), pl = s.play && on === counted ? C.play(c, best.dir) : null; s.pl = C.play(c, best.dir);
  s.rat = (pl?.joints || []).reduce((t, j) => vec.add(t, vec.cross(j.r, vec.add(s.tip, j.o, -1))), [0, 0, 0]);
  // one factor for a load, so that switching something off is seen as less movement; a single bar gets its own
  const full = C.solve(c, { est: s.est }), size = vec.norm(on === counted ? full.t : shown.t) + (pl ? pl.half : 0), turn = c.read === 'turn' ? vec.norm(on === counted ? full.r : shown.r) * 200 : 0, want = 0.1 * s.ctx.v.cam.R * 2 / Math.max(size, turn, 1e-6);
  s.big = NICE.filter((x) => x <= want).pop() || 1; s.amp = s.real ? 1 : s.big; s.res = best; s.shown = shown; const res = { ...best, t: shown.t, r: shown.r }; s.bent.set(res, on, pl); s.res = res; s.key = {};
  s.total = best.total; s.plain = asking() ? C.solve(c, { on: (b) => !left(b), est: s.est }) : best; s.plainHi = asking() ? C.solve(c, { on: (b) => !left(b), est: 'soft' }) : s.hi; s.asked = s.plain.total; arrows(c, s); paint(); chart(); label(); s.ctx.changed();
}

// Each part's colour says how much of the movement it makes; hue says bought or ours.
function paint() {
  const { v } = s.ctx, T = v.THREE, H = { ...HUE[s.ctx.theme()], ...BY[s.ctx.theme()] }, share = s.res.share, sum = (bs) => bs.reduce((a, b) => a + Math.max(0, amount(s.res, b)), 0), mine = s.hot || alone(), lit = mine && is(mine), rest = new T.Color(H.rest);
  const about = new Map([...s.sets.values()].map(({ bar }) => { const ks = s.bent.groups.find((g) => g.bar === bar)?.runs.map((r) => r.k) || [], all = new Set(ks.flatMap((k) => s.partBar.get(k) || [])); all.add(bar); return [bar.id, [...all].filter((b) => !left(b))]; }));
  const top = Math.max(...[...about.values()].map((bs) => bs.reduce((a, b) => a + Math.max(0, s.plain.share[b.id] || 0), 0)), 1e-12);          // the scale of the parts as they are: a what-if fades its own part and leaves the others
  s.bent.color((bar) => {
    const bs = about.get(bar.id), hue = sum(bs.filter((b) => b.by === 'bought')) > sum(bs) / 2 ? H.bought : H.ours;
    if (lit) { const m = [...(s.h.bars.filter((b) => lit(b) && about.get(bar.id).concat(bar).includes(b)))]; return { color: m.length ? H[m[0].by] : H.rest }; }
    return { color: '#' + rest.clone().lerp(new T.Color(hue), Math.min(1, 0.06 + 0.94 * Math.sqrt(sum(bs) / top))).getHexString() };
  });
  for (const c of ['ours', 'bought']) for (const e of s.legend.querySelectorAll('.' + c)) e.style.setProperty('--k', H[c]);
}

function chart() {
  const { el } = s.ctx, { h, res, lo, hi } = s, H = BY[s.ctx.theme()], all = h.bars.filter((b) => res.share[b.id] !== undefined), sum = (r, bs) => bs.reduce((a, b) => a + amount(r, b), 0), total = s.total, focus = document.activeElement?.dataset?.bar;
  // one bar a part (owner, 2026-12-28): each piece of metal by itself, each motor with its gears and bearing inside it
  const kinds = h.kinds.map((k) => { const bs = all.filter((b) => b.kind === k.id); const c = bs.every(left) ? bs : bs.filter((b) => !left(b)); return { ...k, bs, x: sum(res, c), lo: sum(lo, c), hi: sum(hi, c), est: sum(res, c.filter((b) => b.known !== 'simulated')), by: bs[0].by, on: bs.some(counted), was: c.reduce((a, b) => a + (s.plain.share[b.id] || 0), 0), wasHi: c.reduce((a, b) => a + (s.plainHi.share[b.id] || 0), 0) }; }).filter((k) => k.bs.length).sort((a, b) => b.was - a.was), most = kinds.slice().sort((a, b) => b.x - a.x);          // while something is asked the rows keep the order of the parts as they are: nothing moves under the pointer
  const max = Math.max(...kinds.map((k) => Math.max(k.was, k.wasHi)), 1e-12), pct = (x) => `${Math.max(0, Math.min(100, 100 * x / max))}%`;
  const row = (x, sel, name, sub) => {
    const est = x.est > 0.02 * x.x, a = Math.min(x.lo, x.hi), b = Math.max(x.lo, x.hi), on = s.bar && (sel.id ? s.bar.id === sel.id : !s.bar.id && s.bar.kind === sel.kind), id = sel.id || sel.kind, part = x.on ? x.x > 0 && x.x < 0.01 * total ? (x.x < 0.0005 * total ? 'under 0.1 %' : `${Math.min(0.9, 100 * x.x / total).toFixed(1)} %`) : `${Math.round(100 * x.x / total)} %` : x.out ? 'left out' : 'rigid';
    const d = el('button', { class: `cvm-bar${sub ? ' sub' : ''}${x.on ? '' : x.out ? ' off' : ' rigid'}`, type: 'button', 'aria-pressed': String(!!on), 'data-bar': id, 'data-tip': est && x.on ? `${num(a)} to ${num(b)} from stiff to soft motors` : '',
      onclick: (e) => { if (!sub) { s.open.has(id) ? s.open.delete(id) : s.open.add(id); } hold(e, `[data-bar="${id}"]`, () => choose(on ? null : sel)); if (!on) s.one.scrollIntoView({ block: 'nearest' }); }, onpointerenter: (e) => { if (e.pointerType === 'mouse' && !(s.at && s.at[0] === e.clientX && s.at[1] === e.clientY)) hot(sel); }, onpointerleave: () => hot(null) },
    el('span', { class: 'n', 'data-a': sub || x.bs?.length < 2 ? '' : s.open.has(id) ? '▾' : '▸' }, ...(x.seen ? withEye(name) : [name])), el('span', { class: 'v' }, num(x.x), ' ', el('small', { text: part })), el('span', { class: 't' }, x.x - (x.est || 0) > 0 && el('i', { style: `width:${pct(x.x - (x.est || 0))}` }), x.est > 0 && el('i', { class: 'cvb-est', style: `left:${pct(x.x - x.est)};width:${pct(x.est)}` }), est && x.on && b - a > max * 0.02 && el('u', { style: `left:${pct(a)};width:calc(${pct(b)} - ${pct(a)})` })));
    d.style.setProperty('--k', H[x.by]); return d;
  };
  s.cols.replaceChildren(h.sections ? columns(s.ctx, { sections: h.sections, fmt: num, short: (x) => num(x).replace(/ mm|°/, ''), full: Math.max(...h.sections.map((q) => h.bars.filter((b) => b.section === q.id && !left(b)).reduce((a, b) => a + Math.max(0, s.plain.share[b.id] || 0), 0)), 1e-12), picked: s.bar?.section, onpick: (id) => choose(id && { section: id }), items: kinds.filter((k) => k.on).flatMap((k) => { const g = new Map(); for (const b of k.bs.filter(counted)) g.set(b.section, (g.get(b.section) || 0) + res.share[b.id]); return [...g].map(([section, x]) => ({ section, x, n: k.n, by: k.by, est: k.est > k.x / 2 })); }) }) : '');
  s.head.textContent = s.case.read === 'turn' ? `Where the turn comes from${h.sections ? ', degrees' : ''}` : `Where the movement comes from${h.sections ? ', mm' : ''}`; s.bars.textContent = '';
  // parts that hardly count wait in one last row; one that is picked always shows
  const small = kinds.filter((k) => k.was < 0.01 * s.asked && !k.bs.every(left)), few = small.length > 3 && !s.all ? small.filter((k) => !(s.bar && (s.bar.kind === k.id || k.bs.some((b) => b.id === s.bar.id)))) : [], more = new Set(few);
  for (const k of kinds.filter((x) => !more.has(x))) {
    s.bars.append(row({ ...k, out: k.bs.every(left), seen: k.bs.some((b) => b.seen && counted(b)) }, k.bs.length === 1 ? { id: k.bs[0].id, kind: k.id } : { kind: k.id }, k.n));
    if (s.open.has(k.id) && k.bs.length > 1) for (const b of k.bs.slice().sort((p, q) => s.plain.share[q.id] - s.plain.share[p.id])) if (Math.abs(s.plain.share[b.id]) > s.asked * 0.0005 || s.bar?.id === b.id) s.bars.append(row({ x: amount(res, b), lo: amount(lo, b), hi: amount(hi, b), est: b.known !== 'simulated' ? amount(res, b) : 0, by: b.by, out: left(b), on: !!counted(b), seen: b.seen && counted(b) }, { id: b.id, kind: b.kind }, b.n, true));
  }
  if (few.length) s.bars.append(el('button', { class: 'cvm-bar cvm-small', type: 'button', onclick: () => { s.all = true; chart(); } }, el('span', { class: 'n', 'data-a': '▸' }, `${few.length} more parts, each under 1 %`), el('span', { class: 'v' }, num(few.reduce((a, k) => a + k.x, 0)))));
  if (s.all && small.length > 3) s.bars.append(el('button', { class: 'cvm-bar cvm-small', type: 'button', onclick: () => { s.all = false; chart(); } }, el('span', { class: 'n', 'data-a': '▾' }, 'Hide the parts under 1 %'), el('span', { class: 'v' })));
  if (focus) s.bars.querySelector(`[data-bar="${focus}"]`)?.focus();
  // the one sentence
  const c = s.case, live = all.filter(counted), first = most.find((k) => k.on), own = most.find((k) => k.on && k.by === 'ours'), big = first && first.x / total, out = [s.off.has('gear') && 'gears', s.off.has('bearing') && 'bearings'].filter(Boolean);
  s.say.textContent = ''; const say = s.own ? `In this pose, ${low(c.own || c.say)}` : c.say;
  s.say.append(`${say} `, el('b', { text: num(total) }), first ? `; ${fraction(big)} of that is the ${low(first.n)}.${h.sections && first.by === 'bought' && own ? ` Of what we make, the ${low(own.n)} moves it most: ${num(own.x)}.` : ''}` : '.', out.length ? ` Motor ${out.join(' and ')} left out.` : '');
  s.tot = [s.lo.total, s.hi.total]; const [a, b] = [Math.min(...s.tot), Math.max(...s.tot)];
  const seen = live.filter((q) => q.seen).reduce((t, q) => t + res.share[q.id], 0) / total;
  s.sure.textContent = b - a > total * 0.01 ? `Between ${num(a).replace(/ mm|°/, '')} and ${num(b)}, depending on how stiff the motors really are.` : '';
  s.legend.lastChild.lastChild.textContent = ` encoder sees the motors’ gears: ${Math.round(100 * seen)} %`;
  s.rattle.hidden = !s.play; s.rattle.textContent = ''; if (s.play) { const p = h.joints.find((j) => j.play).play; s.rattle.append('On top, unloaded: the tool can rattle ', el('b', { text: `± ${num(s.pl.half)}` }), ` if every joint is at the end of its ${Math.round(p.deg * 60)} arcmin of play. Not part of the bars.`); }
  one(); if (s.menu) s.menu.value = c.id;
  for (const x of s.ctx.panel.querySelectorAll('[data-c]')) x.setAttribute('aria-pressed', String(x.dataset.c === c.id && !s.own)); for (const x of s.estSeg.children) x.setAttribute('aria-pressed', String(x.dataset.id === s.est));
  for (const x of s.sizeSeg.children) x.setAttribute('aria-pressed', String((x.dataset.id === 'real') === s.real)); s.sizeSeg.firstChild.textContent = `${s.big} × larger`; s.sizeSeg.firstChild.hidden = s.big <= 1;
}

// the chosen bar in words, and its own stress result if there is one
function one() {
  const { el, btn } = s.ctx, b = s.bar?.id && s.h.bars.find((x) => x.id === s.bar.id); s.one.hidden = !s.bar; s.one.textContent = '';
  // the answer; inside the card its place is kept from the start, so that nothing below the buttons grows out of sight
  const some = asking(); s.what1.hidden = !some && !s.bar; s.what1.classList.toggle('none', !some); s.what1.replaceChildren(...(some ? [el('span', {}, `${asked()}: `, el('b', { text: `${num(s.asked)} → ${num(s.total)}` })), btn('Undo all', 'Back to the parts as they are', { 'data-what': 'reset', onclick: (e) => hold(e, s.bar ? '.cvm-one' : '.cvb-cols', () => { s.what.clear(); again(); }) })] : [el('span', { text: 'Pick one and everything is solved again, with the same load.' })]));
  if (!s.bar) s.cols.after(s.what1);
  if (!s.bar) { s.bars.before(s.one); return; } const at = s.bar.section ? null : s.bars.querySelector(`[data-bar="${s.bar.id || s.bar.kind}"]`); if (at) at.after(s.one); else s.bars.before(s.one);          // right under the row it is about
  // what if this were stiffer? The whole chain is solved again, so the answer is not a subtraction. Everything else keeps the same load.
  const mine = s.h.bars.filter(is(s.bar)).filter((x) => !left(x)); if (!mine.length) { s.one.append(el('div', {}, el('b', { text: nameOf(s.bar) }), ': left out'), some ? s.what1 : ''); return; }
  const k = new Set(mine.map((x) => s.what.get(x.id) ?? 1)), ask = el('div', { class: 'cvb-if' }, el('span', { text: 'What if it were' }), el('div', { class: 'cv-seg', role: 'group', 'aria-label': 'What if' }, ...[[1, 'As it is'], [0.5, 'Twice as stiff'], [0, 'Rigid']].map(([f, n]) => btn(n, null, { 'data-what': f, 'aria-pressed': String(k.size === 1 && k.has(f)), onclick: (e) => hold(e, `.cvm-one [data-what="${f}"]`, () => { for (const x of mine) f === 1 ? s.what.delete(x.id) : s.what.set(x.id, f); again(); }) }))));
  if (!b) { const x = mine.filter(counted).reduce((a, q) => a + (s.res.share[q.id] || 0), 0); s.one.append(el('div', {}, el('b', { text: nameOf(s.bar) }), `: ${num(x)}`), ask, s.what1); return; }
  const x = amount(s.res, b), a = Math.min(amount(s.lo, b), amount(s.hi, b)), z = Math.max(amount(s.lo, b), amount(s.hi, b)), r = (s.h.stress || []).filter((q) => q.bar === b.id);
  s.one.append(el('div', {}, el('b', { text: b.n }), `: ${num(x)}`, !x ? '' : b.known === 'simulated' ? ', simulated' : num(a) === num(z) ? ', estimated' : `, estimated (${num(a).replace(/ mm|°/, '')} to ${num(z)})`), el('small', { text: b.seen ? 'The motor’s output encoder can see this, so the controller could correct it.' : 'The motor’s output encoder cannot see this.' }), ask, s.what1);
  if (b.joint !== undefined) return;
  if (s.h.skins?.length) { const q = s.h.skins.filter((x) => x.bar === b.id); s.one.append(q.length ? el('small', { text: 'Its stress: ' }) : el('small', { text: 'Its stress is not solved.' }), ...q.map((x) => s.ctx.btn(x.label || x.n, 'See the stress on this part', { 'data-stress': x.n, onclick: () => s.ctx.again({ page: 'stress', part: x.n, case: s.case.id }) }))); return; }
  for (const q of r) {
    const mark = { holds: 'Holds', marginal: 'Just holds', fails: 'Fails' }[q.status];
    s.one.append(el('small', {}, el('b', { text: `Stress, ${q.n}: ` }), [mark && mark + '.', q.say, q.shape && `Solved on ${q.shape}.`].filter(Boolean).join(' ')));
    if (q.file) s.one.append(el('a', { href: `${location.pathname}?src=${encodeURIComponent(q.file)}&ui=full`, target: '_blank', rel: 'noopener', text: 'See the stress on the part' }));
  }
}
function choose(b, k) { s.bar = b; s.hot = null; if (b?.id && !s.open.has(b.kind) && k !== undefined) s.open.add(b.kind); s.t = 0; again(); if (b && k !== undefined) { s.bars.querySelector(`[data-bar="${b.id || b.kind}"]`)?.scrollIntoView({ block: 'nearest' }); s.one.scrollIntoView({ block: 'nearest' }); } }
// Do something, and leave what was clicked where it is on the screen: the words above it may grow or shrink. A row that ends up under a
// pointer that has not moved does not light up (s.at).
function hold(e, sel, run) {
  const panel = s.ctx.panel, at = panel.querySelector(sel), y = at?.getBoundingClientRect().top; s.at = [e.clientX, e.clientY]; run(); const now = panel.querySelector(sel); let p = now?.parentElement;
  while (p && !(p.scrollHeight > p.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement; if (p && y !== undefined) p.scrollTop += now.getBoundingClientRect().top - y;
}
// what was asked, in words: the parts by name while there are one or two
function asked() {
  const L = s.h.kinds.flatMap((k) => { const bs = s.h.bars.filter((b) => b.kind === k.id && !left(b)), f = new Set(bs.map((b) => s.what.get(b.id) ?? 1)); return f.size === 1 ? [{ n: low(k.n), f: [...f][0] }] : bs.map((b) => ({ n: low(b.n), f: s.what.get(b.id) ?? 1 })); }).filter((k) => k.f !== 1), f = new Set(L.map((k) => k.f)), how = f.size > 1 ? 'stiffer' : f.has(0) ? 'rigid' : 'twice as stiff';
  return L.length > 2 ? `${L.length} parts made ${how}` : `${L.map((k) => `the ${k.n}`).join(' and ').replace(/^./, (c) => c.toUpperCase())} made ${how}`;
}
// pointing at a bar lights its parts; the movement stays until it is clicked
function hot(b) { if (!s) return; s.hot = b; paint(); }

function label() {
  if (!s) return; const { h } = s, f = (s.case.read === 'turn' ? vec.norm(s.shown.r) : vec.norm(s.shown.t)) < 1e-9 ? 'nothing to draw' : s.amp === 1 ? 'true size' : `drawn ${s.amp} × larger`, b = alone(), n = b && nameOf(b), x = s.case.read === 'turn' ? vec.norm(s.shown.r) : vec.norm(s.shown.t);
  s.ctx.pins([{ on: h.bodies.at(-1).n, at: h.tip.o, t: b && s.h.bars.filter(is(b)).every(left) ? `${n}: left out` : `${b ? `${n} alone: ` : ''}${num(x)}, ${f}` }]); s.go.textContent = s.run ? 'Pause' : 'Play'; s.key = {};
}

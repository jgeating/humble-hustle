// Making: every part to be made, one by one, beside its fabrication plan and turned the way it sits in the machine. The plans are a small
// JSON list a project keeps (MODULES.md, "Making"); a brief shows this under its own words with `"with": "making"`. Nothing here names a part.
import { vec } from './chain.js';

let s = null;
const STATUS = { 'not ready': 'Not ready', ready: 'Ready to make', made: 'Made' };
export const css = `.cvf-list { display: grid; gap: 1px; margin: 0 -6px; } .cv .cvf-row { display: grid; grid-template-columns: 1fr auto; gap: 0 8px; text-align: left; white-space: normal; background: none; border-color: transparent; padding: 6px 7px; font-weight: 450; line-height: 1.25; } .cv .cvf-row:hover { background: var(--cv-soft); } .cvf-row small { grid-column: 1 / -1; color: var(--cv-muted); }
  .cvf-tag { font-size: 11.5px; font-weight: 600; color: #8a5a00; } .cvf-tag.is-ready, .cvf-tag.is-made { color: var(--cv-accent); } .cvf-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; } .cvf-facts { display: grid; grid-template-columns: auto 1fr; gap: 3px 12px; margin: 0; font-size: 12.5px; } .cvf-facts dt { color: var(--cv-muted); } .cvf-facts dd { margin: 0; }
  .cvf-ops { margin: 0; padding-left: 20px; display: grid; gap: 6px; font-size: 12.5px; } .cvf-ops small { display: block; color: var(--cv-muted); } .cvf-stop { border-left: 4px solid #d98e3f; padding: 5px 9px; background: var(--cv-soft); border-radius: 0 8px 8px 0; font-size: 12.5px; } .cvf ul { margin: 0; padding-left: 18px; font-size: 12.5px; display: grid; gap: 4px; }`;

// the same part made more than once is one row: same name, same plan. Which way up may differ, and with it the order of its three sizes, as
// each sits another way in the machine: the first one stands for all of them, in its own direction. Sizes may differ by rounding.
const sizes = (t) => (String(t || '').match(/[\d.]+/g) || []).map(Number).sort((a, b) => a - b);
const near = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 0.15);
export function group(L) {
  const out = [];
  for (const x of L) {
    const { parts, qty = 1, ...rest } = x, key = JSON.stringify({ ...rest, finished: undefined }, (k, y) => (k === 'up' ? undefined : y)), z = sizes(x.finished), p = [].concat(parts);
    const g = out.find((o) => o.key === key && near(o.z, z)); if (g) { g.x.parts.push(...p); g.x.qty += qty; } else out.push({ key, z, x: { ...rest, parts: [...p], qty } });
  }
  return out.map((o) => o.x);
}
export function open(ctx, plans, state = {}) {
  const { v, el, panel } = ctx; if (!document.getElementById('cvm-making-page')) { const e = document.createElement('style'); e.id = 'cvm-making-page'; e.textContent = css; document.head.append(e); }
  s = { ctx, L: group(plans).filter((x) => v.match(x.parts).length), all: new Set(), pick: null, step: 0, was: v.items.map((it) => it.on), box: el('div', { class: 'cvm-brief cvf' }) }; for (const x of s.L) for (const k of (x.ks = v.match(x.parts))) s.all.add(k); panel.append(s.box);
  s.pick = s.L.find((x) => x.parts[0] === state.part) || null; s.step = s.pick ? Math.min(state.step || 0, Math.max(0, (s.pick.setups || []).length - 1)) : 0; look(); draw(); if (s.pick) turn(); else v.fit();
}
export function close() { s = null; }
export const state = () => (s?.pick ? { part: s.pick.parts[0], ...(s.step ? { step: s.step } : {}) } : {});
export const hint = (ref) => { if (!s || s.pick) return ''; const x = ref && s.L.find((q) => q.ks.includes(ref.k)); return x ? `${x.n} · click for its plan` : 'Bought, or no plan recorded'; };
export function tap(ref) { if (!s) return false; if (s.pick) return true; const x = ref && s.L.find((q) => q.ks.includes(ref.k)); if (x) choose(x); else if (ref) s.ctx.say(`${s.ctx.v.items[ref.k].p.n}: bought, or no plan recorded`); return true; }

function choose(x) { s.pick = x; s.step = 0; look(); draw(); if (x) turn(); else { s.ctx.v.lookFrom([0.6, -1, 0.5], [0, 0, 1]); s.ctx.v.fit(); } let e = s.box; while (e && e !== s.ctx.view) { e.scrollTop = 0; e = e.parentElement; } s.ctx.changed(); }
// one of the part and nothing else; or the whole machine with what is bought turned to glass
function look() { const { v } = s.ctx, x = s.pick; s.ctx.quietly(() => { v.items.forEach((it, k) => { it.on = x ? x.ks.includes(k) && v.items[k].p.g === v.items[x.ks[0]].p.g : s.was[k]; }); v.unghost(); if (!x) v.ghost(['*'], 0.08, [...s.all]); }); }
// as it sits in the machine: the setup's own "up" is up on the screen
function turn() { const { v } = s.ctx, x = s.pick, up = x.setups?.[s.step]?.up || [0, 0, 1], u = vec.unit(up), a = vec.unit(vec.cross(u, Math.abs(u[2]) > 0.8 ? [1, 0.35, 0] : [0, 0, 1])), b = vec.cross(u, a); v.lookFrom(vec.add(vec.add(u.map((q) => 0.75 * q), a), b, 0.45), u); v.fit(x.ks.filter((k) => v.items[k].on)); }
function draw() {
  const { el, btn } = s.ctx, x = s.pick, tag = (q) => el('span', { class: `cvf-tag is-${(q.status || 'unknown').replace(/\s+/g, '-')}`, text: STATUS[q.status] || q.status || 'Not recorded' }), none = 'not recorded';
  if (!x) {
    const n = (k) => s.L.filter((q) => q.status === k).length, twice = (q) => s.L.filter((o) => o.n === q.n).length > 1, rows = s.L.map((q) => { const b = btn('', 'See this part and its plan', { class: 'cvf-row', label: `${q.n}: its plan`, 'data-plan': q.n, onclick: () => choose(q) }); b.append(el('b', { text: q.n + (twice(q) ? `, ${(s.ctx.v.items[q.ks[0]].p.k || q.parts[0].split('/').slice(-2)[0]).toLowerCase()}` : '') + (q.qty > 1 ? ` × ${q.qty}` : '') }), tag(q), el('small', { text: [q.material || `material ${none}`, q.process || `process ${none}`].join(' · ') })); return b; });
    s.box.replaceChildren(el('h4', { text: `Parts to make: ${s.L.length} kinds, ${n('ready')} ready, ${n('made')} made` }), el('div', { class: 'cvf-list' }, ...rows)); return;
  }
  const S = x.setups || [], q = S[s.step], facts = [['Material', x.material], ['Stock', x.stock], ['Finished size', x.finished], ['Process', x.process], ['How many', String(x.qty)]];
  s.box.replaceChildren(el('div', { class: 'cvf-head' }, btn('‹ All parts', 'Back to the whole machine', { class: 'cvf-back', onclick: () => choose(null) }), el('b', { text: x.n }), tag(x)), ...(x.stops ? [el('div', { class: 'cvf-stop' }, el('b', { text: 'Waits for: ' }), x.stops)] : []), el('dl', { class: 'cvf-facts' }, ...facts.flatMap(([a, b]) => [el('dt', { text: a }), el('dd', { text: b || none })])),
    ...(S.length ? [el('div', { class: 'cvm-chips', role: 'group', 'aria-label': 'Setup' }, ...S.map((k, i) => btn(k.n.split(':')[0], k.n, { 'data-step': i, 'aria-pressed': String(i === s.step), onclick: () => { s.step = i; draw(); turn(); s.ctx.changed(); } }))), el('b', { text: q.n }), el('small', { style: 'color:var(--cv-muted)', text: `${q.up ? 'Shown as it sits in the machine. ' : 'Which way up is not recorded. '}Held by: ${q.hold || none}.` }), ...(q.say ? [el('p', { style: 'margin:0', text: q.say })] : []),
      q.ops?.length ? el('ol', { class: 'cvf-ops' }, ...q.ops.map((o) => el('li', {}, o.n, el('small', { text: [o.tool && `Tool: ${o.tool}`, o.say, o.tol && `Tolerance: ${o.tol}`, o.min && `${o.min} min`].filter(Boolean).join(' · ') })))) : el('small', { text: `Cuts ${none}.` })] : [el('small', { text: `Setups ${none}.` })]),
    ...(x.risks?.length ? [el('h4', { text: 'Watch out for' }), el('ul', {}, ...x.risks.map((t) => el('li', { text: t })))] : []), ...(x.missing?.length ? [el('h4', { text: 'Not recorded' }), el('ul', {}, ...x.missing.map((t) => el('li', { text: t })))] : []), el('small', { style: 'color:var(--cv-muted)', text: [x.source && `From ${x.source}`, x.known].filter(Boolean).join('. ') }));
}

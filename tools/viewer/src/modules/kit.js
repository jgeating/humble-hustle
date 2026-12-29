// Small things several modes use: a legend of lines, a row of numbers that change, a bar that fills, choosing one of a few.
import { fmt, strip, LINES } from '../strip.js';
export const icon = (d) => `<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const kitCSS = `
.cvm-body { grid-template-columns: minmax(0, 1fr); } .cvk-bar input { width: 100%; min-width: 0; } .cvm-body > * { min-width: 0; }
.cvm-panel .cv-strip { height: 74px; } .cvk-card { display: grid; gap: 4px; } .cvk-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; } .cvk-head b { font-weight: 600; } .cvk-head span { color: var(--cv-muted); font-size: 12px; }
.cvk-leg { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px 10px; font-size: 12px; } .cvk-leg button, .cv .cvk-leg button { display: flex; align-items: center; gap: 5px; border: 0; background: none; padding: 2px 3px; text-align: left; font: inherit; font-weight: 450; height: auto; } .cv .cvk-leg button:hover { background: var(--cv-soft); } .cvk-leg i { width: 9px; height: 9px; border-radius: 2px; flex: none; } .cvk-leg b { margin-left: auto; font-weight: 620; }
.cvk-bar { display: grid; grid-template-columns: 108px minmax(0, 1fr) 66px; align-items: center; gap: 8px; font-size: 12.5px; line-height: 1.2; } .cv .cvk-bar span { white-space: normal; overflow-wrap: anywhere; } .cv button.cvk-bar { white-space: normal; width: 100%; } .cvk-bar > i { height: 9px; border-radius: 5px; background: var(--cv-soft); overflow: hidden; position: relative; } .cvk-bar > i > i { position: absolute; inset: 0 auto 0 0; border-radius: 5px; } .cvk-bar b { text-align: right; font-weight: 620; white-space: nowrap; }
.cvk-big { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; } .cvk-big div { background: var(--cv-soft); border-radius: 8px; padding: 6px 9px; } .cvk-big small { display: block; color: var(--cv-muted); font-size: 11.5px; } .cvk-big b { font-size: 18px; font-weight: 650; } .cvk-big span { color: var(--cv-muted); font-size: 12px; }
.cvk-ramp { height: 8px; border-radius: 4px; } .cvk-rampx { display: flex; justify-content: space-between; color: var(--cv-muted); font-size: 11.5px; }
`;
export function kit(ctx) {
  const { el, btn, stage } = ctx, live = [], pieces = []; if (!document.getElementById('cvm-kit')) { const s = document.createElement('style'); s.id = 'cvm-kit'; s.textContent = kitCSS; document.head.append(s); }
  const val = (id) => stage.record?.value(id, stage.clock.t);
  return {
    val, live, fmt, tick() { for (const f of live) f(); }, stop() { for (const s of pieces) s.remove(); }, seg: (opts, get, set, label) => { const box = el('div', { class: 'cvm-chips', role: 'group', 'aria-label': label }), draw = () => box.replaceChildren(...opts.map(([id, n, tip]) => btn(n, tip || null, { 'aria-pressed': String(get() === id), onclick: () => { set(id); draw(); } }))); draw(); return box; },
    // one chart of the same number for several parts, with what each is now; a click on a name brings it forward
    chart(title, ids, o = {}) {
      const F = stage.records, L = ids.map((id, i) => ({ id, c: LINES[i], n: F.channel(id).short || F.channel(id).n, limit: F.channel(id).limit })), u = F.channel(ids[0]).u; let pick = null; const s = strip({ el, clock: stage.clock, record: () => stage.record, lines: () => L.map((l) => ({ ...l, faint: pick && l.id !== pick, w: l.id === pick ? 2.2 : 1.5 })), u, height: o.height, zero: o.zero, label: title }); pieces.push(s);
      const nums = L.map(() => el('b')), leg = el('div', { class: 'cvk-leg' }, ...L.map((l, i) => btn('', null, { onclick: () => { pick = pick === l.id ? null : l.id; s.fresh(); } }))); [...leg.children].forEach((b, i) => { b.append(el('i', { style: `background:${L[i].c}` }), L[i].n, nums[i]); });
      live.push(() => nums.forEach((b, i) => { b.textContent = fmt(val(L[i].id), o.d); })); return el('div', { class: 'cvk-card' }, el('div', { class: 'cvk-head' }, el('b', { text: title }), el('span', { text: u + (F.channel(ids[0]).known === 'estimated' ? ', estimated' : '') })), s.el, leg);
    },
    bars(rows) { const E = rows.map((r) => { const f = el('i'), b = el('b'), d = el('div', { class: 'cvk-bar', 'data-tip': r.tip || null }, el('span', { text: r.n }), el('i', {}, f), b); live.push(() => { const [x, t, c] = r.get(); f.style.width = `${Math.min(100, Math.max(0, 100 * x))}%`; f.style.background = c || 'var(--cv-accent)'; b.textContent = t; }); return d; }); return el('div', { style: 'display:grid;gap:5px' }, ...E); },
    big(cells) { return el('div', { class: 'cvk-big' }, ...cells.map(([n, get, u]) => { const b = el('b'); live.push(() => { b.textContent = get(); }); return el('div', {}, el('small', { text: n }), b, el('span', { text: u ? ' ' + u : '' })); })); },
    ramp(cols, lo, hi) { return el('div', {}, el('div', { class: 'cvk-ramp', style: `background:linear-gradient(90deg,${cols.join(',')})` }), el('div', { class: 'cvk-rampx' }, el('span', { text: lo }), el('span', { text: hi }))); },
  };
}


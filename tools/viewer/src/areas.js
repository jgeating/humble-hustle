// Areas: small portions of a design to look at by themselves (a shoulder, a wrist, the electronics). Named in the index
// (`areas`), or else one for each moving body of the model. The rest is out of the way: not drawn, or faint if you ask.
// A mode can have its own area (MODULES.md, "Areas"); the reader's choice comes back when it closes.
const plain = (n) => /^[A-Z][^_]*$/.test(n);          // a name a person would say, not a CAD id

// the areas a model has: [{ id, n, ks }], parts by pattern and by moving body
export function areasOf(v, list) {
  if (!v.model) return [];
  const byBody = (ns) => { const s = new Set(ns); return v.items.filter((it) => it.body && s.has(it.body.n)).map((it) => it.k); };
  if (list?.length) return list.map((a) => ({ id: a.id || a.n, n: a.n, from: a.from, ks: [...new Set([...(a.parts ? v.match(a.parts) : []), ...(a.bodies ? byBody(a.bodies) : [])])] })).filter((a) => a.ks.length);
  const bs = v.bodies.map((b) => b.n); if (bs.length < 3 || bs.length > 14 || !bs.every(plain)) return [];
  return bs.map((n) => ({ id: n, n, ks: byBody([n]) })).filter((a) => a.ks.length);
}

// o: { v, el, btn, source(): { areas, whole }, modeArea(): id of the open mode's own area or null, onChange }
export function mountAreas({ v, el, btn, source, modeArea, onChange }) {
  let list = [], mine = null, over, faint = false, last = null;              // mine: the reader's; over: picked while a mode with its own area is open
  const pick = el('select', { class: 'cv-area', 'aria-label': 'Which part of the design', 'data-tip': 'Look at one part of the design by itself', onchange: () => { choose(pick.value || null); pick.blur(); } });
  const rest = btn('Rest', 'Show the rest faintly', { class: 'cv-arearest', 'aria-pressed': 'false', onclick: () => { faint = !faint; apply(); onChange(); } });
  const box = el('span', { class: 'cv-areas', hidden: true }, pick, rest);
  const wanted = () => (over !== undefined ? over : modeArea() ?? mine), at = () => list.find((a) => a.id === wanted()) || null;
  function apply() {
    const a = at(); v.focus(a?.ks || null, faint); pick.value = a?.id || ''; pick.classList.toggle('on', !!a); rest.style.visibility = a ? '' : 'hidden';          /* its place is kept, so nothing beside it jumps */ rest.setAttribute('aria-pressed', String(faint)); rest.classList.toggle('on', faint); return a;
  }
  function look(a) { if (a?.from) v.lookFrom(a.from); v.fit(); }
  function choose(id, frame = true) { if (modeArea() !== null) over = id; else mine = id; const a = apply(); if (frame) look(a); onChange(); }
  return {
    box, choose, get current() { return at()?.id || null; }, get list() { return list; }, get faint() { return faint; },
    // another model or version: the same area, by its name, if this one has it
    fresh() { const s = source(); list = areasOf(v, s.areas); pick.replaceChildren(el('option', { value: '', text: s.whole || 'Whole model' }), ...list.map((a) => el('option', { value: a.id, text: a.n }))); box.hidden = list.length < 2; apply(); },
    // a mode opened or closed; true when that changed what is in view
    mode(id) { if (id === last) return false; const was = at()?.id; last = id; over = undefined; apply(); return was !== at()?.id; },
    look() { look(at()); },
    state() { return at() ? at().id + (faint ? '~' : '') : null; },
    restore(s) { faint = !!s?.endsWith('~'); const id = s ? s.replace(/~$/, '') : null; if (modeArea() !== null) { if (id !== modeArea()) over = id; } else mine = id; apply(); },
  };
}

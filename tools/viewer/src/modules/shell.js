// What every module shares (MODULES.md, "What a module gets"): opening and closing one, its panel, its study file, the
// labels on the model, and putting everything back afterwards. A module draws; it never touches the page round it.
import { MODULES } from './index.js';
import { readStudy } from '../study.js';
import { pinLayer } from '../pins.js';
import { keyOf } from '../match.js';

const KNOWN = { measured: 'Measured', simulated: 'Simulated, not tested', estimated: 'Estimated', guess: 'A guess' };

// source(): { doc, files: { module id: address }, config: { module id: settings from the index, presets file or header }, version }
export function mountModules({ v, view, host, el, btn, source, sync, quietly, say, stopMotion, views, pad, leave, makeRoom, onChange }) {
  const title = el('b'), body = el('div', { class: 'cvm-body' }), foot = el('div', { class: 'cvm-foot' });
  const fold = btn('', 'Fold the panel away; the view stays', { class: 'cv-x cvm-fold', label: 'Fold the panel', 'aria-expanded': 'true', onclick: () => folded(!panel.classList.contains('cvm-folded')) });
  const folded = (f) => { panel.classList.toggle('cvm-folded', f); fold.setAttribute('aria-expanded', String(!f)); inset(); };
  const panel = el('aside', { class: 'cvm-panel', hidden: true, 'aria-label': 'Module' }, el('div', { class: 'cvm-head' }, title, fold, btn('✕', 'Close: everything back as it was before', { label: 'Close the module', class: 'cv-x', 'data-key': 'Esc', onclick: () => leave() })), body, foot);
  view.append(panel);
  const studies = new Map(), pins = pinLayer(v, view, el);
  let extra = {}, cur = null, before = null, seq = 0, offs = new Set(), failed = '';

  // the panel takes a column on the right (a sheet at the bottom of a narrow view); the model is centred in what is left
  function inset() {
    const on = !panel.hidden, sheet = view.clientWidth < 700; host.classList.toggle('cv-hasmod', on); host.classList.toggle('cv-modsheet', on && sheet);
    const w = on && !sheet ? panel.offsetWidth + 10 : 0, h = on && sheet ? panel.offsetHeight + 8 : 0;
    host.style.setProperty('--cv-modw', w + 'px'); host.style.setProperty('--cv-modh', h + 'px'); pad({ r: w, mod: h });
  }
  const ro = new ResizeObserver(() => { inset(); }); ro.observe(view); ro.observe(panel);

  // the whole model in the space that is left, unless you had already zoomed in on something
  function whole() { const c = v.cam, was = [c.target.clone(), c.dist]; v.fit(); if (was[1] < 0.6 * c.dist) { c.target.copy(was[0]); c.dist = was[1]; v.place(); } }

  const getStudy = (id) => {
    const url = extra[id] || source().files[id]; if (!url) return Promise.reject(new Error('this model has no study for it'));
    if (!studies.has(url)) { const p = readStudy(url); p.catch(() => studies.delete(url)); studies.set(url, p); } return studies.get(url);
  };
  function available() {
    const s = source(); if (!s.doc) return [];
    return MODULES.filter((m) => (m.needsStudy === false ? !m.available || m.available({ v, config: s.config[m.id] }) : s.files[m.id]));
  }
  const dark = () => getComputedStyle(host).colorScheme === 'dark';
  function context(m) {
    const keep = (off) => { const out = () => { offs.delete(out); off(); }; offs.add(out); return out; };
    return {
      v, el, btn, panel: body, config: source().config[m.id] || null, study: getStudy, quietly, say, sync,
      theme: () => (dark() ? 'dark' : 'light'), onTheme: (fn) => keep(v.on('theme', fn)), on: (ev, fn) => keep(v.on(ev, fn)),
      // the same as v's, taken out by themselves when the module closes
      addLayer: (o, opt) => keep(v.addLayer(o, opt)), onFrame: (fn) => keep(v.onFrame(fn)),
      pins: (list) => pins.set(list), changedParts: (study) => changedParts(study.header), changed: () => onChange(),
    };
  }
  // The parts a study was solved on that are no longer the same in this model, by the fingerprint of their shape (`h`, FORMAT.md):
  // a version number says nothing about whether the part changed. null: the study or the model has none to compare.
  function changedParts(h) {
    const was = h?.solved?.parts; if (!was) return null; const now = new Map(v.items.map((it) => [keyOf(it).replace(/^\//, ''), it.p.h])); if (![...now.values()].some(Boolean)) return null;
    return Object.keys(was).filter((k) => now.get(k) !== was[k]);
  }
  // how sure the numbers are, for which shape, and what to be careful about: under every panel that has a study
  function provenance(h) {
    foot.textContent = ''; if (!h) return; const s = h.solved || {}, moved = changedParts(h), n = moved?.length, short = (k) => k.split('/').pop(), other = n ? `Solved on an earlier shape: ${n === 1 ? `${short(moved[0])} has` : `${n} of its ${Object.keys(s.parts).length} parts have`} changed since.` : '';
    if (other) foot.append(el('p', { class: 'cvm-warn', text: other }));
    const facts = [KNOWN[h.known] || h.known, s.date].filter(Boolean).join(' · '), more = [s.shape && `Shape: ${s.shape}`, s.run && `Run: ${s.run}`, n > 1 && `Changed: ${moved.slice(0, 6).map(short).join(', ')}${n > 6 ? ', …' : ''}`, moved === null && 'Whether its parts have changed since is not known: the study does not say which they were', ...(h.caveats || [])].filter(Boolean);
    foot.append(more.length ? el('details', {}, el('summary', { text: facts || 'About these numbers' }), el('ul', {}, ...more.map((t) => el('li', { text: t })))) : el('small', { text: facts }));
  }

  // state: what the module's own state() gave (a link, a preset). keep: a new version of the model under an open module
  async function open(id, state = null, keep = false) {
    held = null;
    makeRoom(id); const m = MODULES.find((x) => x.id === id), my = ++seq; if (!m) { say(`This viewer has no module “${id}”`); return false; }
    if (!available().includes(m)) { say(`This model has no ${m.name.toLowerCase()} study`); return false; }
    const was = before || views.now(); if (cur) shut(true);
    stopMotion(); if (v.under) v.setUnder(false); if (v.state.result >= 0) quietly(() => v.setResult(-1));          // one panel at a time: a module that shows a result sets it itself
    v.clearSelection();
    cur = m; before = was; failed = ''; title.textContent = m.name; body.textContent = ''; foot.textContent = ''; panel.hidden = false; folded(false); panel.dataset.id = m.id; panel.setAttribute('aria-label', m.name);
    if (m.css && !document.getElementById('cvm-' + m.id)) { const s = document.createElement('style'); s.id = 'cvm-' + m.id; s.textContent = m.css; document.head.append(s); }
    inset(); if (!keep) whole(); onChange();
    try {
      let study = null;
      if (m.needsStudy !== false) { body.append(el('p', { class: 'cvm-wait', text: 'Loading…' })); study = await getStudy(m.id); if (my !== seq) return false; body.textContent = ''; }
      provenance(study?.header); await m.open(context(m), study, state || {}); if (my !== seq) return false;
    } catch (e) { if (my !== seq) return false; console.error(e); failed = e.message; body.textContent = ''; body.append(el('p', { class: 'cvm-warn', text: `${m.name} could not be opened: ${e.message}` })); }
    quietly(sync); onChange(); return !failed;
  }
  // Loading another version: the open module lets go of the old parts and puts them back (the camera stays, as it does between
  // versions); afterwards it opens again as it was if this model has it, else everything from before it comes back.
  let held = null;
  function hold() { if (!cur) return; held = { id: cur.id, name: cur.name, st: stateNow() }; seq++; shut(true, false); body.textContent = ''; body.append(el('p', { class: 'cvm-wait', text: 'Loading…' })); }
  // end the module that is open. restore: the parts, camera, section and pose as before it
  function shut(restore, camera = true) {
    const m = cur; if (!m) return; cur = null; try { m.close?.(); } catch (e) { console.error(e); }
    for (const off of [...offs]) try { off(); } catch (e) { console.error(e); }
    v.clearModuleLook(); v.unghost(); pins.set([]); if (restore && before) { const c = v.getState(); quietly(() => views.put(camera ? before : { ...before, q: c.q, t: c.t, d: c.d, o: c.o })); sync(); }
  }
  function close(restore = true) { seq++; held = null; if (!cur) return; shut(restore); before = null; panel.hidden = true; inset(); onChange(); }
  function resume() {
    if (!held) return; const h = held; held = null; if (available().some((m) => m.id === h.id)) return open(h.id, h.st, true);
    say(`${h.name}: this version has no study for it`); if (before) quietly(() => views.put(before)); before = null; panel.hidden = true; sync(); inset(); onChange();
  }
  const stateNow = () => { try { return cur?.state?.() || {}; } catch (e) { return {}; } };

  return { available, open, close, setSource(files) { extra = files; }, hold, resume, fold: folded, panel, get current() { return cur?.id || null; }, get module() { return cur; }, get failed() { return failed; }, state: stateNow,
    get before() { return before; }, set before(s) { before = s; }, all: MODULES };
}

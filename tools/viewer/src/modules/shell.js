// What every module shares (MODULES.md, "What a module gets"): opening and closing one, its panel, its study file, the
// labels on the model, and putting everything back afterwards. A module draws; it never touches the page round it.
import { MODULES } from './index.js';
import { readStudy } from '../study.js';
import { pinLayer } from '../pins.js';
import { keyOf } from '../match.js';
import { createStage, ground, stageCSS } from '../stage.js';
import { icon, kit } from './kit.js';
import { Arrows, Turn, heat, HEAT } from '../arrows.js';
import { fmt, LINES } from '../strip.js';

const KNOWN = { measured: 'Measured', simulated: 'Simulated, not tested', estimated: 'Estimated', guess: 'A guess' };

// source(): { doc, files: { module id: address }, config: { module id: settings from the index, presets file or header }, version }
export function mountModules({ v, view, host, el, btn, source, sync, quietly, say, stopMotion, views, pad, leave, makeRoom, onChange }) {
  const title = el('b'), body = el('div', { class: 'cvm-body' }), foot = el('div', { class: 'cvm-foot' });
  const fold = btn('', 'Fold the panel away; the view stays', { class: 'cv-x cvm-fold', label: 'Fold the panel', 'aria-expanded': 'true', onclick: () => folded(!panel.classList.contains('cvm-folded')) });
  const folded = (f) => { panel.classList.toggle('cvm-folded', f); fold.setAttribute('aria-expanded', String(!f)); inset(); };
  const panel = el('aside', { class: 'cvm-panel', hidden: true, 'aria-label': 'Module' }, el('div', { class: 'cvm-head' }, title, fold, btn('✕', 'Close: everything back as it was before', { label: 'Close the module', class: 'cv-x', 'data-key': 'Esc', onclick: () => leave() })), body, foot);
  view.append(panel);
  const studies = new Map(), pins = pinLayer(v, view, el);
  const stage = createStage({ v, view, host, el, btn, pad, flash: say }); if (!document.getElementById('cvm-stage')) { const s = document.createElement('style'); s.id = 'cvm-stage'; s.textContent = stageCSS; document.head.append(s); }
  const nameOf = (m) => source().name?.(m) || m.name;                // the project's own word for a mode, from its index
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
  // a file that lies beside a mode's study and is only fetched when somebody asks for it
  const beside = (id, name) => { const url = new URL(name, new URL(extra[id] || source().files[id], location.href)).href; if (!studies.has(url)) { const p = readStudy(url); p.catch(() => studies.delete(url)); studies.set(url, p); } return studies.get(url); };
  const all = () => [...MODULES, ...(source().more || [])];                // the viewer's own, then what this model's index adds (brief.js)
  function available() {
    const s = source(); if (!s.doc) return [];
    return all().filter((m) => (m.needsStudy === false ? !m.available || m.available({ v, config: s.config[m.id], files: s.files }) : s.files[m.id]));
  }
  const of = (study) => study?.header.of && source().files.record;
  const dark = () => getComputedStyle(host).colorScheme === 'dark';
  // What a mode changes later on, on a click, is its own too: it stays out of the address, or a reload would take it for the reader's
  const LOOK = ['hide', 'see', 'gh', 'pose', 's', 'x'];
  function byMode(fn) { const a = v.getState(); try { return quietly(fn); } finally { const b = v.getState(); mine = [...new Set([...mine, ...LOOK.filter((k) => JSON.stringify(a[k] || null) !== JSON.stringify(b[k] || null))])]; } }
  function context(m) {
    const keep = (off) => { const out = () => { offs.delete(out); off(); }; offs.add(out); return out; };
    return {
      v, el, btn, panel: body, config: source().config[m.id] || null, configOf: (id) => source().config[id] || null, study: getStudy, quietly: byMode, say, sync,
      theme: () => (dark() ? 'dark' : 'light'), onTheme: (fn) => keep(v.on('theme', fn)), on: (ev, fn) => keep(v.on(ev, fn)),
      // the same as v's, taken out by themselves when the module closes
      addLayer: (o, opt) => keep(v.addLayer(o, opt)), onFrame: (fn) => keep(v.onFrame(fn)),
      pins: (list) => pins.set(list), changedParts: (study) => changedParts(study.header), changed: () => onChange(), again: (state) => open(m.id, state, true), go: (id, state) => open(id, state || {}), about: provenance, beside: (name) => beside(m.id, name), stage, kit: () => kit(context(m)), Arrows, Turn, heat, HEAT, fmt, LINES, icon, view, ground: (o) => ground(v.THREE, o),
    };
  }
  // The parts a study was solved on that are no longer the same in this model, by the fingerprint of their shape (`h`, FORMAT.md):
  // a version number says nothing about whether the part changed. null: the study or the model has none to compare.
  function changedParts(h) {
    const was = h?.solved?.parts; if (!was) return null; const now = new Map(v.items.map((it) => [keyOf(it).replace(/^\//, ''), it.p.h])); if (![...now.values()].some(Boolean)) return null;
    return Object.keys(was).filter((k) => now.get(k) !== was[k]);
  }
  // how sure the numbers are, for which shape, and what to be careful about: under every panel that has a study
  const fits = (pats, k) => pats.some((p) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$').test(k));
  function provenance(h) {
    foot.textContent = ''; if (!h) return; const s = h.solved || {}, all = changedParts(h), same = s.same && all?.some((k) => fits(s.same.parts, k)) ? s.same : null, moved = same ? all.filter((k) => !fits(s.same.parts, k)) : all, n = moved?.length, short = (k) => k.split('/').pop(), other = n ? `Solved on an earlier shape: ${n === 1 ? `${short(moved[0])} has` : `${n} of its ${Object.keys(s.parts).length} parts have`} changed since.` : '';
    if (other) foot.append(el('p', { class: 'cvm-warn', text: other }));
    if (same && !other) foot.append(el('small', { class: 'cvm-same', text: same.say }));          // drawn again since, but not in a way the numbers depend on; with a warning above, it waits in the fold
    const facts = [KNOWN[h.known] || h.known, s.date].filter(Boolean).join(' · '), more = [same && other && same.say, s.shape && `Shape: ${s.shape}`, s.run && `Run: ${s.run}`, n > 1 && `Changed: ${moved.slice(0, 6).map(short).join(', ')}${n > 6 ? ', …' : ''}`, moved === null && 'Whether its parts have changed since is not known: the study does not say which they were', ...(h.caveats || [])].filter(Boolean);
    foot.append(more.length ? el('details', {}, el('summary', { text: facts || 'About these numbers' }), el('ul', {}, ...more.map((t) => el('li', { text: t })))) : el('small', { text: facts }));
  }

  // state: what the module's own state() gave (a link, a preset). keep: a new version of the model under an open module
  async function open(id, state = null, keep = false) {
    held = null;
    makeRoom(id); const m = all().find((x) => x.id === id), my = ++seq; if (!m) { say(`This viewer has no module “${id}”`); return false; }
    if (!available().includes(m)) { say(`This model has no ${m.name.toLowerCase()} study`); return false; }
    const was = before || views.now(); const from = !!cur, stood = stage.on; if (cur) shut(true, false);          // from one mode to the next the camera stays; the reader's own view comes back when the last one closes
    stopMotion(); if (v.under) v.setUnder(false); if (v.state.result >= 0) quietly(() => v.setResult(-1));          // one panel at a time: a module that shows a result sets it itself
    v.clearSelection();
    cur = m; before = was; failed = ''; title.textContent = nameOf(m); body.textContent = ''; foot.textContent = ''; panel.hidden = false; folded(false); panel.dataset.id = m.id; panel.setAttribute('aria-label', nameOf(m));
    if (m.css && !document.getElementById('cvm-' + m.id)) { const s = document.createElement('style'); s.id = 'cvm-' + m.id; s.textContent = m.css; document.head.append(s); }
    inset(); if (!keep && !m.stage && !from) whole(); onChange();
    try {
      let study = null;
      if (m.needsStudy !== false) { body.append(el('p', { class: 'cvm-wait', text: 'Loading…' })); study = await getStudy(m.id); if (my !== seq) return false; body.textContent = ''; }
      provenance(study?.header);
      // a mode with a time stands on the shared stage: the same record, moment, speed and trim as in the mode before it
      if (m.stage && source().files.record) { const f = await getStudy('record'); if (my !== seq) return false; const run = study?.header.of; if (!study) provenance(f.header);
        if (run && run !== f.header.run) foot.prepend(el('p', { class: 'cvm-warn', text: 'These numbers are of another run than the one shown here, so they have no moment in common.' }));
        else stage.enter(f, { ...m.stage, ...(stood ? { cam: undefined, stay: true } : {}), ...(state?.stage?.c ? { cam: state.stage.c, stay: false } : {}), changed: onChange }); }
      // numbers that belong to a moment of a record are not worked out from another run, nor from none
      if (m.stage && !stage.on) { body.append(el('p', { class: 'cvm-say', text: of(study) ? 'No numbers: these were worked out for another run than the one shown here.' : 'No numbers: this model has no recorded run to take them from.' })); quietly(sync); onChange(); return true; }
      opened = m; await m.open(context(m), study, state || {}); if (my !== seq) return false;
      // what stands in the way of the parts a mode is about goes to glass, and the camera comes close to them
      const look = study?.header; if (look?.glass) v.ghost(look.glass, look.glassTo ?? 0.07); const still = near && near.every((x, i) => Math.abs(x - eye()[i]) < 1e-3 * (1 + Math.abs(x))); near = null;          // the mode before went close to its own parts, and nobody has moved since
      if (look?.closeOn && !state?.stage && !keep && (!stood || still)) { if (look.from) v.lookFrom(look.from); v.fit(look.closeOn); near = eye(); } else if (still && !state?.stage && !keep) v.fit();
      if (stage.on) { if (m.tick) stage.onTime((t, f) => m.tick(t, f)); if (state?.stage) stage.restore(state.stage); stage.show(); }
    } catch (e) { if (my !== seq) return false; console.error(e); failed = e.message; body.textContent = ''; body.append(el('p', { class: 'cvm-warn', text: `${m.name} could not be opened: ${e.message}` })); }
    const a = v.getState(), b = views.numbered(before); mine = LOOK.filter((k) => JSON.stringify(a[k] || null) !== JSON.stringify(b[k] || null) && !(Array.isArray(b[k]) && !b[k].length && !a[k]));          // what this mode changed about the look: its own, not the reader's
    quietly(sync); onChange(); return !failed;
  }
  // Loading another version: the open module lets go of the old parts and puts them back (the camera stays, as it does between
  // versions); afterwards it opens again as it was if this model has it, else everything from before it comes back.
  let held = null, opened = null, near = null, mine = []; const eye = () => [...v.cam.q.toArray(), ...v.cam.target.toArray(), v.cam.dist];
  function hold() { if (!cur) return; held = { id: cur.id, name: cur.name, st: stateNow() }; seq++; shut(true, false); body.textContent = ''; body.append(el('p', { class: 'cvm-wait', text: 'Loading…' })); }
  // end the module that is open. restore: the parts, camera, section and pose as before it
  function shut(restore, camera = true) {
    const m = cur; if (!m) return; cur = null; try { if (opened === m) m.close?.(); opened = null; } catch (e) { console.error(e); } stage.leave();
    for (const off of [...offs]) try { off(); } catch (e) { console.error(e); }
    v.clearModuleLook(); v.unghost(); pins.set([]); if (restore && before) { const c = v.getState(); quietly(() => views.put(camera ? before : { ...before, q: c.q, t: c.t, d: c.d, o: c.o })); sync(); }
  }
  function close(restore = true) { seq++; held = null; if (!cur) return; shut(restore); before = null; panel.hidden = true; inset(); onChange(); }
  function resume() {
    if (!held) return; const h = held; held = null; if (available().some((m) => m.id === h.id)) return open(h.id, h.st, true);
    if (available().length) say(`${h.name}: this version has no study for it`);          /* another model, with no modes at all, needs no explaining */ if (before) quietly(() => views.put(before)); before = null; panel.hidden = true; sync(); inset(); onChange();
  }
  const stateNow = () => { try { return { ...(cur?.state?.() || {}), ...(stage.on ? { stage: stage.state() } : {}) }; } catch (e) { return {}; } };

  return { available, open, close, setSource(files) { extra = files; }, hold, resume, fold: folded, panel, get current() { return cur?.id || null; }, get module() { return cur; }, stage, get failed() { return failed; }, state: stateNow,
    get mine() { return mine; }, get before() { return before; }, set before(s) { before = s; }, get all() { return all(); }, own: MODULES };
}

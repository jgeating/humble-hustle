// What every module shares (MODULES.md, "What a module gets"): opening and closing one, its panel, its study file, the
// labels on the model, and putting everything back afterwards. A module draws; it never touches the page round it.
import { MODULES } from './index.js';
import { readStudy } from '../study.js';
import { pinLayer } from '../pins.js';

const KNOWN = { measured: 'Measured', simulated: 'Simulated, not tested', estimated: 'Estimated', guess: 'A guess' };

// source(): { doc, files: { module id: address }, config: { module id: settings from the index, presets file or header }, version }
export function mountModules({ v, view, host, el, btn, source, sync, quietly, say, stopMotion, pad, leave, makeRoom, onChange }) {
  const title = el('b'), body = el('div', { class: 'cvm-body' }), foot = el('div', { class: 'cvm-foot' });
  const fold = btn('', 'Fold the panel away; the view stays', { class: 'cv-x cvm-fold', label: 'Fold the panel', 'aria-expanded': 'true', onclick: () => folded(!panel.classList.contains('cvm-folded')) });
  const folded = (f) => { panel.classList.toggle('cvm-folded', f); fold.setAttribute('aria-expanded', String(!f)); inset(); };
  const panel = el('aside', { class: 'cvm-panel', hidden: true, 'aria-label': 'Module' }, el('div', { class: 'cvm-head' }, title, fold, btn('✕', 'Close: everything back as it was before', { label: 'Close the module', class: 'cv-x', 'data-key': 'Esc', onclick: () => leave() })), body, foot);
  view.append(panel);
  const studies = new Map(), pins = pinLayer(v, view, el);
  let cur = null, before = null, seq = 0, offs = new Set(), failed = '';

  // the panel takes a column on the right (a sheet at the bottom of a narrow view); the model is centred in what is left
  function inset() {
    const on = !!cur && !panel.hidden, sheet = view.clientWidth < 700; host.classList.toggle('cv-hasmod', on); host.classList.toggle('cv-modsheet', on && sheet);
    const w = on && !sheet ? panel.offsetWidth + 10 : 0, h = on && sheet ? panel.offsetHeight + 8 : 0;
    host.style.setProperty('--cv-modw', w + 'px'); host.style.setProperty('--cv-modh', h + 'px'); pad({ r: w, mod: h });
  }
  const ro = new ResizeObserver(() => { if (cur) inset(); }); ro.observe(view); ro.observe(panel);

  // the whole model in the space that is left, unless you had already zoomed in on something
  function whole() { const c = v.cam, was = [c.target.clone(), c.dist]; v.fit(); if (was[1] < 0.6 * c.dist) { c.target.copy(was[0]); c.dist = was[1]; v.place(); } }

  const getStudy = (id) => {
    const url = source().files[id]; if (!url) return Promise.reject(new Error('this model has no study for it'));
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
      pins: (list) => pins.set(list), changed: () => onChange(),
    };
  }
  // how sure the numbers are, for which shape, and what to be careful about: under every panel that has a study
  function provenance(h) {
    foot.textContent = ''; if (!h) return; const s = h.solved || {}, s2 = source(), now = s2.version, ver = /^v?(\d+)\b/i.exec(s.shape || '')?.[1], other = ver && now && ver !== String(now) ? `Solved on version ${ver}; this is version ${now}.` : '';
    if (other) foot.append(el('p', { class: 'cvm-warn', text: other }));
    const facts = [KNOWN[h.known] || h.known, s.date].filter(Boolean).join(' · '), more = [s.shape && `Shape: ${s.shape}`, s.run && `Run: ${s.run}`, ...(h.caveats || [])].filter(Boolean);
    foot.append(more.length ? el('details', {}, el('summary', { text: facts || 'About these numbers' }), el('ul', {}, ...more.map((t) => el('li', { text: t })))) : el('small', { text: facts }));
  }

  // state: what the module's own state() gave (a link, a preset). keep: a new version of the model under an open module
  async function open(id, state = null, keep = false) {
    makeRoom(id); const m = MODULES.find((x) => x.id === id), my = ++seq; if (!m) { say(`This viewer has no module “${id}”`); return false; }
    if (!available().includes(m)) { say(`This model has no ${m.name.toLowerCase()} study`); return false; }
    const was = cur ? before : v.getState(); if (cur && !keep) shut(true); else if (cur) shut(false);
    stopMotion(); if (v.under) v.setUnder(false); v.clearSelection();
    cur = m; before = was; failed = ''; title.textContent = m.name; body.textContent = ''; foot.textContent = ''; panel.hidden = false; folded(false); panel.dataset.id = m.id; panel.setAttribute('aria-label', m.name);
    if (m.css && !document.getElementById('cvm-' + m.id)) { const s = document.createElement('style'); s.id = 'cvm-' + m.id; s.textContent = m.css; document.head.append(s); }
    inset(); if (!keep) whole(); onChange();
    try {
      let study = null;
      if (m.needsStudy !== false) { body.append(el('p', { class: 'cvm-wait', text: 'Loading…' })); study = await getStudy(m.id); if (my !== seq) return false; body.textContent = ''; }
      provenance(study?.header); await m.open(context(m), study, state || {}); if (my !== seq) return false;
    } catch (e) { if (my !== seq) return false; console.error(e); failed = e.message; body.textContent = ''; body.append(el('p', { class: 'cvm-warn', text: `${m.name} could not be opened: ${e.message}` })); }
    sync(); onChange(); return !failed;
  }
  // end the module that is open. restore: the parts, camera, section and pose as before it
  function shut(restore) {
    const m = cur; if (!m) return; cur = null; try { m.close?.(); } catch (e) { console.error(e); }
    for (const off of [...offs]) try { off(); } catch (e) { console.error(e); }
    v.clearModuleLook(); v.unghost(); pins.set([]); if (restore && before) { v.setState(before); sync(); }
  }
  function close(restore = true) { seq++; if (!cur) return; shut(restore); before = null; panel.hidden = true; inset(); onChange(); }
  // another model or version was loaded (its parts are new): the same module again on it, if it has it
  function reload() { if (!cur) return; const id = cur.id, st = stateNow(), has = available().some((m) => m.id === id); if (has) open(id, st, true); else { say(`${cur.name}: not on this version`); shut(false); seq++; before = null; panel.hidden = true; inset(); onChange(); } }
  const stateNow = () => { try { return cur?.state?.() || {}; } catch (e) { return {}; } };

  return { available, open, close, reload, fold: folded, panel, get current() { return cur?.id || null; }, get module() { return cur; }, get failed() { return failed; }, state: stateNow,
    get before() { return before; }, set before(s) { before = s; }, all: MODULES };
}

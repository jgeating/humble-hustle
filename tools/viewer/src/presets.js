// Presets (MODULES.md): views the author ships with a model, each to make one point: camera, section, pose, what is shown,
// hidden or see-through, and one line saying what to look at. A caption at the bottom steps through them like slides.
// The reader's own views are savedviews.js.
import { pinLayer } from './pins.js';

export function mountPresets({ v, view, host, el, btn, ibtn, modules, motion, views, quietly, sync, say, pad, onChange }) {
  let list = [], cur = null, home = null, glide = null;
  const pins = pinLayer(v, view, el);
  const count = el('small'), name = el('b'), line = el('span', { class: 'cv-capsay' }), skip = el('small', { class: 'cv-capskip', hidden: true });
  const back = ibtn('left', 'The one before', { label: 'Previous view', onclick: () => step(-1) }), next = ibtn('right', 'The next one', { label: 'Next view', onclick: () => step(1) });
  const bar = el('div', { class: 'cv-cap', role: 'group', 'aria-label': 'Preset view', hidden: true }, back, el('div', { class: 'cv-captext', 'aria-live': 'polite' }, el('p', {}, name, count), line, skip), next,
    btn('✕', 'Close: back to how it was', { label: 'Close the preset view', class: 'cv-x', 'data-key': 'Esc', onclick: () => close() }));
  view.append(bar);
  const tall = new ResizeObserver(() => { host.style.setProperty('--cv-caph', bar.hidden ? '0px' : bar.offsetHeight + 8 + 'px'); if (cur) room(); }); tall.observe(bar);

  // what a preset says about the model, as the viewer's own state; warnings name what matches nothing
  function stateOf(p) {
    const warn = [], look = (key) => (p[key] || []).filter((q) => { const n = v.match(q.replace(/^!/, '')).length; if (!n) warn.push(`${key}: “${q}”`); return n; });
    const solid = new Set(p.only ? v.match(look('only')) : v.items.map((it) => it.k)), ghost = new Set(p.ghost ? v.match(look('ghost')) : []), hide = new Set(p.hide ? v.match(look('hide')) : []);
    if (p.only) for (const k of solid) ghost.delete(k);
    const off = v.items.filter((it) => hide.has(it.k) || (p.only ? !solid.has(it.k) && !ghost.has(it.k) : it.p.o === 0 && !ghost.has(it.k))).map((it) => it.k), gone = new Set(off);
    const pose = Object.fromEntries(v.joints.map((j) => [j.body, j.home]));
    for (const [n, q] of Object.entries(p.pose || {})) { const j = v.joints.find((x) => x.body === n || x.n === n); if (j) pose[j.body] = Math.max(j.lo, Math.min(j.hi, q)); else warn.push(`pose: “${n}”`); }
    const gh = [...ghost].filter((k) => !gone.has(k)), s = p.section, len = s && Math.hypot(...s.normal);
    return { warn, state: { hide: off, see: [], gh: gh.length ? [[p.ghostTo ?? 0.08, gh]] : [], x: p.explode || 0, o: p.ortho ? 1 : 0, ph: 0, r: v.model.results?.length ? p.result ?? -1 : undefined, pose,
      s: s ? { n: s.normal.map((x) => x / len), at: s.at || 0, f: s.flip ? 1 : 0, p: -1 } : null } };
  }
  // the whole look of a preset, at once (also for its small picture)
  function look(p) {
    const { warn, state } = stateOf(p), c = p.cam || {}; v.setState(state); if (p.color || !p.module) v.setPartColor(p.color || null); for (const q of Object.keys(p.color || {})) if (!v.match(q).length) warn.push(`color: “${q}”`);
    v.lookFrom(c.from || [1, -1, 1], c.up);
    if (c.at) v.frameAt(c.at, c.span || 2 * v.cam.R); else { const fit = (c.fit || []).filter((q) => { const n = v.match(q).length; if (!n) warn.push(`cam.fit: “${q}”`); return n; }); v.fit(fit.length ? fit : null); if (c.zoom) { v.cam.dist /= c.zoom; } if (c.shift) v.pan(-c.shift[0] * v.freeSize()[0], c.shift[1] * v.freeSize()[1]); }
    v.place(); return warn;
  }
  // arrows along a path: air, a load, a movement. Points in model coordinates at the file's pose; `on` a body, it moves with it
  let drawn = [];
  function arrows(list) {
    for (const off of drawn.splice(0)) off(); const T = v.THREE;
    for (const a of list || []) {
      const pts = a.path.map((q) => new T.Vector3(...q)), R = a.r || 0.006 * v.cam.R, line = new T.CatmullRomCurve3(pts, false, 'centripetal'), end = pts[pts.length - 1], dir = end.clone().sub(line.getPointAt(0.97)).normalize();
      const mat = v.standard({ color: a.c || '#1f6fd6', roughness: 0.7, metalness: 0 }), cone = new T.Mesh(new T.ConeGeometry(2.6 * R, 6.5 * R, 20), mat); cone.position.copy(end); cone.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir);
      drawn.push(v.addLayer(new T.Group().add(new T.Mesh(new T.TubeGeometry(line, 40, R, 10), mat), cone), a.on ? { on: a.on } : {}));
    }
  }
  // the camera travels to its new place, so you see where on the model you are taken
  function travel(from) {
    glide?.(); const to = { q: v.cam.q.clone(), t: v.cam.target.clone(), d: v.cam.dist };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let u = 0; const stop = () => { off(); clearTimeout(late); glide = null; for (const e of ['pointerdown', 'wheel']) v.canvas.removeEventListener(e, stop, true); };
    const at = (k) => { v.cam.q.slerpQuaternions(from.q, to.q, k); v.cam.target.lerpVectors(from.t, to.t, k); v.cam.dist = Math.exp(Math.log(from.d) * (1 - k) + Math.log(to.d) * k); v.place(); };
    const off = v.onFrame((dt) => { u = Math.min(1, u + dt / 0.55); if (u >= 1) return there(); at(u * u * (3 - 2 * u)); });
    const there = () => { v.cam.q.copy(to.q); v.cam.target.copy(to.t); v.cam.dist = to.d; v.place(); stop(); }, late = setTimeout(there, 800);          // few or no frames (a slow computer, a tab behind another): it still arrives
    at(0); glide = stop; for (const e of ['pointerdown', 'wheel']) v.canvas.addEventListener(e, stop, true);
  }
  async function open(id, { quick = false } = {}) {
    const p = list.find((x) => x.id === id); if (!p) { say(`This model has no preset view “${id}”`); return false; }
    motion?.stop(); if (v.under) v.setUnder(false); v.clearSelection();
    if (!cur) home = modules?.before || views.now();
    const from = { q: v.cam.q.clone(), t: v.cam.target.clone(), d: v.cam.dist };
    if (modules?.current && modules.current !== p.module) modules.close(false);
    cur = p; bar.hidden = false; host.classList.add('cv-hascap');
    name.textContent = p.n; line.textContent = p.say || ''; count.textContent = `${list.indexOf(p) + 1} of ${list.length}`; back.hidden = next.hidden = count.hidden = list.length < 2;
    host.style.setProperty('--cv-caph', bar.offsetHeight + 8 + 'px'); room();
    let warn = quietly(() => look(p));
    if (p.module) { await modules.open(p.module, p.moduleState); if (cur !== p) return false; if (host.classList.contains('cv-modsheet')) modules.fold(true); warn = quietly(() => look(p)); modules.before = home; }
    pins.set((p.pins || []).map((x) => { const k = x.on ? v.match(x.on)[0] : undefined; if (x.on && k === undefined) warn.push(`pins: “${x.on}”`); return { at: x.at, k, t: x.t, down: x.down }; }).filter((x) => x.at || x.k !== undefined));
    const miss = [...new Set(warn)]; skip.textContent = miss.length ? `Skipped, not in this model: ${miss.slice(0, 3).join(', ')}${miss.length > 3 ? ` and ${miss.length - 3} more` : ''}` : ''; skip.hidden = !miss.length;
    arrows(p.arrows); if (warn.length) console.warn(`cadview: preset "${p.id}" names what this model does not have: ${[...new Set(warn)].join(', ')}`);
    if (!quick) travel(from); if (p.motion && motion) { const m = motion.motions.find((x) => x.n === p.motion); if (m) motion.play(m); }
    sync(); onChange(); return true;
  }
  const step = (d) => { if (cur) open(list[(list.indexOf(cur) + d + list.length) % list.length].id); };
  const room = () => pad({ cap: bar.hidden ? 0 : bar.offsetHeight + 14 });          // the caption covers the foot of the view: the model is centred above it
  function close(restore = true) {
    if (!cur) return; glide?.(); motion?.stop(); cur = null; bar.hidden = true; host.classList.remove('cv-hascap'); host.style.setProperty('--cv-caph', '0px'); pins.set([]); arrows([]); modules?.close(false); v.setPartColor(null); room();
    if (restore && home) quietly(() => views.put(home)); home = null; sync(); onChange();
  }

  // ---- the author's side: the view on screen as a preset, parts by pattern (whole groups as `group/*`)
  function patternsOf(ks) {
    const set = new Set(ks), out = [], rootN = { kids: new Map(), items: [], path: '' };
    for (const it of v.items) { let n = rootN; for (const s of (it.p.g || '').split('/').filter(Boolean)) { if (!n.kids.has(s)) n.kids.set(s, { kids: new Map(), items: [], path: (n.path ? n.path + '/' : '') + s }); n = n.kids.get(s); } n.items.push(it); }
    const all = (n) => n.items.every((it) => set.has(it.k)) && [...n.kids.values()].every(all);
    const walk = (n) => { if (n.path && all(n)) { out.push(n.path + '/*'); return; } for (const k of n.kids.values()) walk(k);
      const by = new Map(); for (const it of n.items) by.set(it.p.n, [...(by.get(it.p.n) || []), it]);
      for (const same of by.values()) { const here = same.filter((it) => set.has(it.k)); if (here.length === same.length) out.push(v.pathOf(same[0])); else for (const it of here) out.push((it.p.g ? it.p.g + '/' : '') + (it.label || it.p.n)); } };
    if (rootN && all(rootN)) return ['*']; walk(rootN); return out;
  }
  function describe(extra = {}) {
    const s = v.getState(), r = (x, d = 2) => +x.toFixed(d), T = v.THREE, on = v.items.filter((it) => it.on), faint = on.filter((it) => it.gh || it.see), solid = on.filter((it) => !it.gh && !it.see), p = { id: '', n: '', group: '', say: '', ...extra };
    if (!p.id) p.id = (p.n || 'view').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'view';
    if (faint.length) { p.only = patternsOf(solid.map((it) => it.k)); p.ghost = faint.length + solid.length === v.items.length ? ['*'] : patternsOf(faint.map((it) => it.k)); p.ghostTo = Math.max(...faint.map((it) => it.gh || 0.08)); }
    else if (on.length < v.items.length) { const a = patternsOf(on.map((it) => it.k)), b = patternsOf(v.items.filter((it) => !it.on).map((it) => it.k)); if (b.length <= a.length) p.hide = b; else p.only = a; }
    const dir = new T.Vector3(0, 0, 1).applyQuaternion(v.cam.q), up = new T.Vector3(0, 1, 0).applyQuaternion(v.cam.q);
    p.cam = { from: dir.toArray().map((x) => r(x, 3)), up: up.toArray().map((x) => r(x, 3)), at: v.cam.target.toArray().map((x) => r(x, 1)), span: r(v.spanNow(), 1) };
    if (s.o) p.ortho = true; if (s.s) p.section = { normal: s.s.n, at: r(s.s.at), flip: !!s.s.f }; if (s.x) p.explode = s.x;
    const moved = v.joints.filter((j) => Math.abs(j.q - j.home) > 0.05); if (moved.length) p.pose = Object.fromEntries(moved.map((j) => [j.body, r(j.q, 1)]));
    if (modules?.current) { p.module = modules.current; const st = modules.state(); if (Object.keys(st).length) p.moduleState = st; }
    return p;
  }
  // another version is loading: put the old one back, and open the same preset on the new one if it has it
  let held = null; const hold = () => { if (cur) { held = cur.id; close(); } };
  return { set(l) { list = (l || []).filter((p) => p && p.id && p.n); const id = held; held = null; if (id && list.some((p) => p.id === id)) open(id, { quick: true }); }, hold, get list() { return list; }, get active() { return cur?.id || null; }, get module() { return cur?.module || null; }, open, close, step, look, describe, patternsOf, pins };
}

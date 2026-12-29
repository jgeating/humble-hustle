// What both pages of Structures use: the switch between them, how a load comes and goes, and the load drawn as arrows.
import { vec } from './chain.js';

// the pages a study has data for: the stress on solved surfaces, which opens first, what the movement comes from, and the hard stops
export const pageTabs = (ctx, now, h) => ctx.el('div', { class: 'cv-seg cvm-pages', role: 'group', 'aria-label': 'Page' }, ...[...(h.skins?.length ? [['stress', 'Stress']] : []), ['moves', 'What moves'], ...(h.stops?.length ? [['stops', 'Hard stops']] : [])].map(([id, n]) => ctx.btn(n, null, { 'data-page': id, 'aria-pressed': String(id === now), onclick: () => { if (id !== now) ctx.again({ page: id }); } })));
export const wave = (t) => { const p = (t / 3.2) % 1; return p < 0.4 ? 0.5 - 0.5 * Math.cos(p / 0.4 * Math.PI) : p < 0.6 ? 1 : p < 0.95 ? 0.5 + 0.5 * Math.cos((p - 0.6) / 0.35 * Math.PI) : 0; };       // on, held, off, rest

// the load, as an arrow at the tool (a bent one for a twist); the arm's own weight as small ones at each body
export function arrows(c, q) {
  const { v, addLayer } = q.ctx, T = v.THREE, R = v.cam.R; q.arrowOff?.(); q.arrow = null; const g = new T.Group(), tip = new T.Group(); g.add(tip); const mat = new T.MeshBasicMaterial({ color: q.ctx.theme() === 'dark' ? '#ffffff' : '#111827', depthTest: false, transparent: true });          // never hidden inside the part it pulls on
  const one = (to, d, len, w) => { const a = new T.Group(), rod = new T.Mesh(new T.CylinderGeometry(w, w, len * 0.72, 12), mat), head = new T.Mesh(new T.ConeGeometry(w * 3, len * 0.28, 16), mat); rod.position.y = -len * 0.64; head.position.y = -len * 0.14; a.add(rod, head); a.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...vec.unit(d))); to.add(a); return a; };
  const f = c.tip?.slice(0, 3) || [0, 0, 0], m = c.tip?.slice(3) || [0, 0, 0];
  if (vec.norm(f) > 0) { const d = vec.unit(f); one(tip, d, R * 0.17, R * 0.005).position.set(...d.map((x) => x * R * 0.19)); }
  const round = (to, d, r) => { const P = (a) => new T.Vector3(r * Math.cos(a), r * Math.sin(a), 0), tw = new T.Group(), end = new T.Mesh(new T.ConeGeometry(R * 0.015, R * 0.045, 16), mat); tw.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => P(i / 23 * 4.4))), 48, R * 0.005, 10), mat), end);
    end.position.copy(P(4.4 + 0.022 * R / r)); end.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(-Math.sin(4.45), Math.cos(4.45), 0)); tw.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(...vec.unit(d))); to.add(tw); return tw; };
  if (vec.norm(m) > 0) round(tip, m, R * 0.085);
  if (q.res.spin) round(g, q.res.spin.ax, R * 0.16).position.set(...q.res.spin.o);
  if (c.weight) q.h.bodies.forEach((b, i) => { if (i) { const l = R * 0.09 * Math.sqrt(b.kg / Math.max(...q.h.bodies.slice(1).map((x) => x.kg))), a = one(g, [0, 0, -1], l, R * 0.0035); a.position.set(...vec.add(q.C.at(q.res.P[i], b.com), [0, 0, -R * 0.13 - l])); } });
  g.traverse((x) => { x.renderOrder = 50; }); tip.position.set(...q.tip); q.arrow = tip; q.arrowOff = addLayer(g);
}
// a name in the middle of a sentence
export const low = (n) => (/^[A-Z][a-z]/.test(n) ? n[0].toLowerCase() + n.slice(1) : n);
// one group a part (owner, 2026-12-28): each piece of metal by itself, and each motor as the one thing that is bought: its gears and
// bearing, and the metal bars that say `motor: <joint>` (its housing, its output)
export function byPart(h) {
  const kinds = [], bars = h.bars.map((b) => { const m = b.joint ?? b.motor, id = m === undefined ? `part-${b.id}` : `motor-${m}`, n = m === undefined ? b.n : h.joints[m].n.replace(/( motor)?$/i, ' motor'); if (!kinds.some((k) => k.id === id)) kinds.push({ id, n }); return { ...b, kind: id, by: b.by || (m === undefined ? 'ours' : 'bought') }; }); return { ...h, bars, kinds };
}

// Labels on the model: a dot at a point, a short line and a few words up and out from it. Used by simulation results,
// presets and modules. A pin: { at: [x, y, z] in model coordinates at the file's pose, t: 'words', k: the part it rides on
// (number, optional) or on: 'body name' }. Without `at`, the middle of part k. They fade when something is in front.
// [on the side with room?, sideways, up], the best first
const SPOTS = [[1, 46, 46], [1, 46, 84], [0, 46, 46], [1, 46, -46], [0, 46, 84], [1, 90, 46], [0, 90, 46], [0, 46, -46], [1, 46, -84], [1, 46, 122], [0, 46, 122], [0, 46, -84], [1, 90, -46], [0, 90, -46]];
const side = (ax, ay, bx, by, x, y) => Math.sign((bx - ax) * (y - ay) - (by - ay) * (x - ax));
export const crosses = (a, b) => side(...a, b[0], b[1]) !== side(...a, b[2], b[3]) && side(...b, a[0], a[1]) !== side(...b, a[2], a[3]);
// Which side a label leans to: away from the middle of the view, and once chosen it stays until its dot is well past the middle.
// Without that a dot near the middle flips its label at every small turn.
export const leans = (was, x, lo, hi) => { const f = (x - lo) / (hi - lo); return was === undefined ? f > 0.5 : was ? f > 0.4 : f > 0.6; };
// The point of part k nearest the middle of its box: a dot for a bent cable, whose middle is in the air beside it.
export function onPart(v, k) {
  const it = v.items[k]; if (!it) return null; if (it.dot) return it.dot;
  const { Triangle, Vector3 } = v.THREE, P = it.world, I = it.idx, tri = new Triangle(), c = new Vector3(); let best = Infinity;
  for (let j = 0; j < I.length; j += 3) {
    tri.a.fromArray(P, I[j] * 3); tri.b.fromArray(P, I[j + 1] * 3); tri.c.fromArray(P, I[j + 2] * 3); tri.closestPointToPoint(it.center, c);
    const d = c.distanceToSquared(it.center); if (d < best) { best = d; it.dot = c.toArray(); }
  }
  return it.dot;
}
export function pinLayer(v, view, el) {
  const box = el('div', { class: 'cv-pins', hidden: true });         // in the page only while it has labels
  let list = [], timer = 0;
  const point = (p) => {
    const it = v.items[p.k], q = new v.THREE.Vector3(); if (p.at) q.fromArray(p.at); else if (it) q.copy(it.center); else return null;
    const b = p.on && v.bodies.find((x) => x.n === p.on); if (it) q.applyMatrix4(it.holder.matrix); else if (b) q.applyMatrix4(b.M); return q;
  };
  // Each label tries a few spots around its dot and takes the calmest: on screen, off the other labels, dots and lines, nearest its
  // own dot, and where it already was (so nothing jumps while the view turns). Three rounds, so the first can make room for the last.
  function place() {
    if (box.hidden) return; const { l, r, t, b } = v.inset, W = view.clientWidth - r, H = view.clientHeight - b, on = [];
    list.forEach((p, i) => {
      const d = box.children[i], q = point(p); if (!d) return; if (!q) { d.hidden = true; return; }
      const [x, y] = v.toScreen(q), out = x < l || y < t || x > W || y > H; d.hidden = out; if (out) return;
      const s = d.lastChild; on.push({ d, s, x, y, w: s.offsetWidth, h: s.offsetHeight, want: p.lean = leans(p.lean, x, l, W), up: p.down ? 1 : -1, was: p.spot, p });
    });
    const spots = (o) => SPOTS.map(([same, f0, d0], n) => { const far = f0 * (o.p.away || 1), dy = d0 * (o.p.away || 1), id = `${same ? o.want : !o.want} ${far} ${dy}`;
      const right = same ? o.want : !o.want, x = right ? o.x + far : o.x - far - o.w, y = o.y + o.up * dy - o.h / 2;
      const tx = Math.max(l + 6, Math.min(x, W - o.w - 6)), ty = Math.max(t + 8, Math.min(y, H - o.h - 8));
      return { id, x: tx, y: ty, ex: right ? tx : tx + o.w, ey: ty + o.h / 2, cost: n + 0.6 * (Math.abs(tx - x) + Math.abs(ty - y)) - (o.was === id ? 6 : 0) };
    });
    const clash = (o, c) => on.reduce((sum, u) => {
      if (u === o) return sum; const k = u.at, mx = c.x + o.w / 2, my = c.y + o.h / 2; if (Math.hypot(mx - u.x, my - u.y) < Math.hypot(mx - o.x, my - o.y)) sum += 15; if (c.x - 5 < u.x && u.x < c.x + o.w + 5 && c.y - 5 < u.y && u.y < c.y + o.h + 5) sum += 25; if (!k) return sum;
      if (c.x < k.x + u.w + 6 && k.x < c.x + o.w + 6 && c.y < k.y + u.h + 6 && k.y < c.y + o.h + 6) sum += 100;
      return sum + (crosses([o.x, o.y, c.ex, c.ey], [u.x, u.y, k.ex, k.ey]) ? 30 : 0);
    }, 0);
    let best = null;                                  // from both ends of the list: who chooses first decides who gets the good side
    for (const order of [on, [...on].reverse()]) {
      for (const o of on) o.at = null; let sum = 0;
      for (let round = 0; round < 3; round++) for (const o of order) o.at = spots(o).map((c) => ({ ...c, cost: c.cost + clash(o, c) })).reduce((a, c) => (c.cost < a.cost ? c : a));
      for (const o of on) sum += o.at.cost; if (!best || sum < best.sum - 1e-6) best = { sum, at: on.map((o) => o.at) };
    }
    on.forEach((o, i) => { o.at = best.at[i]; });
    for (const { d, s, x, y, at, p } of on) {
      p.spot = at.id; d.firstChild.style.cssText = `left:${x}px;top:${y}px;width:${Math.hypot(at.ex - x, at.ey - y)}px;transform:rotate(${Math.atan2(at.ey - y, at.ex - x)}rad)`; s.style.cssText = `left:${at.x}px;top:${at.y}px`;
    }
  }
  function see() {
    clearTimeout(timer); timer = setTimeout(() => { if (box.hidden) return; const r = v.canvas.getBoundingClientRect();
      list.forEach((p, i) => { const q = point(p); if (!q) return; const s = v.toScreen(q), h = v.hitAt(s[0] + r.left, s[1] + r.top), c = v.camera.position;
        box.children[i]?.classList.toggle('back', !!h && h.it.k !== p.k && h.h.point.distanceTo(c) < q.distanceTo(c) - 0.03 * v.cam.R); }); }, 180);
  }
  const off = v.on('change', () => { place(); see(); });
  return {
    set(pins) { const old = list; list = (pins || []).map((p, i) => ({ ...p, ...(old[i]?.k === p.k ? { spot: old[i]?.spot, lean: old[i]?.lean } : {}) })); box.textContent = ''; for (const p of list) box.append(el('div', { class: 'cv-pin' + (p.c ? ' ' + p.c : '') }, el('i'), el('span', { text: p.t }))); box.hidden = !list.length; if (list.length) view.append(box); else box.remove(); place(); see(); },
    get list() { return list; }, place, box, remove() { off(); clearTimeout(timer); box.remove(); },
  };
}

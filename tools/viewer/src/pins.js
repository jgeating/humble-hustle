// Labels on the model: a dot at a point, a short line and a few words up and out from it. Used by simulation results,
// presets and modules. A pin: { at: [x, y, z] in model coordinates at the file's pose, t: 'words', k: the part it rides on
// (number, optional) or on: 'body name' }. Without `at`, the middle of part k. They fade when something is in front.
export function pinLayer(v, view, el) {
  const box = el('div', { class: 'cv-pins', hidden: true });         // in the page only while it has labels
  let list = [], timer = 0;
  const point = (p) => {
    const it = v.items[p.k], q = new v.THREE.Vector3(); if (p.at) q.fromArray(p.at); else if (it) q.copy(it.center); else return null;
    const b = p.on && v.bodies.find((x) => x.n === p.on); if (it) q.applyMatrix4(it.holder.matrix); else if (b) q.applyMatrix4(b.M); return q;
  };
  function place() {
    if (box.hidden) return; const { l, r, t, b } = v.inset, W = view.clientWidth - r, H = view.clientHeight - b, used = [];
    list.forEach((p, i) => {
      const d = box.children[i], q = point(p); if (!d) return; if (!q) { d.hidden = true; return; }
      const [x, y] = v.toScreen(q), out = x < l || y < t || x > W || y > H; d.hidden = out; if (out) return;
      const s = d.lastChild, w = s.offsetWidth, h = s.offsetHeight, right = x > (W + l) / 2 ? x + 46 + w < W - 8 : x - 46 - w < l + 8, up = p.down ? -1 : 1;
      let ty = Math.max(t + 8, Math.min(H - h - 8, y - up * 46 - h / 2)); while (used.some((u) => u.right === right && Math.abs(u.y - ty) < h + 6)) ty += h + 6; used.push({ right, y: ty });
      const tx = Math.max(l + 6, Math.min(right ? x + 46 : x - 46 - w, W - w - 6)), ex = right ? tx : tx + w, ey = ty + h / 2;
      d.firstChild.style.cssText = `left:${x}px;top:${y}px;width:${Math.hypot(ex - x, ey - y)}px;transform:rotate(${Math.atan2(ey - y, ex - x)}rad)`; s.style.cssText = `left:${tx}px;top:${ty}px`;
    });
  }
  function see() {
    clearTimeout(timer); timer = setTimeout(() => { if (box.hidden) return; const r = v.canvas.getBoundingClientRect();
      list.forEach((p, i) => { const q = point(p); if (!q) return; const s = v.toScreen(q), h = v.hitAt(s[0] + r.left, s[1] + r.top), c = v.camera.position;
        box.children[i]?.classList.toggle('back', !!h && h.it.k !== p.k && h.h.point.distanceTo(c) < q.distanceTo(c) - 0.03 * v.cam.R); }); }, 180);
  }
  const off = v.on('change', () => { place(); see(); });
  return {
    set(pins) { list = pins || []; box.textContent = ''; for (const p of list) box.append(el('div', { class: 'cv-pin' + (p.c ? ' ' + p.c : '') }, el('i'), el('span', { text: p.t }))); box.hidden = !list.length; if (list.length) view.append(box); else box.remove(); place(); see(); },
    get list() { return list; }, place, box, remove() { off(); clearTimeout(timer); box.remove(); },
  };
}

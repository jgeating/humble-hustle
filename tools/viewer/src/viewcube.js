// The view cube, top right of the view (as Fusion's ViewCube and Onshape's view cube):
//   a click on a face looks straight at it; on an edge, from between its two faces; on a corner, from that corner
//   (an isometric view); a drag on the cube turns the model; the house goes home (isometric, fitted);
//   the two curved arrows roll the view 90° about the screen's axis.
// Plain DOM in CSS 3D (no second WebGL canvas): each face is a 3 × 3 grid of cells, and a cell's direction is its
// face's normal plus the neighbours it touches. Z is up and Front looks along +y, as everywhere in the viewer.
const FACES = [            // name, outward normal, the face's right and up (world), so its label reads upright
  ['Front', [0, -1, 0], [1, 0, 0], [0, 0, 1]], ['Back', [0, 1, 0], [-1, 0, 0], [0, 0, 1]],
  ['Right', [1, 0, 0], [0, 1, 0], [0, 0, 1]], ['Left', [-1, 0, 0], [0, -1, 0], [0, 0, 1]],
  ['Top', [0, 0, 1], [1, 0, 0], [0, 1, 0]], ['Bottom', [0, 0, -1], [1, 0, 0], [0, -1, 0]],
];
const SIZE = 64, ANIM_MS = 260;

export function viewCube(v, view, { onHome } = {}) {
  const THREE = v.THREE, el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt) e.textContent = txt; return e; };
  const box = el('div', 'cv-cube'), stage = el('div', 'cv-cube-stage'), faces = [];
  box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'View cube');
  for (const [name, n, u, w] of FACES) {
    const f = el('div', 'cv-cube-face'); f.append(el('span', 'cv-cube-label', name));
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
      const d = [0, 1, 2].map((k) => n[k] + (i - 1) * u[k] + (1 - j) * w[k]), c = el('i', 'cv-cube-cell' + (i === 1 && j === 1 ? ' mid' : i !== 1 && j !== 1 ? ' corner' : ' edge'));
      c.dataset.dir = d.join(',');
      c.dataset.tip = i === 1 && j === 1 ? `${name} view` : i !== 1 && j !== 1 ? 'Look from this corner' : 'Look from between these two faces';
      f.append(c);
    }
    stage.append(f); faces.push({ f, n: new THREE.Vector3(...n), u: new THREE.Vector3(...u), w: new THREE.Vector3(...w) });
  }
  const svgBtn = (cls, tip, path) => { const b = el('button', 'cv-cube-btn ' + cls); b.type = 'button'; b.dataset.tip = tip; b.setAttribute('aria-label', tip.split(':')[0]);
    b.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${path}</svg>`; return b; };
  const home = svgBtn('home', 'Home: isometric, everything in view (Shift+7, F)', '<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>');
  const rl = svgBtn('rl', 'Roll the view 90° to the left', '<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');
  const rr = svgBtn('rr', 'Roll the view 90° to the right', '<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');
  box.append(stage, home, rl, rr); view.append(box);

  // the cube turns with the camera: a world direction w is (w · camera right, -(w · camera up), w · camera back) in CSS
  const inv = new THREE.Quaternion(), t = new THREE.Vector3();
  const css = (w) => { t.copy(w).applyQuaternion(inv); return [t.x, -t.y, t.z]; };
  function draw() {
    inv.copy(v.cam.q).invert(); const h = SIZE / 2;
    for (const { f, n, u, w } of faces) {
      const a = css(u), b = css(w).map((x) => -x), c = css(n);
      f.style.transform = `matrix3d(${a[0]},${a[1]},${a[2]},0,${b[0]},${b[1]},${b[2]},0,${c[0]},${c[1]},${c[2]},0,${c[0] * h},${c[1] * h},${c[2] * h},1)`;
      f.classList.toggle('back', c[2] < 0.02);
    }
  }

  // a smooth turn to a direction, ending fitted, as the cube does in Fusion and Onshape
  let anim = 0;
  function go(dir, done) {
    v.restPivot();                                     // the target back to the model's depth, so the way there is straight
    const q0 = v.cam.q.clone(), t0 = v.cam.target.clone(), d0 = v.cam.dist;
    v.view(dir);                                       // where it ends: that direction, everything in view
    const q1 = v.cam.q.clone(), t1 = v.cam.target.clone(), d1 = v.cam.dist, s = performance.now(), my = ++anim;
    v.cam.q.copy(q0); v.cam.target.copy(t0); v.cam.dist = d0; v.place();
    (function step(now) {
      if (my !== anim) return;
      const k = Math.min(1, (now - s) / ANIM_MS), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      v.cam.q.slerpQuaternions(q0, q1, e); v.cam.target.lerpVectors(t0, t1, e); v.cam.dist = d0 + (d1 - d0) * e; v.place();
      if (k < 1) requestAnimationFrame(step); else done?.();
    })(s);
  }

  // click a cell to look from it; drag anywhere on the cube to turn
  let drag = null;
  box.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.cv-cube-btn')) return;
    e.preventDefault(); e.stopPropagation(); box.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, moved: 0, cell: e.target.closest('.cv-cube-cell') };
  });
  box.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.moved > 3) { anim++; v.turn(-dx * 0.012, -dy * 0.012, v.restPivot()); }
  });
  const up = () => { if (drag && drag.moved <= 3 && drag.cell) go(drag.cell.dataset.dir.split(',').map(Number)); drag = null; };
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', () => { drag = null; });
  box.addEventListener('pointerover', (e) => { const c = e.target.closest('.cv-cube-cell'); box.querySelectorAll('.hot').forEach((x) => x.classList.remove('hot')); if (c) for (const x of box.querySelectorAll(`[data-dir="${c.dataset.dir}"]`)) x.classList.add('hot'); });
  box.addEventListener('pointerleave', () => box.querySelectorAll('.hot').forEach((x) => x.classList.remove('hot')));
  home.onclick = () => (onHome ? onHome() : go([1, -1, 1]));
  rl.onclick = () => { anim++; v.roll(Math.PI / 2); }; rr.onclick = () => { anim++; v.roll(-Math.PI / 2); };
  v.on('frame', draw); draw();
  return { el: box, go, draw };
}

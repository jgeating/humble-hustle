// Penny project pages: pad demo, signal path, picture explorer, 3-D box, videos that play when seen.
// Each part starts only if its element is on the page. No data leaves the page and nothing talks to the robot.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ── Pad demo: the firmware's own formulas (one foot's pressure point against the other's) ──
  const HALF = 175, REACH = 110; // mm: pressure travel that counts as full lean; how far the demo lets a foot go
  $$('.pn-pads').forEach((root) => {
    const s = { l: 0, r: 0, w: 50 };
    const presets = { 'Stand still': [0, 0, 50], Forward: [80, 80, 50], Backward: [-80, -80, 50], 'Slide right': [0, 0, 80], 'Spin right': [80, -80, 50], 'Carve right': [95, 10, 62] };
    root.innerHTML = `<div class="pn-row">${Object.keys(presets).map((k) => `<button type="button" class="pn-btn" data-k="${k}">${k}</button>`).join('')}</div>
      <div class="pn-two"><div><p class="pn-h">Your feet, from above</p><svg viewBox="0 0 300 300" role="img" aria-label="Two foot pads with a pressure point on each">
        ${[['l', 28], ['r', 156]].map(([f, x]) => `<rect x="${x}" y="30" width="116" height="240" rx="12" fill="var(--soft)" stroke="var(--line)"/><line x1="${x}" x2="${x + 116}" y1="150" y2="150" stroke="var(--line)" stroke-dasharray="4 4"/><circle data-f="${f}" cx="${x + 58}" cy="150" r="20" fill="var(--accent)" style="cursor:grab;touch-action:none"/>`).join('')}
        <text x="150" y="20" text-anchor="middle" font-size="13" fill="var(--muted)">toes</text><text x="150" y="292" text-anchor="middle" font-size="13" fill="var(--muted)">heels</text></svg></div>
      <div><p class="pn-h">What the wheels do</p><svg viewBox="0 0 300 300" role="img" aria-label="Penny from above with four steered wheels"><rect x="40" y="40" width="220" height="220" rx="34" fill="var(--soft)" stroke="var(--line)"/><text x="150" y="28" text-anchor="middle" font-size="13" fill="var(--muted)">front</text><g class="wheels"></g><g class="move"></g></svg></div></div>
      <p class="pn-out" aria-live="polite"></p>
      <div class="pn-sl"><label>Left foot<input type="range" min="-110" max="110" data-s="l"><output></output></label><label>Right foot<input type="range" min="-110" max="110" data-s="r"><output></output></label><label>Weight on right foot<input type="range" min="10" max="90" data-s="w"><output></output></label></div>`;
    const wheels = $('.wheels', root), move = $('.move', root), out = $('.pn-out', root), ang = [0, 0, 0, 0];
    const arrow = (x, y, dx, dy, c, w) => { const n = Math.hypot(dx, dy); if (n < 13) return ''; const ux = dx / n, uy = dy / n, h = 5 + w * 1.6, tx = x + dx, ty = y + dy;
      return `<line x1="${x}" y1="${y}" x2="${tx - ux * h}" y2="${ty - uy * h}" stroke="${c}" stroke-width="${w}"/><path d="M${tx} ${ty}L${tx - ux * h - uy * h * .55} ${ty - uy * h + ux * h * .55}L${tx - ux * h + uy * h * .55} ${ty - uy * h - ux * h * .55}Z" fill="${c}"/>`; };
    const draw = () => {
      const wr = s.w / 100, wl = 1 - wr;
      const X = wr - wl, Y = (wl * s.l + wr * s.r) / HALF, Z = (s.l - s.r) / HALF; // right +, forward +, clockwise +
      $$('circle[data-f]', root).forEach((c) => { const f = c.dataset.f; c.setAttribute('cy', 150 - s[f]); c.setAttribute('r', 11 + 20 * (f === 'l' ? wl : wr)); });
      $$('input', root).forEach((i) => { const k = i.dataset.s, v = s[k]; i.value = v; i.nextElementSibling.textContent = k === 'w' ? `${v} %` : Math.abs(v) < 5 ? 'centered' : v > 0 ? 'toes' : 'heels'; });
      const still = Math.hypot(X, Y) < .06 && Math.abs(Z) < .06;
      wheels.innerHTML = [[-75, 75], [75, 75], [-75, -75], [75, -75]].map(([x, y], i) => {
        const vx = X + Z * y / 106, vy = Y - Z * x / 106, v = Math.hypot(vx, vy); // body speed + turn, at this wheel
        if (v > .05) { const a = Math.atan2(vx, vy) * 180 / Math.PI; ang[i] = a - 180 * Math.round((a - ang[i]) / 180); } // steer the short way; the wheel may run backward
        const cx = 150 + x, cy = 150 - y;
        return `<g transform="rotate(${ang[i]} ${cx} ${cy})"><rect x="${cx - 9}" y="${cy - 24}" width="18" height="48" rx="6" fill="var(--ink)"/></g>` + (still ? '' : arrow(cx, cy, vx * 62, -vy * 62, 'var(--accent)', 3.5)); }).join('');
      let m = arrow(150, 150, X * 80, -Y * 80, '#c2501a', 6);
      if (Math.abs(Z) > .06) { const e = clamp(Math.abs(Z), .2, 1) * 2.4, g = Math.sign(Z), p = (t) => [150 + 34 * Math.sin(t * g), 150 - 34 * Math.cos(t * g)], [x1, y1] = p(-e / 2), [x2, y2] = p(e / 2), d = 14;
        const tx = Math.cos(e / 2) * g, ty = Math.sin(e / 2); m += `<path d="M${x1} ${y1}A34 34 0 ${e > Math.PI ? 1 : 0} ${g > 0 ? 1 : 0} ${x2} ${y2}" fill="none" stroke="#c2501a" stroke-width="5"/>` + arrow(x2 - tx * 2, y2 - ty * 2, tx * d, ty * d, '#c2501a', 4); }
      move.innerHTML = m;
      const go = [Y > .06 ? 'speeds up forward' : Y < -.06 ? 'speeds up backward' : '', X > .06 ? 'slides right' : X < -.06 ? 'slides left' : '', Z > .06 ? 'turns right' : Z < -.06 ? 'turns left' : ''].filter(Boolean);
      out.textContent = still ? 'Centered: Penny asks for nothing new.' : `Penny ${go.length > 1 ? go.slice(0, -1).join(', ') + ' and ' + go.at(-1) : go[0]}.`;
      $$('.pn-btn', root).forEach((b) => b.setAttribute('aria-pressed', presets[b.dataset.k].join() === [s.l, s.r, s.w].join()));
    };
    $$('.pn-btn', root).forEach((b) => b.addEventListener('click', () => { [s.l, s.r, s.w] = presets[b.dataset.k]; draw(); }));
    $$('input', root).forEach((i) => i.addEventListener('input', () => { s[i.dataset.s] = +i.value; draw(); }));
    $$('circle[data-f]', root).forEach((c) => { const svg = c.ownerSVGElement;
      c.addEventListener('pointerdown', (e) => { e.preventDefault(); c.setPointerCapture(e.pointerId); });
      c.addEventListener('pointermove', (e) => { if (!c.hasPointerCapture(e.pointerId)) return; const b = svg.getBoundingClientRect(); s[c.dataset.f] = Math.round(clamp(150 - (e.clientY - b.top) / b.height * 300, -REACH, REACH)); draw(); }); });
    [s.l, s.r, s.w] = presets['Carve right']; draw();
  });

  // ── Signal path: one made-up lean, run through the same steps as the firmware ──
  const sig = $('#pn-signal');
  if (sig) {
    const AX = {
      y: { name: 'Forward and back', u: 'm/s', au: 'm/s²', lean: 'Both feet press toward the toes, then the heels.', sum: 'the two pressure points, averaged by the weight on each foot' },
      x: { name: 'Sideways', u: 'm/s', au: 'm/s²', lean: 'Weight moves onto the right foot, then the left.', sum: 'weight on the right foot minus the left, divided by the total' },
      z: { name: 'Turning', u: 'rad/s', au: 'rad/s²', lean: 'Left toes and right heel press, then the reverse.', sum: 'the left foot’s pressure point minus the right foot’s' } };
    const GAIN = 20, LIM = 10, SLEW = 20; // the Sport setting, per full lean
    const run = (ax) => { const dt = .01, r = []; let v = 0, w = 0;
      for (let t = 0; t <= 8; t += dt) { const b = (c, h) => Math.exp(-(((t - c) / h) ** 4)); const lean = .085 * b(1.8, .85) - .085 * b(5.6, .85);
        const ask = ax === 'z' ? GAIN * lean : clamp(GAIN * lean, -LIM, LIM); const pv = v, pw = w;
        v = ax === 'z' ? v + clamp(ask - v, -SLEW * dt, SLEW * dt) : v + ask * dt; w += (v - w) * dt / .08;
        r.push([t, lean * 100, ask, v, w, ax === 'z' ? w : (w - pw) / dt]); } return r; };
    const stages = (ax) => { const a = AX[ax], z = ax === 'z'; return [
      ['Feel the feet', 'Lean', '%', `Eight load cells give each foot’s weight and pressure point. The lean for this direction is ${a.sum}. ${a.lean}`],
      ['Turn lean into a request', z ? 'Turn rate asked' : 'Acceleration asked', z ? a.u : a.au, z ? 'Twist sets how fast to turn. More twist, faster turn; back to center, the turn stops.' : 'Lean sets how hard to speed up, not how fast to go. That helps bring the board back under a leaning rider. A small second term reacts to how quickly the lean changes; this example leaves it out.'],
      ['Set a target speed', z ? 'Target turn rate' : 'Target speed', a.u, z ? 'The target moves toward the request no faster than a set limit.' : 'The request is added up over time into a speed, with limits on both. Centered means keep going at this speed; to slow down, lean the other way.'],
      ['Point and drive the wheels', 'From the wheels', a.u, 'Each wheel gets its own angle and speed so that together they make the move. A wheel that is still turning to its angle drives less, so it doesn’t scrub.'],
      ['Penny moves, you react', z ? 'Turn rate felt' : 'Acceleration felt', z ? a.u : a.au, 'The IMU, a chip that senses turning and acceleration, measures what the board really did. You feel it, shift your weight, and the loop starts again. The rider is part of the control system.']]; };
    let ax = 'y', st = 0, at = 190, rows;
    sig.innerHTML = `<div class="pn-row">${Object.entries(AX).map(([k, a]) => `<button type="button" class="pn-btn" data-a="${k}">${a.name}</button>`).join('')}</div><div class="pn-path"></div><p class="pn-out" style="font-size:15px;font-weight:400;min-height:4.6em"></p><canvas class="pn-plot" role="img" aria-label="Five signals over eight seconds, from lean to motion"></canvas><p class="pn-note">Example, not a recorded ride: a made-up lean run through a simplified copy of the firmware’s steps with the Sport setting. Move across the plot to read values.</p>`;
    const cv = $('canvas', sig), path = $('.pn-path', sig), txt = $('.pn-out', sig);
    const plot = () => { const css = getComputedStyle(document.documentElement), C = (n) => css.getPropertyValue(n).trim(), W = cv.clientWidth, H = cv.clientHeight, d = devicePixelRatio || 1; if (!W) return;
      cv.width = W * d; cv.height = H * d; const g = cv.getContext('2d'); g.scale(d, d); g.font = `12px ${C('--f') || 'sans-serif'}`; const S = stages(ax), h = (H - 18) / 5, L = 4, R = W - 4, X = (t) => L + (R - L) * t / 8;
      S.forEach((s, i) => { const on = i === st, y0 = i * h, m = Math.max(...rows.map((r) => Math.abs(r[i + 1]))) * 1.1 || 1, mid = y0 + 18 + (h - 20) / 2, Y = (v) => mid - v / m * (h - 22) / 2;
        if (on) { g.fillStyle = C('--accent-soft'); g.fillRect(0, y0, W, h); }
        g.strokeStyle = C('--line'); g.lineWidth = 1; g.beginPath(); g.moveTo(L, mid); g.lineTo(R, mid); g.stroke();
        g.strokeStyle = on ? C('--accent') : C('--muted'); g.lineWidth = on ? 2.5 : 1.5; g.beginPath(); rows.forEach((r, j) => (j ? g.lineTo : g.moveTo).call(g, X(r[0]), Y(r[i + 1]))); g.stroke();
        g.fillStyle = on ? C('--ink') : C('--muted'); g.textAlign = 'left'; g.fillText(s[1], L + 2, y0 + 13);
        g.textAlign = 'right'; g.fillText(`${rows[at][i + 1].toFixed(1).replace('-0.0', '0.0')} ${s[2]}`, R - 2, y0 + 13); });
      g.strokeStyle = C('--ink'); g.lineWidth = 1; g.beginPath(); g.moveTo(X(rows[at][0]), 0); g.lineTo(X(rows[at][0]), H - 18); g.stroke();
      g.fillStyle = C('--muted'); for (let t = 0; t <= 8; t += 2) { g.textAlign = t === 0 ? 'left' : t === 8 ? 'right' : 'center'; g.fillText(`${t} s`, X(t), H - 4); } };
    const draw = () => { const S = stages(ax); path.innerHTML = S.map((s, i) => `<button type="button" class="pn-btn" data-i="${i}" aria-pressed="${i === st}">${i + 1}. ${s[0]}<small>${s[1]}</small></button>`).join(''); txt.textContent = S[st][3];
      $$('[data-a]', sig).forEach((b) => b.setAttribute('aria-pressed', b.dataset.a === ax)); plot(); };
    sig.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a) { ax = b.dataset.a; rows = run(ax); } else { st = +b.dataset.i; } const i = b.dataset.i; draw(); if (i) $(`[data-i="${i}"]`, sig).focus(); });
    cv.addEventListener('pointermove', (e) => { const b = cv.getBoundingClientRect(); at = clamp(Math.round((e.clientX - b.left) / b.width * (rows.length - 1)), 0, rows.length - 1); plot(); });
    rows = run(ax); draw(); new ResizeObserver(plot).observe(cv); new MutationObserver(plot).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // ── Picture explorer: numbered pins on a picture, text and photo beside it ──
  $$('.pn-explore').forEach((root) => {
    const side = $('.pn-side', root), stages = $$('.pn-stage', root);
    const pick = (b) => { $$('.pn-pin', b.parentElement).forEach((p) => p.setAttribute('aria-pressed', p === b)); const d = b.dataset;
      side.innerHTML = `${d.img ? `<img src="${d.img}" alt="${d.t}">` : ''}<strong>${b.textContent}. ${d.t}</strong><p>${d.d}</p>`; };
    root.addEventListener('click', (e) => { const p = e.target.closest('.pn-pin'), t = e.target.closest('[data-stage]:not(.pn-stage)'); if (p) pick(p);
      if (t) { stages.forEach((s) => { s.hidden = s.dataset.stage !== t.dataset.stage; if (!s.hidden) pick($('.pn-pin[aria-pressed=true]', s) || $('.pn-pin', s)); }); $$('.pn-row [data-stage]', root).forEach((b) => b.setAttribute('aria-pressed', b === t)); } });
    $$('.pn-pin', root).forEach((p) => p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(p); }));
    pick($('.pn-pin', root));
  });

  // ── 3-D box: loads the viewer and the model only when asked ──
  $$('.pn-3d').forEach((box) => { const b = $('button', box); let v;
    b.addEventListener('click', () => { if (v) return;
      if (!$('script[src="/cadview/cadview.js"]')) { const s = document.createElement('script'); s.type = 'module'; s.src = '/cadview/cadview.js'; document.head.append(s); }
      v = document.createElement('cad-view'); v.setAttribute('src', box.dataset.src); v.setAttribute('ui', 'full'); box.append(v); b.remove();      // the viewer has its own full screen button
      $('p', box).textContent = 'Drag to turn it. Ctrl + scroll or pinch to zoom.'; });
    document.addEventListener('fullscreenchange', () => { if (!v) return; const f = document.fullscreenElement === v; v.style.width = f ? '100vw' : '100%'; v.style.height = f ? '100vh' : '440px'; setTimeout(() => dispatchEvent(new Event('resize')), 80); }); });

  // ── Silent clips play while on screen (not for readers who asked for less motion) ──
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: .3 });
    const go = () => setTimeout(() => $$('video.pn-auto').forEach((v) => io.observe(v)), 500);      // the page first, then the clips
    if (document.readyState === 'complete') go(); else addEventListener('load', go); } else $$('video.pn-auto').forEach((v) => { v.controls = true; });
})();

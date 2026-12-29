// Play a motion: several joints driven together through one repeating cycle (wings beating, a gait, a linkage).
// The motion is data, in the file or in the index (FORMAT.md, Motions); this plays it, with one bar at the bottom of
// the view: play / pause, where in the cycle, how fast, and back to rest. It is a drawing of the motion, not a simulation.
const TAU = 2 * Math.PI;

// One joint's value at u (0 to 1 through the cycle). A wave: c + a sin(2π x u + ph), k squares its ends off (a wing that
// holds its angle and flips); or q, evenly spaced values over the cycle, joined by straight lines.
export function valueAt(j, u, home = 0) {
  if (j.q) { const n = j.q.length, f = (((u % 1) + 1) % 1) * n, i = Math.floor(f) % n; return j.q[i] + (j.q[(i + 1) % n] - j.q[i]) * (f - Math.floor(f)); }
  const s = Math.sin(TAU * (j.x || 1) * u + (j.ph || 0) * Math.PI / 180), w = j.k ? Math.tanh(j.k * s) / Math.tanh(j.k) : s;
  return (j.c ?? home) + (j.a || 0) * w;
}
export function poseAt(m, u, homes = {}) {
  return Object.fromEntries(Object.entries(m.joints || {}).map(([b, j]) => [b, valueAt(j, u, homes[b])]));
}

const SPEEDS = [0.25, 0.5, 1, 2];

// tools: { v, view, host, el, btn, ibtn, press, onStep }
export function motionBar({ v, view, host, el, btn, ibtn, press, compact }) {
  let list = [], cur = null, u = null, playing = false, last = 0, speed = 1, raf = 0, homes = {}, mine = false;
  const play = btn('', 'Play or pause. Paused, the pose stays: turn it, cut it, measure it', { class: 'cv-playbtn', 'data-key': 'Shift+Space', 'aria-pressed': 'false', onclick: () => toggle() });
  const icon = el('i', { 'aria-hidden': 'true' }), label = el('span'); play.append(icon, label);
  const pick = el('select', { 'aria-label': 'Motion', hidden: true, onchange: () => { choose(list[+pick.value]); if (u !== null) step(u); } });
  const scrub = el('input', { type: 'range', min: 0, max: 1, step: 0.001, value: 0, 'aria-label': 'Where in the cycle', 'data-tip': 'Where in the cycle: drag to look at one moment', oninput: () => { stop(); step(+scrub.value); } });
  const rate = btn('1×', 'Speed: click for the next one', { class: 'cv-rate', onclick: () => { speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; draw(); } });
  const rest = ibtn('undo', 'Back to rest: every joint as in the file', { label: 'Back to rest', onclick: () => { stop(); u = null; v.resetPose(); draw(); } });
  const bar = el('div', { class: 'cv-play', role: 'group', 'aria-label': 'Motion', hidden: true }, play, ...(compact ? [] : [pick, scrub, rate, rest])); view.append(bar);

  function draw() {
    const any = !!list.length; bar.hidden = !any; host.classList.toggle('cv-hasplay', any); if (!any) return;
    press(play, playing); play.classList.toggle('on', playing); label.textContent = list.length > 1 && !compact ? (playing ? 'Pause' : 'Play') : cur.n;
    play.setAttribute('aria-label', (playing ? 'Pause: ' : 'Play: ') + cur.n); if (cur.note) play.dataset.tip = cur.note;
    scrub.value = u ?? 0; rate.textContent = speed + '×'; rest.disabled = u === null;
  }
  function choose(m) { cur = m; homes = Object.fromEntries(v.joints.map((j) => [j.body, j.home])); pick.value = list.indexOf(m); draw(); }
  function step(x) { u = ((x % 1) + 1) % 1; mine = true; v.setPose(poseAt(cur, u, homes)); mine = false; scrub.value = u; rest.disabled = false; }
  function tick(t) {
    if (!playing) return; raf = requestAnimationFrame(tick);
    const dt = Math.min(100, t - last) / 1000; last = t; step(u + dt * (cur.hz || 0.5) * speed);
  }
  function start() { if (!cur || playing) return; playing = true; u ??= 0; last = performance.now(); raf = requestAnimationFrame(tick); draw(); }
  function stop() { if (!playing) return; playing = false; cancelAnimationFrame(raf); v.refresh(); draw(); }
  function toggle() { if (playing) stop(); else start(); }
  // a joint moved by hand (Pose menu, a saved view, a link): the hand wins
  v.on('pose', () => { if (mine) return; stop(); u = null; draw(); });

  return {
    // a model has loaded. The same motion on the next model carries on where it was, so designs compare in step.
    load(m, extra) {
      const has = new Set(v.joints.map((j) => j.body)), was = cur?.n, run = playing, at = u;
      list = (extra || m.motions || []).filter((x) => { const miss = Object.keys(x.joints || {}).filter((b) => !has.has(b)); if (miss.length) console.warn(`cadview: motion "${x.n}" names joints this model does not have: ${miss.join(', ')}`); return Object.keys(x.joints || {}).some((b) => has.has(b)); });
      playing = false; cancelAnimationFrame(raf); u = null; cur = null;
      pick.textContent = ''; pick.hidden = list.length < 2; list.forEach((x, i) => pick.append(el('option', { value: i, text: x.n })));
      if (list.length) { const same = list.find((x) => x.n === was); choose(same || list[0]); if (same && at !== null) { step(at); if (run) start(); } }
      draw();
    },
    toggle, start, stop, play(m) { stop(); choose(m); start(); }, get playing() { return playing; }, get motions() { return list; }, get at() { return u; }, seek(x) { stop(); if (cur) { step(x); draw(); } },
  };
}

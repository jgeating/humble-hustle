// One time for every mode: the moment you stopped at in one is the moment the next one shows. Trimmed to a stretch (a, b),
// at any speed, looping or not. No drawing, no DOM.
export const SPEEDS = [0.02, 0.05, 0.1, 0.25, 0.5, 1, 2];
export function createClock() {
  const subs = new Set(); let t0 = 0, t1 = 1;
  const c = {
    t: 0, a: 0, b: 1, speed: 0.25, playing: false, loop: true,
    get lo() { return t0; }, get hi() { return t1; }, get trimmed() { return c.a > t0 + 1e-6 || c.b < t1 - 1e-6; },
    on(f) { subs.add(f); return () => subs.delete(f); },
    say(what) { for (const f of [...subs]) f(what); },
    span(lo, hi, keep = false) { const was = c.t; t0 = lo; t1 = hi; c.a = lo; c.b = hi; c.t = keep ? Math.min(hi, Math.max(lo, was)) : lo; c.say('span'); },
    set(t) { c.t = Math.min(t1, Math.max(t0, t)); c.say('time'); },
    // a stretch at least a fiftieth of the whole, so the two handles never close on each other
    trim(a, b) { const m = (t1 - t0) / 50; c.a = Math.max(t0, Math.min(a, b - m)); c.b = Math.min(t1, Math.max(b, c.a + m)); if (c.t < c.a || c.t > c.b) c.t = Math.min(c.b, Math.max(c.a, c.t)); c.say('trim'); },
    play() { if (c.t >= c.b - 1e-6 || c.t < c.a) c.t = c.a; c.playing = true; c.say('play'); },
    pause() { c.playing = false; c.say('play'); },
    toggle() { if (c.playing) c.pause(); else c.play(); },
    faster(k) { let i = SPEEDS.findIndex((s) => s >= c.speed - 1e-9); if (i < 0) i = SPEEDS.length - 1; c.speed = SPEEDS[Math.min(SPEEDS.length - 1, Math.max(0, i + k))]; c.say('speed'); },
    // seconds that have gone by on the wall
    tick(dt) { if (!c.playing) return false; let t = c.t + dt * c.speed; if (t >= c.b) { if (c.loop) t = c.a + ((t - c.b) % Math.max(1e-6, c.b - c.a)); else { t = c.b; c.playing = false; c.t = t; c.say('play'); return true; } } c.t = t; c.say('time'); return true; },
  };
  return c;
}
export const speedName = (s) => (s === 1 ? 'Real time' : s > 1 ? `${s}× faster` : `${+(1 / s).toFixed(1)}× slower`);

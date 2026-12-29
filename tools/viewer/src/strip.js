// A small chart of numbers over a record, with the moment on screen marked and a drag that goes to another moment. Several lines share one scale.
export const LINES = ['#1f77c9', '#e07b1a', '#2a9d6a', '#b0418c', '#7a63c9', '#c23b3b', '#5b6b73', '#b8960c'];
const nice = (x) => { const e = 10 ** Math.floor(Math.log10(Math.abs(x) || 1)), m = Math.abs(x) / e; return Math.sign(x) * (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e; };
export const fmt = (x, d) => { if (x === null || x === undefined || !Number.isFinite(x)) return '–'; const a = Math.abs(x), n = d ?? (a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 1 : 2), s = x.toFixed(n); return (+s === 0 ? (0).toFixed(n) : s).replace('-', '−'); };

// o: { el, clock, height, lines: () => [{ id, c, n, limit }], record: () => Record, u, zero, handles, big }
export function strip(o) {
  const { el, clock } = o, cv = el('canvas', { class: 'cv-strip', style: `height:${o.height || 74}px`, 'aria-label': o.label || 'Over the run' }); let W = 0, H = 0, drag = null, ink = '#111', muted = '#777', line = '#ddd', accent = '#0e7c74', off = [];
  const pad = o.handles ? 9 : 2, span = () => (o.handles ? [clock.lo, clock.hi] : [clock.a, clock.b]);
  const X = (t) => { const [a, b] = span(); return pad + (t - a) / (b - a || 1) * (W - 2 * pad); }, T = (x) => { const [a, b] = span(); return a + (x - pad) / (W - 2 * pad) * (b - a); };
  let back = null, key = '';
  function look() { const c = getComputedStyle(cv), g = (n, d) => c.getPropertyValue(n).trim() || d; ink = g('--cv-ink', ink); muted = g('--cv-muted', muted); line = g('--cv-line', line); accent = g('--cv-accent', accent); }
  function paint() {                                 // everything but the moment, kept as a picture
    const r = Math.min(3, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return false; look();
    cv.width = Math.round(W * r); cv.height = Math.round(H * r); back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height; const g = back.getContext('2d'); g.scale(r, r);
    const f = o.record(), L = o.lines().filter((l) => f?.ch[l.id]); if (!f) return true; let lo = o.zero === false ? Infinity : 0, hi = o.zero === false ? -Infinity : 0;
    const [a, b] = span(); for (const l of L) { const A = f.ch[l.id]; for (let i = 0; i < f.n; i++) if (f.t[i] >= a - 1e-6 && f.t[i] <= b + 1e-6) { lo = Math.min(lo, A[i]); hi = Math.max(hi, A[i]); } }
    if (!Number.isFinite(lo)) { lo = 0; hi = 1; } const lim = L.find((l) => l.limit)?.limit; if (lim && hi > 0.6 * lim) hi = Math.max(hi, lim * 1.04); if (lim && lo < -0.6 * lim) lo = Math.min(lo, -lim * 1.04); if (hi - lo < 1e-9) hi = lo + 1;
    const top = o.handles ? 15 : 5, bot = H - (o.handles ? 5 : 4), Y = (v) => bot - (v - lo) / (hi - lo) * (bot - top);
    for (const p of f.phases) { const x0 = X(Math.max(a, p.t)), x1 = X(Math.min(b, p.to)); if (x1 <= x0) continue; g.fillStyle = p.c || accent; g.globalAlpha = 0.09; g.fillRect(x0, 0, x1 - x0, H); g.globalAlpha = 1; if (o.handles && x1 - x0 > 30) { g.save(); g.beginPath(); g.rect(x0, 0, x1 - x0 - 3, 14); g.clip(); g.fillStyle = muted; g.font = '11px system-ui'; g.fillText(p.n, x0 + 4, 11); g.restore(); } }
    if (lo < 0 && hi > 0) { g.strokeStyle = line; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); g.stroke(); }
    if (lim) for (const s of [lim, -lim]) if (s <= hi && s >= lo) { g.strokeStyle = '#c0392b'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(0, Y(s)); g.lineTo(W, Y(s)); g.stroke(); g.setLineDash([]); }
    for (const l of L) { const A = f.ch[l.id]; g.strokeStyle = l.c; g.lineWidth = l.w || 1.5; g.globalAlpha = l.faint ? 0.3 : 1; g.beginPath(); let on = false; const step = Math.max(1, Math.floor(f.n / (W * 3)));
      for (let i = 0; i < f.n; i += step) { if (f.t[i] < a - 0.05 || f.t[i] > b + 0.05) continue; const x = X(f.t[i]), y = Y(A[i]); if (on) g.lineTo(x, y); else g.moveTo(x, y); on = true; } g.stroke(); g.globalAlpha = 1; }
    if (!o.handles) { g.fillStyle = muted; g.font = '10.5px system-ui'; g.textAlign = 'right'; const u = o.u ? ' ' + o.u : ''; g.fillText(fmt(hi) + u, W - 2, 10); if (lo < 0) g.fillText(fmt(lo), W - 2, H - 3); g.textAlign = 'left'; }
    cv.Y = Y; return true;
  }
  function draw() {
    const f = o.record(), k = [cv.clientWidth, cv.clientHeight, f?.id, ...span().map((x) => x.toFixed(4)), o.lines().map((l) => l.id + l.c + (l.faint ? 1 : 0) + (l.w || '')).join()].join('|'); if (k !== key || !back) { if (!paint()) return; key = k; }
    const g = cv.getContext('2d'), r = cv.width / W; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(back, 0, 0); g.setTransform(r, 0, 0, r, 0, 0); if (!f) return;
    if (o.handles) {
      const a = X(clock.a), b = X(clock.b); g.fillStyle = 'rgba(120,130,130,.28)'; g.fillRect(0, 0, a, H); g.fillRect(b, 0, W - b, H);
      for (const [x, s] of [[a, -1], [b, 1]]) { g.fillStyle = accent; g.beginPath(); g.roundRect(s < 0 ? x - 8 : x, 0, 8, H, s < 0 ? [5, 0, 0, 5] : [0, 5, 5, 0]); g.fill(); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x + s * 4, H / 2 - 5); g.lineTo(x + s * 4, H / 2 + 5); g.stroke(); }
    }
    for (const m of f.marks) { const x = X(m.t); g.fillStyle = m.c || '#c0392b'; g.beginPath(); g.moveTo(x - 4, 0); g.lineTo(x + 4, 0); g.lineTo(x, 6); g.fill(); }
    const x = X(clock.t); g.strokeStyle = ink; g.lineWidth = o.handles ? 2 : 1; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
    for (const l of o.lines()) { const v = f.value(l.id, clock.t); if (v === null || l.faint) continue; g.fillStyle = l.c; g.beginPath(); g.arc(x, cv.Y(v), 3, 0, 7); g.fill(); }
  }
  const at = (e) => T(e.clientX - cv.getBoundingClientRect().left);
  cv.addEventListener('pointerdown', (e) => { e.preventDefault(); const x = e.clientX - cv.getBoundingClientRect().left; drag = o.handles && Math.abs(x - X(clock.a) + 4) < 11 ? 'a' : o.handles && Math.abs(x - X(clock.b) - 4) < 11 ? 'b' : 't'; cv.setPointerCapture(e.pointerId); if (drag === 't') { clock.pause(); clock.set(Math.min(clock.b, Math.max(clock.a, at(e)))); } });
  cv.addEventListener('pointermove', (e) => { const x = e.clientX - cv.getBoundingClientRect().left; if (!drag) { cv.style.cursor = o.handles && (Math.abs(x - X(clock.a) + 4) < 11 || Math.abs(x - X(clock.b) - 4) < 11) ? 'ew-resize' : 'pointer'; return; }
    if (drag === 't') clock.set(Math.min(clock.b, Math.max(clock.a, at(e)))); else if (drag === 'a') { clock.trim(at(e), clock.b); clock.set(clock.a); } else { clock.trim(clock.a, at(e)); clock.set(clock.b); } });
  cv.addEventListener('pointerup', () => { drag = null; }); cv.addEventListener('pointercancel', () => { drag = null; });
  if (o.handles) cv.addEventListener('dblclick', () => clock.trim(clock.lo, clock.hi));
  const ro = new ResizeObserver(() => { key = ''; draw(); }); ro.observe(cv); off.push(() => ro.disconnect(), clock.on(() => draw()));
  return { el: cv, draw, fresh() { key = ''; draw(); }, remove() { for (const f of off) f(); cv.remove(); } };
}

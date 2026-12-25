// Actuation: every drive on its own torque and speed chart, and how hard it works at this moment. Study: kinds (a motor's limits)
// and drives (which part, which channels of the record). The arrow at a joint is the torque there, a full arrow being its limit.
import { Turn, heat, HEAT } from '../arrows.js';
import { kit, icon, kitCSS } from './kit.js';
import { fmt, LINES } from '../strip.js';
let S = null;
export default {
  id: 'actuation', name: 'Actuation', tip: 'What each motor does against what it can do', icon: icon('<circle cx="8" cy="8" r="5.2"/><circle cx="8" cy="8" r="1.6"/><path d="M8 2.8V.9M8 15.1v-1.9M2.8 8H.9M15.1 8h-1.9"/>'),
  stage: { cam: 'still' }, css: kitCSS + '.cv .cva-map { position:static; width:100%; height:210px; display:block; background:var(--cv-soft); border-radius:8px; }',
  open(ctx, study, st) {
    const { v, el, panel, stage } = ctx, h = study.header, F = stage.records, k = kit(ctx); let kind = st.kind || Object.keys(h.kinds)[0]; const D = h.drives.map((d) => ({ ...d, K: h.kinds[d.kind], ks: v.match(d.parts) }));
    const map = el('canvas', { class: 'cva-map', 'aria-label': 'Torque against speed' }), say = el('p', { class: 'cvm-say' }), box = el('div', { style: 'display:grid;gap:9px' });
    for (const d of D) { const b = v.bodies.find((x) => x.n === d.joint); if (!b?.joint) continue; const o = [...b.joint.o]; if (d.out) { const dir = Math.sign(o[0]) || 1; o[0] += dir * d.out; } d.turn = new Turn({ o: d.out ? along(v, b, d.out) : o, d: b.joint.d, R: d.R || 100, r: Math.min(v.cam.R * 0.0065, 0.08 * (d.R || 100)) }); ctx.addLayer(d.turn.group, { on: b.parent?.n || b.n }); }
    function along(V, b, out) { const d = b.d.clone(), o = b.o.clone(), c = V.items.filter((it) => it.body === b).reduce((s, it) => s.add(it.center), new V.THREE.Vector3()); return o.addScaledVector(d, Math.sign(d.dot(c.sub(o))) * out).toArray(); }
    const seg = k.seg(Object.entries(h.kinds).map(([id, x]) => [id, `${x.n} motors`]), () => kind, (x) => { kind = x; fill(); stage.show(); ctx.changed(); }, 'Which motors');
    function fill() { k.live.length = 0; k.stop(); const mine = D.filter((d) => d.kind === kind), K = h.kinds[kind]; box.replaceChildren(k.bars(mine.map((d, i) => ({ n: d.n, tip: 'Share of its torque limit', get: () => { const x = Math.abs(k.val(d.tq) || 0) / K.peak; return [x, `${fmt(k.val(d.tq), 0)} N·m`, LINES[i]]; } }))), k.chart('Torque', mine.map((d) => d.tq), { d: 0 }), k.chart('Speed', mine.map((d) => d.rpm), { d: 0 }), ...(mine[0].pw ? [k.chart('Output, less than zero is braking', mine.map((d) => d.pw), { d: 0 })] : [])); stage.setLines(mine.map((d) => ({ id: d.tq, n: d.n }))); S && (S.pic = null); }
    panel.append(seg, say, map, box); const load = ctx.study('record'); S = { ctx, k, D, map, say, h, F, get kind() { return kind; }, pic: null }; stage.onRecord(() => { S.pic = null; }); ctx.onTheme(() => { S.pic = null; stage.show(); }); ctx.on('frame', () => {}); fill(); if (st.kind) seg.replaceWith(seg);
    const cols = {}; ctx.pins(st.pins === false ? [] : []); void load; void cols;
  },
  tick(t, f) {
    const { D, k, h, map, say, ctx } = S, { v } = ctx; k.tick(); const col = {}; let worst = null; const mine = D.filter((d) => d.kind === S.kind && f.ch[d.tq] && f.ch[d.rpm]), K = h.kinds[S.kind]; map.hidden = !mine.length;
    for (const d of D) { const has = !!f.ch[d.tq]; if (!has) { if (d.turn) d.turn.group.visible = false; continue; } const x = (f.value(d.tq, t) || 0) / d.K.peak, c = heat(Math.abs(x)); for (const i of d.ks) col[i] = c; d.turn?.set(x, c); if (d.turn) d.turn.group.visible = d.kind === S.kind && has && Math.abs(x) > 0.02; }
    v.setPartColor(col); if (!mine.length) { say.textContent = 'This run does not say what these motors did.'; S.pic = null; return; } if (S.f !== f || S.last !== S.kind || !S.pic) { S.f = f; S.last = S.kind; S.sum = mine.map((d) => { const a = f.ch[d.tq]; let q = 0, hi = 0; for (const x of a) { q += x * x; if (Math.abs(x) > 0.98 * K.peak) hi++; } return { d, rms: Math.sqrt(q / a.length), hi: hi / a.length }; }).sort((a, b) => b.rms - a.rms); worst = S.sum[0]; say.textContent = `Over this run the ${K.n.toLowerCase()} motors average ${fmt(worst.rms, 0)} N·m of effort against a rating of ${K.rated}, and sit at their limit ${fmt(100 * worst.hi, 0)} % of the time.`; }
    chart(t, f, mine, K);
  },
  close() { S?.k.stop(); S = null; }, state() { return S ? { kind: S.kind } : {}; },
};
// the maker's limit as a filled area in all four quarters: right and up it drives, right and down it brakes
function chart(t, f, mine, K) {
  const cv = S.map, r = Math.min(3, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W) return; const css = getComputedStyle(cv), ink = css.getPropertyValue('--cv-ink'), mut = css.getPropertyValue('--cv-muted'), line = css.getPropertyValue('--cv-line');
  let mx = K.curve[K.curve.length - 1][0]; for (const d of mine) { const [a, b] = f.bounds(d.rpm); mx = Math.max(mx, Math.min(1.6 * K.curve[K.curve.length - 1][0], Math.max(-a, b))); } const X = (x) => W / 2 + x / mx * (W / 2 - 8), Y = (y) => H / 2 - y / K.peak * (H / 2 - 16);
  if (!S.pic || S.pic.width !== Math.round(W * r)) {
    const p = S.pic = document.createElement('canvas'); p.width = Math.round(W * r); p.height = Math.round(H * r); const g = p.getContext('2d'); g.scale(r, r); g.fillStyle = 'rgba(46,140,110,.16)'; g.strokeStyle = '#2a9d6a';
    for (const s of [1, -1]) { g.beginPath(); g.moveTo(X(0), Y(0)); K.curve.forEach(([w, T]) => g.lineTo(X(s * w), Y(s * T))); g.closePath(); g.fill(); g.beginPath(); K.curve.forEach(([w, T], i) => (i ? g.lineTo(X(s * w), Y(s * T)) : g.moveTo(X(0), Y(s * T)))); g.stroke(); }
    g.fillStyle = 'rgba(46,140,110,.10)'; g.fillRect(X(-mx), Y(K.rated), X(mx) - X(-mx), Y(-K.rated) - Y(K.rated)); g.strokeStyle = line; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); g.moveTo(X(0), 0); g.lineTo(X(0), H); g.stroke();
    mine.forEach((d, i) => { const a = f.ch[d.tq], b = f.ch[d.rpm]; g.strokeStyle = LINES[i]; g.globalAlpha = 0.28; g.lineWidth = 1; g.beginPath(); for (let j = 0; j < a.length; j++) g[j ? 'lineTo' : 'moveTo'](X(b[j]), Y(a[j])); g.stroke(); }); g.globalAlpha = 1; g.fillStyle = mut; g.font = '11px system-ui'; g.fillText(`${K.peak} N·m, all it has`, X(0) + 4, 11); g.fillText(`${K.rated}, for good`, X(0) + 4, Y(K.rated) - 3); g.textAlign = 'right'; g.fillText(`${Math.round(mx)} rpm`, W - 4, Y(0) - 4); g.fillText('driving', W - 4, 26); g.fillText('braking', W - 4, H - 5); g.textAlign = 'left'; g.fillText('braking', 4, 11); g.fillText('driving', 4, H - 5);
  }
  cv.width = S.pic.width; cv.height = S.pic.height; const g = cv.getContext('2d'); g.drawImage(S.pic, 0, 0); g.scale(r, r);
  mine.forEach((d, i) => { const n = 14; for (let j = n; j >= 0; j--) { const q = t - j * 0.006; if (q < f.t0) continue; g.globalAlpha = j ? 0.5 * (1 - j / n) : 1; g.fillStyle = LINES[i]; g.beginPath(); g.arc(X(f.value(d.rpm, q)), Y(f.value(d.tq, q)), j ? 2.5 : 5, 0, 7); g.fill(); } g.globalAlpha = 1; g.strokeStyle = ink; g.stroke(); });
}

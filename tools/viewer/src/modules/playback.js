// Playback: the machine out in the world, followed by a camera of your choice, with the few numbers you would want beside it.
import { kit, icon, kitCSS } from './kit.js';
import { CAMS } from '../stage.js';
import { speedName, SPEEDS } from '../clock.js';
let S = null, S_off = null;
export default {
  id: 'playback', name: 'Playback', tip: 'Watch a run: camera, speed, trimming, video', icon: icon('<circle cx="8" cy="8" r="6"/><path d="M6.7 5.4v5.2L10.8 8z"/>'), needsStudy: false, available: ({ files }) => !!files?.record,
  stage: { cam: 'follow', hud: true, moves: true }, css: kitCSS + '.cvf-card { text-align:left; } .cv .cvf-list button { display:grid; grid-template-columns:1fr auto; gap:0 8px; } .cvf-list small { color:var(--cv-muted); font-weight:450; } .cvf-no { color:var(--cv-warn) !important; }',
  open(ctx) {
    const { el, btn, panel, stage, v } = ctx, F = stage.records, k = kit(ctx), list = el('div', { class: 'cvm-list cvf-list' }), say = el('p', { class: 'cvm-say' });
    const cams = k.seg(CAMS.map(([id, n, t]) => [id, n, t]), () => stage.cam, (c) => { stage.pickCam(c); ctx.changed(); }, 'Camera');
    const draw = () => { const f = stage.record; say.textContent = f?.f.say || ''; list.replaceChildren(); let g = null; for (const x of F.list) { if (x.group !== g) { g = x.group; if (g) list.append(el('h4', { text: g })); } const T = F.get(x.id); list.append(btn('', null, { 'aria-pressed': String(f?.id === x.id), onclick: () => { stage.load(x.id); stage.clock.play(); draw(); ctx.changed(); } })); list.lastChild.append(el('span', { text: x.n }), el('small', { text: `${(T.t1 - T.t0).toFixed(1)} s` }), ...(x.ok === false ? [el('small', { class: 'cvf-no', text: 'fails' })] : [])); } };
    stage.onRecord(draw); const again = () => { const a = cams, c = k.seg(CAMS.map(([id, n, t]) => [id, n, t]), () => stage.cam, (x) => stage.pickCam(x), 'Camera'); a.replaceChildren(...c.childNodes); }; ctx.on('camera', again); S_off = stage.clock.on((w) => { if (w === 'speed') { const c = k.seg(SPEEDS.map((s) => [s, speedName(s)]), () => stage.clock.speed, (s) => { stage.clock.speed = s; stage.clock.say('speed'); }, 'Speed'); speeds.replaceChildren(...c.childNodes); } }); const speeds = k.seg(SPEEDS.map((s) => [s, speedName(s)]), () => stage.clock.speed, (s) => { stage.clock.speed = s; stage.clock.say('speed'); }, 'Speed');
    panel.append(say, list, el('h4', { text: 'Camera' }), cams, el('h4', { text: 'Speed' }), speeds, el('p', { class: 'cvf-tip', style: 'color:var(--cv-muted);font-size:12px', text: 'Drag either end of the bar below to trim. Drag the view to look from another side; the camera keeps following from there.' }));
    stage.setLines([{ id: F.h.trace || 'speed', path: true }]); draw(); S = { k };
  },
  tick() { S.k.tick(); }, close() { S_off?.(); S_off = null; S?.k.stop(); S = null; }, state() { return {}; },
};

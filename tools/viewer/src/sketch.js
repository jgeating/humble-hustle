// Sketch mode: draw with a pen over a picture of the view, kept for good (src/sketchstore.js: the sketches server,
// cadview/sketches.py, or this browser until the server can be reached). The ink is a canvas at the picture's own
// pixel size, saved alone (a transparent PNG, never rescaled) so the server reads it back in mm. Pen only: every action
// has a button or a pen gesture; keys are extras.
// The layer covers the whole window (fixed, on <body>, topmost), so nothing on the page or around it can sit over its
// toolbar; checkOnTop() makes sure of it once laid out (the hidden-toolbar bug of 2026-12-18).
//   right-button drag pans, middle-button drag zooms about the press (up = in), a middle click fits;
//   the lasso moves picture and ink together; each sheet keeps its own ink; ‹ › steps through a picture's sheets.
import { pieceOf, insidePoly, bboxOf, applyMove } from './sketchlasso.js';
import { pickStore, browserStore } from './sketchstore.js';

const INK = { red: 'rgb(220,40,40)', blue: 'rgb(40,80,220)', green: 'rgb(40,160,60)', black: 'rgb(20,20,20)' };
const SIZE_MM = [0.3, 0.6, 1.2];          // full-pressure line width, mm on the view plane
const ERASE_X = 5, SMOOTH = 0.45, AUTOSAVE_MS = 1200;
const SVGNS = 'http://www.w3.org/2000/svg';
const HINT = {
  draw: 'Pen draws · right button + drag pans · middle button + drag zooms (up = in), middle click fits',
  lasso1: 'Lasso, step 1 of 2: draw a loop round what you want to move',
  lasso2: 'Lasso, step 2 of 2: put the pen down inside the loop and drag · tap outside to start over · a colour to draw again',
  lasso3: 'Let go to drop it · it stays selected, so you can drag again · undo puts it back',
  looping: 'Close the loop round it, then lift the pen',
};
const IC = {
  erase: '<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',
  lasso: '<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',
  undo: '<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>', redo: '<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',
  zout: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>', zin: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',
  fit: '<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>', fade: '<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',
  bin: '<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>',
};

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) { if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  e.append(...kids.filter(Boolean)); return e;
};
const btn = (text, tip, extra = {}) => el('button', { type: 'button', 'data-tip': tip, 'aria-label': text ? null : tip.split(/[.:(]/)[0], text, ...extra });
const icon = (name, tip, extra = {}) => btn('', tip, { class: 'cv-sk-ic', html: `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[name]}</svg>`, ...extra });
const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('picture did not load')); i.src = src; });
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
const toBlob = (c) => new Promise((r) => c.toBlob(r, 'image/png'));

/** Open sketch mode for the viewer in `host` (its theme is copied; the layer itself goes on <body>).
 *  opt: { api (the sketches server, may be ''), shot?: {req, blob} (a picture just taken: kept, then drawn on)
 *         or set + view (a picture already kept), model (the model's title: the list opens on its sketches),
 *         tips(el) (hover tips for the layer), onClose, onSaved({set, view, n}), say(text) } */
export function openSketch(host, opt) {
  const say = opt.say || (() => {});
  let store = null;
  const tool = { ink: 'red', size: 1, erase: false, select: false };
  let meta = null, cur = null, T = { s: 1, x: 0, y: 0 }, drag = null, stroke = null, selecting = false, spaceDown = false, closed = false;
  const urls = [];                                      // object URLs to free on close
  const objUrl = (b) => { const u = URL.createObjectURL(b); urls.push(u); return u; };
  const blobImg = async (b) => (b ? loadImg(objUrl(b)) : null);            // from a Blob: never taints a canvas

  // ---- the page
  const inks = Object.keys(INK).map((k) => btn('', { red: 'Red: structure, load path (R)', blue: 'Blue: cables, clearance (U)', green: 'Green: alternatives, notes (G)', black: 'Black: general (K)' }[k], { class: 'cv-sk-ink', 'data-ink': k, onclick: () => setInk(k) }));
  const sizes = [0, 1, 2].map((k) => btn('', ['Fine (1)', 'Medium (2)', 'Bold (3)'][k], { class: 'cv-sk-size', html: `<i style="--d:${[4, 8, 13][k]}px"></i>`, onclick: () => { tool.size = k; buttons(); } }));
  const B = {
    erase: icon('erase', 'Eraser (E). The pen\'s eraser end works too', { onclick: () => { tool.erase = !tool.erase; setSelect(false); } }),
    lasso: btn('Lasso', 'Select: draw round an area, then drag from inside it to move picture and ink together (L)', { class: 'cv-sk-lasso', html: `<svg viewBox="0 0 24 24" aria-hidden="true">${IC.lasso}</svg><span>Lasso</span>`, onclick: () => setSelect(!tool.select) }),
    undo: icon('undo', 'Undo (Cmd+Z)', { onclick: () => undo() }), redo: icon('redo', 'Redo (Shift+Cmd+Z)', { onclick: () => redo() }),
    zout: icon('zout', 'Zoom out (−)', { onclick: () => zoomMid(1 / 1.5) }), zpct: el('span', { class: 'cv-sk-pct', 'data-tip': '100 % is one picture pixel per screen pixel' }),
    zin: icon('zin', 'Zoom in (+)', { onclick: () => zoomMid(1.5) }), fit: icon('fit', 'Fit (0, or a middle click)', { onclick: () => { fit(); userMoved = false; } }),
    fade: icon('fade', 'Fade the picture under the ink (F)', { onclick: () => { stage.classList.toggle('cv-sk-faded'); B.fade.setAttribute('aria-pressed', String(stage.classList.contains('cv-sk-faded'))); } }),
    prev: btn('‹', 'The sheet before ([)', { class: 'cv-sk-step', onclick: () => stepSheet(-1) }), which: el('span', { class: 'cv-sk-which' }),
    next: btn('›', 'The sheet after (])', { class: 'cv-sk-step', onclick: () => stepSheet(1) }),
    add: btn('New sheet', 'A blank sheet on this picture; the one you are on is kept', { onclick: () => newSheet() }),
    del: icon('bin', 'Delete this sheet (asks first; it is filed away, never erased)', { onclick: () => deleteSheet() }),
    list: btn('Sketches', 'Every sketch you have kept, newest first: open one to look at it or draw more', { 'aria-expanded': 'false', onclick: () => toggleList() }),
    copy: btn('Copy', 'Copy this sheet, picture and ink together, to paste anywhere', { onclick: () => copy() }),
    down: btn('Download', 'Save this sheet, picture and ink together, as a PNG', { onclick: () => download() }),
    send: btn('Send to agent', 'Send this sheet, and a note if you like, to an agent', { 'aria-expanded': 'false', onclick: () => togglePanel(sendPanel, B.send) }),
    help: btn('?', 'Every pen gesture and tool', { 'aria-expanded': 'false', onclick: () => togglePanel(helpPanel, B.help) }),
    done: btn('Done', 'Save and go back to the 3-D view (Esc)', { class: 'cv-primary', onclick: () => close() }),
  };
  const status = el('span', { class: 'cv-sk-status', role: 'status' }), where = el('span', { class: 'cv-sk-where' });
  const localChip = el('span', { class: 'cv-sk-local', hidden: true, text: 'In this browser', 'data-tip': 'The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad' });
  // a set with several pictures of one design (an agent's front / side / top): pick the picture here
  const viewSel = el('select', { class: 'cv-sk-views', hidden: true, 'data-tip': 'The other pictures of this set', 'aria-label': 'Picture',
    onchange: () => load(meta.set, viewSel.value) });
  const grp = (...k) => el('div', { class: 'cv-sk-grp' }, ...k);
  const bar = el('div', { class: 'cv-sk-bar' }, grp(...inks), grp(B.erase, B.lasso), grp(...sizes), grp(B.undo, B.redo),
    grp(B.zout, B.zpct, B.zin, B.fit, B.fade), grp(viewSel, B.prev, B.which, B.next, B.add, B.del), el('div', { class: 'cv-sk-gap' }),
    where, localChip, B.list, B.copy, B.down, B.send, B.help, status, B.done);
  const under = el('img', { alt: '', draggable: 'false' });
  const stage = el('div', { class: 'cv-sk-stage' }, under);
  const cursor = el('div', { class: 'cv-sk-cursor' });
  const board = el('div', { class: 'cv-sk-board' }, stage, cursor);
  const hintEl = el('div', { class: 'cv-sk-hint' });
  const note = el('textarea', { rows: '3', placeholder: 'A note, if you like (or just send: the sketch is the message)' });
  const agentSel = el('select', { 'aria-label': 'Who gets it' }), sendMsg = el('span', { class: 'cv-sk-msg' });
  const sendGo = btn('Send', 'Save the sheet and send it', { class: 'cv-primary', onclick: () => sendToAgent() });
  const sendPanel = el('div', { class: 'cv-sk-panel', hidden: true }, el('b', { text: 'Send to agent' }), el('label', {}, el('span', { text: 'To' }), agentSel), note,
    el('div', { class: 'cv-sk-row' }, sendMsg, btn('Cancel', 'Close this', { onclick: () => togglePanel(sendPanel, B.send, false) }), sendGo));
  const helpPanel = el('div', { class: 'cv-sk-panel cv-sk-wide', hidden: true, html: `<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: ‹ › steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks · E eraser · L lasso · 1 2 3 sizes · F fade · 0 fit · + − zoom · [ ] sheets · Cmd+Z undo · Esc done</p>` });
  const listFly = el('div', { class: 'cv-sk-list', hidden: true, role: 'listbox', 'aria-label': 'Sketches' });
  const theme = [...host.classList].filter((c) => c === 'cv-dark' || c === 'cv-light').join(' ');
  const root = el('div', { class: `cv cv-sk ${theme}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Sketch' }, bar, board, hintEl, sendPanel, helpPanel, listFly);
  // on the body, or on the full-screen element while there is one: the browser draws nothing outside it
  const home = () => { const p = document.fullscreenElement || document.body; if (root.parentNode !== p) p.append(root); };
  home(); opt.tips?.(root); document.addEventListener('fullscreenchange', home);
  // the toolbar must be the topmost thing where it is drawn: if anything covers it, say so and lift the layer again
  function checkOnTop() {
    const r = bar.getBoundingClientRect(), hit = r.width && document.elementFromPoint(r.left + Math.min(40, r.width / 2), r.top + r.height / 2);
    if (hit && !root.contains(hit)) { console.error('cadview sketch: toolbar covered by', hit); root.parentNode.append(root); root.style.zIndex = '2147483647'; }
    return !hit || root.contains(hit);
  }

  // ---- view transform (board pixels)
  const box = () => board.getBoundingClientRect();
  let userMoved = false;                // the picture stays fitted to the window until the pen pans or zooms it
  function apply() { stage.style.transform = `translate(${T.x}px,${T.y}px) scale(${T.s})`; if (cur) cur.T = { ...T }; B.zpct.textContent = Math.round(T.s * 100) + '%'; sizeCursor(); }
  const fitScale = () => { const r = box(); return Math.min((r.width - 24) / meta.width_px, (r.height - 40) / meta.height_px); };
  function fit() { if (!meta) return; const r = box(), s = fitScale(); T = { s, x: (r.width - meta.width_px * s) / 2, y: (r.height - 28 - meta.height_px * s) / 2 }; apply(); }
  function zoomAt(x, y, f) { userMoved = true; const s = Math.min(4, Math.max(fitScale() * 0.5, T.s * f)), k = s / T.s; T = { s, x: x - (x - T.x) * k, y: y - (y - T.y) * k }; apply(); }
  const zoomMid = (f) => { const r = box(); zoomAt(r.width / 2, r.height / 2, f); };
  const local = (e) => { const r = box(); return [e.clientX - r.left, e.clientY - r.top]; };
  const toImg = (e) => { const [x, y] = local(e); return [(x - T.x) / T.s, (y - T.y) / T.s]; };

  // ---- strokes
  function style(ctx, st) { ctx.globalCompositeOperation = st.erase ? 'destination-out' : 'source-over'; ctx.strokeStyle = ctx.fillStyle = INK[st.ink] || INK.black; ctx.lineCap = ctx.lineJoin = 'round'; }
  function seg(ctx, P, i) {             // quadratic through the midpoints: smooth, width follows pressure
    const a = i === 1 ? P[0] : mid(P[i - 2], P[i - 1]), c = P[i - 1], b = mid(P[i - 1], P[i]);
    ctx.lineWidth = Math.max(0.5, c[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]); ctx.stroke();
  }
  function tail(ctx, P) {
    const n = P.length;
    if (n === 1) { ctx.beginPath(); ctx.arc(P[0][0], P[0][1], Math.max(0.5, P[0][2] / 2), 0, 7); ctx.fill(); return; }
    const a = mid(P[n - 2], P[n - 1]), b = P[n - 1]; ctx.lineWidth = Math.max(0.5, b[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  const ink = (ctx, st, f) => { ctx.save(); style(ctx, st); f(); ctx.restore(); };
  function drawStroke(ctx, st) { if (st.move) return applyMove(ctx, st, false); ink(ctx, st, () => { for (let i = 1; i < st.pts.length; i++) seg(ctx, st.pts, i); tail(ctx, st.pts); }); }
  function redraw(sh) {
    const c = sh.ctx; c.clearRect(0, 0, sh.canvas.width, sh.canvas.height);
    if (sh.base) c.drawImage(sh.base, 0, 0);
    sh.strokes.forEach((st) => drawStroke(c, st));
    if (sh.uc || sh.uEdited || sh.strokes.some((s) => s.move)) redrawUnder(sh);
  }
  function widthPx(e) {
    const full = SIZE_MM[tool.size] * (meta.px_per_mm || 4) * (stroke && stroke.erase ? ERASE_X : 1);
    return e.pointerType !== 'pen' ? full * 0.7 : full * (0.2 + 0.8 * Math.pow(e.pressure || 0, 0.8));
  }
  function addPoint(e) {
    const [x, y] = toImg(e), w = widthPx(e), P = stroke.pts, sm = stroke.sm;
    stroke.raw = [x, y, sm ? sm[2] : w];
    if (!sm) stroke.sm = [x, y, w]; else { sm[0] += (x - sm[0]) * SMOOTH; sm[1] += (y - sm[1]) * SMOOTH; sm[2] += (w - sm[2]) * 0.5; }
    const p = stroke.sm.map((v) => Math.round(v * 10) / 10), last = P[P.length - 1];
    if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.6) return;
    P.push(p);
    if (P.length > 1) ink(cur.ctx, stroke, () => seg(cur.ctx, P, P.length - 1));
  }
  function endStroke() {
    if (!stroke) return;
    const st = { ink: stroke.ink, erase: stroke.erase, pts: stroke.pts }, raw = stroke.raw; stroke = null;
    if (!st.pts.length) return;
    const last = st.pts[st.pts.length - 1];            // smoothing lags: end the line where the pen lifted
    if (raw && Math.hypot(raw[0] - last[0], raw[1] - last[1]) >= 0.6) { st.pts.push(raw.map((v) => Math.round(v * 10) / 10)); ink(cur.ctx, st, () => seg(cur.ctx, st.pts, st.pts.length - 1)); }
    ink(cur.ctx, st, () => tail(cur.ctx, st.pts));
    cur.strokes.push(st); cur.redo = []; changed();
  }
  function undo() { if (!cur?.strokes.length) return; clearSel(); const s = cur.strokes.pop(); cur.uDirty ||= !!s.move; cur.redo.push(s); redraw(cur); changed(); }
  function redo() { if (!cur?.redo.length) return; clearSel(); const s = cur.redo.pop(); cur.uDirty ||= !!s.move; cur.strokes.push(s); redraw(cur); changed(); }

  // ---- lasso: each drag is one op {move, poly, dx, dy} in picture pixels, in the stroke list (undo, save, read-back)
  const sel = { poly: null, lasso: null, grab: null, float: null };
  const svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('class', 'cv-sk-sel');
  svg.innerHTML = '<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';
  const pts = (P) => (P ? P.map((p) => p.join(',')).join(' ') : '');
  function drawSel() { const [hole, ants, lasso] = svg.children; ants.setAttribute('points', pts(sel.poly)); lasso.setAttribute('points', pts(sel.lasso)); hole.setAttribute('points', pts(sel.grab?.poly)); hint(); }
  function clearSel() { sel.poly = sel.lasso = sel.grab = null; sel.float?.remove(); sel.float = null; drawSel(); }
  async function underCanvas(sh) {
    if (!sh.uc) { sh.uc = el('canvas', { class: 'cv-sk-uc', width: meta.width_px, height: meta.height_px }); sh.uBase ||= under; }
    return sh.uc;
  }
  async function redrawUnder(sh) {
    const moves = sh.strokes.filter((s) => s.move);
    if (!moves.length && !sh.uEdited) { if (sh.uc) { sh.uc.remove(); sh.uc = null; } if (sh === cur) mount(); return; }
    const c = await underCanvas(sh), x = c.getContext('2d');
    x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height); x.drawImage(sh.uBase, 0, 0);
    moves.forEach((op) => applyMove(x, op, true));
    if (sh === cur) mount();
  }
  function selDown(e) {
    const [x, y] = toImg(e);
    if (sel.poly && insidePoly(sel.poly, x, y)) {       // grab the selection
      const p = pieceOf([cur.uc || under, cur.canvas], sel.poly, true);
      sel.float = p.c; sel.float.className = 'cv-sk-float'; Object.assign(sel.float.style, { left: p.bx + 'px', top: p.by + 'px' });
      sel.grab = { x, y, poly: sel.poly, bx: p.bx, by: p.by, dx: 0, dy: 0 }; mount(); drawSel(); return;
    }
    sel.poly = null; sel.lasso = [[Math.round(x), Math.round(y)]]; drawSel();
  }
  function selMove(e) {
    const [x, y] = toImg(e);
    if (sel.grab) { const g = sel.grab; g.dx = Math.round(x - g.x); g.dy = Math.round(y - g.y); Object.assign(sel.float.style, { left: g.bx + g.dx + 'px', top: g.by + g.dy + 'px' }); }
    else if (sel.lasso) { const l = sel.lasso[sel.lasso.length - 1]; if (Math.hypot(x - l[0], y - l[1]) > 2 / T.s) sel.lasso.push([Math.round(x), Math.round(y)]); drawSel(); }
  }
  async function selUp() {
    if (sel.grab) {
      const g = sel.grab; sel.grab = null; sel.float?.remove(); sel.float = null;
      if (g.dx || g.dy) {
        const op = { move: true, poly: g.poly, dx: g.dx, dy: g.dy };
        cur.strokes.push(op); cur.redo = []; cur.uDirty = true; applyMove(cur.ctx, op, false); await redrawUnder(cur);
        sel.poly = g.poly.map(([x, y]) => [x + g.dx, y + g.dy]); changed();
      }
      drawSel();
    } else if (sel.lasso) {
      const L = sel.lasso; sel.lasso = null; const [, , w, h] = bboxOf(L);
      sel.poly = L.length > 3 && w * T.s > 8 && h * T.s > 8 ? L : null; drawSel();
    }
  }

  // ---- saving
  function changed() { if (!cur) return; cur.dirty = true; setStatus('unsaved'); clearTimeout(cur.timer); cur.timer = setTimeout(() => save(cur), AUTOSAVE_MS); buttons(); }
  async function save(sh) {
    clearTimeout(sh.timer);
    if (!sh.dirty || sh.deleted) return;
    sh.dirty = false; setStatus('saving');
    try {
      if (sh.uDirty && sh.uc) await store.save(meta, sh.n, 'under', await toBlob(sh.uc));     // the moved picture: this sheet's own
      sh.uDirty = false;
      const inked = sh.history.length + sh.strokes.length > 0 || !!sh.base ? 1 : 0;   // blank sheets are not archived
      await store.save(meta, sh.n, 'png', await toBlob(sh.canvas), `?ink=${inked}&edited=${sh.uc ? 1 : 0}`);
      await store.save(meta, sh.n, 'json', new Blob([JSON.stringify({ strokes: sh.history.concat(sh.strokes), resumed_from_png: !!sh.base })], { type: 'application/json' }));
      if (!meta.sheets.includes(sh.n)) meta.sheets.push(sh.n);
      opt.onSaved?.({ set: meta.set, view: meta.view, n: sh.n });
      setStatus(sh.dirty ? 'unsaved' : store.kind === 'browser' ? 'saved in this browser' : 'saved'); labelSheets();
    } catch (err) {                     // the ink stays here; keep trying until the server answers
      sh.dirty = true; setStatus('not saved, retrying: ' + err.message, true);
      clearTimeout(sh.timer); sh.timer = setTimeout(() => save(sh), 4000);
    }
  }
  function setStatus(t, err) { status.textContent = t; status.classList.toggle('cv-sk-err', !!err); }

  // ---- sheets of this picture
  async function openSheet(n) {         // resume = the last saved PNG as the base bitmap; undo covers this visit's strokes
    const canvas = el('canvas', { class: 'cv-sk-ink-c', width: meta.width_px, height: meta.height_px });
    const sh = { n, canvas, ctx: canvas.getContext('2d'), strokes: [], redo: [], history: [], base: null, dirty: false, T: null };
    if (meta.sheets.includes(n)) {
      try { sh.base = await blobImg(await store.file(meta, n, 'png')); } catch (e) { /* no PNG yet */ }
      try { sh.history = JSON.parse((await (await store.file(meta, n, 'json'))?.text()) || '{}').strokes || []; } catch (e) { /* none */ }
      if (sh.history.some((s) => s.move)) {          // moved before: go on from the picture as it was left
        sh.uEdited = true;
        try { sh.uBase = (await blobImg(await store.file(meta, n, 'under'))) || undefined; } catch (e) { /* the plain picture */ }
      }
    }
    redraw(sh); return sh;
  }
  function mount() {                    // picture (or its moved copy), ink, selection outline, the floating piece
    for (const n of [...stage.children]) if (n !== under) n.remove();
    under.style.visibility = cur.uc ? 'hidden' : 'visible';
    if (cur.uc) stage.append(cur.uc);
    svg.setAttribute('width', meta.width_px); svg.setAttribute('height', meta.height_px); svg.setAttribute('viewBox', `0 0 ${meta.width_px} ${meta.height_px}`);
    stage.append(cur.canvas, svg);
    if (sel.float) stage.append(sel.float);
  }
  function show(sh) {
    cur = sh; clearSel(); mount();
    if (sh.T) { T = { ...sh.T }; apply(); } else fit();
    labelSheets(); buttons();
  }
  const sheetList = () => [...new Set([...meta.sheets, cur.n])].sort((a, b) => a - b);
  function labelSheets() {
    if (!cur) return;
    const list = sheetList(), i = list.indexOf(cur.n);
    B.which.textContent = `sheet ${i + 1}/${list.length}`; B.prev.disabled = i <= 0; B.next.disabled = i >= list.length - 1;
  }
  async function stepSheet(dir) {
    const list = sheetList(), n = list[list.indexOf(cur.n) + dir];
    if (n === undefined) return;
    await save(cur); const T0 = cur.T, nx = await openSheet(n); nx.T = T0; show(nx);
  }
  async function newSheet() {
    cur.dirty = true; await save(cur);  // the sheet being left is kept, even blank
    const nx = await openSheet(Math.max(0, ...meta.sheets, cur.n) + 1); nx.T = cur.T; show(nx);
    nx.dirty = true; await save(nx);    // saved at once, so the blank sheet is there to come back to
  }
  async function deleteSheet() {
    const sh = cur;
    if (!confirm(`Delete sheet ${sheetList().indexOf(sh.n) + 1}?\n\nIt leaves the list but is kept in the deleted folder, so it can be brought back.`)) return;
    clearTimeout(sh.timer); sh.dirty = false; sh.deleted = true; clearSel();
    try { await store.del(meta, sh.n); } catch (e) { setStatus('not deleted: ' + e.message, true); return; }
    meta.sheets = meta.sheets.filter((n) => n !== sh.n);
    const n = meta.sheets.filter((k) => k < sh.n).pop() ?? meta.sheets[0] ?? 1;
    const nx = await openSheet(n); nx.T = sh.T; show(nx); setStatus('deleted (kept in deleted/)');
  }

  // ---- a picture to draw on: the one just taken, or one picked from the list
  async function load(set, view, blob, n) {
    if (cur?.dirty) await save(cur);
    setStatus('loading');
    meta = await store.sheet(set, view);
    under.src = objUrl(blob || (await store.underlay(meta)));
    await under.decode().catch(() => {});
    under.width = meta.width_px; under.height = meta.height_px;
    stage.style.width = meta.width_px + 'px'; stage.style.height = meta.height_px + 'px';
    viewSel.hidden = !(meta.views?.length > 1); viewSel.textContent = '';
    for (const x of meta.views || []) viewSel.append(el('option', { value: x, text: x, selected: x === meta.view }));
    where.textContent = [meta.model || (!/^(shots|browser)$/.test(meta.set) ? meta.set : ''), meta.to_scale ? `${+meta.px_per_mm.toFixed(2)} px/mm` : 'not to scale'].filter(Boolean).join(' · ');
    where.dataset.tip = `${meta.set} · ${meta.view}` + (meta.to_scale ? ' · to scale: the ink is read back in mm' : ' · orientation only: the ink is read back in pixels') + ` · kept in ${store.where}`;
    localChip.hidden = store.kind !== 'browser';
    cur = null; userMoved = false; show(await openSheet(n ?? Math.max(1, ...meta.sheets)));
    setStatus(store.kind === 'browser' ? 'ready (this browser)' : 'ready'); requestAnimationFrame(checkOnTop);
  }

  // ---- the list of kept sketches
  // The list: this model's sketches (or every model's), grouped by version, newest first, each with its picture.
  let listAll = false;
  async function toggleList(on = listFly.hidden) {
    listFly.hidden = !on; B.list.setAttribute('aria-expanded', String(on)); B.list.setAttribute('aria-pressed', String(on));
    if (!on) return;
    listFly.textContent = 'Loading…';
    try {
      const all = await store.gallery(), M = (opt.model || '').toLowerCase(), mine = (g) => !M || [g.model, g.version_name].some((x) => x && x.toLowerCase() === M);
      const shown = listAll ? all : all.filter(mine);
      listFly.textContent = '';
      const seg = el('div', { class: 'cv-seg' }, ...[['This model', false], ['All models', true]].map(([t, a]) => btn(t, a ? 'Every model\'s sketches' : `Sketches of ${opt.model || 'this model'}`, { 'aria-pressed': String(listAll === a), onclick: () => { listAll = a; toggleList(true); } })));
      listFly.append(el('div', { class: 'cv-sk-lhead' }, el('b', { text: 'Sketches' }), M ? seg : null, el('span', { class: 'cv-sk-lnote', text: `${shown.length} kept${store.kind === 'browser' ? ' in this browser' : ''}` }),
        btn('✕', 'Close the list (Esc)', { class: 'cv-x', onclick: () => toggleList(false) })));
      if (!shown.length) listFly.append(el('p', { text: listAll || !M ? 'Nothing kept yet: a sheet is kept once you draw on it.' : `No sketches of ${opt.model} yet. "All models" shows the rest.` }));
      const groups = new Map();
      for (const g of shown) { const k = (listAll ? (g.model || g.set) + ' · ' : '') + (g.version ? 'v' + g.version + (g.version_name ? ' · ' + g.version_name : '') : g.version_name || 'no version'); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(g); }
      for (const [k, list] of groups) {
        const row = el('div', { class: 'cv-sk-cards' });
        listFly.append(el('h4', { text: k }), row);
        for (const g of list.slice(0, 60)) {
          const img = el('img', { alt: '' }), when = new Date(g.t * 1000);
          row.append(el('button', { type: 'button', class: 'cv-sk-card', 'data-tip': `${g.view}, sheet ${g.n} · ${when.toLocaleString()}${g.local ? ' · in this browser only' : ''}`,
            'aria-selected': String(!!meta && g.set === meta.set && g.view === meta.view && g.n === cur?.n),
            onclick: async () => { toggleList(false); await load(g.set, g.view, null, g.n); } }, img,
          el('span', { text: when.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + when.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }) + (g.n > 1 ? ` · sheet ${g.n}` : '') })));
          g.img().then((b) => { img.src = objUrl(b); }).catch(() => {});
        }
      }
    } catch (e) { listFly.textContent = 'Could not list the sketches: ' + e.message; }
  }

  // ---- copy, download, send
  function flat() {
    const c = el('canvas', { width: meta.width_px, height: meta.height_px }), x = c.getContext('2d');
    x.drawImage(cur.uc || under, 0, 0); x.drawImage(cur.canvas, 0, 0); return c;
  }
  async function copy() {
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': toBlob(flat()) })]); setStatus('copied: paste it anywhere'); }
    catch (e) { setStatus('not copied (' + e.message + '): use Download', true); }
  }
  async function download() {
    const a = el('a', { href: objUrl(await toBlob(flat())), download: `${(meta.model || meta.set).replace(/[^\w.-]+/g, '_')}_${meta.view}_${cur.n}.png` });
    document.body.append(a); a.click(); a.remove();
  }
  async function loadAgents() {
    const list = await store.agents().catch(() => []);
    agentSel.textContent = ''; for (const a of list) agentSel.append(el('option', { value: a.id, text: a.name }));
    const keep = localStorage.getItem('cadview.agent'); if (keep && list.some((a) => a.id === keep)) agentSel.value = keep;
    sendGo.disabled = !list.length; if (!list.length) sendMsg.textContent = store.kind === 'browser' ? 'Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.' : 'No agent takes sketches yet (agents.json).';
  }
  async function sendToAgent() {
    const agent = agentSel.value; localStorage.setItem('cadview.agent', agent);
    sendGo.disabled = true; sendMsg.textContent = 'Saving the sheet…';
    try {
      cur.dirty = true; await save(cur);
      await new Promise((r) => setTimeout(r, 1800));   // the mm read-back runs just after a save
      const j = await store.send({ agent, set: meta.set, view: meta.view, n: cur.n, note: note.value });
      note.value = ''; sendMsg.textContent = `Sent to ${j.to}.`; setStatus(`sent to ${j.to}`);
      setTimeout(() => togglePanel(sendPanel, B.send, false), 1500);
    } catch (e) { sendMsg.textContent = 'Not sent: ' + e.message; }
    sendGo.disabled = false;
  }
  function togglePanel(p, b, on = p.hidden) {
    for (const [q, c] of [[sendPanel, B.send], [helpPanel, B.help]]) { q.hidden = q !== p || !on; c.setAttribute('aria-expanded', String(!q.hidden)); }
    if (on && p === sendPanel) { sendMsg.textContent = ''; loadAgents(); note.focus(); }
  }

  // ---- tools
  function hint() { const k = !tool.select ? 'draw' : sel.grab ? 'lasso3' : sel.lasso ? 'looping' : sel.poly ? 'lasso2' : 'lasso1'; hintEl.textContent = HINT[k]; hintEl.classList.toggle('cv-sk-hl', k !== 'draw'); }
  function buttons() {
    inks.forEach((b) => b.setAttribute('aria-pressed', String(!tool.erase && !tool.select && b.dataset.ink === tool.ink)));
    sizes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === tool.size)));
    B.erase.setAttribute('aria-pressed', String(tool.erase && !tool.select)); B.lasso.setAttribute('aria-pressed', String(tool.select));
    board.classList.toggle('cv-sk-selecting', tool.select);
    if (cur) { B.undo.disabled = !cur.strokes.length; B.redo.disabled = !cur.redo.length; }
    hint(); sizeCursor();
  }
  function sizeCursor() {
    if (!meta) return;
    const d = Math.max(4, SIZE_MM[tool.size] * (meta.px_per_mm || 4) * (tool.erase ? ERASE_X : 1) * T.s);
    cursor.style.width = cursor.style.height = d + 'px'; cursor.style.borderColor = tool.erase ? 'rgba(0,0,0,.6)' : INK[tool.ink];
  }
  const setInk = (k) => { tool.ink = k; tool.erase = tool.select = false; clearSel(); buttons(); };
  const setSelect = (on) => { tool.select = on; if (!on) clearSel(); buttons(); };

  // ---- the pen
  board.addEventListener('pointerdown', (e) => {
    if (!cur || drag || stroke) return;
    e.preventDefault();
    try { board.setPointerCapture(e.pointerId); } catch (err) { /* synthetic or lost pointer */ }
    if (spaceDown || e.button === 1 || e.button === 2 || e.pointerType === 'touch') {
      const [x, y] = local(e);
      drag = { x, y, tx: T.x, ty: T.y, s: T.s, zoom: e.button === 1 && !spaceDown, moved: 0 };
      board.classList.add(drag.zoom ? 'cv-sk-zooming' : 'cv-sk-panning');
    } else if (tool.select && e.button === 0) { selecting = true; selDown(e); }
    else if (e.button === 0 || e.button === 5) { stroke = { ink: tool.ink, erase: tool.erase || e.button === 5 || (e.buttons & 32) !== 0, pts: [], sm: null }; addPoint(e); }
  });
  board.addEventListener('pointermove', (e) => {
    const [x, y] = local(e);
    cursor.style.display = 'block'; cursor.style.left = x + 'px'; cursor.style.top = y + 'px';
    if (drag) {
      drag.moved = Math.max(drag.moved, Math.hypot(x - drag.x, y - drag.y));
      if (drag.zoom) { T = { s: drag.s, x: drag.tx, y: drag.ty }; zoomAt(drag.x, drag.y, Math.exp((drag.y - y) / 150)); }
      else { userMoved = true; T.x = drag.tx + x - drag.x; T.y = drag.ty + y - drag.y; apply(); }
      return;
    }
    if (selecting) return selMove(e);
    if (!stroke) return;
    const co = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    (co.length ? co : [e]).forEach(addPoint);
  });
  const up = () => {
    if (drag) { if (drag.zoom && drag.moved < 4) { fit(); userMoved = false; } drag = null; board.classList.remove('cv-sk-panning', 'cv-sk-zooming'); }
    if (selecting) { selecting = false; selUp(); }
    endStroke();
  };
  board.addEventListener('pointerup', up); board.addEventListener('pointercancel', up);
  board.addEventListener('pointerleave', () => { if (!stroke) cursor.style.display = 'none'; });
  board.addEventListener('contextmenu', (e) => e.preventDefault());
  board.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = local(e); zoomAt(x, y, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015))); }, { passive: false });
  const ro = new ResizeObserver(() => { root.style.setProperty('--cv-sk-bar', bar.offsetHeight + 'px'); if (cur && !userMoved) fit(); });
  ro.observe(board); ro.observe(bar);

  const typing = (e) => e.target.closest?.('input, textarea, select, [contenteditable]');
  function onKey(e) {
    if (typing(e)) return;              // a note being typed: every key is text
    e.stopPropagation();
    const cmd = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
    if (k === ' ') { spaceDown = true; board.classList.add('cv-sk-pan'); e.preventDefault(); return; }
    if (cmd && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (cmd && k === 'y') { e.preventDefault(); redo(); return; }
    if (cmd && k === 's') { e.preventDefault(); if (cur) { cur.dirty = true; save(cur); } return; }
    if (cmd) return;
    const act = { r: () => setInk('red'), u: () => setInk('blue'), g: () => setInk('green'), k: () => setInk('black'),
      e: () => B.erase.click(), b: () => { tool.erase = false; setSelect(false); }, l: () => setSelect(!tool.select),
      1: () => { tool.size = 0; buttons(); }, 2: () => { tool.size = 1; buttons(); }, 3: () => { tool.size = 2; buttons(); },
      0: fit, '=': () => zoomMid(1.5), '+': () => zoomMid(1.5), '-': () => zoomMid(1 / 1.5), f: () => B.fade.click(),
      '[': () => stepSheet(-1), ']': () => stepSheet(1),
      escape: () => { if (!listFly.hidden) toggleList(false); else if (!sendPanel.hidden || !helpPanel.hidden) togglePanel(sendPanel, B.send, false); else if (sel.poly || sel.lasso) clearSel(); else close(); } };
    if (act[k]) { e.preventDefault(); act[k](); }
  }
  const onKeyUp = (e) => { if (!typing(e) && e.key === ' ') { spaceDown = false; board.classList.remove('cv-sk-pan'); } };
  const onUnload = (e) => { if (cur?.dirty) e.preventDefault(); };
  window.addEventListener('keydown', onKey, true); window.addEventListener('keyup', onKeyUp, true); window.addEventListener('beforeunload', onUnload);

  async function close() {
    if (closed) return;
    if (cur?.dirty) { setStatus('saving'); await save(cur); if (cur.dirty) { setStatus('not saved yet: the server did not answer. Done again closes anyway.', true); cur.dirty = false; return; } }
    closed = true; ro.disconnect();
    window.removeEventListener('keydown', onKey, true); window.removeEventListener('keyup', onKeyUp, true); window.removeEventListener('beforeunload', onUnload); document.removeEventListener('fullscreenchange', home);
    root.remove(); setTimeout(() => urls.forEach((u) => URL.revokeObjectURL(u)), 1000);
    opt.onClose?.(meta && cur ? { set: meta.set, view: meta.view, n: cur.n } : null);
  }

  buttons(); setStatus('loading');
  async function start() {
    store = await pickStore(opt.api || '');
    if (store.kind === 'server') browserSync(store);
    let set = opt.set, view = opt.view;
    if (opt.shot) ({ set, view } = await store.importShot(opt.shot.req, opt.shot.blob));
    await load(set, view, opt.shot?.blob);
  }
  // sketches kept in this browser while the server was out of reach go to it now
  async function browserSync(server) {
    try { const n = await browserStore().syncTo(server); if (n) say(`${n} sketch${n > 1 ? 'es' : ''} kept in this browser went to the sketches folder`); }
    catch (e) { console.warn('cadview sketch: browser sketches not moved yet', e); }
  }
  const ready = start().catch((e) => { setStatus('could not open the picture: ' + e.message, true); say?.('Sketch: ' + e.message); console.error(e); });
  return { close, ready, model: opt.model, checkOnTop, get state() { return { meta, n: cur?.n, T: { ...T }, dirty: !!cur?.dirty, strokes: cur?.strokes.length ?? 0, store: store?.kind }; }, toImg: (x, y) => { const r = box(); return [(x - r.left - T.x) / T.s, (y - r.top - T.y) / T.s]; }, save: () => cur && (cur.dirty = true, save(cur)) };
}


// The controls around the engine. mountApp(host, options) builds the viewer into `host`:
//   ui: 'full'  the model fills the page; over it a title chip (top left), one strip of icons whose menus open on hover
//               (top right) and a parts list that opens from the chip; measuring, snapshots (the default)
//       'min'   the view and a few round buttons: for a widget inside an article
//       'none'  the view only (headless renders)
// Selecting and measuring work as in Onshape in 'full' and 'min': a click adds a face, edge or corner to the
// selection, another click on it takes it out, Space (or a click on empty space) clears it; the panel at the bottom
// right measures what is selected. Everything is also reachable from the returned API and, framed, by postMessage.
//
// Where things are (keep this list current, see AGENTS.md):
//   toolbar + menus ... "toolbar"      tips ................ "tips"        shortcuts ... KEYS, keysPanel
//   measure panel ..... drawMeasure()  right-click menu .... v.on('menu')  tree ........ buildTree()
//   snapshot panel .... shotPanel      loading, big files .. open(), gate()  keys ...... onKey()
//   Explain menu ...... drawExplain()  (modules: modules/shell.js, presets: presets.js)
import { createViewer, RAMP, OVER } from './viewer.js';
import { motionBar } from './motion.js';
import { snapshot } from './snapshot.js';
import { bytesOf, parse } from './format.js';
import { measure, describe } from './measure.js';
import { openSketch } from './sketch.js';
import { viewCube } from './viewcube.js';
import { savedViews } from './savedviews.js';
import { mountNotes } from './notes.js';
import { mountModules } from './modules/shell.js';
import { mountPresets } from './presets.js';
import { pinLayer } from './pins.js';
import { mountAreas } from './areas.js';
import { asPage, detailsPage } from './details.js';
import { brief, project } from './modules/brief.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) { if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  e.append(...kids.filter((k) => k !== null && k !== undefined && k !== false)); return e;
};
// A button with a hover tip (data-tip, data-key) instead of a title, so tips can be switched off.
// Its accessible name is its text; icon buttons (no text) are named by `label` or the tip.
const btn = (text, tip, extra = {}) => el('button', { type: 'button', 'data-tip': tip || null, 'aria-label': extra.label || (text && text.trim() ? null : tip ? tip.split(':')[0] : null), text, ...extra });
const press = (b, on) => b && b.setAttribute('aria-pressed', on ? 'true' : 'false');
const ICON = {
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3v4h4M3.4 7A5.2 5.2 0 1 1 3 9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',
  shut: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',
  full: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  fit: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  cut: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',
  shot: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  help: '<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',
  tip: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
};
ICON.sun = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';
ICON.flip = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
ICON.undo = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
ICON.redo = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
ICON.moon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';
ICON.cube = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
ICON.look = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';
ICON.joint = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
ICON.rule = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';
ICON.pen = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
ICON.more = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';
ICON.list = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
ICON.note = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
ICON.explain = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 11.2C4 10.2 3.2 8.7 3.2 6.9a4.8 4.8 0 0 1 9.6 0c0 1.8-.8 3.3-2.4 4.3v1.3H5.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.3 14.6h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
ICON.left = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
ICON.right = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ibtn = (icon, tip, extra = {}) => { const b = btn('', tip, { class: 'cv-ib', ...extra }); b.innerHTML = ICON[icon]; return b; };

// Shortcuts: Onshape's where it has one (views, F, N, Z, Space), else the viewer's own. Shown by ? and the help button.
// Shortcuts. Onshape's own defaults come first and behave as in Onshape (marked with the O badge in the list); ours
// fill the gaps on keys Onshape leaves free in its 3D view. Onshape keys with no meaning here (P planes, K mate
// connectors, sketch and assembly tools) are left unbound rather than reused.
export const KEYS = [
  ['View', [['Shift+1 … 6', 'front, back, left, right, top, bottom', 1], ['Shift+7', 'isometric', 1], ['F', 'zoom to fit', 1],
    ['N', 'normal to the selected face; again to look from the other side', 1], ['Shift+Z / Z', 'zoom in / out', 1], ['W', 'zoom to a box you drag', 1],
    ['← → ↑ ↓', 'turn 15°', 1], ['Shift + arrows', 'turn 90°', 1], ['Ctrl + arrows', 'turn 5°', 1], ['Ctrl+Shift + arrows', 'pan', 1],
    ['Shift+V', 'views menu', 1], ['Shift+N', 'square up to the nearest straight-on view'], ['O', 'parallel / perspective'], [', .', 'spin about the page axis'], ['+ −', 'zoom in / out'],
    ['view cube', 'click a face, edge or corner to look from it; drag it to turn; the house goes home'], ['double middle-click', 'zoom to fit']]],
  ['Select and measure', [['click', 'select a face, edge or corner; click again to take it out', 1], ['Space', 'deselect everything', 1], ['[', 'measure (point to point, snapped to corners and the section outline)', 1],
    ['S', 'the menu at the pointer (Onshape: shortcut toolbar)', 1], ['right-click', 'hide, isolate, section here, look at', 1], ['Esc', 'leave what you are doing', 1]]],
  ['Parts', [['Y', 'hide the selected parts; upside down, show them again', 1], ['⇅ (bottom right)', 'upside down: see the hidden parts instead'], ['Alt + wheel up', 'ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end'], ['Alt+G', 'one ghosting step'], ['Shift+Y', 'show hidden parts', 1], ['Ctrl+Z / Ctrl+Y', 'undo / redo showing, hiding and see-through', 1], ['Shift+I', 'isolate: the rest goes see-through; again or Esc to leave', 1],
    ['Shift+T', 'see-through on / off for the selected parts', 1]]],
  ['Section', [['Shift+X', 'section menu', 1], ['Alt+X Y Z', 'section across X, Y or Z; again flips it'], ['Alt+0', 'no section'], ['1 … 9', 'the file\'s section presets']]],
  ['Display', [['E', 'edges'], ['G', 'photo rendering'], ['C', 'colour what changed since the version before'], ['PageUp / PageDown', 'older / newer version'], ['Shift+Space', 'play or pause the motion (models that have one)']]],
  ['Other', [['Shift+S', 'sketch over this view (the sketchpad, kept with the model)', 1], ['R', 'snapshot to download or copy'], ['Enter', 'sketch on the snapshot (Onshape: commit)', 1], ['?', 'this list', 1]]],
];
// The short list the ? panel opens on: the keys used every few minutes. "All keys" shows KEYS.
export const COMMON = [['right-drag', 'turn', 1], ['middle-drag', 'pan', 1], ['wheel', 'zoom', 1], ['Shift+1 … 7', 'front … bottom, isometric', 1], ['F', 'zoom to fit (or double middle-click)', 1], ['Alt + wheel', 'ghost what is under the pointer'],
  ['N', 'normal to the selected face', 1], ['click / Space', 'select / deselect', 1], ['[', 'measure', 1], ['Y / Shift+Y', 'hide / show hidden', 1], ['Ctrl+Z', 'bring back what you hid', 1],
  ['Shift+I', 'isolate', 1], ['Shift+X', 'section', 1], ['Shift+S', 'sketch over the view', 1], ['?', 'this list', 1]];
const MOUSE = 'As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.';
const VIEWS = [['Isometric', 'iso', 'Shift+7'], ['Front', 'front', 'Shift+1'], ['Back', 'back', 'Shift+2'], ['Left', 'left', 'Shift+3'], ['Right', 'right', 'Shift+4'], ['Top', 'top', 'Shift+5'], ['Bottom', 'bottom', 'Shift+6']];
const SHIFT_VIEW = { Digit1: 'front', Digit2: 'back', Digit3: 'left', Digit4: 'right', Digit5: 'top', Digit6: 'bottom', Digit7: 'iso' };
const BIG_TRIS = 1.5e6;                // above this a model is "large": the page says so and how to make it lighter

export function mountApp(host, o = {}) {
  const ui = o.ui || 'full', interactive = ui !== 'none';
  host.classList.add('cv', 'cv-' + ui, 'cv-' + (o.mode === 'internal' ? 'internal' : 'public'));     // the mode: main.js modeOf
  const view = el('div', { class: 'cv-view' });
  const msg = el('div', { class: 'cv-msg hb-loading', role: 'status' }, el('span', { class: 'cv-spin', 'aria-hidden': 'true' }), el('span', { text: 'Loading…' }));
  const rim = el('div', { class: 'cv-rimband', 'aria-hidden': 'true' });
  const svgEl = (cls) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); return s; };
  const triad = svgEl('cv-triad'); triad.setAttribute('viewBox', '-42 -42 84 84');
  const overlay = svgEl('cv-mline');                  // measure lines and selected points, over the canvas
  const mlabel = el('div', { class: 'cv-mlabel', hidden: true });
  const panel = el('div', { class: 'cv-measure', hidden: true, 'aria-live': 'polite' });
  const errBox = el('pre', { class: 'cv-err', hidden: true, 'data-tip': 'Click to close', onclick: () => { errBox.hidden = true; } });
  const note = el('div', { class: 'cv-banner', hidden: true, role: 'status' });
  view.append(msg, rim, triad, overlay, mlabel, panel, note, errBox);

  const v = createViewer(view, { wheel: o.wheel, edges: o.edges, tangent: o.tangent, rim: ui === 'full', hover: interactive && o.hover !== false });
  let index = null, fileAt = '', entry = null, doc = null, prevDoc = null, changes = false, measuring = false, loadSeq = 0, title = o.title || '';
  const mpts = [], docs = new Map(), B = {};

  // ---- frame: header (title, models, versions), parts panel, and the view with its toolbar
  let h1, tabs, verBox, ver, verPrev, verNext, chg, stamp, side, modeBar = null, tree, search, noHit, resBox = null, resHead = null, chip = null;
  const bar = el('div', { class: 'cv-tools', role: 'toolbar', 'aria-label': 'View tools' });
  const corner = el('div', { class: 'cv-corner' });
  if (ui === 'full') {
    h1 = el(host.localName === 'cad-view' ? 'h2' : 'h1', { text: title || ' ' });          // inside a page, the page has the first heading
    tabs = el('div', { class: 'cv-tabs', role: 'group', 'aria-label': 'Model', hidden: true });
    // Versions: a small button; it slides out a strip of thumbnails (small pictures, no models loaded until one is picked)
    ver = btn('v1 ▾', 'Versions: pick one to load it; the view, the section and the hidden parts stay', { class: 'cv-verbtn', 'data-key': 'PageUp / PageDown', 'aria-expanded': 'false', onclick: () => toggleVersions() });
    verBox = el('div', { class: 'cv-ver', role: 'group', 'aria-label': 'Versions', hidden: true }, ver);
    chg = btn('Changes', 'Colour what changed since the version before: new or altered parts green, what they replaced red', { 'data-key': 'C', 'aria-pressed': 'false', hidden: true });
    B.parts = ibtn('list', 'Parts: show, hide and find them', { class: 'cv-ib cv-partsbtn', label: 'Parts', 'aria-pressed': 'false', 'aria-expanded': 'false' });
    B.parts.append(el('span', { text: 'Parts' }));
    // when, what and how big: the title's tip. Its own line only while it says something about the screen (changes, a stopped server)
    stamp = el('div', { class: 'cv-stamp', role: 'status', hidden: true });
    resBox = el('div', { class: 'cv-res', hidden: true });         // simulation results: drawResults
    // not a <header>: pages that add their own controls to the first <header> (the lab's Reset view) leave this alone
    const header = el('div', { class: 'cv-head', role: 'banner' }, chip = el('div', { class: 'cv-chip' }, B.parts, h1, tabs, verBox, chg), stamp, resBox);
    view.append(header); resHead = header;
    tree = el('div', { class: 'cv-tree', role: 'tree', 'aria-label': 'Parts' });
    search = el('input', { type: 'search', placeholder: 'Find a part', 'aria-label': 'Find a part', class: 'cv-find', hidden: true });
    noHit = el('div', { class: 'cv-nohit', hidden: true, role: 'status' });
    B.showAll = btn('Show all', 'Show every part', { 'data-key': 'Shift+Y' }); B.expand = btn('Expand', 'Open every level of the tree (click again to close them)');
    // two ways to group the parts: by type (the file's g paths) or by kinematic body (shown only when the file has bodies)
    B.treeType = btn('Type', 'Group the parts by type: actuators, tubes, structure, fasteners', { 'aria-pressed': 'true', onclick: () => setTreeMode('type') });
    B.treeKin = btn('Kinematics', 'Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder…, one group each', { 'aria-pressed': 'false', onclick: () => setTreeMode('kin') });
    const modeBox = el('div', { class: 'cv-seg cv-treemode', role: 'group', 'aria-label': 'Group parts by', hidden: true }, B.treeType, B.treeKin);
    B.treeTitle = el('b', { text: 'Parts' });
    B.undoVis = ibtn('undo', 'Undo the last show, hide or see-through', { 'data-key': 'Ctrl+Z', onclick: () => undoVis(false) });
    B.redoVis = ibtn('redo', 'Redo it', { 'data-key': 'Ctrl+Y', onclick: () => undoVis(true) });
    side = el('aside', { class: 'cv-side', 'aria-label': 'Parts' }, el('div', { class: 'cv-sidehead' }, B.treeTitle, modeBox, B.undoVis, B.redoVis, B.expand, B.showAll), search, noHit, tree);
    B.modeBox = modeBox;
    host.append(modeBar = el('nav', { class: 'cv-modes', 'aria-label': 'Modes', hidden: true }, el('div', { class: 'cv-modelist' })), el('main', { class: 'cv-main' }, side, view));
  } else host.append(view);
  if (interactive) {
    view.append(bar, corner);
    // the toolbar wraps before it reaches the corner buttons, however many there are and however narrow the view
    // (full: one strip, top right; it drops under the title chip where the two would meet, and what hangs below follows)
    const fitBars = () => {
      view.classList.toggle('cv-tight', view.clientWidth < 860); view.style.setProperty('--cv-corner', corner.offsetWidth + 'px');
      if (ui === 'full') {
        view.classList.toggle('cv-stack', view.clientWidth < bar.offsetWidth + 380);
        view.style.setProperty('--cv-strip', bar.offsetWidth + 'px');
        if (chip) {              // more models than fit beside the version: their buttons get a row of their own under it
          chip.classList.remove('cv-rows'); chip.classList.add('cv-natural'); const w = (x) => (x?.offsetWidth ? x.offsetWidth + 6 : 0);
          // room for the longest version name, whichever model is open: the buttons must not jump as you click through them
          const need = !index ? 0 : 6 + w(B.parts) + w(h1) + w(areas?.box) + w(tabs) + (index.models.some((m) => m.versions?.length > 1) ? 370 : 0); chip.classList.remove('cv-natural');
          chip.classList.toggle('cv-rows', !!index && (!tabs.hidden || index.models.some((m) => m.versions?.length > 1)) && need > view.clientWidth - (view.classList.contains('cv-stack') ? 20 : bar.offsetWidth + 32));
          host.style.setProperty('--cv-under', chip.offsetHeight + 18 + 'px');
        }
        host.style.setProperty('--cv-top', bar.offsetTop + bar.offsetHeight + 8 + 'px');
        if (resHead) host.style.setProperty('--cv-head', resHead.offsetTop + resHead.offsetHeight + 8 + 'px');
      }
      placeMenu();
    };
    const barsRo = new ResizeObserver(fitBars); barsRo.observe(view); barsRo.observe(corner); barsRo.observe(bar); if (chip) barsRo.observe(chip); if (resHead) barsRo.observe(resHead);
  }
  // the view cube (top right) and upside down (bottom right): full viewer only
  let cube = null;
  if (ui === 'full') {
    cube = viewCube(v, view);
    // upside down, as in 3DEXPERIENCE: the hidden parts instead of the shown ones, the camera left alone
    B.flip = ibtn('flip', 'Upside down: see the hidden parts instead. Select one and press Y to show it again.', { class: 'cv-ib cv-flip', 'aria-pressed': 'false', onclick: () => turnOver() });
    B.under = el('div', { class: 'cv-underbar', role: 'status', hidden: true });
    view.append(B.flip, B.under);
  }

  // ---- tips: one small box near the pointer, for buttons (data-tip, data-key) and for what is under it in the view
  // attachTips(box): the same tips for another layer (sketch mode, which sits on <body>)
  let tipsOn = (() => { try { return localStorage.getItem('cadview.tips') !== '0'; } catch (e) { return true; } })(), tipTimer = 0, tipFor = null, tip = null;
  function showTip(text, key, x, y, box = host) {
    if (!text) return;
    tip = box._tip; tip.textContent = ''; tip.append(el('span', { text })); if (key) tip.append(el('kbd', { text: key }));
    tip.hidden = false; const r = box.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(4, Math.min(x - r.left + 12, r.width - w - 4)) + 'px'; tip.style.top = (y - r.top + 20 + h > r.height ? y - r.top - h - 10 : y - r.top + 20) + 'px';
  }
  const hideTip = () => { clearTimeout(tipTimer); if (tip) tip.hidden = true; tipFor = null; };
  function attachTips(box) {
    box._tip = el('div', { class: 'cv-tip', role: 'tooltip', hidden: true }); box.append(box._tip);
    box.addEventListener('pointerover', (e) => {
      const t = e.target.closest?.('[data-tip]'); if (!t || t === tipFor || !box.contains(t)) return;
      hideTip(); if (!tipsOn) return; tipFor = t;
      tipTimer = setTimeout(() => { if (tipFor === t) showTip(t.dataset.tip, t.dataset.key, e.clientX, e.clientY, box); }, 450);
    });
    box.addEventListener('pointerout', (e) => { if (tipFor && !tipFor.contains(e.relatedTarget)) hideTip(); });
    box.addEventListener('pointerdown', hideTip, true);
  }
  attachTips(host); tip = host._tip;
  // in the view: when the pointer rests on the model, what is under it
  let viewTipAt = null, history1 = false;
  v.canvas.addEventListener('pointermove', (e) => {
    if (e.buttons || !tipsOn || !interactive || e.pointerType !== 'mouse') return; viewTipAt = [e.clientX, e.clientY]; clearTimeout(tipTimer); if (!tipFor) tip.hidden = true;
    // a mode that has a number for every point (stress, movement, temperature) reads it out at once; else the part's name, after a rest
    const read = modules?.module?.readout; tipTimer = setTimeout(() => { if (tipFor) return; const t = read?.(...viewTipAt); if (t) { showTip(t, '', ...viewTipAt); return; }
      const slow = () => { const h = v.pickAt(...viewTipAt); if (h && !tipFor) showTip(hoverText(h), '', ...viewTipAt); }; if (read) tipTimer = setTimeout(slow, 580); else slow(); }, read ? 70 : 650);
  });
  v.canvas.addEventListener('pointerleave', () => { if (!tipFor) hideTip(); });
  function hoverText(ref) {
    const own = modules?.module?.hint?.(ref); if (own) return own;
    const e = v.entity(ref); if (!e) return '';
    const it = v.items[ref.k], round = (e.kind === 'face' && (e.type === 'c' || e.type === 's')) || (e.kind === 'edge' && e.type === 'c');
    const extra = round ? ` ⌀${f2(2 * e.r)}` : e.kind === 'edge' ? ` ${f2(e.length)} ${U()}` : '';
    const chosen = v.selection.some((s) => s.k === ref.k && s.kind === ref.kind && s.i === ref.i);
    const val = viewTipAt && v.valueAt(...viewTipAt), rc = v.model.results?.[v.state.result];
    if (val !== null && val !== undefined && rc) return `${num(val)} ${rc.u} ${rc.q}${rc.limit !== undefined ? `, ${Math.round(100 * val / v.limitOf(it))} % of ${rc.limits ? 'its limit' : rc.limitName || 'the limit'}` : ''} · ${it.label || it.p.n}`;
    return `${it.label || it.p.n} · ${ref.cut ? 'cut face' : describe(e)}${extra} · ${chosen ? 'click to deselect' : 'click to select'}`;
  }

  // ---- toolbar: menus (View, Section, Display) and buttons (Measure, Snapshot); tips and shortcuts in the corner
  let openMenu = null, ctx = null, pinned = false;
  const closeMenus = () => { if (openMenu) { openMenu.pop.hidden = true; press(openMenu.b, false); openMenu = null; bar.classList.remove('cv-open'); } pinned = false; };
  // an open menu stays inside the view: under its button, moved left if it would pass the right edge, scrolling if it is
  // taller than the room below. With next to no room below (a short view, a wrapped toolbar) it moves up instead.
  function placeMenu() {
    if (!openMenu) return;
    const { pop, b } = openMenu, s = pop.style, m = 8;
    bar.classList.add('cv-open'); s.left = s.top = s.maxHeight = ''; s.maxWidth = view.clientWidth - 2 * m + 'px';
    const r = view.getBoundingClientRect(), a = pop.parentNode.getBoundingClientRect(), full = pop.offsetHeight, below = r.bottom - m - (b.getBoundingClientRect().bottom + 5);
    const h = Math.min(full, Math.max(below, Math.min(220, r.height - 2 * m)));
    s.maxHeight = h + 'px';
    s.left = Math.max(r.left + m, Math.min(a.left, r.right - m - pop.offsetWidth)) - a.left + 'px';
    s.top = Math.min(b.getBoundingClientRect().bottom + 5, r.bottom - m - h) - a.top + 'px'; moreBelow(pop);
  }
  // a menu taller than the room it has says so at its foot, until its end is in sight
  const moreBelow = (pop) => pop.classList.toggle('cv-below', pop.scrollHeight - pop.clientHeight - pop.scrollTop > 6);
  const closeCtx = () => { ctx?.remove(); ctx = null; };
  // A menu opens when the mouse rests on its icon and closes when it leaves; a click (or using the menu) keeps it open
  // until the next click outside, Esc or a click on the icon. Touch and pen: clicks only.
  let lastAt = []; for (const n of ['pointermove', 'pointerdown', 'pointerup']) window.addEventListener(n, (e) => { lastAt = [e.clientX, e.clientY]; }, { capture: true, passive: true });
  function menu(label, icon, key, build, cls = '', onOpen = null) {
    const b = ibtn(icon, null, { class: 'cv-ib cv-mb', label, 'aria-haspopup': 'true', 'aria-pressed': 'false' }), pop = el('div', { class: 'cv-pop ' + cls, hidden: true, role: cls ? 'dialog' : 'menu', 'aria-label': label });
    const wrap = el('div', { class: 'cv-menu' }, b, pop), head = () => el('div', { class: 'cv-poph' }, el('b', { text: label }), key ? el('kbd', { text: key }) : null);
    pop.append(head()); build(pop, head); pop.append(el('div', { class: 'cv-foot', 'aria-hidden': 'true', text: 'Scroll for more ↓' })); pop.addEventListener('scroll', () => moreBelow(pop)); let t = 0;
    const show = (pin) => { if (openMenu?.pop !== pop) { closeMenus(); hideTip(); onOpen?.(); pop.hidden = false; press(b, true); openMenu = { pop, b }; reflect(); placeMenu(); } pinned = pinned || pin; };
    b.onclick = () => { clearTimeout(t); if (openMenu?.pop === pop && pinned) closeMenus(); else show(true); };
    pop.addEventListener('pointerdown', () => { if (openMenu?.pop === pop) pinned = true; });
    // on hover; but a menu that comes to a resting pointer (the page just drew it there) waits for the pointer to move
    let rests = false; const over = (e) => { clearTimeout(t); if (e.pointerType === 'mouse' && !e.buttons && !pinned) t = setTimeout(() => { if (!pinned) show(false); }, openMenu ? 60 : 140); };
    wrap.addEventListener('pointerenter', (e) => { clearTimeout(t); rests = !lastAt.length || (e.clientX === lastAt[0] && e.clientY === lastAt[1]); if (!rests) over(e); });
    wrap.addEventListener('pointermove', (e) => { if (rests) { rests = false; over(e); } });
    wrap.addEventListener('pointerleave', () => { clearTimeout(t); t = setTimeout(() => { if (openMenu?.pop === pop && !pinned) closeMenus(); }, 280); });
    return wrap;
  }
  const item = (text, key, onclick, extra = {}) => el('button', { type: 'button', role: 'menuitem', class: 'cv-mi', onclick, ...extra }, el('span', { text }), key ? el('kbd', { text: key }) : null);
  const check = (text, key, onclick) => { const b = item(text, key, onclick, { role: 'menuitemcheckbox', 'aria-checked': 'false' }); b.prepend(el('i', { class: 'ck', 'aria-hidden': 'true' })); return b; };
  let exBox = null, posePop = null, treeMode = 'type';
  let secAxis, cut, cutOut, presetsBox, explode, explodeOut, cEdges, cTan, cPhoto, cOrtho, cChg, secFace, mSec, mDisp, mView, mMore, cDark, cTips, savedBox;
  const saved = savedViews(v), applySaved = saved.apply; saved.apply = (s) => { motion?.stop(); if (presets?.active || modules?.current) { presets.close(false); modules?.close(false); } applySaved(s); };
  // notes on the model go to an agent through the sketches server: internal mode only (notes.js)
  let mNotes = null, noteBox = null;
  const notes = ui === 'full' && o.sketchpad ? mountNotes({ v, view, el, btn, api: o.sketchpad === true ? '' : o.sketchpad, say: (...a) => flash(...a), now: () => saved.now(), apply: (s) => { if (v.under) v.setUnder(false); saved.apply(s); sync(); drawResults(); },
    model: () => ({ title: family(), version: doc?.v ?? null, name: (entry?.versions || []).find((x) => x.v === doc?.v)?.name || '' }),
    what: (x, y) => { const r = v.pickAt(x, y), e = r && v.entity(r); if (!e) return ''; return describe(e).toLowerCase() + ((e.kind === 'face' && (e.type === 'c' || e.type === 's')) || (e.kind === 'edge' && e.type === 'c') ? ` ⌀${f2(2 * e.r)}` : ''); },
    onChange: () => { if (!mNotes) return; const b = mNotes.firstChild; let c = b.querySelector('sup'); if (!c) b.append(c = el('sup')); c.textContent = notes.count || ''; c.hidden = !notes.count; c.classList.toggle('fresh', notes.fresh); } }) : null;
  if (ui === 'full') {
    bar.append(mView = menu('View', 'cube', 'Shift+V', (p) => {
      savedBox = el('div', { class: 'cv-saved' });
      p.append(savedBox, el('i', { text: 'Look from' }), el('div', { class: 'cv-from' }, ...VIEWS.map(([n, t, k]) => btn(n, null, { 'data-tip': n + ' view', 'data-key': k, onclick: () => { closeMenus(); v.section(null); v.view(t); } }))));
      p.append(el('hr'), item('Default view', '', () => defaultView()), item('Fit everything', 'F', () => { closeMenus(); v.fit(); }), item('Look at the selected face', 'N', () => { closeMenus(); normalTo(); }),
        item('Zoom to a box', 'W', () => { closeMenus(); v.zoomBox(true); }), item('Square up', 'Shift+N', () => { closeMenus(); v.snap(); }), el('hr'), cOrtho = check('Parallel projection', 'O', () => v.setOrtho(!v.state.ortho)));
    }, '', () => drawSaved()));
    bar.append(mSec = menu('Section', 'cut', 'Shift+X', (p) => {
      secAxis = el('div', { class: 'cv-seg', role: 'group', 'aria-label': 'Section plane' });
      for (const a of ['off', 'x', 'y', 'z']) secAxis.append(btn(a === 'off' ? 'Off' : a.toUpperCase(), a === 'off' ? 'No section' : `Section across ${a.toUpperCase()}; press again to flip which side stays`, { 'data-key': a === 'off' ? 'Alt+0' : 'Alt+' + a.toUpperCase(), 'data-ax': a, 'aria-pressed': 'false', onclick: () => setAxis(a) }));
      cut = el('input', { type: 'range', min: 0, max: 1, step: 0.001, value: 0.5, 'aria-label': 'Section position', 'data-tip': 'Move the plane. Double-click: back to 0', oninput: () => { const [lo, hi] = v.cutRange; v.setCut(lo + (hi - lo) * +cut.value); }, ondblclick: () => v.setCut(0) });
      cutOut = el('input', { type: 'number', step: 'any', class: 'cv-num', 'aria-label': 'Section position', 'data-tip': 'Where the plane is along its normal, in the model\'s units', onchange: () => v.setCut(+cutOut.value || 0) });
      secFace = item('Through the selected face', '', () => { closeMenus(); sectionAtFace(); });
      presetsBox = el('div', { class: 'cv-presets' });
      p.append(secAxis, el('label', { class: 'cv-sl' }, cut, cutOut),
        el('div', { class: 'cv-row' }, btn('Flip', 'Keep the other side', { onclick: () => { v.flipCut(); v.faceCut(); } }), btn('Look at the cut', 'Square on to the cut face, in parallel projection', { onclick: () => v.faceCut() })),
        secFace, presetsBox);
    }));
    bar.append(mDisp = menu('Display', 'look', '', (p) => {
      cEdges = check('Edges', 'E', () => v.setEdges(!v.state.edges)); cTan = check('Tangent edges', '', () => v.setTangent(!v.state.tangent)); cTan.dataset.tip = 'Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape'; cPhoto = check('Photo rendering', 'G', () => v.setPhoto(!v.state.photo));
      explode = el('input', { type: 'range', min: 0, max: 1, step: 0.01, value: 0, 'aria-label': 'Explode', oninput: () => v.setExplode(+explode.value) }); explodeOut = el('output', { text: '0%' });
      cChg = check('Show changes', 'C', () => toggleChanges()); cChg.hidden = true;
      p.append(cEdges, cTan, cPhoto, cChg, el('label', { class: 'cv-sl', 'data-tip': 'Move the parts apart' }, 'Explode ', explode, explodeOut));
    }));
    B.measure = ibtn('rule', 'Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.', { label: 'Measure', 'data-key': '[', 'aria-pressed': 'false', onclick: () => toggleMeasure() });
    B.shot = ibtn('shot', 'Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views', { label: 'Snapshot', 'data-key': 'R', 'aria-pressed': 'false', onclick: () => toggleShot() });
    // Pose: a slider per joint (files with kinematic bodies only)
    B.pose = menu('Pose', 'joint', '', (p) => { posePop = p; }, 'cv-posepop', () => drawPose()); B.pose.hidden = true;
    B.pose.firstChild.classList.add('cv-named'); B.pose.firstChild.append(el('span', { text: 'Pose' }));       // named: as an icon alone the owner did not find it
    B.sketch = ibtn('pen', 'Sketch over this view with a pen: lasso, sheets, kept for good with this model and version', { label: 'Sketch', 'data-key': 'Shift+S', hidden: !o.sketchpad, onclick: () => sketchMode() });
    // Explain: what the model's author has to say about it. Modules (wiring, structures, thermals) and ready-made views
    B.explain = menu('Explain', 'explain', '', (p) => { p.append(exBox = el('div', { class: 'cv-explain' })); }, 'cv-expop', () => drawExplain()); B.explain.hidden = true;
    B.reset = ibtn('back', 'Default view: everything shown, no section, joints at rest, the starting camera', { class: 'cv-ib cv-named cv-defview', label: 'Default view', onclick: () => defaultView() }); B.reset.append(el('span', { text: 'Default view' }));
    B.explain.firstChild.classList.add('cv-named'); B.explain.firstChild.append(el('span', { text: 'Explain' }));
    bar.append(...[B.reset, B.pose, B.explain, el('span', { class: 'cv-sep' }), B.measure, B.sketch, notes ? mNotes = menu('Notes', 'note', '', (p) => { p.append(noteBox = el('div', { class: 'cv-notelist' })); }, 'cv-notespop', () => { notes.menu(noteBox, closeMenus); notes.load(); }) : null, B.shot].filter(Boolean));
  } else if (ui === 'min') {
    B.fit = ibtn('fit', 'Back to the starting view', { onclick: () => { v.section(null); applyView(o.view || 'iso'); } });
    B.sec = ibtn('cut', 'Section on / off', { 'aria-pressed': 'false', onclick: () => (v.state.axis === 'off' ? (v.model?.views?.length ? v.preset(0) : v.section({ axis: 'x' })) : (v.section(null), applyView(o.view || 'iso'))) });
    B.shot = ibtn('shot', 'Snapshot to download', { 'aria-pressed': 'false', onclick: () => toggleShot() });
    bar.append(B.fit, B.sec, B.shot);
  }
  // Motions (FORMAT.md): a play bar, on models that have one
  const motion = interactive ? motionBar({ v, view, host, el, btn, ibtn, press, compact: ui === 'min' }) : null;
  const darkNow = () => getComputedStyle(host).colorScheme === 'dark';
  if (interactive) {
    const setTips = () => { tipsOn = !tipsOn; press(B.tips, tipsOn); reflect(); try { localStorage.setItem('cadview.tips', tipsOn ? '1' : '0'); } catch (e) { /* private mode */ } hideTip(); };
    // light / dark: the viewer's own switch over the page's or the system's choice, remembered in this browser
    const setTheme = (t) => { host.classList.toggle('cv-dark', t === 'dark'); host.classList.toggle('cv-light', t === 'light'); if (B.theme) B.theme.innerHTML = ICON[darkNow() ? 'sun' : 'moon']; v.theme(); reflect(); };
    const flipTheme = () => { const t = darkNow() ? 'light' : 'dark'; try { localStorage.setItem('cadview.theme', t); } catch (e) { /* private mode */ } setTheme(t); };
    if (ui === 'full') {
      mMore = menu('More', 'more', '', (p) => { p.append(cDark = check('Dark', '', flipTheme), cTips = check('Hover tips', '', setTips), el('hr'), item('Mouse and keyboard shortcuts', '?', () => { closeMenus(); toggleKeys(); })); });
      corner.append(el('span', { class: 'cv-sep' }), mMore);
    } else {
      B.tips = ibtn('tip', 'Hover tips on / off', { 'aria-pressed': String(tipsOn), onclick: setTips });
      B.keys = ibtn('help', 'Mouse and keyboard shortcuts', { 'data-key': '?', 'aria-pressed': 'false', onclick: () => toggleKeys() });
      B.theme = ibtn('moon', 'Light / dark', { onclick: flipTheme });
      corner.append(B.theme, B.tips, B.keys);
    }
    // full screen (full viewer only). Hidden where the browser does not allow it: a frame without allow="fullscreen", an iPhone
    if (ui === 'full' && document.fullscreenEnabled) {
      const isFull = () => !!document.fullscreenElement?.contains(host);      // also when the page put a wrapper round us in full screen
      B.full = ibtn('full', 'Full screen (Esc to leave)', { class: 'cv-ib cv-fullbtn', 'aria-pressed': 'false', onclick: () => (isFull() ? document.exitFullscreen() : host.requestFullscreen()).catch((e) => flash('Full screen was refused: ' + e.message)) });
      document.addEventListener('fullscreenchange', () => press(B.full, isFull()));
      B.full.append(el('span', { text: 'Full screen' })); corner.append(B.full);
    }
    if (ui === 'full') bar.append(corner);           // last on the strip
    try { const t = localStorage.getItem('cadview.theme'); requestAnimationFrame(() => setTheme(t || '')); } catch (e) { requestAnimationFrame(() => setTheme('')); }
  }
  document.addEventListener('pointerdown', (e) => { if (openMenu && !openMenu.pop.parentNode.contains(e.target)) closeMenus(); if (ctx && !ctx.contains(e.target)) closeCtx(); }, true);

  // ---- simulation results (FORMAT.md, Results): a button per load case under the title, the verdict of whoever ran it,
  // the scale at the bottom, labelled points on the part, and the value under the pointer in the hover tip
  const scale = el('div', { class: 'cv-scale', hidden: true }), resPins = pinLayer(v, view, el);
  if (ui === 'full') view.append(scale);
  const num = (x) => (Math.abs(x) >= 100 ? Math.round(x) : +x.toPrecision(3)).toString();
  const WORD = { holds: 'Holds', marginal: 'Marginal', fails: 'Fails', 'not judged': 'Not judged' };
  function drawResults() {
    if (!resBox) return; const list = v.model?.results || [], i = v.state.result, c = list[i]; const own = !!modules?.current; resBox.hidden = !list.length || own; scale.hidden = !c || own; resPins.set([]);          // a module's panel or this one, never both
    host.classList.toggle('cv-hasres', !!c && !own); if (!list.length || own) return;
    resBox.textContent = '';
    resBox.append(el('div', { class: 'cv-cases', role: 'group', 'aria-label': 'Load case' }, ...list.map((x, k) => btn(x.n, x.load || null, { 'aria-pressed': String(k === i), 'data-s': x.status, onclick: () => pick(k) })),
      btn('No colours', 'The parts in their own colours', { 'aria-pressed': String(!c), onclick: () => pick(-1) })));
    if (!c) return;
    const facts = [c.tested ? 'Tested' : 'Simulated, not tested', c.shape, c.mesh, c.date].filter(Boolean).join(' · ');
    resBox.append(el('div', { class: 'cv-verdict', role: 'status' }, el('b', { class: 'cv-stat', 'data-s': c.status, text: WORD[c.status] || c.status }), el('p', { text: c.verdict }), el('small', { text: facts }),
      c.bends && el('label', { class: 'cv-bend' }, el('input', { type: 'checkbox', checked: v.state.bend, onchange: (e) => { v.setBend(e.target.checked); drawResults(); } }), `Show the bending, ${num(c.amp || 1)} times larger than it is`)));
    const past = c.limit !== undefined, w = (x) => Math.max(0, Math.min(100, (x - c.lo) / (c.hi - c.lo) * 100)), step = (c.hi - c.lo) / 5;
    const limits = [...new Set(Object.values(c.limits || {}))].filter((x) => x !== c.limit);
    scale.textContent = '';
    scale.append(...[el('b', { text: `${c.q}, ${c.u}` }), el('div', { class: 'cv-ramp' }, el('i', { style: `background: linear-gradient(90deg, ${RAMP.join(', ')})` }), past && el('i', { class: 'over', style: `background: ${OVER}` })),
      el('div', { class: 'cv-ticks' }, ...[0, 1, 2, 3, 4].map((k) => el('span', { style: `left: ${w(c.lo + k * step)}%`, text: num(c.lo + k * step) })), el('span', { style: 'left: 100%', text: num(c.hi) })),
      past && el('small', { text: `Red: past ${num(c.limit)}${c.limitName ? `, ${c.limitName}` : ''}${limits.length ? ` (other metals at their own: ${limits.map(num).join(', ')})` : ''}.${c.reads ? ' ' + c.reads : ''}` }), !past && c.reads && el('small', { text: c.reads })].filter(Boolean));
    const on = v.items.find((x) => v.resultOn(x)); resPins.set((c.pins || []).map((p) => ({ ...p, k: on?.k })));
  }
  const pick = (k) => { v.setResult(k); drawResults(); };
  v.on('change', () => notes?.place());

  // ---- Explain (MODULES.md): modules, one at a time, each with its panel; and presets, views the author ships with the model
  const pads = { r: 0, mod: 0, cap: 0, st: 0 }, pad = (x) => { Object.assign(pads, x); const i = v.inset, b = pads.mod + pads.cap + pads.st, t = pads.r || b ? bar.offsetTop + bar.offsetHeight + 4 : 0; if (i.r !== pads.r || i.b !== b || i.t !== t) v.setInset({ r: pads.r, b, t }); };
  let sidecar = null, sideFor = null, exImg = new Map(), exFor = null;        // sidecar: the presets file of the model on screen, { presets, wiring, … }
  const verEntry = () => (index && entry ? (entry.versions || []).find((x) => x.v === doc?.v) : null);
  // presets and studies: the version's entry in the index, else the model's, else the file's own header, else the page's options
  function explainSource() {
    const e = verEntry() || {}, m = (index && entry) || {}, base = index?.base || location.href, own = fileAt || (index ? resolve(e.file || m.file || '', base) : location.href), files = {}, config = {};
    for (const [set, at] of [[doc?.studies, own], [m.studies, base], [e.studies, base], [o.studies, location.href]]) for (const [id, f] of Object.entries(set || {})) files[id] = f && resolve(f, at);
    for (const mod of [...(modules?.own || []), ...modeList().filter((x) => x.js)]) config[mod.id] = e[mod.id] ?? m[mod.id] ?? sidecar?.[mod.id] ?? doc?.[mod.id];
    const p = e.presets ?? m.presets ?? o.presets ?? doc?.presets;
    return { doc, files, config, more: moreModes(base, files), version: doc?.v ?? e.v, name: modeName, presets: typeof p === 'string' ? resolve(p, e.presets || m.presets ? base : o.presets ? location.href : own) : p };
  }
  // what presets and modules show and hide is theirs, not a step to undo; and the reader's own view, parts by name, so it can
  // be put back on another version too
  const settled = (f) => { const x = quietly(f); visHist.last = visNow(); return x; }, saved0 = { now: () => saved.now(), put: (s) => saved.put(s), numbered: (s) => saved.numbered(s) };
  const explainChanged = () => { areas?.mode(modules?.current || null); if (!B.explain && ui !== 'min') return; const on = modules?.current || presets?.active; B.explain?.firstChild.classList.toggle('on', !!on); drawModes(); saveHash(); post({ event: 'explain', module: modules?.current || null, preset: presets?.active || null }); };
  // Modes: an index entry that lists `modes` shows those modules, in that order, in a bar over the view. A listed one without a study is left out.
  // The one that is open, pressed again, closes to the plain viewer.
  // an entry is a module's id, or { id, n: the project's word for it, area, … }; `file`: a brief; `js`: a mode the project brings (brief.js)
  const modeList = () => (verEntry()?.modes || entry?.modes || []).map((x) => (typeof x === 'string' ? { id: x } : x)).filter((x) => x?.id);
  const modeName = (m) => modeList().find((x) => x.id === m.id)?.n || m.name;
  let more = [], moreKey = '';
  function moreModes(base, files) {
    const l = modeList().filter((x) => x.file || x.js || x.page), key = JSON.stringify([base, l, Object.keys(files)]); if (key !== moreKey) { moreKey = key; more = l.map((x) => (x.js ? project(x, base, !!files[x.id]) : brief(x, base))); } return more;
  }
  // Details: the page behind a mode, without the 3-D (details.js). It stays on from mode to mode, where the mode has one. The file is
  // fetched when a mode is first opened: all modes in one ({ id: page }), or a mode's own (`details` in its entry).
  let wantDet = false, details = null, shownDet = null, detBase = ''; const detFiles = new Map();
  function detailsOf(id) {
    const own = modeList().find((x) => x.id === id)?.details, f = own || verEntry()?.details || entry?.details; if (!id || !f) return null; const u = resolve(f, index?.base); if (new URL(u).origin !== location.origin) return null;          // a page of words and pictures comes from this site only
   
    if (!detFiles.has(u)) { detFiles.set(u, null); fetch(u, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(`${r.status} ${r.statusText}`); return r.json(); }).then((d) => { detFiles.set(u, asPage(d)); drawModes(); }, (e) => console.warn(`cadview: details ${u}: ${e.message}`)); }
    const d = detFiles.get(u), page = own ? d : d?.[id]; return page ? { page, u } : null;
  }
  const pageOnly = (id) => !!modeList().find((x) => x.id === id)?.page;             // a mode that is only its page (a story): no switch
  function drawDetails() {
    if (!modules) return; const d = wantDet || pageOnly(modules.current) ? detailsOf(modules.current) : null; if (d?.page === shownDet) return; shownDet = d?.page; if (d) { detBase = d.u; modules.stage.clock.pause(); closeMenus(); }
    details ||= detailsPage({ view, el, base: () => detBase }); details.show(d?.page || null);
  }
  const areas = ui === 'full' ? mountAreas({ v, el, btn, source: () => ({ areas: verEntry()?.areas || entry?.areas || doc?.areas, whole: verEntry()?.whole || entry?.whole }), modeArea: () => { const id = modules?.current; return (id && modeList().find((x) => x.id === id)?.area) || null; }, onChange: () => { saveHash(); syncVis(); } }) : null;
  if (areas) h1.after(areas.box);
  async function openMode(id) { const was = areas?.current; if (modules.current === id) return leave(); if (presets.active) presets.close(); await modules.open(id); if (modules.current === id && areas && areas.current !== was) areas.look(); }
  function drawModes() {
    drawDetails(); if (!modeBar || !modules) return; modeBar.querySelector('.cv-notice')?.remove(); const has = modules.available(), list = modeList().map((x) => has.find((m) => m.id === x.id)).filter(Boolean); modeBar.hidden = !list.length; if (!list.length) return;
    modeBar.querySelector('.cv-two')?.remove(); const row = modeBar.firstChild; row.replaceChildren(...list.map((m) => { const b = btn('', modeList().find((x) => x.id === m.id)?.tip || m.tip, { class: 'cv-mode', label: modeName(m), 'data-mode': m.id, 'aria-pressed': String(modules.current === m.id), onclick: () => { closeMenus(); openMode(m.id); } }); b.innerHTML = m.icon; b.append(el('span', { text: modeName(m) })); return b; }));
    const on = row.querySelector('[aria-pressed="true"]'); if (on && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;          // a narrow screen: the open mode is in sight
    const say = verEntry()?.notice || entry?.notice; if (say) modeBar.append(el('span', { class: 'cv-notice', role: 'note', tabindex: '0', text: say, 'data-tip': say }));
    if (!pageOnly(modules.current) && detailsOf(modules.current)) modeBar.append(el('div', { class: 'cv-two', role: 'group', 'aria-label': 'What to show' }, ...[['3D', false, 'The model'], ['Details', true, 'Numbers, reasons and sources, without the 3D']].map(([t, x, tip]) => btn(t, tip, { 'aria-pressed': String(wantDet === x), onclick: () => { wantDet = x; drawModes(); saveHash(); } }))));
  }
  const leave = () => { if (presets?.active) presets.close(); else modules?.close(); };
  const modules = ui === 'full' ? mountModules({ v, view, host, el, btn, source: explainSource, sync: () => { sync(); drawResults(); }, quietly: settled, views: saved0, say: (...a) => flash(...a), stopMotion: () => motion?.stop(), pad, leave, makeRoom: (id) => { if (presets.active && presets.module !== id) presets.close(); }, onChange: explainChanged }) : null;
  const presets = interactive ? mountPresets({ v, view, host, el, btn, ibtn, modules, motion, views: saved0, quietly: settled, sync: () => { sync(); drawResults(); }, say: (...a) => flash(...a), pad, onChange: explainChanged }) : null;
  // a model is on screen: fetch its presets, then open what the link asks for
  if (o.hash && new URLSearchParams(location.hash.slice(1)).get('details')) wantDet = true;
  let asked = null, areaAsked = (o.hash && new URLSearchParams(location.hash.slice(1)).get('area')) || undefined;
  async function loadExplain() {
    if (!presets) return; const at = explainSource().presets, key = typeof at === 'string' ? at : doc; exFor = null;
    if (key !== sideFor) { sideFor = key; let x = at || []; if (typeof at === 'string') { try { const r = await fetch(at, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${r.status} ${r.statusText}`); x = await r.json(); } catch (e) { console.warn(`cadview: presets ${at}: ${e.message}`); x = []; } if (key !== sideFor) return; } sidecar = Array.isArray(x) ? { presets: x } : x; }
    areas?.fresh(); presets.set(sidecar?.presets); modules?.resume();
    if (B.explain) B.explain.hidden = !presets.list.length && !modules.available().length && !(o.mode === 'internal');
    drawModes();
    if (areaAsked !== undefined && !asked?.module) { areas?.restore(areaAsked); areaAsked = undefined; }
    if (asked) { const a = asked; asked = null; areaAsked = undefined; await arrive(a, !a.go); }
    else if (plainAsked) plainAsked = false;
    else if (modeBar && !modeBar.hidden && !modules.current && !presets.active && (verEntry()?.start || entry?.start)) await modules.open(verEntry()?.start || entry.start);
    post({ event: 'explain-ready', presets: presets.list.map(({ id, n, group, say }) => ({ id, n, group, say })), modules: modules?.available().map((m) => m.id) || [] });
  }
  // What an address asks for, on screen: a preset; a mode, seen from where the camera was (not one that follows a run by itself);
  // or the reader's own view. While it opens, nothing is written to the address: half-way is not a place to come back to.
  let arriving = 0, arrival = 0;
  async function arrive(a, first = false) {
    const my = ++arrival, still = () => my === arrival; arriving++;
    try {
      if (a.preset) {          // the area it was opened in goes first: the preset frames what is on screen
        if (!first && areas && (areas.state() || null) !== (a.area || null)) { leave(); areas.restore(a.area || null); }
        return void await presets.open(a.preset, { quick: first });
      }
      if (!first) { leave(); motion?.stop(); if (v.under) v.setUnder(false); if (a.seen) settled(() => v.setState(a.seen)); areas?.restore((!a.module && a.area) || null); sync(); drawResults(); }
      if (!a.module) return;
      await modules?.open(a.module, a.state); if (!still()) return;
      if (a.seen?.q && modules?.current === a.module && !['ground', 'path', 'chase'].includes(a.state?.stage?.c)) { const { q, t, d, o: par } = a.seen; quietly(() => v.setState({ ...v.getState(), q, t, d, o: par })); }
      if (a.area) areas?.restore(a.area);
    } finally { arriving--; if (still()) saveHash(); }
  }
  // `own`: only what the address itself says, without what the page opens by default
  const askedByAddress = (own = false) => {
    const p = new URLSearchParams(o.hash ? location.hash.slice(1) : ''), seen = o.hash ? readHash() : null, plain = own && seen, id = p.get('preset') || (!plain && !p.get('module') && o.preset), m = p.get('module') || (!plain && o.module), area = p.get('area') || undefined; let state = null;
    try { state = p.get('ms') ? JSON.parse(decodeURIComponent(escape(atob(p.get('ms'))))) : null; } catch (e) { /* a cut-off link */ }
    return id ? { preset: id, area } : m ? { module: m, state, seen, area } : plain ? { seen, area } : null;
  };
  asked = askedByAddress(); let plainAsked = !asked && !!askedByAddress(true);          // a link to the model with no mode open: the one the page starts in stays closed
  // Back, Forward, a link on the page, or the address edited by hand: the same as opening the page at that address
  if (o.hash) window.addEventListener('hashchange', async () => {
    if (!presets || !v.model) return; clearTimeout(hashTimer); const w = index && hashModel(), a = askedByAddress(true); wantDet = !!new URLSearchParams(location.hash.slice(1)).get('details');
    if (w && entry && w !== entry.id && index.models.some((x) => x.id === w)) { if (a) { leave(); asked = { ...a, go: true }; } await show(w); if (entry.id !== w) asked = null; return; }
    if (a) arrive(a);
  });
  let exRun = 0;
  function drawExplain() {
    if (!exBox || !v.model) return; exBox.textContent = ''; const own = modeList().map((x) => x.id), mods = modules.available().filter((m) => !own.length || own.includes(m.id)), run = ++exRun, look = getComputedStyle(view).backgroundColor;
    if (exFor !== v.model.title + look) { exFor = v.model.title + look; exImg = new Map(); }
    if (mods.length) exBox.append(el('div', { class: 'cv-exmods' }, ...mods.map((m) => { const b = btn('', m.tip, { class: 'cv-exmod', label: modeName(m), 'aria-pressed': String(modules.current === m.id), onclick: () => { closeMenus(); if (modules.current === m.id) return leave(); presets.close(); modules.open(m.id); } }); b.innerHTML = m.icon; b.append(el('span', { text: modeName(m) })); return b; })));
    const groups = new Map(); for (const p of presets.list) groups.set(p.group || 'Views', [...(groups.get(p.group || 'Views') || []), p]);
    const todo = [];
    for (const [g, ps] of groups) {
      exBox.append(el('i', { text: g }), el('div', { class: 'cv-svgrid' }, ...ps.map((p) => {
        const img = el('img', { alt: '' }), pic = exImg.get(p.id); if (pic) img.src = pic; else todo.push([p, img]);
        return el('div', { class: 'cv-sv' }, el('button', { type: 'button', class: 'cv-svb', 'aria-label': p.n, 'aria-pressed': String(presets.active === p.id), 'data-preset': p.id, 'data-tip': p.say, onclick: () => { closeMenus(); presets.open(p.id); } }, img, el('span', { text: p.n })));
      })));
    }
    if (o.mode === 'internal') exBox.append(el('div', { class: 'cv-row cv-exrow' }, btn('+ Copy this view as a preset', 'The camera, section, pose and what is shown, as text to give to an agent or paste in the model\'s presets file', { class: 'cv-svadd', onclick: () => authorPreset() })));
    if (!mods.length && !presets.list.length) exBox.prepend(el('p', { class: 'cv-hint', text: 'This model has no ready-made views yet.' }));
    // the pictures one a frame, so the menu opens at once
    const one = () => { if (run !== exRun || !todo.length || exBox.parentNode.hidden) return; const [p, img] = todo.shift(); if (!v.under) quietly(() => v.plainly(() => { const i = v.inset; v.setInset(); try { const pic = saved.picture(() => presets.look(p), 132, 88, false); exImg.set(p.id, pic); img.src = pic; } finally { v.setInset(i); } })); requestAnimationFrame(one); };
    requestAnimationFrame(one);
  }
  function authorPreset() {
    closeMenus(); const t = (n, ph, max) => el('input', { type: 'text', class: 'cv-find', placeholder: ph, 'aria-label': n, maxlength: max, oninput: fill, onkeydown: (e) => e.stopPropagation() });
    const n = t('Name', 'Name: How the wires are held', 60), g = t('Topic', 'Topic: Wiring', 30), s = t('What to look at', 'One sentence: what to look at', 160), out = el('textarea', { readonly: true, rows: 9, 'aria-label': 'The preset', spellcheck: 'false' }), base = presets.describe();
    function fill() { out.value = JSON.stringify({ ...presets.describe({ n: n.value.trim(), group: g.value.trim(), say: s.value.trim() }), cam: base.cam }, null, 1); }
    const box = el('div', { class: 'cv-shot cv-author', role: 'dialog', 'aria-label': 'This view as a preset' }, el('div', { class: 'cv-khead' }, el('b', { text: 'This view as a preset' }), btn('✕', 'Close', { label: 'Close', class: 'cv-x', onclick: () => box.remove() })), n, g, s, out,
      el('div', { class: 'cv-row' }, btn('Copy', 'Copy the text', { class: 'cv-primary', onclick: () => { out.select(); navigator.clipboard?.writeText(out.value).then(() => flash('Copied: paste it to the agent, or in the presets file'), () => { document.execCommand?.('copy'); flash('Copied'); }); } })));
    view.querySelector('.cv-author')?.remove(); view.append(box); fill(); n.focus();
  }

  // Everything a reader can change about the look, put back; an open mode starts afresh, at the moment it was. One click undoes it.
  async function defaultView() {
    closeMenus(); const was = saved.now(), area = areas?.state(), id = modules?.current, ms = id ? modules.state() : null; wantDet = false; presets?.close(false); motion?.stop(); modules?.close(false); areas?.restore(null);
    v.clearGhosts(); v.clearSelection(); if (v.under) v.setUnder(false); v.section(null); v.unghost(); v.setPhoto(false); v.setOrtho(false); v.setEdges(true); v.setTangent(false); v.setExplode(0); if (v.model?.results?.length) v.setResult(-1); v.resetPose(); v.clearSeeThrough();
    for (const it of v.items) it.on = it.p.o !== 0; v.refresh(); applyView(o.view || 'iso'); v.fit(); sync();
    if (id) { await modules.open(id, ms?.stage ? { stage: { ...ms.stage, c: undefined } } : null); if (areas?.current) areas.look(); } reflect();
    flash('Back to the default view', ['Undo', async () => { modules?.close(false); saved.put(was); areas?.restore(area); sync(); if (id) await modules.open(id, ms); }]);
  }

  // ---- saved views (savedviews.js), at the top of the View menu: suggestions, then the ones saved in this browser
  let sugImg = new Map(), sugFor = null, sugLook = '';
  // whose views these are: the model in its list (every version shares them), or the file; two pages' models of the same
  // name stay apart. A model with neither (pushed live, dropped in) goes by its title.
  // One design split over several entries of an index ("of" in the entry): notes, sketches and saved views go by that name,
  // so they stay with it when a version moves to another entry or an entry is renamed.
  const family = () => (index && entry?.of) || title;
  const viewsKey = () => { const at = index && entry ? index.base : fileAt; return (at ? new URL(at, location.href).pathname + '#' : '') + (index && entry ? entry.of || entry.id || entry.title : title); };
  function drawSaved() {
    if (!savedBox || !v.model) return; savedBox.textContent = ''; saved.open(viewsKey(), index && entry?.of ? viewsKey().replace(/#.*$/, '#') + entry.id : title);
    const look = getComputedStyle(view).backgroundColor;          // the pictures are of this model in this light or dark
    if (sugFor !== v.model || sugLook !== look) { sugFor = v.model; sugLook = look; sugImg = new Map(); }
    const go = (f) => () => { closeMenus(); presets?.close(false); modules?.close(false); if (v.under) v.setUnder(false); f(); sync(); };
    const card = (n, img, f, onX) => el('div', { class: 'cv-sv' }, el('button', { type: 'button', class: 'cv-svb', 'aria-label': n, onclick: go(f) }, img ? el('img', { src: img, alt: '' }) : el('em', { text: '3D' }), el('span', { text: n })),
      onX && btn('✕', 'Remove this view', { label: 'Remove ' + n, class: 'cv-svx', onclick: onX }));
    const grid = el('div', { class: 'cv-svgrid' });
    for (const s of saved.suggested()) {
      if (!sugImg.has(s.n) && !v.under) quietly(() => v.plainly(() => sugImg.set(s.n, saved.picture(s.go))));
      grid.append(card(s.n, sugImg.get(s.n), s.go));
    }
    for (const x of saved.list) grid.append(card(x.n, x.img, () => saved.apply(x.s), () => { const undo = saved.remove(x); drawSaved(); placeMenu(); flash(`Removed “${x.n}”`, ['Undo', () => { undo(); drawSaved(); placeMenu(); }]); }));
    const name = el('input', { type: 'text', class: 'cv-find cv-svname', 'aria-label': 'Name of the view', maxlength: 40, hidden: true, value: saved.nextName() });
    const add = btn('+ Save this view', 'Keep the camera, section, hidden parts, explode and pose under a name, in this browser', { class: 'cv-svadd', onclick: () => { if (name.hidden) { name.hidden = false; add.textContent = 'Save'; name.focus(); name.select(); placeMenu(); } else keep(); } });
    const keep = () => { const x = saved.add(name.value.trim() || saved.nextName()); drawSaved(); placeMenu(); flash(x ? `Saved “${x.n}” in this browser` : 'This browser has no room or does not allow saving'); };
    name.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') keep(); else if (e.key === 'Escape') { drawSaved(); placeMenu(); } };
    savedBox.append(grid, el('div', { class: 'cv-row cv-svrow' }, name, add));
  }
  // change the view and put it back without the address, the undo list or the tree noticing
  function quietly(f) { const b = visHist.busy, r = restoring; visHist.busy = restoring = true; try { return f(); } finally { visHist.busy = b; restoring = r; } }

  // ---- shortcuts panel
  const keysPanel = el('div', { class: 'cv-keys', hidden: true, role: 'dialog', 'aria-label': 'Shortcuts' },
    el('div', { class: 'cv-khead' }, el('b', { text: 'Mouse and keys' }), btn('✕', 'Close', { label: 'Close', class: 'cv-x', onclick: () => toggleKeys(false) })),
    el('div', { class: 'cv-common' }, grid(COMMON)),
    el('div', { class: 'cv-allkeys' }, el('p', { text: MOUSE }), ...KEYS.map(([g, rows]) => el('section', {}, el('h3', { text: g }), grid(rows)))),
    el('p', { class: 'cv-kfoot' }, 'Same as Onshape, except ', el('i', { class: 'cv-own', text: '*' }), ' (this viewer only). ',
      el('button', { type: 'button', class: 'cv-link', onclick: (e) => { const all = keysPanel.classList.toggle('cv-all'); e.target.textContent = all ? 'Fewer keys' : 'All keys'; } }, 'All keys')));
  // sketch keys only where there is a sketch mode (not on public pages)
  function grid(rows) { return el('div', { class: 'cv-kgrid' }, ...rows.filter(([k]) => o.sketchpad || !/^(Shift\+S|Enter)$/.test(k)).flatMap(([k, t, os]) => [el('kbd', { text: k }), el('span', {}, t, os ? null : el('i', { class: 'cv-own', text: '*', 'aria-label': 'this viewer only' }))])); }
  view.append(keysPanel);
  function toggleKeys(on = keysPanel.hidden) { keysPanel.hidden = !on; press(B.keys, on); }

  // ---- snapshot panel
  const shotPanel = el('div', { class: 'cv-shot', hidden: true, role: 'dialog', 'aria-label': 'Snapshot' });
  const radio = (name, opts, val) => el('div', { class: 'cv-seg', role: 'radiogroup', 'aria-label': name },
    ...opts.map(([v2, t]) => btn(t, `${name}: ${t}`, { 'data-v': v2, 'aria-pressed': v2 === val ? 'true' : 'false', onclick: (e) => { for (const b of e.target.parentNode.children) press(b, b === e.target); } })));
  const sStyle = radio('Style', [['light', 'Light'], ['lines', 'Lines'], ['shaded', 'Shaded']], 'light');
  const sScale = radio('Size', [['1', '1×'], ['2', '2×'], ['3', '3×'], ['4', '4×']], '3');
  const sBg = radio('Background', [['#ffffff', 'White'], ['transparent', 'None']], '#ffffff');
  const sOrtho = el('input', { type: 'checkbox', checked: true });
  const sSave = btn('Download PNG', 'Save the picture'), sCopy = btn('Copy', 'Copy the picture to the clipboard'), sNote = el('div', { class: 'cv-note' });
  const sPad = btn('Sketch on it', 'Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm', { 'data-key': 'Enter', class: 'cv-primary', hidden: !o.sketchpad, onclick: () => sketchMode() });
  shotPanel.append(el('div', { class: 'cv-khead' }, el('b', { text: 'Snapshot' }), btn('✕', 'Close', { label: 'Close', class: 'cv-x', onclick: () => toggleShot(false) })),
    el('div', { class: 'cv-row' }, el('span', { text: 'Style' }), sStyle), el('div', { class: 'cv-row' }, el('span', { text: 'Size' }), sScale),
    el('div', { class: 'cv-row' }, el('span', { text: 'Background' }), sBg),
    el('label', { class: 'cv-row', 'data-tip': 'To scale: the panel says how many pixels make a millimetre' }, sOrtho, el('span', { text: 'Parallel projection, with a scale bar' })), el('div', { class: 'cv-row' }, sSave, sCopy, sPad), sNote);
  view.append(shotPanel);
  const val = (g) => [...g.children].find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.v;
  async function takeShot() {
    motion?.stop(); const was = v.state.ortho; if (sOrtho.checked && !was) v.setOrtho(true);
    sNote.textContent = 'Rendering…';
    try {
      const s = await snapshot(v, { style: val(sStyle), scale: +val(sScale), background: val(sBg) });
      sNote.textContent = `${s.width} × ${s.height} px` + (s.pxPerUnit ? ` · ${s.pxPerUnit.toFixed(2)} px per ${U()}` : '');
      return s;
    } finally { if (!was && sOrtho.checked) v.setOrtho(false); }
  }
  const fileName = () => `${(title || 'model').replace(/[^\w.-]+/g, '_')}_${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}.png`;
  sSave.onclick = async () => { const s = await takeShot(); const a = el('a', { href: URL.createObjectURL(s.blob), download: fileName() }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  sCopy.onclick = async () => {
    try { const s = await takeShot(); await navigator.clipboard.write([new ClipboardItem({ 'image/png': s.blob })]); sNote.textContent += ' · copied'; }
    catch (e) { sNote.textContent = 'Copy is not allowed here: use Download. (' + e.message + ')'; }
  };
  // The picture for sketch mode and what it shows: the plane, its scale (parallel views), the model, version, section and
  // hidden parts. sketchstore.js keeps it (the sketches server or this browser) beside the sheets drawn on it.
  async function shotRequest() {
    const s = await takeShot(), f = s.frame, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const vname = (entry?.versions || []).find((x) => x.v === doc?.v)?.name || '';
    const req = { source: 'cadview', name: [title || 'model', doc?.v ? 'v' + doc.v : ''].filter(Boolean).join(' '), view: 'cadview', width_px: s.width, height_px: s.height, to_scale: !!s.pxPerUnit,
      px_per_mm: s.pxPerUnit || null, right: f.right, up: f.up, look: f.look, center_uv_mm: [dot(f.centre, f.right), dot(f.centre, f.up)], plane_point_mm: f.centre,
      units: U(), model: family() || '', version: doc?.v ?? null, version_name: vname, hidden: v.items.filter((it) => !v.shown(it)).map((it) => it.p.n),
      section: v.state.axis && v.state.axis !== 'off' ? v.state.axis : null };
    return { req, blob: s.blob };
  }
  // Sketch mode (Onshape's Shift+S): the view becomes a picture kept with this model and version (the sketches server,
  // cadview/sketches.py), and src/sketch.js opens over the viewer with its pens, lasso and sheets; Done comes back.
  // sketchMode(set, view) opens a picture already kept instead (?sketch=SET/VIEW).
  let sketch = null;
  async function sketchMode(set, view) {
    motion?.stop();
    if (sketch || !o.sketchpad) return;
    let shot = null;
    if (!set) {
      if (!v.model) return;
      flash('Taking the picture for the sketch…');
      try { shot = await shotRequest(); } catch (e) { flash('Could not take the picture: ' + e.message); return; }
      toggleShot(false);
    }
    host.classList.add('cv-sketching'); closeMenus?.(); hideTip();
    sketch = openSketch(host, { api: o.sketchpad === true ? '' : o.sketchpad, shot, set, view, model: family(), say: flash, tips: attachTips,
      onClose: () => { sketch = null; app.sketch = null; host.classList.remove('cv-sketching'); } });
    app.sketch = sketch;
  }
  function toggleShot(on = shotPanel.hidden) { if (on) motion?.stop(); shotPanel.hidden = !on; press(B.shot, on); sNote.textContent = ''; }

  // ---- triad
  const TRI = [['X', '#e5484d'], ['Y', '#30a46c'], ['Z', '#3e63dd']];
  function drawTriad() {
    const inv = v.cam.q.clone().invert(), A = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((a, k) => ({ v: new v.THREE.Vector3(...a).applyQuaternion(inv), k })).sort((p, q) => p.v.z - q.v.z);
    triad.innerHTML = A.map(({ v: a, k }) => `<line x1="0" y1="0" x2="${(26 * a.x).toFixed(1)}" y2="${(-26 * a.y).toFixed(1)}" stroke="${TRI[k][1]}" stroke-width="2.4" stroke-linecap="round"/>`
      + `<text x="${(34 * a.x).toFixed(1)}" y="${(-34 * a.y + 3.5).toFixed(1)}" fill="${TRI[k][1]}">${TRI[k][0]}</text>`).join('');
  }

  // ---- measuring: the selection (Onshape) and the two-point tool (M). Panel at the bottom right.
  const f2 = (x) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(Math.abs(x) >= 1000 ? 1 : 2), U = () => v.model?.units || 'mm';
  const unitOf = (label, unit) => (unit === '°' ? '°' : unit === '²' ? ' ' + U() + '²' : unit === '³' ? ' ' + U() + '³' : unit === '' ? (/^(x|y|z|Δ)/.test(label) ? ' ' + U() : '') : ' ' + U());
  let line = null;
  const row = ([l, value, unit]) => el('div', { class: 'cv-mr' + (/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(l) ? ' key' : '') },
    el('span', { text: l }), el('b', { text: typeof value === 'number' ? f2(value) + unitOf(l, unit) : value + (unit === '' ? ' ' + U() : '') }));
  function drawMeasure() {
    const rows = [], sel = v.selection; line = null;
    if (measuring) {
      rows.push(el('div', { class: 'cv-mh' }, el('b', { text: 'Point to point' }), btn('✕', 'Leave point-to-point measuring', { label: 'Leave point-to-point measuring', class: 'cv-x', 'data-key': '[', onclick: () => toggleMeasure(false) })));
      if (!mpts.length) rows.push(el('p', { class: 'cv-hint', text: 'Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely.' }));
      mpts.forEach((m, i) => rows.push(el('p', { class: 'cv-ent' }, el('b', { text: `P${i + 1} ` }), `${f2(m.p.x)}, ${f2(m.p.y)}, ${f2(m.p.z)}`, el('span', { text: (m.onCut ? ' · on the cut' : '') + (m.part ? ' · ' + m.part : '') }))));
      if (mpts.length === 2) { const [a, b] = mpts.map((m) => m.p), d = b.clone().sub(a); line = [a, b];
        for (const r of [['Distance', d.length()], ['Δx', d.x, ''], ['Δy', d.y, ''], ['Δz', d.z, '']]) rows.push(row(r)); }
    } else if (sel.length) {
      const ents = sel.map((r) => v.entity(r)), res = measure(ents.filter(Boolean)); line = res.line || null;
      rows.push(el('div', { class: 'cv-mh' }, el('b', { text: sel.length === 1 && ents[0] ? describe(ents[0]) + (sel[0].kind === 'part' ? ': ' + (v.items[sel[0].k].label || '') : '') : `${sel.length} selected` }),
        btn('Copy', 'Copy these values', { class: 'cv-copy', onclick: copyRows }), btn('✕', 'Clear the selection', { label: 'Clear the selection', class: 'cv-x', 'data-key': 'Space', onclick: () => v.clearSelection() })));
      if (!(sel.length === 1 && sel[0].kind === 'part')) {
        const list = el('ul', { class: 'cv-sel' });
        sel.forEach((r, k) => { const it = v.items[r.k], e = ents[k]; if (!e || !it) return;
          list.append(el('li', { onpointerenter: () => v.hover(r), onpointerleave: () => v.hover(null) }, el('span', { text: describe(e) }), el('span', { class: 'pn', text: it.label || it.p.n }),
            btn('×', 'Take it out of the selection', { label: 'Take it out of the selection', class: 'cv-x', onclick: () => v.toggle(r) }))); });
        rows.push(list);
      }
      for (const r of res.rows) rows.push(row(r));
      if (!res.rows.length) rows.push(el('p', { class: 'cv-hint', text: 'Nothing to measure between these.' }));
      if (sel.length === 1 && sel[0].kind !== 'part') rows.push(el('p', { class: 'cv-hint', text: 'Click another face, edge or corner to measure between them.' }));
    }
    panel.textContent = ''; panel.append(...rows); panel.hidden = !rows.length || ui === 'none';
    drawOverlay();
  }
  function copyRows() {
    const t = [...panel.querySelectorAll('.cv-mr')].map((r) => r.children[0].textContent + '\t' + r.children[1].textContent).join('\n');
    navigator.clipboard?.writeText(t).catch(() => {});
  }
  // the measure line, its label and dots for selected points, redrawn every frame
  function drawOverlay() {
    const W = view.clientWidth, H = view.clientHeight; let s = '';
    const dots = measuring ? mpts.map((m) => m.p) : v.selection.filter((r) => r.kind === 'point').map((r) => new v.THREE.Vector3(...r.p));
    if (line) { const [a, b] = line.map((p) => v.toScreen(p)); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
      mlabel.textContent = f2(line[0].distanceTo(line[1])) + ' ' + U(); mlabel.style.left = (a[0] + b[0]) / 2 + 'px'; mlabel.style.top = (a[1] + b[1]) / 2 + 'px'; }
    mlabel.hidden = !line;
    for (const p of dots) { const [x, y] = v.toScreen(p); s += `<circle cx="${x}" cy="${y}" r="4.5"/>`; }
    overlay.setAttribute('viewBox', `0 0 ${W || 1} ${H || 1}`); overlay.innerHTML = s;
  }
  function toggleMeasure(on = !measuring) { if (on) motion?.stop(); measuring = on; press(B.measure, measuring); view.classList.toggle('cv-measuring', measuring); mpts.length = 0; if (measuring) v.clearSelection(); drawMeasure(); }
  v.on('frame', () => { drawTriad(); if (line || mpts.length || v.selection.some((r) => r.kind === 'point')) drawOverlay(); });
  v.on('selection', () => { drawMeasure(); markTree(); reflect(); post({ event: 'selection', selection: v.selection }); });
  v.on('tap', (t) => {
    closeCtx();
    if (notes?.arming) return notes.at(t.x, t.y);
    if (measuring) { const m = v.pointAt(t.x, t.y, t.shift); if (!m) return; if (mpts.length >= 2) mpts.length = 0; mpts.push(m); drawMeasure(); return; }
    if (ui === 'none') return;
    const ref = v.pickAt(t.x, t.y); if (modules?.module?.tap?.(ref, t)) return;
    if (!ref) { v.clearSelection(); return; }                  // as in Onshape, a click on empty space clears
    v.toggle(ref); reveal(v.items[ref.k]);
  });
  v.on('select', (s) => { if (s) { o.onSelect?.(s); post({ event: 'select', part: s }); } });

  // ---- right-click menu on the model
  v.on('menu', (t) => {
    closeCtx(); if (ui === 'none') return;
    const ref = v.pickAt(t.x, t.y), it = ref && v.items[ref.k], e = ref && v.entity(ref), r = view.getBoundingClientRect();
    const sel = v.selection, parts = new Set(sel.map((s) => s.k)); if (it) parts.add(it.k);
    const list = [];
    if (it) {
      const what = parts.size > 1 ? `${parts.size} parts` : it.label || it.p.n;
      list.push(item(`${v.under ? 'Show' : 'Hide'} ${what}${v.under ? ' again' : ''}`, 'Y', () => { for (const k of parts) v.items[k].on = v.under; sync(); closeCtx(); }));
      list.push(item(`Isolate ${what}`, 'Shift+I', () => { closeCtx(); v.setSeeThrough(v.items.filter((x) => v.shown(x) && !parts.has(x.k)).map((x) => x.k), true); }));
      list.push(item(`Make ${what} see-through`, 'Shift+T', () => { closeCtx(); v.setSeeThrough([...parts], true); }));
      if (!v.under) list.push(item(`Show only ${what}`, '', () => { for (const x of v.items) x.on = parts.has(x.k); sync(); closeCtx(); v.fit(); }));
      if (notes) list.push(item('Write a note here', '', () => { closeCtx(); notes.at(t.x, t.y); }));
      list.push(item('Select the whole part', '', () => { v.setSelection([{ k: it.k, kind: 'part' }]); closeCtx(); }));
      if (e && e.kind === 'face' && e.type === 'p') list.push(item('Section through this face', '', () => { closeCtx(); sectionAt(e); }));
      if (e && (e.n || e.d)) list.push(item('Look at this face', 'N', () => { closeCtx(); lookAt(e); }));
    }
    if (v.items.some((x) => x.see)) list.push(item('Leave isolate / see-through', 'Esc', () => { v.clearSeeThrough(); closeCtx(); }));
    list.push(item('Show all parts', 'Shift+Y', () => { showAll(); closeCtx(); }));
    if (sel.length) list.push(item('Clear the selection', 'Space', () => { v.clearSelection(); closeCtx(); }));
    if (v.state.axis !== 'off') list.push(item('No section', 'Alt+0', () => { setAxis('off'); closeCtx(); }));
    ctx = el('div', { class: 'cv-pop cv-ctx', role: 'menu' }, ...list);
    ctx.style.maxHeight = r.height - 10 + 'px'; view.append(ctx);
    ctx.style.left = Math.max(4, Math.min(t.x - r.left, r.width - ctx.offsetWidth - 6)) + 'px'; ctx.style.top = Math.max(4, Math.min(t.y - r.top, r.height - ctx.offsetHeight - 6)) + 'px';
  });

  // look straight at a plane (from the side its normal points to), along an axis, or along a straight edge
  function lookAt(e, flip = false) {
    const n = e.n || e.d || (e.a && e.b && e.b.clone().sub(e.a).normalize()); if (!n) return false;
    const s = flip ? -1 : 1; v.view([s * n.x, s * n.y, s * n.z], true); return true;
  }
  // N: normal to the selected (or hovered) face; N again, with nothing moved in between, looks from the other side (Onshape)
  function normalTo() {
    const last = v.selection[v.selection.length - 1] || v.hovered, e = last && v.entity(last);
    const key = last && JSON.stringify(last), q = JSON.stringify(v.getState().q), flip = !!lastN && lastN.key === key && lastN.q === q && !lastN.flip;
    if (!e || !lookAt(e, flip)) { lastN = null; return flash('Select or point at a flat face, a cylinder or a straight edge, then press N'); }
    lastN = { key, q: JSON.stringify(v.getState().q), flip };
  }
  function sectionAt(e) { v.section({ normal: e.n.toArray(), at: e.n.dot(e.o), flip: true }); }
  function sectionAtFace() { const e = v.selection.map((r) => v.entity(r)).find((x) => x && x.kind === 'face' && x.type === 'p'); if (e) sectionAt(e); else flash('Select a flat face first'); }
  let flashT = 0;
  function flash(t, act) { note.textContent = t; if (act) note.append(btn(act[0], null, { onclick: () => { note.hidden = true; act[1](); } })); note.hidden = false; note.classList.add('brief'); clearTimeout(flashT); flashT = setTimeout(() => { note.hidden = true; note.classList.remove('brief'); }, act ? 6000 : 2600); }

  // ---- parts tree: every level of the assembly, drawn when opened (fast for thousands of parts), an eye to show or
  // hide a part or a whole subassembly, a click to select. Repeated names get <1>, <2>..., as in Onshape.
  let nodes = [], rootNode = null;
  // the levels a part sits under: its type path, or its rigid body, one group per body at the top level in the
  // file's order (parts on no body: the first body). Bodies are not nested by parent: that is for a later URDF view.
    // An actuator's output is listed with its housing's body (listedWith), though it moves with the next one.
  function pathOf(it) {
    if (treeMode !== 'kin' || !v.bodies.length) return (it.p.g || '').split('/').filter(Boolean);
    return [(v.items[it.k].listedWith || v.bodies[0]).n];
  }
  function drawPose() {
    if (!posePop) return; posePop.textContent = '';
    const head = el('div', { class: 'cv-mh' }, el('b', { text: 'Pose' }), btn('Home', 'Every joint back to the pose in the file', { onclick: () => { v.resetPose(); drawPose(); } }));
    posePop.append(head);
    for (const j of v.joints) {
      const unit = j.type === 'slide' ? U() : '°', step = j.type === 'slide' ? 0.5 : 1;
      const out = el('input', { type: 'number', step, value: +j.q.toFixed(1), 'aria-label': j.n + ' ' + unit, class: 'cv-num' });
      const r = el('input', { type: 'range', min: j.lo, max: j.hi, step, value: j.q, 'aria-label': j.n });
      r.oninput = () => { v.setJoint(j.body, +r.value); out.value = +(+r.value).toFixed(1); };
      out.onchange = () => { v.setJoint(j.body, +out.value); r.value = out.value; };
      posePop.append(el('label', { class: 'cv-sl cv-joint', 'data-tip': `${j.body}: ${j.lo} to ${j.hi}${unit}` }, el('span', { text: j.n }), r, out, el('span', { class: 'cv-u', text: unit })));
    }
  }
  function setTreeMode(mode) { treeMode = mode; press(B.treeType, mode === 'type'); press(B.treeKin, mode === 'kin'); if (v.model) buildTree(v.model); }
  function buildTree(m) {
    if (B.modeBox) { const kin = !!v.bodies.length; B.modeBox.hidden = !kin; B.treeTitle.hidden = kin; if (!kin && treeMode === 'kin') { treeMode = 'type'; press(B.treeType, true); press(B.treeKin, false); } }
    if (B.pose) B.pose.hidden = !v.joints.length;
    for (const it of v.items) { it.row = null; it.visBtn = null; }
    if (!tree) return;
    rootNode = { name: m.title || 'Model', kids: new Map(), leaves: [], open: true, depth: 0 }; nodes = [rootNode];
    if (treeMode === 'kin') for (const b of v.bodies) {             // body groups in the file's order (base first), empty ones left out
      if (!v.items.some((it) => (it.listedWith || v.bodies[0]) === b)) continue;
      const k = { name: b.n, kids: new Map(), leaves: [], open: false, up: rootNode, depth: 1 }; rootNode.kids.set(b.n, k); nodes.push(k);
    }
    for (const it of v.items) {
      let n = rootNode;
      for (const s of pathOf(it)) { if (!n.kids.has(s)) { const k = { name: s, kids: new Map(), leaves: [], open: false, up: n, depth: n.depth + 1 }; n.kids.set(s, k); nodes.push(k); } n = n.kids.get(s); }
      n.leaves.push(it); it.node = n;
    }
    const all = (n) => (n.all = n.leaves.concat(...[...n.kids.values()].map(all)));
    all(rootNode);
    if (v.items.length <= 60) for (const n of nodes) n.open = true;       // small models: everything open
    tree.textContent = ''; const ul = el('ul', { role: 'group' }); tree.append(ul); drawNode(rootNode, ul);
    search.hidden = v.items.length < 15; search.value = ''; if (noHit) noHit.hidden = true; tree.hidden = false;
    B.expand.hidden = nodes.length < 2; B.expand.textContent = nodes.slice(1).every((n) => n.open) ? 'Collapse' : 'Expand';
    markTree();
  }
  function drawNode(n, into) {
    const tw = btn(n.open ? '▾' : '▸', '', { class: 'tw', label: 'Open or close ' + n.name, 'aria-expanded': String(n.open) });
    const vis = btn('', 'Show or hide ' + n.name, { class: 'vis' }), nm = el('span', { class: 'nm grp', text: n.name, 'data-tip': 'Click: select all of it. Double-click: open or close' });
    const only = btn('only', 'Show only ' + n.name, { class: 'only' }), rowEl = el('div', { class: 'row', role: 'treeitem' }, tw, vis, nm, el('span', { class: 'ct', text: n.all.length }), only);
    const ul = el('ul', { role: 'group', hidden: !n.open }); into.append(el('li', {}, rowEl, ul));
    Object.assign(n, { row: rowEl, vis, tw, ul, drawn: false });
    n.fill = () => { if (n.drawn) return; n.drawn = true; for (const k of n.kids.values()) drawNode(k, ul); for (const it of n.leaves) drawLeaf(it, ul); syncVis(); markTree(); };
    if (n.open) n.fill();
    tw.onclick = () => setOpen(n, !n.open);
    vis.onclick = () => { const on = !n.all.every(v.shown); for (const it of n.all) it.on = on !== v.under; sync(); };
    nm.onclick = () => v.setSelection(n.all.filter(v.shown).map((it) => ({ k: it.k, kind: 'part' })));
    nm.ondblclick = () => setOpen(n, !n.open);
    only.onclick = () => { for (const it of v.items) it.on = false; for (const it of n.all) it.on = true; sync(); v.fit(); };
  }
  function drawLeaf(it, ul) {
    const vis = btn('', 'Show or hide this part', { class: 'vis' }), sw = el('span', { class: 'sw' }); sw.style.background = it.p.c;
    const nm = el('span', { class: 'nm', text: it.label }), ob = btn('only', 'Show only this part', { class: 'only' });
    const r = el('div', { class: 'row', role: 'treeitem' }, el('span', { class: 'tw leaf', 'aria-hidden': 'true' }), vis, sw, nm, ob); ul.append(el('li', {}, r));
    it.row = r; it.visBtn = vis;
    vis.onclick = () => { it.on = !it.on; sync(); };
    nm.onclick = (e) => { const ref = { k: it.k, kind: 'part' }; if (e.shiftKey || e.metaKey || e.ctrlKey) v.toggle(ref); else v.setSelection([ref]); };
    ob.onclick = () => { for (const x of v.items) x.on = false; it.on = true; sync(); v.fit(); };
    r.onpointerenter = () => { if (v.shown(it)) v.hover({ k: it.k, kind: 'part' }); }; r.onpointerleave = () => v.hover(null);
    setVis(vis, v.shown(it));
  }
  const setVis = (b, on, some) => { if (!b) return; b.innerHTML = (on || some) ? ICON.eye : ICON.shut; b.classList.toggle('off', !on); b.classList.toggle('some', !!some && !on); b.setAttribute('aria-pressed', String(!!on)); };
  function setOpen(n, open) { n.open = open; if (open) n.fill(); n.ul.hidden = !open; n.tw.textContent = open ? '▾' : '▸'; n.tw.setAttribute('aria-expanded', String(open)); }
  function syncVis() {
    for (const it of v.items) setVis(it.visBtn, v.shown(it));
    for (const n of nodes) if (n.vis) { const on = n.all.filter(v.shown).length; setVis(n.vis, on === n.all.length, on > 0); }
  }
  function sync() { v.refresh(); syncVis(); }
  // Upside down shows the hidden parts. Everything that shows or hides acts on the side being looked at: Y and the eyes
  // send a part to the other side. When the last hidden part is shown again there is nothing left there, so it turns back.
  function turnOver() { if (!v.setUnder(!v.under)) flash('Nothing is hidden, so there is nothing upside down'); }
  function drawUnder() {
    if (!B.flip) return; const n = v.under ? v.items.filter((it) => !it.on).length : 0;
    press(B.flip, v.under); host.classList.toggle('cv-isunder', v.under); B.under.hidden = !v.under;
    B.under.textContent = `Upside down: ${n} hidden ${n === 1 ? 'part' : 'parts'}. Y shows the selected one again.`;
  }
  v.on('side', (s) => { note.hidden = true; drawUnder(); syncVis(); if (s === 'empty') flash('Nothing is hidden any more: back the right way up'); });
  // Undo for showing, hiding and see-through (Ctrl+Z, Ctrl+Y or Ctrl+Shift+Z; the arrows above the tree), so a part
  // hidden by mistake can always be brought back. Every change of what is shown is kept, from any button or key.
  const visHist = { undo: [], redo: [], last: '', busy: false };
  const visNow = () => { let st = ''; for (const it of v.items) st += it.on ? (it.see ? 'S' : '1') : (it.see ? 's' : '0'); return st; };
  function noteVis() {
    if (visHist.busy || !v.items.length) return;
    const now = visNow(); if (now === visHist.last) return;
    if (visHist.last.length === now.length) { visHist.undo.push(visHist.last); if (visHist.undo.length > 200) visHist.undo.shift(); visHist.redo = []; }
    visHist.last = now; drawUndo();
  }
  function resetVis() { visHist.undo = []; visHist.redo = []; visHist.last = visNow(); drawUndo(); }
  function drawUndo() { if (B.undoVis) { B.undoVis.disabled = !visHist.undo.length; B.redoVis.disabled = !visHist.redo.length; } }
  function undoVis(redo) {
    const from = redo ? visHist.redo : visHist.undo, to = redo ? visHist.undo : visHist.redo;
    if (!from.length) return flash(redo ? 'Nothing to redo' : 'Nothing to undo: hiding, showing and see-through can be undone');
    to.push(visHist.last); const st = from.pop();
    visHist.busy = true; v.items.forEach((it, i) => { it.on = st[i] === '1' || st[i] === 'S'; it.see = st[i] === 'S' || st[i] === 's'; }); v.refresh(); syncVis(); visHist.busy = false;
    visHist.last = st; drawUndo();
  }
  function markTree() { const s = new Set(v.selection.map((r) => r.k)); for (const it of v.items) it.row?.classList.toggle('sel', s.has(it.k)); }
  function reveal(it) {
    if (!it?.node || !tree) return; const path = []; for (let n = it.node; n; n = n.up) path.unshift(n);
    for (const n of path) if (!n.open) setOpen(n, true);
    it.row?.scrollIntoView({ block: 'nearest' });
  }
  const showAll = () => { v.showAll(); sync(); };
  // the groups on screen: a search hides the ones without a match
  const listed = () => nodes.slice(1).filter((n) => !search.value.trim() || n.match), allOpen = () => listed().length > 0 && listed().every((n) => n.open), drawExpand = () => { B.expand.textContent = allOpen() ? 'Collapse' : 'Expand'; };
  function filterTree(q) {
    // every word has to be there, in any order, in the part's name or in the groups it is listed under
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean); q = words.join(' ');
    for (const n of nodes) n.match = false;
    for (const it of v.items) { const s = (it.label + ' ' + pathOf(it).join(' ')).toLowerCase(); it.hit = words.every((w) => s.includes(w)); if (it.hit && q) { const path = []; for (let n = it.node; n; n = n.up) path.unshift(n); for (const n of path) { n.match = true; if (!n.open) setOpen(n, true); } } }      // from the top down: a group is drawn only once the one above it is open
    for (const it of v.items) if (it.row) it.row.parentNode.hidden = !it.hit;
    for (const n of nodes) if (n.row && n !== rootNode) n.row.parentNode.hidden = !!q && !n.match;
    const none = !!q && !v.items.some((it) => it.hit); noHit.hidden = !none; tree.hidden = none; noHit.textContent = `No part matches “${q}”`; drawExpand();
  }

  // ---- controls reflect the engine
  function reflect() {
    const S = v.state;
    press(B.sec, S.axis !== 'off');
    const ck = (b, on) => b && b.setAttribute('aria-checked', String(!!on));
    ck(cOrtho, S.ortho); ck(cEdges, S.edges); ck(cTan, S.tangent); if (cTan) cTan.disabled = !S.edges; ck(cPhoto, S.photo); ck(cChg, changes); if (cDark) { ck(cDark, darkNow()); ck(cTips, tipsOn); }
    if (explode) { explode.value = S.explode; explodeOut.textContent = Math.round(S.explode * 100) + '%'; }
    if (secAxis) for (const b of secAxis.children) { const a = b.dataset.ax, on = a === S.axis || (a === 'off' && S.axis === 'off'); press(b, on); if (a !== 'off') b.textContent = (on && S.flip ? '−' : '') + a.toUpperCase(); }
    if (presetsBox) for (const b of presetsBox.children) b.classList.toggle('on', +b.dataset.i === S.preset);
    if (cut) {
      const on = S.axis !== 'off', [lo, hi] = v.cutRange; cut.disabled = cutOut.disabled = !on;
      if (on) { cut.value = (S.at - lo) / (hi - lo); if (document.activeElement !== cutOut) cutOut.value = +S.at.toFixed(3); } else cutOut.value = '';
    }
    if (secFace) secFace.disabled = !v.selection.some((r) => r.kind === 'face' && v.entity(r)?.type === 'p');
    mSec?.firstChild.classList.toggle('on', S.axis !== 'off');
    mDisp?.firstChild.classList.toggle('on', S.photo || S.explode > 0 || changes || !S.edges);
  }
  v.on('change', () => { if (v.moving) return; reflect(); saveHash(); noteVis(); drawUnder(); });       // while a motion plays: once, when it stops

  // ---- view links: the view goes in the address bar (#view=...), so a link opens the same view
  let hashTimer = 0, restoring = false;
  function saveHash() {
    if (!o.hash || restoring || arriving || !v.model || asked) return; clearTimeout(hashTimer);        // no model yet, or a link not opened yet: nothing of the reader's to keep
    hashTimer = setTimeout(() => {
      // what an open mode hid, ghosted, cut or posed is the mode's, not the reader's: the link keeps the reader's own
      let s = v.getState(); if (modules?.current && modules.before) { const b = saved.numbered(modules.before); s = { ...s }; for (const k of modules.mine) s[k] = b[k]; } const p = new URLSearchParams(location.hash.slice(1));
      p.set('view', btoa(JSON.stringify(s)).replace(/=+$/, '')); for (const k of ['preset', 'module', 'ms', 'area', 'details']) p.delete(k); if (areas?.current) p.set('area', areas.state());
      if (presets?.active) { p.delete('view'); p.set('preset', presets.active); }          // a preset's link opens the preset, however far you have turned since
      else if (modules?.current) { p.set('module', modules.current); const ms = modules.state(); if (Object.keys(ms).length) p.set('ms', btoa(unescape(encodeURIComponent(JSON.stringify(ms))))); if (wantDet && shownDet) p.set('details', '1'); }
      try { history.replaceState(history.state, '', '#' + p.toString()); } catch (e) { /* sandboxed frame */ }
    }, 400);
  }
  function readHash() { try { const p = new URLSearchParams(location.hash.slice(1)).get('view'); return p ? JSON.parse(atob(p)) : null; } catch (e) { return null; } }
  const hashModel = () => new URLSearchParams(location.hash.slice(1)).get('m');

  // ---- loading
  const fail = (t) => { msg.classList.remove('hb-loading'); msg.hidden = false; msg.lastChild.textContent = t; msg.firstChild.hidden = true; };
  const busy = (t = 'Loading…') => { msg.hidden = false; msg.firstChild.hidden = false; msg.classList.add('hb-loading'); msg.lastChild.textContent = t; };
  const done = () => { msg.hidden = true; msg.classList.remove('hb-loading'); if (typeof loadBar !== 'undefined') loadBar.hidden = true; };
  const resolve = (f, base) => new URL(f, base || location.href).href;
  const MB = (b) => (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB';
  // The first model loads behind the overlay; every later one in the background, behind a thin bar at the top of the
  // view, while the one on screen stays live; it is swapped in when ready, with the view, section and hidden parts kept
  // (owner 2026-12-19: flip between versions or models and compare the same spot at once).
  const loadBar = el('div', { class: 'cv-loadbar', hidden: true, role: 'progressbar', 'aria-label': 'Loading the next model' }, el('i'));
  view.append(loadBar);
  function loading(t = 'Loading…', frac = null) {
    if (!v.model) return busy(t);
    loadBar.hidden = false; loadBar.dataset.tip = t; loadBar.classList.toggle('cv-indet', frac === null);
    loadBar.firstChild.style.width = frac === null ? '' : Math.max(3, frac * 100).toFixed(1) + '%';
  }
  const progress = (got, total) => { if (got > 2e6 || v.model) loading(total ? `Loading ${MB(got)} of ${MB(total)}…` : `Loading ${MB(got)}…`, total ? got / total : null); };
  // Recent models stay parsed, newest last, up to CACHE_TRIS triangles in all (the one on screen is always kept), so
  // flipping back to one already seen takes milliseconds.
  const CACHE_TRIS = 8e6;
  async function fetchDoc(url) {
    let e = docs.get(url);
    if (!e) { e = { p: bytesOf(url, progress).then((b) => parse(b, url)) }; e.p.catch(() => docs.delete(url)); }
    docs.delete(url); docs.set(url, e);
    const m = (await e.p).model; e.m = m; e.tris = m._tris || 0;
    let total = 0;
    for (const [u, x] of [...docs.entries()].reverse()) { total += x.tris || 0; if (total > CACHE_TRIS && x.m && x.m !== m && x.m !== doc) docs.delete(u); }
    return m;
  }

  function setModel(m, keepView, src) {
    presets?.hold(); modules?.hold(); doc = m; const first = !v.model; v.load(m, { keepView });
    title = o.title || (index && entry ? entry.title : '') || m.title || title;
    if (h1) h1.textContent = title; if (ui !== 'full' && title) view.setAttribute('aria-label', title + ' (3D view)');
    buildTree(m); drawPresets(m); resetVis(); drawResults(); notes?.forget();
    motion?.load(m, index && entry ? entry.motions || index.motions : null);
    const look = m.results?.[0]?.look;            // results open facing where the first load case matters
    if (first) { const s = o.hash ? readHash() : null; if (s) { restoring = true; v.setState(s); restoring = false; sync(); } else if (o.view) applyView(o.view); else if (look) v.view(look); }
    const tris = m._tris || 0;
    if (stamp) { stamp.textContent = [m.v ? 'v' + m.v : '', m.time, m.note, m.parts.length + (m.parts.length === 1 ? ' body' : ' bodies'), tris >= 1e5 ? (tris / 1e6).toFixed(1) + ' M triangles' : ''].filter(Boolean).join(' · '); h1.dataset.tip = stamp.textContent; stamp.hidden = true; }
    if (tris > BIG_TRIS && ui === 'full') {
      note.textContent = '';
      note.append(el('b', { text: 'Large model' }), `: ${(tris / 1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${tris > 1e7 ? ' Highlighting under the pointer is off at this size.' : ''} `,
        btn('OK', 'Close this note', { onclick: () => { note.hidden = true; } }));
      note.hidden = false; note.classList.remove('brief'); clearTimeout(flashT); flashT = setTimeout(() => { note.hidden = true; }, 7000);
    } else if (!note.classList.contains('brief')) note.hidden = true;
    if (changes) markChanges(); reflect(); drawMeasure(); done();
    post({ event: 'load', title, parts: m.parts.length, src }); loadExplain();
    host.dispatchEvent(new CustomEvent('cadview:load', { bubbles: true, detail: { id: entry?.id || '', title, entry: index ? entry : null } }));       // a page round us can follow the model
  }
  function applyView(name) {
    if (/^section-?[xyz]$/.test(name)) v.section({ axis: name.slice(-1) });
    else if (/^preset-?\d+$/.test(name)) v.preset(+name.replace(/\D/g, '') - 1);
    else v.view(name);
  }
  function drawPresets(m) {
    if (!presetsBox) return; presetsBox.textContent = '';
    if (m.views?.length) presetsBox.append(el('i', { text: 'From the file' }));
    (m.views || []).forEach((p, i) => presetsBox.append(item(p.n || 'Section ' + (i + 1), i < 9 ? String(i + 1) : '', () => { closeMenus(); v.preset(i); }, { 'data-i': i })));
  }

  // A big file on a page is not fetched until asked for: a button says how big it is (o.maxMB; <cad-view> sets 15).
  async function gate(src) {
    if (typeof src !== 'string' || !(o.maxMB > 0)) return;
    let size = 0;
    try { const r = await fetch(src, { method: 'HEAD' }); size = +r.headers.get('content-length') || 0; } catch (e) { return; }
    if (!size || size <= o.maxMB * 1048576) return;
    msg.classList.remove('hb-loading'); msg.hidden = false; msg.firstChild.hidden = true; msg.lastChild.textContent = ''; msg.classList.add('cv-gate');
    await new Promise((ok) => msg.lastChild.append(btn(`Load the 3D model (${MB(size)})`, 'A large model: it may take a while on a slow connection', { class: 'cv-load', onclick: ok })));
    msg.classList.remove('cv-gate');
  }
  async function open(src, keepView = false) {
    const seq = ++loadSeq;
    try {
      await gate(src); if (seq !== loadSeq) return; loading();
      const name = typeof src === 'string' ? src : (src && src.name) || '';
      const r = await parse(await bytesOf(src, progress), name); if (seq !== loadSeq) return;
      if (r.kind === 'index') { index = { ...r.index, base: typeof src === 'string' ? resolve(src) : location.href }; drawTabs(); await show(hashModel() || o.model || index.models[0].id); }
      else { index = null; entry = null; fileAt = typeof src === 'string' ? resolve(src) : ''; if (tabs) { tabs.hidden = true; h1.hidden = false; } if (verBox) { verBox.hidden = true; chg.hidden = true; } setModel(r.model, keepView, name); }
    } catch (e) { if (seq === loadSeq) failed('This model could not be loaded: ' + e.message); console.error(e); }
  }
  // a failure with a model on screen leaves it there and says so; with none, the overlay says it
  function failed(t) { if (v.model) { loadBar.hidden = true; flash(t); } else fail(t); }
  function drawTabs() {
    if (!tabs) return; tabs.textContent = ''; tabs.hidden = index.models.length < 2;
    // entries that share a design ("of") are its history, not other models: they wait in the version strip instead of standing in the title bar
    const same = index.models.filter((m) => m.of && m.of === index.models[0].of).length; history1 = same > 2; if (history1) { verFly.before(tabs); tabs.classList.add('cv-past'); tabs.hidden = verFly.hidden; } else if (tabs.classList.contains('cv-past')) { h1.after(tabs); tabs.classList.remove('cv-past'); }
    for (const m of index.models) tabs.append(btn(m.title || m.id, 'Open ' + (m.title || m.id), { 'data-id': m.id, 'aria-pressed': 'false', onclick: () => show(m.id) }));
  }
  async function show(id, vNum) {
    const m = index.models.find((x) => x.id === id) || index.models[0], same = !!entry && entry.id === m.id, vs = m.versions || [{ v: 1, file: m.file }];
    const e = vs.find((x) => x.v === vNum) || vs[vs.length - 1], seq = ++loadSeq; loading(`Loading v${e.v}${e.name ? ' · ' + e.name : ''}…`);
    try {
      const d = await fetchDoc(resolve(e.file, index.base)); if (seq !== loadSeq) return;
      const keep = same ? v.selection.map((r) => ({ ...r, n: v.items[r.k]?.p.n })) : [];
      entry = m; d.v = d.v ?? e.v; d.note = d.note || e.note || ''; d.time = d.time || e.time || '';
      const other = v.model && !same ? v.cam.R : 0;
      setModel(d, !!doc || (!!o.hash && !!readHash()));         // any model on screen: the next one opens in the same view
      if (other && (v.cam.R > 2 * other || v.cam.R < other / 2)) { v.section(null); v.view(d.results?.[0]?.look || 'iso'); }      // a model of quite another size: the old view would miss it
      if (keep.length) v.setSelection(keep.filter((r) => v.items[r.k]?.p.n === r.n).map(({ n: _, ...r }) => r));      // the same part keeps its selection
      if (ver) drawVersions(vs, e.v);
      if (tabs) for (const b of tabs.children) press(b, b.dataset.id === m.id);
      if (tabs && h1) { h1.hidden = !tabs.hidden && !history1 && title === (m.title || m.id); for (const b of tabs.children) b.dataset.tip = b.dataset.id === m.id ? h1.dataset.tip : 'Open ' + b.textContent; }          // the pressed tab already says it
      if (o.hash && index.models.length > 1 && hashModel() !== m.id) { const p = new URLSearchParams(location.hash.slice(1)); p.set('m', m.id); for (const k of ['view', 'module', 'ms', 'preset']) p.delete(k);      /* the old model's: what is open carries itself over */ try { history.replaceState(history.state, '', '#' + p.toString()); } catch (e) { /* sandboxed frame */ }          /* in place: Back leaves the page, it does not walk through the models */ }
    } catch (x) { if (seq === loadSeq) failed('This model could not be loaded: ' + x.message); }
  }
  function drawVersions(vs, cur) {
    const sel = vs.find((x) => x.v === cur), newest = vs.length > 1 && cur === vs[vs.length - 1].v;
    ver.textContent = history1 ? `v${cur} ▾` : `v${cur}${sel?.name ? ' · ' + sel.name : ''}${newest ? ' (newest)' : ''} ▾`;
    ver.dataset.tip = (sel?.note ? sel.note + ' · ' : '') + (sel?.time ? sel.time + ' · ' : '') + 'all versions, as pictures; pick one to load it';
    verBox.hidden = vs.length < 2 && !history1; chg.hidden = vs.length < 2 || (history1 && verFly.hidden && !changes); if (cChg) cChg.hidden = vs.length < 2;
    if (!verFly.hidden) fillVersions();
  }
  // the strip: newest first, a card per version (thumbnail, name, note), drawn when opened so no picture loads before
  const verFly = el('div', { class: 'cv-verfly', hidden: true, role: 'listbox', 'aria-label': 'Versions' });
  async function fillVersions() {
    if (!entry?.versions) return;
    if (entry.id === 'live' && liveUrl) { try { const r = await fetch(resolve('versions', resolve(liveUrl)), { cache: 'no-store' }); if (r.ok) entry.versions = await r.json(); } catch (x) { /* keep the list we have */ } }
    verFly.textContent = '';
    for (const x of [...entry.versions].reverse()) {
      const card = el('button', { type: 'button', class: 'cv-vcard', role: 'option', 'aria-selected': String(x.v === doc?.v), 'data-tip': [x.note, x.time].filter(Boolean).join(' · '),
        onclick: () => { toggleVersions(false); if (x.v !== doc?.v) show(entry.id, x.v); } },
        x.thumb ? el('img', { src: resolve(x.thumb, index.base), alt: '', loading: 'lazy', decoding: 'async' }) : el('i', { class: 'cv-vnone', text: 'v' + x.v }),
        el('b', { text: `v${x.v}` }), el('span', { text: x.name || '' }));
      verFly.append(card);
    }
  }
  function toggleVersions(on = verFly.hidden) {
    verFly.hidden = !on; if (history1) { tabs.hidden = !on; chg.hidden = (entry?.versions?.length || 0) < 2 || (!on && !changes); view.classList.toggle('cv-pastopen', on); } ver?.setAttribute('aria-expanded', String(on)); press(ver, on);
    if (on) fillVersions().then(() => verFly.querySelector('[aria-selected="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' }));
  }
  const stepVersion = (k) => { if (!entry?.versions) return; const vs = entry.versions, i = vs.findIndex((e) => e.v === doc.v) + k; if (i >= 0 && i < vs.length) show(entry.id, vs[i].v); };
  async function markChanges() {
    if (!changes) { v.compare(null); return; }
    let prev = prevDoc;
    if (entry?.versions) { const vs = entry.versions, k = vs.findIndex((e) => e.v === doc.v); prev = k > 0 ? await fetchDoc(resolve(vs[k - 1].file, index.base)) : null; }
    const r = v.compare(prev);
    if (stamp && r) stamp.innerHTML = esc(stamp.textContent.split(' · changes')[0]) + ` · changes: <span class="add">${r.added} new or changed (green)</span>, <span class="del">${r.removed} as they were (red)</span>`;
    if (stamp) stamp.hidden = !r;
  }
  const toggleChanges = () => { if (!chg || chg.hidden) return; changes = !changes; press(chg, changes); markChanges(); reflect(); };

  // Live: a cadview server pushes each new version of the model; the view and the selection are kept.
  let liveUrl = null;
  function live(url) {
    liveUrl = url;
    const es = new EventSource(url); let n = 0;
    es.addEventListener('model', async (e) => {
      const info = JSON.parse(e.data); n++;
      let list = null;                                // a server that lists its versions: step through them like an index
      try { const r = await fetch(resolve('versions', resolve(url)), { cache: 'no-store' }); if (r.ok) list = await r.json(); } catch (x) { /* an older server */ }
      if (Array.isArray(list) && list.length && ui === 'full') {
        docs.delete(resolve(info.file, resolve(url)));        // the version announced may be one re-pushed under its name: new bytes
        index = { models: [{ id: 'live', title: o.title || '', versions: list }], base: resolve(url) };
        errBox.hidden = true; return show('live', info.v);
      }
      const m = await fetchDoc(resolve(info.file)); prevDoc = doc;
      m.v = info.v; m.time = info.time; m.note = info.note || m.note;
      const keep = v.selection.map((r) => ({ ...r, n: v.items[r.k]?.p.n }));
      setModel(m, !!v.model);
      v.setSelection(keep.filter((r) => v.items[r.k]?.p.n === r.n).map(({ n: _, ...r }) => r));        // the same part in the same place stays selected
      if (chg && n > 1) { chg.hidden = false; if (cChg) cChg.hidden = false; }
      errBox.hidden = true;
    });
    es.addEventListener('log', (e) => { const l = JSON.parse(e.data); if (l.level === 'error') { errBox.textContent = l.text; errBox.hidden = false; done(); } });
    es.onerror = () => { if (stamp && !stamp.textContent.includes('(server stopped?)')) { stamp.textContent += ' (server stopped?)'; stamp.hidden = false; } };
    return es;
  }

  // ---- wiring
  if (ui === 'full') {
    chg.onclick = toggleChanges; view.append(verFly);
    verFly.addEventListener('wheel', (e) => {             // a plain mouse wheel scrolls the strip sideways
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && verFly.scrollWidth > verFly.clientWidth) { verFly.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    document.addEventListener('pointerdown', (e) => { if (!verFly.hidden && !verFly.contains(e.target) && !ver.contains(e.target) && !tabs.contains(e.target)) toggleVersions(false); }, true);
    B.showAll.onclick = showAll;
    B.expand.onclick = () => { const open = !allOpen(); for (const n of listed()) setOpen(n, open); drawExpand(); };
    search.oninput = () => filterTree(search.value);
// closed whenever a page opens (owner, 2026-12-28), whatever it was last time
    const drawer = (on) => { side.classList.toggle('closed', !on); press(B.parts, on); B.parts.setAttribute('aria-expanded', String(on));};
    B.parts.onclick = () => drawer(side.classList.contains('closed'));
    drawer(false);
  }
  function setAxis(a) { if (a === 'off') return v.section(null); if (a === v.state.axis) { v.flipCut(); v.faceCut(); } else v.section({ axis: a }); }

  // Keys follow Onshape's defaults wherever Onshape has one (its 3D view and general lists); the rest are ours and
  // avoid keys Onshape uses, so habits carry over both ways. The KEYS table at the top says which are which.
  let lastN = null;
  function onKey(e) {
    if (ui === 'none' || sketch || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;     // while sketching, keys are sketch mode's
    if (!host.contains(document.activeElement) && document.activeElement !== document.body) return;
    if (e.key === ' ' && e.target.tagName === 'BUTTON') return;              // Space on a focused button presses it
    if (!e.ctrlKey && !e.metaKey && e.key !== 'Escape' && modules?.module?.key?.(e)) { e.preventDefault(); return; }          // the open mode's own keys come first; Esc always leaves
    if (!e.ctrlKey && !e.metaKey && !e.altKey && modules?.stage.key(e)) { e.preventDefault(); return; }
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, sh = e.shiftKey, c = e.code, ctl = e.ctrlKey || e.metaKey;
    const ARROW = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    let act;
    if (ctl) {                                  // Onshape: Ctrl+arrow turns 5°, Ctrl+Shift+arrow pans, Ctrl+Z / Ctrl+Y undo and redo; other Ctrl keys stay the browser's
      if (k === 'z' || k === 'y') { e.preventDefault(); return undoVis(k === 'y' || sh); }
      if (!ARROW) return;
      if (sh) { const h = view.clientHeight * 0.1; act = () => v.pan(-ARROW[0] * h, -ARROW[1] * h); }
      else { const q = 5 * Math.PI / 180; act = () => v.turn(ARROW[0] * q, ARROW[1] * q, v.restPivot()); }
    }
    else if (e.altKey) act = { KeyX: () => setAxis('x'), KeyY: () => setAxis('y'), KeyZ: () => setAxis('z'), KeyG: () => v.ghostStep(), Digit0: () => setAxis('off') }[c];
    else if (sh && SHIFT_VIEW[c]) act = () => { v.section(null); v.view(SHIFT_VIEW[c]); };
    else if (ARROW) { const q = (sh ? 90 : 15) * Math.PI / 180; act = () => v.turn(ARROW[0] * q, ARROW[1] * q, v.restPivot()); }
    else if (sh) act = {
      ' ': () => (modules?.stage.on ? modules.stage.clock.toggle() : motion?.toggle()), z: () => v.zoom(0.8), n: () => v.snap(), y: showAll, t: seeThrough, i: isolate, s: () => sketchMode(),
      x: () => openMenuNamed(mSec), v: () => openMenuNamed(mView),
      '?': () => toggleKeys(), '{': () => stepVersion(-1), '}': () => stepVersion(1),
    }[k];
    else if (/^[1-9]$/.test(k) && v.model?.views?.[+k - 1]) act = () => v.preset(+k - 1);
    else act = {
      f: () => v.fit(), n: normalTo, z: () => v.zoom(1.25), w: () => { v.zoomBox(true); flash('Drag a box to zoom to (Esc to cancel)'); },
      y: hideSelected, s: () => shortcutMenu(), '[': () => ui === 'full' && toggleMeasure(), ' ': () => { v.clearSelection(); if (measuring) { mpts.length = 0; drawMeasure(); } },
      o: () => v.setOrtho(!v.state.ortho), e: () => v.setEdges(!v.state.edges), g: () => v.setPhoto(!v.state.photo), c: () => toggleChanges(), r: () => toggleShot(),
      Enter: () => { if (!shotPanel.hidden) sketchMode(); }, PageUp: () => stepVersion(-1), PageDown: () => stepVersion(1),
      Escape: () => { if (!verFly.hidden) toggleVersions(false); else if (v.zoomBoxArmed) v.zoomBox(false); else if (ctx) closeCtx(); else if (openMenu) closeMenus(); else if (notes?.busy) notes.cancel(); else if (!keysPanel.hidden) toggleKeys(false); else if (!shotPanel.hidden) toggleShot(false); else if (measuring && mpts.length) { mpts.length = 0; drawMeasure(); } else if (measuring) toggleMeasure(false); else if (v.items.some((it) => it.see)) v.clearSeeThrough(); else if (v.selection.length) v.clearSelection(); else if (presets?.active || modules?.current) leave(); },
      ',': () => v.roll(15 * Math.PI / 180), '.': () => v.roll(-15 * Math.PI / 180), '+': () => v.zoom(0.85), '=': () => v.zoom(0.85), '-': () => v.zoom(1 / 0.85),
      '?': () => toggleKeys(),
    }[k];
    if (act) { e.preventDefault(); act(); }
  }
  const selParts = () => new Set(v.selection.map((r) => r.k));
  function hideSelected() { const s = selParts(); if (!s.size) return flash('Select a part, face or edge first, then press Y'); for (const k of s) v.items[k].on = v.under; sync(); }      // upside down, Y shows it again
  function seeThrough() { const s = selParts(); if (!s.size) return flash('Select a part, face or edge first, then press Shift+T'); const on = ![...s].every((k) => v.items[k].see); v.setSeeThrough([...s], on); v.clearSelection(); }
  // Onshape's isolate: the selected parts stay solid, everything else goes see-through; again (or Esc) to leave
  function isolate() {
    if (v.items.some((it) => it.see)) return v.clearSeeThrough();
    const s = selParts(); if (!s.size) return flash('Select a part, face or edge first, then press Shift+I');
    v.setSeeThrough(v.items.filter((it) => v.shown(it) && !s.has(it.k)).map((it) => it.k), true);
  }
  function openMenuNamed(m) { if (!m) return; const b = m.firstChild; if (b.getAttribute('aria-pressed') !== 'true') b.click(); }
  // Onshape's S opens a toolbar at the pointer: here, the right-click menu at the pointer
  let ptr = null; view.addEventListener('pointermove', (ev) => { ptr = { x: ev.clientX, y: ev.clientY }; });
  function shortcutMenu() { const r = view.getBoundingClientRect(); v.emit('menu', ptr || { x: r.left + r.width / 2, y: r.top + r.height / 2 }); }
  window.addEventListener('keydown', onKey);

  // theme: follow the page's light/dark switch
  const retheme = () => v.theme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', retheme);
  new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  // drop a file to open it
  view.addEventListener('dragover', (e) => { e.preventDefault(); view.classList.add('cv-drop'); });
  view.addEventListener('dragleave', () => view.classList.remove('cv-drop'));
  view.addEventListener('drop', (e) => { e.preventDefault(); view.classList.remove('cv-drop'); const f = e.dataTransfer.files[0]; if (f) open(f); });

  // framed: the parent page can drive the view
  function post(m) { if (window.parent !== window) try { window.parent.postMessage({ cadview: JSON.parse(JSON.stringify(m)) }, '*'); } catch (e) { /* ignore */ } }
  const measureNow = () => measure(v.selection.map((r) => v.entity(r)).filter(Boolean));
  window.addEventListener('message', async (e) => {
    if (e.source !== window.parent || !e.data || !e.data.cadview) return;
    const c = e.data.cadview, reply = (r) => e.source.postMessage({ cadview: { id: c.id, result: r } }, e.origin === 'null' ? '*' : e.origin);
    const allowed = { view: (n) => applyView(n), section: (s) => v.section(s), explode: (f) => v.setExplode(f), edges: (b) => v.setEdges(b), tangent: (b) => v.setTangent(b), photo: (b) => v.setPhoto(b),
      ortho: (b) => v.setOrtho(b), only: (n) => { v.only(n); sync(); }, showAll, select: (n) => v.select(n), getState: () => v.getState(), setState: (s) => v.setState(s),
      preset: (id) => (id ? presets.open(id) : presets.close()), presets: () => presets.list, module: (m) => (m ? modules?.open(m.id || m, m.state) : leave()), modules: () => modules?.available().map((m) => m.id) || [],
      selection: () => v.selection, measure: () => measureNow().rows,
      snapshot: async (opt) => { motion?.stop(); const s = await snapshot(v, opt || {}); return { width: s.width, height: s.height, pxPerUnit: s.pxPerUnit, png: await s.blob.arrayBuffer(), ids: s.ids && s.ids.buffer }; } };
    if (allowed[c.do]) { try { reply(await allowed[c.do](c.arg)); } catch (err) { reply({ error: err.message }); } }
  });

  v.theme();                           // now that the view is in the page, its colours can be read
  const app = { viewer: v, modules, presets, motion, cube, undoVis, open, live, snapshot: (opt) => snapshot(v, opt), show, toggleShot, applyView, measure: measureNow, sketchMode, sketch: null };
  if (o.src) { open(o.src).then(() => { if (o.live) live(o.live); }); }
  else if (o.live) live(o.live);
  else if (!o.sketch) fail(ui === 'full' ? 'Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz' : 'No model given');
  // ?sketch=SET/VIEW: a picture already kept, opened to draw on (an agent's underlay, an earlier shot)
  if (o.sketch && o.sketchpad) { const [set, view] = o.sketch.split('/'); if (set && view) sketchMode(set, view); }
  return app;
}

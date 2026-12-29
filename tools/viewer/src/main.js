// cadview: one file (dist/cadview.js) that is the whole viewer.
//
// As a page:     index.html?src=model.cvz[&ui=min|none][&view=iso|front|top|right|section-x|preset-1][&title=...][&max-mb=15][&mode=internal|public][&sketchpad=URL][&sketch=SET/VIEW][&preset=ID][&module=ID][&presets=URL][&studies=MODULE:URL,…]
// Two modes (owner, 2026-12-19). internal: the owner's own tools on top of the viewer, sketch mode and sending a
// sketch to an agent; the default on this computer's pages and on pages that ask (mode=internal, or sketchpad=1 as
// the owner-only hub always has). public: the viewer alone, for the site's readers; always for <cad-view> widgets
// unless the tag says mode="internal".
// In a page:     <script type="module" src="cadview.js"></script>
//                <cad-view src="model.cvz" ui="min" view="iso" max-mb="15" style="height: 420px"></cad-view>
// From code:     import { mountApp, createViewer, snapshot, parse } from './cadview.js';
import css from './style.css';
import { mountApp as mount } from './ui.js';
import { createViewer as engine } from './viewer.js';
import { snapshot } from './snapshot.js';
import { parse, bytesOf } from './format.js';

// mountApp(host, options): the whole viewer. createViewer(host, { bare: true }): the engine alone, a picture you can turn
// with NO parts list, sections, show / hide, measuring or toolbar. A page that wants a viewer wants mountApp or
// <cad-view ui="full">: the owner has twice been sent a page built on the bare engine, with everything he uses gone.
const mountApp = (host, o) => { addStyle(); return mount(host, o); };
function createViewer(host, o = {}) {
  if (!o.bare) console.warn('cadview: createViewer() is the engine alone: no parts list, sections, show/hide or measuring. For a page people use: <cad-view ui="full">, mountApp(), or `python -m cadview page`. Pass { bare: true } if the engine alone is what you want.');
  return engine(host, o);
}
export { mountApp, createViewer, snapshot, parse, bytesOf };

function addStyle() {
  if (document.getElementById('cv-style')) return;
  const s = document.createElement('style'); s.id = 'cv-style'; s.textContent = css; document.head.append(s);
}

const PAD = 'http://127.0.0.1:8779';     // the sketches server on this computer (python -m cadview pad)
const flag = (v) => v !== null && v !== undefined && v !== '0' && v !== 'false';
function options(get) {
  return {
    src: get('src'), ui: get('ui') || undefined, view: get('view') || undefined, title: get('title') || undefined, model: get('model') || undefined,
    live: get('live') || undefined, edges: get('edges') === null ? undefined : flag(get('edges')), tangent: flag(get('tangent')), wheel: get('wheel') || undefined,
    maxMB: get('max-mb') === null ? undefined : +get('max-mb'), hover: get('hover') === null ? undefined : flag(get('hover')),
    mode: get('mode') || undefined,
    // 1 or on: the sketches server at its usual address (and internal mode), for a page not on this computer (the hub)
    sketchpad: /^(1|on|true)$/.test(get('sketchpad') || '') ? PAD : get('sketchpad') || undefined,
    preset: get('preset') || undefined, module: get('module') || undefined, presets: get('presets') || undefined,          // MODULES.md: open on a preset or a module; a presets file for a model without an index
    studies: get('studies') ? Object.fromEntries(get('studies').split(',').map((x) => x.split(':', 1).concat(x.slice(x.indexOf(':') + 1)))) : undefined,      // structures:a.cvs,thermals:b.cvs
    sketch: get('sketch') || undefined,              // SET/VIEW: open that kept picture to draw on
  };
}

// internal or public, and with it whether sketch mode (the sketches server) is offered
function modeOf(o, page) {
  const local = page && /^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname);
  const asked = o.sketchpad && o.sketchpad !== '0';
  const mode = o.mode === 'public' || o.sketchpad === '0' ? 'public' : o.mode === 'internal' || asked || local ? 'internal' : 'public';
  // a page the sketches server itself serves (its /?sketch=SET/VIEW links) keeps its sketches where it came from
  const pad = mode !== 'internal' ? undefined : asked ? o.sketchpad : o.sketch && local ? location.origin : PAD;
  return { ...o, mode, sketchpad: pad };
}

if (typeof customElements !== 'undefined' && !customElements.get('cad-view')) {
  customElements.define('cad-view', class extends HTMLElement {
    connectedCallback() {
      if (this.app) return; addStyle();
      if (!this.style.display) this.style.display = 'flex';           // the view grows to the element's height
      if (!this.style.height && !this.getAttribute('height')) this.style.height = '420px';
      const o = options((k) => this.getAttribute(k));
      if (o.src) o.src = new URL(o.src, document.baseURI).href;
      // in an article the wheel scrolls (Ctrl or pinch zooms), and a model over 15 MB waits for a click before it downloads
      this.app = mountApp(this, { ...modeOf(o, false), hash: flag(this.getAttribute('hash')), ui: o.ui || 'min', wheel: o.wheel || 'ctrl', maxMB: o.maxMB ?? 15 });
    }
  });
}

// The viewer page: <div id="cadview"></div> takes its options from the address.
const boot = () => {
  const host = document.getElementById('cadview'); if (!host || host.app) return;
  addStyle();
  const q = new URLSearchParams(location.search), o = options((k) => q.get(k));
  if (!o.src && host.dataset.src) o.src = host.dataset.src;
  // The view lives in the address (#view=…) on a page of its own, for links. In a frame (the arm hub) it does not: the
  // browser hands a frame its last address back on a refresh, which reopened the viewer wherever it was last zoomed.
  let framed = true; try { framed = window.top !== window; } catch (e) { /* a cross-origin parent: framed */ }
  host.app = mountApp(host, { ...modeOf(o, true), hash: !framed || flag(q.get('hash')) });
  window.cadview = host.app;           // for scripts and headless snapshots
};
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot(); }

// Light/dark switch shared by every page on the site, the library explorers included.
// The choice lives in localStorage("theme") and is written to <html data-theme>, which every
// page's CSS already reads. With no choice saved, pages follow the system setting.
(() => {
  const KEY = 'theme', root = document.documentElement, sys = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const current = () => saved() || (sys.matches ? 'dark' : 'light');
  const apply = () => {
    const s = saved();
    if (s) root.dataset.theme = s; else delete root.dataset.theme;
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
      const dark = current() === 'dark';
      b.setAttribute('aria-pressed', String(dark));
      b.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    });
    window.dispatchEvent(new Event('resize')); // canvas charts re-read their colours on redraw
    tell();
  };
  // A framed page on another address (the lab's Team, Penny Studio) cannot read this page's choice: tell it, on its
  // load and on every switch, as {hbTheme: 'dark' | 'light'}. The choice is no secret, so any frame may hear it.
  const tell = () => document.querySelectorAll('iframe').forEach((f) => { try { f.contentWindow?.postMessage({ hbTheme: current() }, '*'); } catch {} });
  document.addEventListener('load', (e) => { if (e.target?.tagName === 'IFRAME') tell(); }, true);
  window.toggleTheme = () => {
    try { localStorage.setItem(KEY, current() === 'dark' ? 'light' : 'dark'); } catch {}
    apply();
  };
  const s = saved(); if (s) root.dataset.theme = s; // before first paint: no flash
  // Framed inside the site: the sidebar is the navigation, so a page's own links to other pages of the
  // site (class "navl" and the nav after it) are hidden. Opened on its own, the page keeps them.
  if (window.top !== window.self) {
    root.classList.add('hb-framed');
    const st = document.createElement('style'); st.textContent = '.hb-framed .navl,.hb-framed .navl+nav{display:none!important}';
    (document.head || root).append(st);
  }
  // "Reset view" on every embedded page: filters, sort, open record, map, tab and pane sizes go back to how the
  // page first opened. A reload does it, so it resets whatever the page keeps in memory. What the page remembers
  // between visits is dropped too, if its storage key has "-ui" in it; stars, checklists and the theme are the
  // reader's own and stay. (RULES.md: keep view settings, and only those, under a key with "-ui".)
  const uiKeys = new Set(), getItem = Storage.prototype.getItem;
  Storage.prototype.getItem = function (k) { if (/-ui\b/.test(k)) uiKeys.add(k); return getItem.call(this, k); };
  window.resetView = () => {
    try { uiKeys.forEach((k) => localStorage.removeItem(k)); } catch {}
    try { if (parent !== window) parent.history.replaceState(parent.history.state, '', parent.location.pathname + parent.location.search); } catch {}
    location.replace(location.pathname + location.search); // no #hash: a fresh load, not a jump
  };
  document.addEventListener('DOMContentLoaded', () => {
    const head = document.querySelector('header'), bar = head?.querySelector('.bar') || head;
    if (!bar || document.getElementById('sidebar')) return;
    // The top bar (handbook/site/top-bar.md): framed in the site, the page's own bar sits at the very top, beside the
    // site's corner, at the site's height and with its type; on a phone it leaves the corner to the site's menu button.
    // The page fills the bar; the site sets its size and look here, so every app's bar matches.
    if (window.top !== window.self) {
      bar.classList.add('hb-appbar'); if (head !== bar) head.classList.add('hb-apphead');
      const sb = document.createElement('style');
      sb.textContent = '.hb-framed .hb-appbar{box-sizing:border-box!important;min-height:52px!important;align-items:center!important;padding-top:0!important;padding-bottom:0!important;margin-top:0!important}'
        + '.hb-framed :is(header.hb-appbar,header.hb-apphead){margin-top:0!important;border-bottom:1px solid var(--line,rgb(128 128 128/.25))}'
        + '@media(min-width:861px){.hb-framed :is(header.hb-appbar,header.hb-apphead){position:sticky;top:0;z-index:40;background-color:var(--hb-bar-bg)}}' /* pinned on desktop only: on a phone a tall bar would eat the screen */
        + '.hb-framed .hb-appbar :is(h1,[data-hb-title]){font-size:15px!important;font-weight:650!important;line-height:1.2!important;margin:0!important;letter-spacing:-.01em;white-space:nowrap}'
        + '@media(min-width:861px){.hb-framed .hb-appbar{height:52px!important;flex-wrap:nowrap!important}}'
        + '@media(max-width:860px){.hb-framed .hb-appbar{padding-left:52px!important}}';
      document.head.append(sb);
      // an opaque bar: the page's own background, read again when the theme switches (apply() fires 'resize')
      const bg = () => { for (const e of [document.body, document.documentElement]) { const c = getComputedStyle(e).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return root.style.setProperty('--hb-bar-bg', c); } };
      bg(); addEventListener('resize', bg);
      // the bar sits at the very top: drop the top padding and margin of what holds it, while it is that box's first child
      for (let e = head, p = head.parentElement; p && p !== document.documentElement; e = p, p = p.parentElement) {
        if ([...p.children].slice(0, [...p.children].indexOf(e)).some((c) => c.getBoundingClientRect().height > 0)) break; // something visible above it
        p.style.setProperty('padding-top', '0', 'important'); p.style.setProperty('margin-top', '0', 'important');
      }
      head.style.setProperty('margin-top', '0', 'important');
    }
    // a page with its own reset opts out: <meta name="hb-reset" content="off"> (or <html data-hb-reset="off">)
    if (document.querySelector('meta[name="hb-reset"][content="off"]') || root.dataset.hbReset === 'off') return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'hb-reset'; b.title = 'Reset filters, sort and layout to how this page first opened'; b.setAttribute('aria-label', 'Reset view');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span>Reset view</span>';
    b.onclick = window.resetView;
    const st = document.createElement('style');
    st.textContent = '.hb-reset{display:inline-flex;white-space:nowrap;align-items:center;gap:5px;flex:none;min-height:0;margin:0;padding:4px 9px;border:1px solid rgb(128 128 128/.35);border-radius:7px;background:none;color:inherit;opacity:.75;font:500 12px/1.3 inherit;font-size:12px;cursor:pointer}.hb-reset:hover,.hb-reset:focus-visible{opacity:1;border-color:currentColor}.hb-reset svg{width:13px;height:13px;flex:none}.hb-reset.hb-alone{margin-left:auto;order:9}@media(max-width:760px){.hb-reset{margin-left:auto;padding:8px 10px}.hb-reset span{display:none}.hb-reset.hb-alone{order:0}.hb-alone~*{flex-basis:100%}header:not(:has(#tabs)) #stamp{order:5;flex-basis:100%;margin-left:0}}';
    // last in the bar; on a phone beside the page's name
    let name = bar.querySelector('[data-hb-title],h1'); const alone = name && !bar.querySelector('#stamp,.stamp');
    while (alone && name.parentElement !== bar) name = name.parentElement; // a name inside a box: the button goes after the box
    document.head.append(st); if (alone) { b.classList.add('hb-alone'); name.after(b); } else bar.append(b);
  });
  sys.addEventListener('change', apply);
  window.addEventListener('storage', (e) => e.key === KEY && apply()); // other tabs
  document.addEventListener('DOMContentLoaded', () => {
    // Pages without their own button (the library explorers) get a small floating one, unless the
    // page is framed inside the site, whose sidebar already has the switch.
    if (!document.querySelector('[data-theme-toggle]') && window.top === window.self) {
      const b = document.createElement('button');
      b.className = 'hb-theme-float'; b.setAttribute('data-theme-toggle', ''); b.setAttribute('aria-label', 'Toggle dark mode');
      b.innerHTML = ICON; b.onclick = window.toggleTheme;
      const st = document.createElement('style');
      st.textContent = '.hb-theme-float{position:fixed;right:12px;bottom:12px;z-index:9999;width:34px;height:34px;padding:7px;border-radius:50%;border:1px solid rgb(128 128 128/.35);background:Canvas;color:CanvasText;cursor:pointer;opacity:.8;box-shadow:0 1px 4px rgb(0 0 0/.15)}.hb-theme-float:hover{opacity:1}.hb-theme-float svg{width:100%;height:100%;display:block}';
      document.head.append(st); document.body.append(b);
    }
    apply();
  });
  // Loading indicator for the explorers and other embedded pages: a "Loading…" veil from first paint
  // until the page has loaded and every fetch it started while loading has finished (their data files
  // are megabytes). Requests made later, such as a detail opened on click, do not bring it back.
  let pending = 0, done = false, veil = null;
  const _fetch = window.fetch && window.fetch.bind(window);
  if (_fetch) window.fetch = (...a) => {
    if (done) return _fetch(...a);
    pending++; const end = () => { pending--; check(); };
    return _fetch(...a).then((r) => { const c = r.clone(); c.arrayBuffer().then(end, end); return r; }, (e) => { end(); throw e; });
  };
  const check = () => {
    if (done || pending > 0 || document.readyState !== 'complete') return;
    done = true; // two frames, so the page has drawn what the data built
    requestAnimationFrame(() => requestAnimationFrame(() => { veil && veil.remove(); try { parent !== window && parent.postMessage({ hb: 'ready' }, location.origin); } catch {} }));
  };
  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('sidebar')) { done = true; return; } // a page of the site itself
    veil = document.createElement('div'); veil.className = 'hb-loading'; veil.setAttribute('role', 'status');
    veil.innerHTML = '<span class="hb-spin"></span>Loading…';
    const st = document.createElement('style');
    st.textContent = LOADER_CSS; document.head.append(st); document.body.append(veil);
    if (!done) setTimeout(() => { if (!done) { done = true; veil.remove(); } }, 20000); // never stuck
  });
  window.addEventListener('load', check);
  const LOADER_CSS = '.hb-loading{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;gap:10px;background:Canvas;color:GrayText;font:500 14px/1 system-ui,sans-serif}.hb-spin{width:18px;height:18px;border-radius:50%;border:2px solid rgb(128 128 128/.3);border-top-color:#14a596;animation:hb-spin .8s linear infinite}@keyframes hb-spin{to{transform:rotate(1turn)}}@media (prefers-reduced-motion:reduce){.hb-spin{animation-duration:2.4s}}';
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>';
})();

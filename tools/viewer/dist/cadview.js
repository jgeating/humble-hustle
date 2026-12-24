var rf=Object.defineProperty;var of=(i,e)=>{for(var t in e)rf(i,t,{get:e[t],enumerable:!0})};var Ch=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
   or the viewer's own switch (the sun/moon button), remembered per browser. */
.cv {
  --cv-bg: #f3f5f4; --cv-panel: #ffffff; --cv-soft: #eef1f0; --cv-ink: #121816; --cv-muted: #6b7672; --cv-line: #e2e7e5; --cv-accent: #0e7c74; --cv-accent-ink: #ffffff;
  --cv-view: #dde3e1; --cv-edge: #2b3033; --cv-soft-edge: #a3abaf; --cv-cut: #000000; --cv-sel: #fff1b8; --cv-add: #23955a; --cv-del: #d0453a; --cv-measure: #ff7a1a;
  --cv-f: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  position: relative; display: flex; flex-direction: column; min-height: 0; overflow: hidden;
  background: var(--cv-bg); color: var(--cv-ink); font: 13px/1.4 var(--cv-f); font-variant-numeric: tabular-nums;
}
/* a page may set display: block on the element; in full screen the view must still grow to the bottom */
.cv:fullscreen { display: flex !important; }
/* dark: the page's or the system's, unless the viewer's own switch (cv-light / cv-dark on .cv) says otherwise */
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .cv:not(.cv-light) {
  --cv-bg: #0a0e0d; --cv-panel: #121816; --cv-soft: #1a2220; --cv-ink: #e8eeeb; --cv-muted: #8d9894; --cv-line: #222b28; --cv-accent: #3cc2b4; --cv-accent-ink: #06110f;
  --cv-view: #1a2120; --cv-edge: #15191b; --cv-soft-edge: #6d777c; --cv-cut: #000000; --cv-sel: #4a4116; --cv-add: #4cc483; --cv-del: #f06e62; color-scheme: dark } }
:root[data-theme="dark"] .cv:not(.cv-light), .cv.cv-dark {
  --cv-bg: #0a0e0d; --cv-panel: #121816; --cv-soft: #1a2220; --cv-ink: #e8eeeb; --cv-muted: #8d9894; --cv-line: #222b28; --cv-accent: #3cc2b4; --cv-accent-ink: #06110f;
  --cv-view: #1a2120; --cv-edge: #15191b; --cv-soft-edge: #6d777c; --cv-cut: #000000; --cv-sel: #4a4116; --cv-add: #4cc483; --cv-del: #f06e62; color-scheme: dark }
/* the viewer's own switch set to light on a dark page or computer: what is dark is read from color-scheme */
.cv.cv-light { color-scheme: light; }
.cv [hidden] { display: none !important; }
.cv button { font: 500 12.5px/1 var(--cv-f); color: var(--cv-ink); background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 7px; padding: 6px 9px; cursor: pointer; white-space: nowrap; }
.cv button:hover { border-color: var(--cv-muted); }
.cv button:disabled { opacity: .45; cursor: default; }
.cv button[aria-pressed="true"] { background: var(--cv-accent); border-color: var(--cv-accent); color: var(--cv-accent-ink); }
.cv button:focus-visible, .cv input:focus-visible { outline: 2px solid var(--cv-accent); outline-offset: 2px; }
.cv kbd { font: 600 11px/1 var(--cv-f); border: 1px solid var(--cv-line); border-bottom-width: 2px; border-radius: 4px; padding: 2px 5px; background: var(--cv-soft); white-space: nowrap; justify-self: start; }
.cv-head { position: absolute; left: 10px; top: 10px; z-index: 3; max-width: calc(100% - var(--cv-strip, 0px) - 32px); display: grid; gap: 5px; justify-items: start; pointer-events: none; }
.cv-stack .cv-head { max-width: calc(100% - 20px); }
.cv-chip, .cv-full .cv-tools { display: flex; align-items: center; gap: 2px; padding: 3px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 2px 10px rgb(0 0 0 / .1); pointer-events: auto; }
.cv-chip { gap: 6px; max-width: 100%; box-sizing: border-box; }
.cv-chip, .cv-full .cv-tools { height: 38px; box-sizing: border-box; }
.cv-chip h1 { font-size: 13.5px; font-weight: 620; margin: 0 4px 0 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 40px; flex: 0 1 auto; }
.cv-chip button { flex: none; } .cv-chip .cv-verbtn { flex: 0 1 auto; }
.cv-tabs, .cv-seg { display: inline-flex; gap: 3px; flex-wrap: wrap; }
.cv-seg button { padding: 6px 8px; }
.cv-stamp { color: var(--cv-muted); font-size: 12px; max-width: 100%; box-sizing: border-box; padding: 4px 9px; border-radius: 8px; background: var(--cv-panel); border: 1px solid var(--cv-line); overflow: hidden; text-overflow: ellipsis; }
.cv-stamp .add { color: var(--cv-add); font-weight: 600; } .cv-stamp .del { color: var(--cv-del); font-weight: 600; }
.cv-sl { display: flex; align-items: center; gap: 7px; color: var(--cv-muted); font-size: 12px; flex: 1 1 180px; min-width: 0; }
.cv-sl input[type=range] { flex: 1 1 110px; width: 110px; min-width: 60px; accent-color: var(--cv-accent); }
.cv-sl output { color: var(--cv-ink); min-width: 3.4em; text-align: right; flex: none; }
.cv-ver { display: inline-flex; align-items: center; min-width: 0; flex: 0 1 auto; }
.cv-ver[hidden] { display: none; }
.cv .cv-verbtn { padding: 4px 8px; font-size: 12px; max-width: 260px; overflow: hidden; text-overflow: ellipsis; }
/* the versions strip slides down over the top of the view */
.cv-verfly { position: absolute; left: 10px; right: 10px; top: var(--cv-top, 0); z-index: 8; border-radius: 10px; display: flex; gap: 8px; overflow-x: auto; padding: 10px 12px 12px;
  background: color-mix(in srgb, var(--cv-panel) 94%, transparent); border-bottom: 1px solid var(--cv-line); box-shadow: 0 6px 18px rgb(0 0 0 / .18);
  animation: cv-slide .16s ease-out; padding-bottom: 6px; }
/* a scroll bar that stays visible (macOS hides overlay bars until you scroll); Chrome/Safari use the ::-webkit
   rules, Firefox the standard ones (Chrome ignores ::-webkit-scrollbar when scrollbar-color is set, so keep them apart) */
.cv-verfly::-webkit-scrollbar { height: 9px; }
.cv-verfly::-webkit-scrollbar-track { background: var(--cv-soft); border-radius: 5px; margin: 0 12px; }
.cv-verfly::-webkit-scrollbar-thumb { background: var(--cv-muted); border-radius: 5px; border: 2px solid var(--cv-soft); }
.cv-verfly::-webkit-scrollbar-thumb:hover { background: var(--cv-accent); }
@supports not selector(::-webkit-scrollbar) { .cv-verfly { scrollbar-width: thin; scrollbar-color: var(--cv-muted) var(--cv-soft); } }
@keyframes cv-slide { from { transform: translateY(-14px); opacity: 0; } }
.cv .cv-vcard { flex: 0 0 auto; width: 138px; display: grid; grid-template-rows: 92px auto auto; gap: 2px; padding: 5px; text-align: left; white-space: normal;
  background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 8px; }
.cv .cv-vcard:hover { border-color: var(--cv-accent); }
.cv .cv-vcard[aria-selected="true"] { border-color: var(--cv-accent); box-shadow: inset 0 0 0 1px var(--cv-accent); }
.cv-vcard img, .cv-vcard .cv-vnone { width: 100%; height: 92px; object-fit: contain; display: grid; place-items: center; font-style: normal; color: var(--cv-muted); }
.cv-vcard b { font-size: 11.5px; } .cv-vcard span { font-size: 11px; color: var(--cv-muted); line-height: 1.25; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
/* height: a page that sets display: block on the tag still gets the whole box (nothing in here has a height of its own) */
.cv-main { flex: 1 1 auto; height: 100%; min-height: 0; display: flex; position: relative; }
.cv-side { position: absolute; left: 10px; top: 56px; z-index: 5; width: min(280px, calc(100% - 20px)); max-height: calc(100% - 56px - 86px); box-sizing: border-box; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 6px 22px rgb(0 0 0 / .14); display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
.cv-main:has(.cv-stack) .cv-side { top: var(--cv-top); max-height: calc(100% - var(--cv-top) - 50px); }
.cv-side.closed { display: none; }
.cv-sidehead { display: flex; gap: 6px; align-items: center; padding: 7px 10px 7px 14px; border-bottom: 1px solid var(--cv-line); }
.cv-sidehead b { flex: 1; font-weight: 600; }
.cv-sidehead button { padding: 5px 8px; font-size: 12px; }
.cv-find { margin: 7px 10px 2px; padding: 6px 8px; border: 1px solid var(--cv-line); border-radius: 7px; background: var(--cv-bg); color: var(--cv-ink); font: 12.5px var(--cv-f); }
/* parts tree */
.cv-tree { overflow: auto; padding: 4px 6px 12px 6px; flex: 1; min-height: 0; font-size: 12.5px; }
.cv-tree ul { list-style: none; margin: 0; padding: 0 0 0 13px; } .cv-tree > ul { padding-left: 0; }
.cv-tree .row { display: flex; align-items: center; gap: 2px; border-radius: 5px; padding: 0 2px; min-height: 26px; }
.cv-tree .row:hover { background: var(--cv-soft); }
.cv-tree .row.sel { background: var(--cv-sel); }
.cv-tree button { background: none; border: 0; }
.cv-tree .tw { width: 18px; height: 22px; padding: 0; color: var(--cv-muted); font-size: 11px; flex: none; display: inline-block; }
.cv-tree .tw.leaf { visibility: hidden; }
.cv-tree .vis { width: 24px; height: 22px; padding: 3px 4px; color: var(--cv-ink); flex: none; opacity: .75; }
.cv-tree .vis svg { width: 16px; height: 16px; display: block; }
.cv-tree .vis.off { color: var(--cv-muted); opacity: .6; } .cv-tree .vis.some { opacity: .45; }
.cv-tree .nm { flex: 1; min-width: 0; padding: 4px 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
.cv-tree .nm.grp { font-weight: 600; }
.cv-tree .row:has(.vis.off) .nm { color: var(--cv-muted); }
.cv-tree .sw { width: 10px; height: 10px; border-radius: 2px; flex: none; border: 1px solid var(--cv-line); margin-right: 2px; }
.cv-tree .ct { color: var(--cv-muted); font-size: 11px; flex: none; padding: 0 3px; }
.cv-tree .only { padding: 3px 6px; font-size: 11px; color: var(--cv-muted); visibility: hidden; flex: none; border: 1px solid var(--cv-line); background: var(--cv-panel); }
.cv-tree .row:hover .only, .cv-tree .row.sel .only, .cv-tree .row:focus-within .only { visibility: visible; }
.cv .cv-ib.cv-partsbtn { width: auto; display: inline-flex; align-items: center; gap: 6px; padding: 0 9px 0 7px; } .cv .cv-ib.cv-partsbtn svg { width: 16px; height: 16px; flex: none; }
/* the view and what floats over it */
.cv-view { flex: 1 1 auto; min-width: 0; min-height: 0; position: relative; background: var(--cv-view); overscroll-behavior: contain; }
.cv-view canvas { cursor: default; position: absolute; inset: 0; }
/* a widget's view fills the tag's box, whatever the tag's display: never sized by the canvas inside it */
.cv-min > .cv-view, .cv-none > .cv-view { position: absolute; inset: 0; }
.cv-view.cv-rim canvas, .cv-view.cv-rolling canvas { cursor: alias; }
.cv-view.cv-measuring canvas { cursor: crosshair; }
.cv-view.cv-drop { outline: 3px dashed var(--cv-accent); outline-offset: -6px; }
.cv-rimband { position: absolute; inset: max(28px, 8vmin); border: 1.5px dashed var(--cv-muted); border-radius: 10px; opacity: 0; pointer-events: none; transition: opacity .15s; }
.cv-view.cv-rim .cv-rimband { opacity: .35; } .cv-view.cv-rolling .cv-rimband { opacity: .7; }
.cv-triad { position: absolute; left: 6px; bottom: 6px; width: 70px; height: 70px; pointer-events: none; }
.cv-triad text { font: 700 11px var(--cv-f); text-anchor: middle; }
.cv-tools { position: absolute; left: 10px; top: 10px; display: flex; gap: 6px; flex-wrap: wrap; max-width: calc(100% - var(--cv-corner, 80px) - 28px); align-items: flex-start; z-index: 3; }
.cv-tools > button, .cv-mb { background: var(--cv-panel); box-shadow: 0 1px 3px rgb(0 0 0 / .12); }
.cv-mb.on:not([aria-pressed="true"]) { border-color: var(--cv-accent); color: var(--cv-accent); }
/* the full viewer's one strip of icons, top right */
.cv-full .cv-tools { left: auto; right: 10px; max-width: calc(100% - 20px); box-sizing: border-box; flex-wrap: nowrap; }
.cv-full .cv-stack .cv-tools, .cv-full .cv-stack.cv-view .cv-tools { top: 54px; }
.cv-full .cv-tools .cv-corner { position: static; gap: 2px; align-items: center; }
.cv-full .cv-tools .cv-ib, .cv-chip .cv-ib, .cv .cv-chip button { background: none; border-color: transparent; box-shadow: none; }
.cv-full .cv-tools .cv-ib:hover, .cv .cv-chip button:hover { background: var(--cv-soft); }
.cv-full .cv-tools .cv-ib[aria-pressed="true"], .cv .cv-chip button[aria-pressed="true"] { background: color-mix(in srgb, var(--cv-accent) 16%, transparent); color: var(--cv-accent); border-color: transparent; }
.cv-full .cv-tools .cv-mb.on:not([aria-pressed="true"]) { color: var(--cv-accent); }
.cv-sep { width: 1px; height: 18px; background: var(--cv-line); margin: 0 4px; flex: none; }
.cv-corner { position: absolute; right: 10px; top: 10px; display: flex; gap: 5px; z-index: 3; }
.cv .cv-ib { width: 30px; height: 30px; padding: 6px; background: var(--cv-panel); box-shadow: 0 1px 3px rgb(0 0 0 / .12); border-radius: 8px; }
.cv .cv-ib svg { width: 100%; height: 100%; display: block; }
.cv-min .cv-tools { left: auto; right: 80px; }
.cv-tools.cv-open { z-index: 7; }   /* an open menu lies over the view cube, the measurements and the messages */
.cv-menu { position: relative; }
.cv-pop { position: absolute; left: 0; top: calc(100% + 5px); z-index: 6; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 5px;
  box-shadow: 0 8px 28px rgb(0 0 0 / .18); min-width: 236px; display: grid; gap: 1px; box-sizing: border-box; overflow: auto; }
.cv-poph { display: flex; align-items: center; gap: 8px; padding: 5px 8px 4px; } .cv-poph b { flex: 1; font-weight: 640; font-size: 13px; }
/* View menu: saved views as pictures, then the standard directions as a block of small buttons */
.cv-svgrid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; padding: 3px 6px 6px; }
.cv-sv { position: relative; min-width: 0; }
.cv .cv-svb { display: grid; gap: 4px; width: 100%; padding: 3px 3px 5px; text-align: left; font-size: 11.5px; font-weight: 500; border-radius: 8px; }
.cv-svb img, .cv-svb em { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 5px; display: grid; place-items: center; background: var(--cv-view); font-style: normal; color: var(--cv-muted); }
.cv-svb span { overflow: hidden; text-overflow: ellipsis; padding: 0 3px; line-height: 1.25; }
.cv .cv-svx { position: absolute; right: 5px; top: 5px; padding: 3px 5px; font-size: 10px; opacity: 0; background: var(--cv-panel); } .cv-sv:hover .cv-svx, .cv .cv-svx:focus-visible { opacity: 1; }
@media (hover: none) { .cv .cv-svx { opacity: .9; } }
.cv-pop .cv-svrow { padding: 0 6px 5px; } .cv-pop .cv-svname { flex: 1; min-width: 0; margin: 0; } .cv .cv-svadd { flex: 0 1 auto; }
.cv-from { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 2px 6px 4px; } .cv .cv-from button { padding: 6px 4px; font-size: 12px; font-weight: 450; }
.cv-pop:has(.cv-saved) { width: 356px; }
.cv-pop hr { border: 0; border-top: 1px solid var(--cv-line); margin: 4px 2px; width: auto; }
.cv-pop > .cv-seg, .cv-pop > .cv-sl, .cv-pop > .cv-row { padding: 5px 6px; }
.cv-pop .cv-sl { flex: none; }
.cv-pop .cv-row { display: flex; gap: 6px; }
.cv-pop i { color: var(--cv-muted); font-style: normal; font-size: 11.5px; padding: 6px 8px 2px; display: block; }
.cv .cv-mi { display: flex; align-items: center; gap: 10px; background: none; border: 0; border-radius: 6px; padding: 7px 8px; text-align: left; font-weight: 400; width: 100%; }
.cv .cv-mi:hover:not(:disabled), .cv .cv-mi.on { background: var(--cv-soft); }
.cv .cv-mi span { flex: 1; }
.cv .cv-mi kbd { opacity: .8; }
.cv-mi .ck { width: 14px; height: 14px; border: 1.5px solid var(--cv-muted); border-radius: 3px; flex: none; padding: 0 !important; display: inline-block !important; }
.cv-mi[aria-checked="true"] .ck { background: var(--cv-accent); border-color: var(--cv-accent); box-shadow: inset 0 0 0 2px var(--cv-panel); }
.cv-num { width: 6.5em; padding: 4px 6px; border: 1px solid var(--cv-line); border-radius: 6px; background: var(--cv-bg); color: var(--cv-ink); font: 12.5px var(--cv-f); }
.cv-ctx { top: auto; min-width: 210px; }
/* tips */
.cv-tip { position: absolute; z-index: 20; pointer-events: none; background: var(--cv-ink); color: var(--cv-panel); font-size: 12px; line-height: 1.35; padding: 5px 8px; border-radius: 6px;
  max-width: 300px; display: flex; gap: 8px; align-items: baseline; box-shadow: 0 4px 14px rgb(0 0 0 / .2); }
.cv-tip kbd { background: transparent; color: inherit; border-color: currentColor; opacity: .8; }
/* measure panel: bottom right, as in Onshape */
.cv-measure { position: absolute; right: 10px; bottom: 10px; z-index: 4; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 8px 10px 9px;
  box-shadow: 0 6px 22px rgb(0 0 0 / .14); min-width: 220px; max-width: min(340px, calc(100% - 100px)); max-height: calc(100% - 70px); overflow: auto; font-size: 12.5px; }
.cv-mh { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; } .cv-mh b { flex: 1; font-weight: 650; }
.cv .cv-x { padding: 2px 6px; background: none; border: 0; color: var(--cv-muted); font-size: 13px; }
.cv .cv-copy { padding: 3px 7px; font-size: 11.5px; }
.cv-sel { list-style: none; margin: 0 0 5px; padding: 0 0 5px; border-bottom: 1px solid var(--cv-line); }
.cv-sel li { display: flex; gap: 6px; align-items: center; } .cv-sel li .pn { color: var(--cv-muted); flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cv-mr { display: flex; justify-content: space-between; gap: 14px; padding: 2px 0; color: var(--cv-muted); }
.cv-mr b { color: var(--cv-ink); font-weight: 600; } .cv-mr.key b { color: var(--cv-measure); font-size: 13.5px; }
.cv-hint, .cv-ent { margin: 4px 0 0; color: var(--cv-muted); font-size: 12px; } .cv-ent b { color: var(--cv-ink); }
.cv-banner { position: absolute; left: 50%; transform: translateX(-50%); bottom: 12px; z-index: 5; max-width: min(560px, calc(100% - 40px)); background: var(--cv-panel); border: 1px solid var(--cv-line);
  border-left: 3px solid var(--cv-measure); border-radius: 8px; padding: 8px 12px; font-size: 12.5px; box-shadow: 0 6px 22px rgb(0 0 0 / .14); }
.cv-banner button { margin-left: 6px; padding: 3px 9px; }
.cv-banner.brief { border-left-color: var(--cv-accent); bottom: auto; top: calc(var(--cv-top, 48px) + 4px); }
.cv-msg { position: absolute; inset: 0; display: flex; gap: 10px; align-items: center; justify-content: center; color: var(--cv-muted); font-size: 14px; text-align: center; padding: 20px; pointer-events: none; }
.cv-msg.cv-gate { pointer-events: auto; }
.cv .cv-load { font-size: 14px; padding: 10px 16px; background: var(--cv-panel); }
.cv-spin { width: 16px; height: 16px; border: 2px solid var(--cv-line); border-top-color: var(--cv-accent); border-radius: 50%; animation: cv-spin .8s linear infinite; flex: none; }
@keyframes cv-spin { to { transform: rotate(360deg); } }
.cv-mlabel { position: absolute; transform: translate(-50%, -130%); background: var(--cv-measure); color: #fff; font: 600 12px/1 var(--cv-f); padding: 4px 7px; border-radius: 5px; pointer-events: none; white-space: nowrap; }
.cv-mline { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
.cv-mline line { stroke: var(--cv-measure); stroke-width: 2; } .cv-mline circle { fill: var(--cv-measure); stroke: #fff; stroke-width: 1.5; }
/* shortcuts */
.cv-keys { position: absolute; right: 10px; top: var(--cv-top, 48px); z-index: 7; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; padding: 10px 14px 12px; font-size: 12px;
  width: min(460px, calc(100% - 20px)); max-height: calc(100% - 60px); overflow: auto; box-shadow: 0 10px 30px rgb(0 0 0 / .2); }
.cv-khead { display: flex; align-items: center; } .cv-khead b { flex: 1; font-size: 13.5px; }
.cv-keys p { color: var(--cv-muted); margin: 6px 0 4px; }
.cv-keys .cv-allkeys, .cv-keys.cv-all .cv-common { display: none; } .cv-keys.cv-all .cv-allkeys { display: block; }
.cv-keys .cv-common { margin-top: 6px; } .cv-keys .cv-kfoot { margin-top: 10px; }
.cv .cv-link { background: none; border: 0; padding: 0; font: inherit; color: var(--cv-accent); cursor: pointer; text-decoration: underline; text-underline-offset: 2px; }
.cv-keys h3 { font-size: 12px; margin: 10px 0 5px; font-weight: 650; }
.cv .cv-own { font-style: normal; font-weight: 700; color: var(--cv-accent); margin-left: 3px; }
.cv .cv-os { display: inline-block; margin-left: 6px; padding: 0 5px; border-radius: 3px; font: 600 9.5px/15px system-ui, sans-serif; font-style: normal; letter-spacing: .02em; color: var(--cv-accent, #0a7d5a); border: 1px solid currentColor; vertical-align: 1px; opacity: .85; }
.cv-zbox { position: absolute; border: 1.5px dashed var(--cv-accent, #0a7d5a); background: color-mix(in srgb, var(--cv-accent, #0a7d5a) 10%, transparent); pointer-events: none; z-index: 5; }
.cv-view.cv-boxing canvas, .cv.cv-boxing canvas { cursor: crosshair; }
.cv-kgrid { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; } .cv-kgrid span { color: var(--cv-muted); }
.cv-shot { position: absolute; right: 10px; top: var(--cv-top, 48px); z-index: 7; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 10px 12px; display: grid; gap: 8px;
  box-shadow: 0 6px 24px rgb(0 0 0 / .14); max-width: calc(100% - 20px); }
.cv-shot .cv-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.cv-shot .cv-row > span:first-child { color: var(--cv-muted); min-width: 74px; }
.cv-shot input { accent-color: var(--cv-accent); margin: 0; }
.cv-note { color: var(--cv-muted); font-size: 12px; min-height: 1em; }
.cv-min .cv-triad, .cv-none .cv-triad { width: 52px; height: 52px; }
.cv-min .cv-measure { max-width: calc(100% - 80px); font-size: 12px; }
@media (max-width: 760px) {
  .cv-measure { left: 70px; right: 8px; max-width: none; min-width: 0; bottom: 8px; max-height: 40%; }
}
.cv-err { position: absolute; left: 10px; right: 10px; top: 10px; max-height: 50%; overflow: auto; margin: 0; padding: 10px 12px; border-radius: 8px; cursor: pointer;
  background: var(--cv-panel); border: 1px solid var(--cv-del); color: var(--cv-del); font: 12px/1.4 ui-monospace, Menlo, monospace; white-space: pre-wrap; }
.cv .cv-tree button[aria-pressed] { background: none; border-color: transparent; color: var(--cv-ink); }
.cv .cv-tree .vis.off[aria-pressed] { color: var(--cv-muted); }
.cv .cv-ib[aria-pressed="true"] { background: var(--cv-panel); color: var(--cv-accent); border-color: var(--cv-accent); }
.cv .cv-primary { background: var(--cv-accent); border-color: var(--cv-accent); color: var(--cv-accent-ink); }
.cv-primary:hover { filter: brightness(1.08); }
/* parts panel: Type / Kinematics */
.cv .cv-treemode { gap: 0; flex: 0 0 auto; } .cv .cv-treemode button { padding: 4px 7px; font-size: 11.5px; border-radius: 0; }
.cv .cv-treemode button:first-child { border-radius: 6px 0 0 6px; } .cv .cv-treemode button:last-child { border-radius: 0 6px 6px 0; margin-left: -1px; }
/* pose panel: a slider per joint */
.cv-posepop { min-width: min(300px, 100%); width: 300px; }
.cv-joint { display: grid !important; grid-template-columns: minmax(70px, 1fr) 2fr 58px 14px; align-items: center; gap: 6px; }
.cv-joint input[type=range] { width: 100%; } .cv-joint .cv-num { width: 58px; font: inherit; padding: 2px 4px; background: var(--cv-panel); color: var(--cv-ink); border: 1px solid var(--cv-line); border-radius: 5px; }
.cv-joint .cv-u { color: var(--cv-muted); }
/* sketch mode: the sketchpad over the whole viewer */
/* sketch mode (src/sketch.js): a full-size layer over the viewer; the picture itself keeps its own colours */
.cv.cv-sk { position: fixed; inset: 0; z-index: 2147483000; background: var(--cv-bg); display: flex; flex-direction: column; animation: cv-slide .16s ease-out; user-select: none; -webkit-user-select: none; }
.cv-sk-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; padding: 6px 8px; background: var(--cv-panel); border-bottom: 1px solid var(--cv-line); }
.cv-sk-grp { display: flex; align-items: center; gap: 3px; padding-right: 6px; border-right: 1px solid var(--cv-line); }
.cv-sk-gap { flex: 1; }
.cv .cv-sk-ink { width: 24px; height: 24px; padding: 0; border-radius: 50%; border: 3px solid var(--cv-panel); outline: 1px solid var(--cv-line); }
.cv .cv-sk-ink[aria-pressed="true"] { outline: 2px solid var(--cv-ink); }
.cv .cv-sk-ink[data-ink=red] { background: rgb(220,40,40); } .cv .cv-sk-ink[data-ink=blue] { background: rgb(40,80,220); }
.cv .cv-sk-ink[data-ink=green] { background: rgb(40,160,60); } .cv .cv-sk-ink[data-ink=black] { background: rgb(20,20,20); }
.cv .cv-sk-ic, .cv .cv-sk-size { width: 30px; height: 30px; padding: 0; display: grid; place-items: center; background: transparent; border-color: transparent; }
.cv .cv-sk-lasso { display: flex; align-items: center; gap: 4px; padding: 0 8px; height: 30px; background: transparent; border-color: transparent; }
.cv-sk-ic svg, .cv-sk-lasso svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.cv .cv-sk-ic[aria-pressed="true"], .cv .cv-sk-size[aria-pressed="true"], .cv .cv-sk-lasso[aria-pressed="true"] { color: var(--cv-ink); background: var(--cv-soft); border-color: var(--cv-accent); box-shadow: inset 0 0 0 1px var(--cv-accent); }
.cv-sk-size i { width: var(--d); height: var(--d); border-radius: 50%; background: currentColor; }
.cv-sk-views { font: 12px var(--cv-f); color: var(--cv-ink); background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 7px; padding: 4px; }
.cv .cv-sk-step { padding: 4px 7px; font-size: 15px; background: transparent; }
.cv-sk-pct, .cv-sk-which { min-width: 40px; text-align: center; font: 12px var(--cv-f); color: var(--cv-muted); font-variant-numeric: tabular-nums; }
.cv-sk-where { font: 12px var(--cv-f); color: var(--cv-muted); max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cv-sk-status { font: 12px var(--cv-f); color: var(--cv-muted); min-width: 52px; text-align: right; }
.cv-sk-status.cv-sk-err { color: var(--cv-del); font-weight: 600; }
.cv-sk-board { position: relative; flex: 1; min-height: 0; overflow: hidden; touch-action: none; cursor: none; }
.cv-sk-board.cv-sk-pan { cursor: grab; } .cv-sk-board.cv-sk-panning { cursor: grabbing; } .cv-sk-board.cv-sk-zooming { cursor: ns-resize; }
.cv-sk-board.cv-sk-selecting { cursor: crosshair; }
.cv-sk-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; background: #fff; box-shadow: 0 2px 16px rgb(0 0 0 / .18); }
.cv-sk-stage > img, .cv-sk-stage > canvas { position: absolute; left: 0; top: 0; display: block; }
.cv-sk-stage > img { transition: opacity .15s; }
.cv-sk-stage.cv-sk-faded > img, .cv-sk-stage.cv-sk-faded > .cv-sk-uc { opacity: .35; }
.cv-sk-stage > canvas.cv-sk-float { pointer-events: none; filter: drop-shadow(0 2px 6px rgb(0 0 0 / .25)); }
.cv-sk-sel { position: absolute; left: 0; top: 0; pointer-events: none; overflow: visible; }
.cv-sk-sel .ants, .cv-sk-sel .lasso { fill: rgb(47 111 224 / .06); stroke: #2f6fe0; stroke-width: 1.5; stroke-dasharray: 6 4; vector-effect: non-scaling-stroke; }
.cv-sk-sel .lasso { fill: none; } .cv-sk-sel .hole { fill: rgb(255 255 255 / .82); }
.cv-sk-cursor { position: absolute; pointer-events: none; border: 1px solid rgb(0 0 0 / .6); border-radius: 50%; box-shadow: 0 0 0 1px rgb(255 255 255 / .8); transform: translate(-50%, -50%); display: none; }
.cv-sk-pan .cv-sk-cursor, .cv-sk-zooming .cv-sk-cursor, .cv-sk-selecting .cv-sk-cursor { display: none !important; }
.cv-sk-hint { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); font: 12px var(--cv-f); color: var(--cv-muted); pointer-events: none; padding: 4px 12px; border-radius: 9px; white-space: nowrap; max-width: 96%; overflow: hidden; text-overflow: ellipsis; }
.cv-sk-hint.cv-sk-hl { color: var(--cv-accent-ink); background: var(--cv-accent); font-size: 13.5px; font-weight: 600; }
.cv-sk-panel { position: absolute; right: 12px; top: calc(var(--cv-sk-bar, 44px) + 8px); z-index: 3; width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; font: 13px/1.35 var(--cv-f); color: var(--cv-ink);
  background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 12px; box-shadow: 0 6px 22px rgb(0 0 0 / .18); }
.cv-sk-panel[hidden] { display: none; }
.cv-sk-wide { width: 440px; max-height: calc(100% - 70px); overflow-y: auto; gap: 2px; }
.cv-sk-panel h4 { margin: 10px 0 2px; } .cv-sk-panel ul, .cv-sk-panel ol { margin: 2px 0; padding-left: 20px; } .cv-sk-panel p { margin: 4px 0; }
.cv-sk-panel label { display: flex; align-items: center; gap: 8px; }
.cv-sk-panel select, .cv-sk-panel textarea { font: inherit; width: 100%; color: var(--cv-ink); background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 7px; padding: 5px; user-select: text; -webkit-user-select: text; }
.cv-sk-row { display: flex; align-items: center; gap: 6px; } .cv-sk-msg { flex: 1; font-size: 12px; color: var(--cv-muted); }
.cv-sk-list { position: absolute; right: 0; top: var(--cv-sk-bar, 44px); bottom: 0; z-index: 3; width: min(560px, 100%); overflow-y: auto; padding: 10px 14px 16px; font: 12px var(--cv-f); color: var(--cv-muted);
  background: var(--cv-panel); border-left: 1px solid var(--cv-line); box-shadow: -6px 0 22px rgb(0 0 0 / .14); }
.cv-sk-list[hidden] { display: none; }
.cv-sk-lhead { display: flex; align-items: center; gap: 10px; position: sticky; top: -10px; background: var(--cv-panel); padding: 4px 0 8px; z-index: 1; }
.cv-sk-lhead b { color: var(--cv-ink); font-size: 14px; } .cv-sk-lnote { flex: 1; }
.cv-sk-list h4 { margin: 12px 0 6px; font: 600 12.5px var(--cv-f); color: var(--cv-ink); }
.cv-sk-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
.cv .cv-sk-card { display: grid; grid-template-rows: 100px auto; gap: 4px; padding: 5px; text-align: left; white-space: normal; border-radius: 8px; }
.cv .cv-sk-card[aria-selected="true"] { border-color: var(--cv-accent); box-shadow: inset 0 0 0 1px var(--cv-accent); }
.cv-sk-card img { width: 100%; height: 100px; object-fit: contain; background: #fff; border-radius: 5px; }
.cv-sk-card span { font-size: 11px; color: var(--cv-muted); }
.cv-sk-local { font: 600 11.5px var(--cv-f); color: #7a4b00; background: #ffe7b3; border-radius: 999px; padding: 3px 9px; white-space: nowrap; }

/* view cube, top right (src/viewcube.js): a 64 px cube in CSS 3D, its faces 3 \xD7 3 cells (face, edge, corner) */
.cv-cube { position: absolute; right: 14px; top: calc(var(--cv-top, 48px) + 4px); width: 108px; height: 104px; z-index: 3; touch-action: none; user-select: none; -webkit-user-select: none; }
.cv-cube-stage { position: absolute; left: 22px; top: 20px; width: 64px; height: 64px; transform-style: preserve-3d; }
.cv-cube-face { position: absolute; left: 0; top: 0; width: 64px; height: 64px; box-sizing: border-box; display: grid; grid-template-columns: 15px 1fr 15px; grid-template-rows: 15px 1fr 15px;
  background: color-mix(in srgb, var(--cv-panel) 88%, transparent); border: 1px solid var(--cv-muted); backface-visibility: hidden; transform-origin: 50% 50%; cursor: pointer; }
.cv-cube-face.back { visibility: hidden; }
.cv-cube-label { position: absolute; inset: 0; display: grid; place-items: center; font: 650 10.5px var(--cv-f); color: var(--cv-ink); pointer-events: none; letter-spacing: .01em; }
.cv-cube-cell.hot { background: color-mix(in srgb, var(--cv-accent) 45%, transparent); }
.cv .cv-cube-btn { position: absolute; width: 22px; height: 22px; padding: 2px; display: grid; place-items: center; background: transparent; border: 0; color: var(--cv-muted); border-radius: 5px; }
.cv .cv-cube-btn:hover { color: var(--cv-ink); background: var(--cv-soft); }
.cv-cube-btn svg { width: 16px; height: 16px; }
.cv-cube-btn.home { left: 0; top: 0; } .cv-cube-btn.rl { right: 0; top: 0; } .cv-cube-btn.rr { right: 0; top: 24px; }
/* full screen says so in words where there is room */
.cv .cv-ib.cv-fullbtn { width: auto; display: inline-flex; align-items: center; gap: 6px; padding: 0 7px; }
.cv .cv-fullbtn svg { width: 16px; height: 16px; flex: none; }
.cv-tight .cv-fullbtn span { display: none; }
/* upside down, bottom right (3DEXPERIENCE): the hidden parts are shown, with a frame and a line saying so */
.cv-isunder .cv-view::after { content: ''; position: absolute; inset: 0; border: 3px solid var(--cv-accent); pointer-events: none; z-index: 2; }
.cv-underbar { position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); max-width: calc(100% - 130px); padding: 6px 12px; border-radius: 7px; background: var(--cv-accent); color: var(--cv-accent-ink); font-weight: 600; z-index: 4; pointer-events: none; }
.cv-isunder .cv-tree .only { display: none; }
/* the measure panel sits above the button */
.cv .cv-flip { position: absolute; right: 10px; bottom: 10px; z-index: 4; }
.cv-full .cv-measure { bottom: 52px; }
.cv .cv-sidehead .cv-ib { width: 26px; height: 26px; padding: 4px; flex: none; box-shadow: none; background: var(--cv-soft); }
.cv-sidehead { flex-wrap: wrap; row-gap: 6px; } .cv-sidehead .cv-seg { margin-right: auto; }

/* loading the next model in the background: a thin bar along the top of the view (the model on screen stays live) */
.cv-loadbar { position: absolute; left: 0; right: 0; top: 0; height: 3px; z-index: 6; background: color-mix(in srgb, var(--cv-accent) 18%, transparent); overflow: hidden; }
.cv-loadbar i { display: block; height: 100%; width: 0; background: var(--cv-accent); transition: width .15s linear; }
.cv-loadbar.cv-indet i { width: 30%; animation: cv-indet 1.1s ease-in-out infinite; }
@keyframes cv-indet { from { transform: translateX(-100%); } to { transform: translateX(340%); } }
`;var gh={};of(gh,{ACESFilmicToneMapping:()=>Nr,AlwaysStencilFunc:()=>Gs,BackSide:()=>dn,Box3:()=>xn,BufferAttribute:()=>sn,BufferGeometry:()=>yn,Color:()=>vt,ColorManagement:()=>Lt,DecrementWrapStencilOp:()=>Po,DirectionalLight:()=>bs,DoubleSide:()=>kn,EdgesGeometry:()=>Ws,Float32BufferAttribute:()=>Qt,FloatType:()=>gi,FrontSide:()=>si,Group:()=>Cn,HemisphereLight:()=>$s,IncrementWrapStencilOp:()=>Io,LineBasicMaterial:()=>Dr,LineMaterial:()=>Ts,LineSegments:()=>mo,LineSegments2:()=>as,LineSegmentsGeometry:()=>Bi,LinearSRGBColorSpace:()=>ui,Matrix4:()=>It,Mesh:()=>Yt,MeshBasicMaterial:()=>pi,MeshDepthMaterial:()=>kr,MeshNormalMaterial:()=>xo,MeshPhysicalMaterial:()=>qs,MeshStandardMaterial:()=>xs,NoToneMapping:()=>ai,NotEqualStencilFunc:()=>Lo,OrthographicCamera:()=>ss,PCFSoftShadowMap:()=>Ur,PMREMGenerator:()=>Es,PerspectiveCamera:()=>An,Plane:()=>jn,PlaneGeometry:()=>Pi,Quaternion:()=>qn,Raycaster:()=>Zs,ReplaceStencilOp:()=>Qs,SRGBColorSpace:()=>Ln,Scene:()=>vs,SphereGeometry:()=>Xs,Vector2:()=>At,Vector3:()=>X,WebGLRenderTarget:()=>fi,WebGLRenderer:()=>Hr});var Va="171";var id=0,Tl=1,sd=2;var Al=1,Ur=2,Fi=3,si=0,dn=1,kn=2,rs=0,zs=1,Cl=2,Rl=3,Il=4,rd=5,gs=100,od=101,ad=102,cd=103,ld=104,hd=200,dd=201,ud=202,fd=203,ma=204,ga=205,pd=206,md=207,gd=208,vd=209,xd=210,yd=211,_d=212,bd=213,Md=214,Ha=0,Ga=1,Wa=2,Vs=3,Xa=4,qa=5,Ya=6,$a=7,Pl=0,wd=1,Sd=2,ai=0,Ed=1,Td=2,Ad=3,Nr=4,Cd=5,Rd=6,Id=7;var Ll=300,Js=301,Ks=302,Za=303,Ja=304,wo=306,va=1e3,ms=1001,xa=1002,di=1003,Pd=1004;var So=1005;var Ai=1006,Ka=1007;var ws=1008;var Oi=1009,Dl=1010,kl=1011,Fr=1012,ja=1013,Ss=1014,gi=1015,Or=1016,Qa=1017,ec=1018,js=1020,Ul=35902,Nl=1021,Fl=1022,vi=1023,Ol=1024,Bl=1025,Bs=1026,Hs=1027,zl=1028,tc=1029,Vl=1030,nc=1031;var ic=1033,Eo=33776,To=33777,Ao=33778,Co=33779,sc=35840,rc=35841,oc=35842,ac=35843,cc=36196,lc=37492,hc=37496,dc=37808,uc=37809,fc=37810,pc=37811,mc=37812,gc=37813,vc=37814,xc=37815,yc=37816,_c=37817,bc=37818,Mc=37819,wc=37820,Sc=37821,Ro=36492,Ec=36494,Tc=36495,Hl=36283,Ac=36284,Cc=36285,Rc=36286;var so=2300,ya=2301,pa=2302,yl=2400,_l=2401,bl=2402;var Ld=3200,Dd=3201;var Ic=0,kd=1,os="",Ln="srgb",ui="srgb-linear",ro="linear",Gt="srgb";var Os=7680,Qs=7681;var Io=34055,Po=34056;var Lo=517;var Gs=519,Ud=512,Nd=513,Fd=514,Gl=515,Od=516,Bd=517,zd=518,Vd=519,_a=35044;var Wl="300 es",Ui=2e3,oo=2001,is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=1234567,Tr=Math.PI/180,Cr=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Xl(i,e){return(i%e+e)%e}function cf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function lf(i,e,t){return i!==e?(t-i)/(e-i):0}function io(i,e,t){return(1-t)*i+t*e}function hf(i,e,t,n){return io(i,e,1-Math.exp(-t*n))}function df(i,e=1){return e-Math.abs(Xl(i,e*2)-e)}function uf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ff(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mf(i,e){return i+Math.random()*(e-i)}function gf(i){return i*(.5-Math.random())}function vf(i){i!==void 0&&(Rh=i);let e=Rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xf(i){return i*Tr}function yf(i){return i*Cr}function _f(i){return(i&i-1)===0&&i!==0}function bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*d,c*m,a*l);break;case"YXY":i.set(c*m,a*u,c*d,a*l);break;case"ZYZ":i.set(c*d,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ql={DEG2RAD:Tr,RAD2DEG:Cr,generateUUID:ts,clamp:Rt,euclideanModulo:Xl,mapLinear:cf,inverseLerp:lf,lerp:io,damp:hf,pingpong:df,smoothstep:uf,smootherstep:ff,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:vf,degToRad:xf,radToDeg:yf,isPowerOfTwo:_f,ceilPowerOfTwo:bf,floorPowerOfTwo:Mf,setQuaternionFromProperEuler:wf,normalize:Ht,denormalize:Ti},At=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],m=n[5],d=n[8],b=s[0],g=s[3],p=s[6],M=s[1],R=s[4],S=s[7],F=s[2],L=s[5],I=s[8];return r[0]=o*b+a*M+c*F,r[3]=o*g+a*R+c*L,r[6]=o*p+a*S+c*I,r[1]=l*b+u*M+h*F,r[4]=l*g+u*R+h*L,r[7]=l*p+u*S+h*I,r[2]=f*b+m*M+d*F,r[5]=f*g+m*R+d*L,r[8]=f*p+m*S+d*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,m=l*r-o*c,d=t*h+n*f+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/d;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=f*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new _t;function Yl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=ao("canvas");return i.style.display="block",i}var Ih={};function er(i){i in Ih||(Ih[i]=!0,console.warn(i))}function Gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Wd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ph=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){let i={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?ro:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ui]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var Lt=Sf();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,ba=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pr===void 0&&(pr=ao("canvas")),pr.width=e.width,pr.height=e.height;let n=pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ef=0,co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kc(s[o].image)):r.push(Kc(s[o]))}else r=Kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tf=0,ri=class i extends is{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ms,s=ms,r=Ai,o=ws,a=vi,c=Oi,l=i.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ts(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case va:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case va:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Ll;ri.DEFAULT_ANISOTROPY=1;var Wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],d=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(d+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,S=(m+1)/2,F=(p+1)/2,L=(u+f)/4,I=(h+b)/4,z=(d+g)/4;return R>S&&R>F?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=L/n,r=I/n):S>F?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=L/s,r=z/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=I/r,s=z/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-d)*(g-d)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-d)/M,this.y=(h-b)/M,this.z=(f-u)/M,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends is{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ri(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends ri{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends ri{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],m=r[o+1],d=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=d,e[t+3]=b;return}if(h!==b||c!==f||l!==m||u!==d){let g=1-a,p=c*f+l*m+u*d+h*b,M=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let F=Math.sqrt(R),L=Math.atan2(F,p*M);g=Math.sin(g*L)/F,a=Math.sin(a*L)/F}let S=a*M;if(c=c*g+f*S,l=l*g+m*S,u=u*g+d*S,h=h*g+b*S,g===1-a){let F=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=F,l*=F,u*=F,h*=F}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],m=r[o+2],d=r[o+3];return e[t]=a*d+u*h+c*m-l*f,e[t+1]=c*d+u*f+l*h-a*m,e[t+2]=l*d+u*m+a*f-c*h,e[t+3]=u*d-a*h-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),m=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*m*d,this._y=l*m*h-f*u*d,this._z=l*u*d+f*m*h,this._w=l*u*h-f*m*d;break;case"YXZ":this._x=f*u*h+l*m*d,this._y=l*m*h-f*u*d,this._z=l*u*d-f*m*h,this._w=l*u*h+f*m*d;break;case"ZXY":this._x=f*u*h-l*m*d,this._y=l*m*h+f*u*d,this._z=l*u*d+f*m*h,this._w=l*u*h-f*m*d;break;case"ZYX":this._x=f*u*h-l*m*d,this._y=l*m*h+f*u*d,this._z=l*u*d-f*m*h,this._w=l*u*h+f*m*d;break;case"YZX":this._x=f*u*h+l*m*d,this._y=l*m*h+f*u*d,this._z=l*u*d-f*m*h,this._w=l*u*h-f*m*d;break;case"XZY":this._x=f*u*h-l*m*d,this._y=l*m*h-f*u*d,this._z=l*u*d+f*m*h,this._w=l*u*h+f*m*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new X,Dh=new qn,xn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Xo.subVectors(this.max,jr),mr.subVectors(e.a,jr),gr.subVectors(e.b,jr),vr.subVectors(e.c,jr),ls.subVectors(gr,mr),hs.subVectors(vr,gr),ks.subVectors(mr,vr);let t=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-ks.z,ks.y,ls.z,0,-ls.x,hs.z,0,-hs.x,ks.z,0,-ks.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-ks.y,ks.x,0];return!Qc(t,mr,gr,vr,Xo)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,mr,gr,vr,Xo))?!1:(qo.crossVectors(ls,hs),t=[qo.x,qo.y,qo.z],Qc(t,mr,gr,vr,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new X,new X,new X,new X,new X,new X,new X,new X],wi=new X,Wo=new xn,mr=new X,gr=new X,vr=new X,ls=new X,hs=new X,ks=new X,jr=new X,Xo=new X,qo=new X,Us=new X;function Qc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=e.dot(Us),l=t.dot(Us),u=n.dot(Us);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Af=new xn,Qr=new X,el=new X,Ci=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Af.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(el)),this.expandByPoint(Qr.copy(e.center).sub(el))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new X,tl=new X,Yo=new X,ds=new X,nl=new X,$o=new X,il=new X,Rr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tl.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=ds.dot(this.direction),c=-ds.dot(Yo),l=ds.lengthSq(),u=Math.abs(1-o*o),h,f,m,d;if(u>0)if(h=o*c-a,f=o*a-c,d=r*u,h>=0)if(f>=-d)if(f<=d){let b=1/u;h*=b,f*=b,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-d?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+l):f<=d?(h=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tl).addScaledVector(Yo,f),m}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){nl.subVectors(t,e),$o.subVectors(n,e),il.crossVectors(nl,$o);let o=this.direction.dot(il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let c=a*this.direction.dot($o.crossVectors(ds,$o));if(c<0)return null;let l=a*this.direction.dot(nl.cross(ds));if(l<0||c+l>o)return null;let u=-a*ds.dot(il);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,m,d,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,m,d,b,g)}set(e,t,n,s,r,o,a,c,l,u,h,f,m,d,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=d,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,m=o*h,d=a*u,b=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+d*l,t[5]=f-b*l,t[9]=-a*c,t[2]=b-f*l,t[6]=d+m*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*h,d=l*u,b=l*h;t[0]=f+b*a,t[4]=d*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-d,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*h,d=l*u,b=l*h;t[0]=f-b*a,t[4]=-o*h,t[8]=d+m*a,t[1]=m+d*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*h,d=a*u,b=a*h;t[0]=c*u,t[4]=d*l-m,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=m*l-d,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*l,d=a*c,b=a*l;t[0]=c*u,t[4]=b-f*h,t[8]=d*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+d,t[10]=f-b*h}else if(e.order==="XZY"){let f=o*c,m=o*l,d=a*c,b=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=o*u,t[9]=m*h-d,t[2]=d*h-m,t[6]=a*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cf,e,Rf)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),us.crossVectors(n,ni),us.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),us.crossVectors(n,ni)),us.normalize(),Zo.crossVectors(ni,us),s[0]=us.x,s[4]=Zo.x,s[8]=ni.x,s[1]=us.y,s[5]=Zo.y,s[9]=ni.y,s[2]=us.z,s[6]=Zo.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],m=n[13],d=n[2],b=n[6],g=n[10],p=n[14],M=n[3],R=n[7],S=n[11],F=n[15],L=s[0],I=s[4],z=s[8],T=s[12],_=s[1],N=s[5],H=s[9],W=s[13],q=s[2],re=s[6],$=s[10],fe=s[14],Y=s[3],we=s[7],be=s[11],Ye=s[15];return r[0]=o*L+a*_+c*q+l*Y,r[4]=o*I+a*N+c*re+l*we,r[8]=o*z+a*H+c*$+l*be,r[12]=o*T+a*W+c*fe+l*Ye,r[1]=u*L+h*_+f*q+m*Y,r[5]=u*I+h*N+f*re+m*we,r[9]=u*z+h*H+f*$+m*be,r[13]=u*T+h*W+f*fe+m*Ye,r[2]=d*L+b*_+g*q+p*Y,r[6]=d*I+b*N+g*re+p*we,r[10]=d*z+b*H+g*$+p*be,r[14]=d*T+b*W+g*fe+p*Ye,r[3]=M*L+R*_+S*q+F*Y,r[7]=M*I+R*N+S*re+F*we,r[11]=M*z+R*H+S*$+F*be,r[15]=M*T+R*W+S*fe+F*Ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],m=e[14],d=e[3],b=e[7],g=e[11],p=e[15];return d*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*m-n*c*m)+b*(+t*c*m-t*l*f+r*o*f-s*o*m+s*l*u-r*c*u)+g*(+t*l*h-t*a*m-r*o*h+n*o*m+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],m=e[11],d=e[12],b=e[13],g=e[14],p=e[15],M=h*g*l-b*f*l+b*c*m-a*g*m-h*c*p+a*f*p,R=d*f*l-u*g*l-d*c*m+o*g*m+u*c*p-o*f*p,S=u*b*l-d*h*l+d*a*m-o*b*m-u*a*p+o*h*p,F=d*h*c-u*b*c-d*a*f+o*b*f+u*a*g-o*h*g,L=t*M+n*R+s*S+r*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/L;return e[0]=M*I,e[1]=(b*f*r-h*g*r-b*s*m+n*g*m+h*s*p-n*f*p)*I,e[2]=(a*g*r-b*c*r+b*s*l-n*g*l-a*s*p+n*c*p)*I,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*m-n*c*m)*I,e[4]=R*I,e[5]=(u*g*r-d*f*r+d*s*m-t*g*m-u*s*p+t*f*p)*I,e[6]=(d*c*r-o*g*r-d*s*l+t*g*l+o*s*p-t*c*p)*I,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*m+t*c*m)*I,e[8]=S*I,e[9]=(d*h*r-u*b*r-d*n*m+t*b*m+u*n*p-t*h*p)*I,e[10]=(o*b*r-d*a*r+d*n*l-t*b*l-o*n*p+t*a*p)*I,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*m-t*a*m)*I,e[12]=F*I,e[13]=(u*b*s-d*h*s+d*n*f-t*b*f-u*n*g+t*h*g)*I,e[14]=(d*a*s-o*b*s-d*n*c+t*b*c+o*n*g-t*a*g)*I,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,m=r*u,d=r*h,b=o*u,g=o*h,p=a*h,M=c*l,R=c*u,S=c*h,F=n.x,L=n.y,I=n.z;return s[0]=(1-(b+p))*F,s[1]=(m+S)*F,s[2]=(d-R)*F,s[3]=0,s[4]=(m-S)*L,s[5]=(1-(f+p))*L,s[6]=(g+M)*L,s[7]=0,s[8]=(d+R)*I,s[9]=(g-M)*I,s[10]=(1-(f+b))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);let l=1/r,u=1/o,h=1/a;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ui){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,d;if(a===Ui)m=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===oo)m=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ui){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,m=(n+s)*u,d,b;if(a===Ui)d=(o+r)*h,b=-2*h;else if(a===oo)d=r*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new X,Si=new It,Cf=new X(0,0,0),Rf=new X(1,1,1),us=new X,Zo=new X,ni=new X,kh=new It,Uh=new qn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Nh=new X,yr=new qn,Ki=new It,Jo=new X,eo=new X,Pf=new X,Lf=new qn,Fh=new X(1,0,0),Oh=new X(0,1,0),Bh=new X(0,0,1),zh={type:"added"},Df={type:"removed"},_r={type:"childadded",child:null},sl={type:"childremoved",child:null},Dn=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Ri,n=new qn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new _t}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(eo,Jo,this.up):Ki.lookAt(Jo,eo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Ki),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new X(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new X,ji=new X,rl=new X,Qi=new X,br=new X,Mr=new X,Vh=new X,ol=new X,al=new X,cl=new X,ll=new Wt,hl=new Wt,dl=new Wt,es=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),ji.subVectors(n,t),rl.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(ji),c=Ei.dot(rl),l=ji.dot(ji),u=ji.dot(rl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(l*c-a*u)*f,d=(o*u-a*c)*f;return r.set(1-m-d,d,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ll.setScalar(0),hl.setScalar(0),dl.setScalar(0),ll.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(hl,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),ji.subVectors(e,t),Ei.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ei.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),Mr.subVectors(r,n),ol.subVectors(e,n);let c=br.dot(ol),l=Mr.dot(ol);if(c<=0&&l<=0)return t.copy(n);al.subVectors(e,s);let u=br.dot(al),h=Mr.dot(al);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(br,o);cl.subVectors(e,r);let m=br.dot(cl),d=Mr.dot(cl);if(d>=0&&m<=d)return t.copy(r);let b=m*l-c*d;if(b<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Mr,a);let g=u*d-m*h;if(g<=0&&h-u>=0&&m-d>=0)return Vh.subVectors(r,s),a=(h-u)/(h-u+(m-d)),t.copy(s).addScaledVector(Vh,a);let p=1/(g+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(br,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Lt.workingColorSpace){if(e=Xl(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return Lt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Lt.fromWorkingColorSpace(Vn.copy(this),e),Math.round(Rt(Vn.r*255,0,255))*65536+Math.round(Rt(Vn.g*255,0,255))*256+Math.round(Rt(Vn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Ln){Lt.fromWorkingColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Ko);let n=io(fs.h,Ko.h,t),s=io(fs.s,Ko.s,t),r=io(fs.l,Ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new vt;vt.NAMES=qd;var kf=0,Ni=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=zs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pi=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hn=new X,jo=new At,sn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_a,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_a&&(e.usage=this.usage),e}};var ho=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Uf=0,hi=new It,fl=new Dn,wr=new X,ii=new xn,to=new xn,Tn=new X,yn=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yl(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ii.min,to.min),ii.expandByPoint(Tn),Tn.addVectors(ii.max,to.max),ii.expandByPoint(Tn)):(ii.expandByPoint(to.min),ii.expandByPoint(to.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Tn.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(e,l),Tn.add(wr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new X,c[z]=new X;let l=new X,u=new X,h=new X,f=new At,m=new At,d=new At,b=new X,g=new X;function p(z,T,_){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,T),d.fromBufferAttribute(r,_),u.sub(l),h.sub(l),m.sub(f),d.sub(f);let N=1/(m.x*d.y-d.x*m.y);isFinite(N)&&(b.copy(u).multiplyScalar(d.y).addScaledVector(h,-m.y).multiplyScalar(N),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-d.x).multiplyScalar(N),a[z].add(b),a[T].add(b),a[_].add(b),c[z].add(g),c[T].add(g),c[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let z=0,T=M.length;z<T;++z){let _=M[z],N=_.start,H=_.count;for(let W=N,q=N+H;W<q;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let R=new X,S=new X,F=new X,L=new X;function I(z){F.fromBufferAttribute(s,z),L.copy(F);let T=a[z];R.copy(T),R.sub(F.multiplyScalar(F.dot(T))).normalize(),S.crossVectors(L,T);let N=S.dot(c[z])<0?-1:1;o.setXYZW(z,R.x,R.y,R.z,N)}for(let z=0,T=M.length;z<T;++z){let _=M[z],N=_.start,H=_.count;for(let W=N,q=N+H;W<q;W+=3)I(e.getX(W+0)),I(e.getX(W+1)),I(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,u=new X,h=new X;if(e)for(let f=0,m=e.count;f<m;f+=3){let d=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),m=0,d=0;for(let b=0,g=c.length;b<g;b++){a.isInterleavedBufferAttribute?m=c[b]*a.data.stride+a.offset:m=c[b]*u;for(let p=0;p<u;p++)f[d++]=l[m++]}return new sn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],m=e(f,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new It,Ns=new Rr,Qo=new Ci,Gh=new X,ea=new X,ta=new X,na=new X,pl=new X,ia=new X,Wh=new X,sa=new X,Yt=class extends Dn{constructor(e=new yn,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(pl.fromBufferAttribute(h,e),o?ia.addScaledVector(pl,u):ia.addScaledVector(pl.sub(t),u))}t.add(ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Qo.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Qo,Gh)===null||Ns.origin.distanceToSquared(Gh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,b=f.length;d<b;d++){let g=f[d],p=o[g.materialIndex],M=Math.max(g.start,m.start),R=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let S=M,F=R;S<F;S+=3){let L=a.getX(S),I=a.getX(S+1),z=a.getX(S+2);s=ra(this,p,e,n,l,u,h,L,I,z),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let g=d,p=b;g<p;g+=3){let M=a.getX(g),R=a.getX(g+1),S=a.getX(g+2);s=ra(this,o,e,n,l,u,h,M,R,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,b=f.length;d<b;d++){let g=f[d],p=o[g.materialIndex],M=Math.max(g.start,m.start),R=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let S=M,F=R;S<F;S+=3){let L=S,I=S+1,z=S+2;s=ra(this,p,e,n,l,u,h,L,I,z),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let g=d,p=b;g<p;g+=3){let M=g,R=g+1,S=g+2;s=ra(this,o,e,n,l,u,h,M,R,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Nf(i,e,t,n,s,r,o,a){let c;if(e.side===dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sa);return l<t.near||l>t.far?null:{distance:l,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ea),i.getVertexPosition(c,ta),i.getVertexPosition(l,na);let u=Nf(i,e,t,n,ea,ta,na,Wh);if(u){let h=new X;es.getBarycoord(Wh,ea,ta,na,h),s&&(u.uv=es.getInterpolatedAttribute(s,a,c,l,h,new At)),r&&(u.uv1=es.getInterpolatedAttribute(r,a,c,l,h,new At)),o&&(u.normal=es.getInterpolatedAttribute(o,a,c,l,h,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new X,materialIndex:0};es.getNormal(ea,ta,na,f.normal),u.face=f,u.barycoord=h}return u}var Pr=class i extends yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,m=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function d(b,g,p,M,R,S,F,L,I,z,T){let _=S/I,N=F/z,H=S/2,W=F/2,q=L/2,re=I+1,$=z+1,fe=0,Y=0,we=new X;for(let be=0;be<$;be++){let Ye=be*N-W;for(let He=0;He<re;He++){let ht=He*_-H;we[b]=ht*M,we[g]=Ye*R,we[p]=q,l.push(we.x,we.y,we.z),we[b]=0,we[g]=0,we[p]=L>0?1:-1,u.push(we.x,we.y,we.z),h.push(He/I),h.push(1-be/z),fe+=1}}for(let be=0;be<z;be++)for(let Ye=0;Ye<I;Ye++){let He=f+Ye+re*be,ht=f+Ye+re*(be+1),ce=f+(Ye+1)+re*(be+1),ve=f+(Ye+1)+re*be;c.push(He,ht,ve),c.push(ht,ce,ve),Y+=6}a.addGroup(m,Y,T),m+=Y,f+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ff(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $l(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var Do={clone:tr,merge:Hn},Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fo=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new X,Xh=new At,qh=new At,An=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,qh),t.subVectors(qh,Xh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,Er=1,Sa=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Sr,Er,e,t);s.layers=this.layers,this.add(s);let r=new An(Sr,Er,e,t);r.layers=this.layers,this.add(r);let o=new An(Sr,Er,e,t);o.layers=this.layers,this.add(o);let a=new An(Sr,Er,e,t);a.layers=this.layers,this.add(a);let c=new An(Sr,Er,e,t);c.layers=this.layers,this.add(c);let l=new An(Sr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},po=class extends ri{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ea=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pr(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:rs});r.uniforms.tEquirect.value=t;let o=new Yt(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=Ai),new Sa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var vs=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_a,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xn=new X,Ii=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ml=new X,zf=new X,Vf=new _t,jn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ml.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vf.getNormalMatrix(e),s=this.coplanarPoint(ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Ci,oa=new X,Lr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],m=s[8],d=s[9],b=s[10],g=s[11],p=s[12],M=s[13],R=s[14],S=s[15];if(n[0].setComponents(c-r,f-l,g-m,S-p).normalize(),n[1].setComponents(c+r,f+l,g+m,S+p).normalize(),n[2].setComponents(c+o,f+u,g+d,S+M).normalize(),n[3].setComponents(c-o,f-u,g-d,S-M).normalize(),n[4].setComponents(c-a,f-h,g-b,S-R).normalize(),t===Ui)n[5].setComponents(c+a,f+h,g+b,S+R).normalize();else if(t===oo)n[5].setComponents(a,h,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Dr=class extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Aa=new X,Ca=new X,Yh=new It,no=new Rr,aa=new Ci,gl=new X,$h=new X,Ra=class extends Dn{constructor(e=new yn,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Aa.fromBufferAttribute(t,s-1),Ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Aa.distanceTo(Ca);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Yh.copy(s).invert(),no.copy(e.ray).applyMatrix4(Yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let b=m,g=d-1;b<g;b+=l){let p=u.getX(b),M=u.getX(b+1),R=ca(this,e,no,c,p,M);R&&t.push(R)}if(this.isLineLoop){let b=u.getX(d-1),g=u.getX(m),p=ca(this,e,no,c,b,g);p&&t.push(p)}}else{let m=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let b=m,g=d-1;b<g;b+=l){let p=ca(this,e,no,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=ca(this,e,no,c,d-1,m);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Aa.fromBufferAttribute(o,s),Ca.fromBufferAttribute(o,r),t.distanceSqToSegment(Aa,Ca,gl,$h)>n)return;gl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gl);if(!(c<e.near||c>e.far))return{distance:c,point:$h.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Zh=new X,Jh=new X,mo=class extends Ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zh.fromBufferAttribute(t,s),Jh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zh.distanceTo(Jh);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cn=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var go=class extends ri{constructor(e,t,n,s,r,o,a,c,l,u=Bs){if(u!==Bs&&u!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Bs&&(n=Ss),n===void 0&&u===Hs&&(n=js),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:di,this.minFilter=c!==void 0?c:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var la=new X,ha=new X,vl=new X,da=new es,Ws=class extends yn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Tr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},m=[];for(let d=0;d<c;d+=3){o?(l[0]=o.getX(d),l[1]=o.getX(d+1),l[2]=o.getX(d+2)):(l[0]=d,l[1]=d+1,l[2]=d+2);let{a:b,b:g,c:p}=da;if(b.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),da.getNormal(vl),h[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let R=(M+1)%3,S=h[M],F=h[R],L=da[u[M]],I=da[u[R]],z=`${S}_${F}`,T=`${F}_${S}`;T in f&&f[T]?(vl.dot(f[T].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(I.x,I.y,I.z)),f[T]=null):z in f||(f[z]={index0:l[M],index1:l[R],normal:vl.clone()})}}for(let d in f)if(f[d]){let{index0:b,index1:g}=f[d];la.fromBufferAttribute(a,b),ha.fromBufferAttribute(a,g),m.push(la.x,la.y,la.z),m.push(ha.x,ha.y,ha.z)}this.setAttribute("position",new Qt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Pi=class i extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,m=[],d=[],b=[],g=[];for(let p=0;p<u;p++){let M=p*f-o;for(let R=0;R<l;R++){let S=R*h-r;d.push(S,-M,0),b.push(0,0,1),g.push(R/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let R=M+l*p,S=M+l*(p+1),F=M+1+l*(p+1),L=M+1+l*p;m.push(R,S,L),m.push(S,F,L)}this.setIndex(m),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(b,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class i extends yn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new X,f=new X,m=[],d=[],b=[],g=[];for(let p=0;p<=n;p++){let M=[],R=p/n,S=0;p===0&&o===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let F=0;F<=t;F++){let L=F/t;h.x=-e*Math.cos(s+L*r)*Math.sin(o+R*a),h.y=e*Math.cos(o+R*a),h.z=e*Math.sin(s+L*r)*Math.sin(o+R*a),d.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),g.push(L+S,1-R),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let R=u[p][M+1],S=u[p][M],F=u[p+1][M],L=u[p+1][M+1];(p!==0||o>0)&&m.push(R,S,L),(p!==n-1||c<Math.PI)&&m.push(S,F,L)}this.setIndex(m),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(b,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vo=class extends yn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new X,r=new X;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],f=h.start,m=h.count;for(let d=f,b=f+m;d<b;d+=3)for(let g=0;g<3;g++){let p=a.getX(d+g),M=a.getX(d+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),Kh(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let u=3*a+l,h=3*a+(l+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Kh(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Kh(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var xs=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qs=class extends xs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xo=class extends Ni{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var kr=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pa=class extends Ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _l:r=e,a=2*t-n;break;case bl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:o=e,c=2*n-t;break;case bl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,d=(n-t)/(s-t),b=d*d,g=b*d,p=-f*g+2*f*b-f*d,M=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*d+1,R=(-1-m)*g+(1.5+m)*b+.5*d,S=m*g-m*b;for(let F=0;F!==a;++F)r[F]=p*o[u+F]+M*o[l+F]+R*o[c+F]+S*o[h+F];return r}},La=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Da=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Hf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,m=h+n;for(let d=0;d!==n;++d){let b=t[h+d];if(b!==t[f+d]||b!==t[m+d]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ya;var ys=class extends mi{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=so;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends mi{};ka.prototype.ValueTypeName="color";var Ua=class extends mi{};Ua.prototype.ValueTypeName="number";var Na=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},yo=class extends mi{InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends mi{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=so;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends mi{};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let m=l[h],d=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return d}return null}}},Yd=new Oa,Ba=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends Dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$s=class extends _o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xl=new It,jh=new X,Qh=new X,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(jh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ss=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wl=class extends Ml{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new wl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bo=class extends yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var za=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Zl="\\[\\]\\.:\\/",Gf=new RegExp("["+Zl+"]","g"),Jl="[^"+Zl+"]",Wf="[^"+Zl.replace("\\.","")+"]",Xf=/((?:WC+[\/:])*)/.source.replace("WC",Jl),qf=/(WCOD+)?/.source.replace("WCOD",Wf),Yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),Zf=new RegExp("^"+Xf+qf+Yf+$f+"$"),Jf=["material","materials","bones","map"],Sl=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gf,"")}static parseTrackName(e){let t=Zf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Sl;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dx=new Float32Array(1);var Ms=class extends Ta{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var ed=new It,Zs=class{constructor(e,t,n=0,s=1/0){this.ray=new Rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return El(e,this,n,t),n.sort(td),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)El(e[s],this,n,t);return n.sort(td),n}};function td(i,e){return i.distance-e.distance}function El(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)El(r[o],e,t,!0)}}var nd=new X,fa=new X,Mo=class{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){nd.subVectors(e,this.start),fa.subVectors(this.end,this.start);let n=fa.dot(fa),r=fa.dot(nd)/n;return t&&(r=Rt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Kl(i,e,t,n){let s=Kf(n);switch(t){case Nl:return i*e;case Ol:return i*e;case Bl:return i*e*2;case zl:return i*e/s.components*s.byteLength;case tc:return i*e/s.components*s.byteLength;case Vl:return i*e*2/s.components*s.byteLength;case nc:return i*e*2/s.components*s.byteLength;case Fl:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case ic:return i*e*4/s.components*s.byteLength;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(e,8)/4;case sc:case oc:return Math.max(i,8)*Math.max(e,8)/2;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ro:case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kf(i){switch(i){case Oi:case Dl:return{byteLength:1,components:1};case Fr:case kl:case Or:return{byteLength:2,components:1};case Qa:case ec:return{byteLength:2,components:4};case Ss:case ja:case gi:return{byteLength:4,components:1};case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);function vu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jf(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,d)=>m.start-d.start);let f=0;for(let m=1;m<h.length;m++){let d=h[f],b=h[m];b.start<=d.start+d.count+1?d.count=Math.max(d.count,b.start+b.count-d.start):(++f,h[f]=b)}h.length=f+1;for(let m=0,d=h.length;m<d;m++){let b=h[m];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,up=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ym=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,og=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ag=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ug=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_g=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:Qf,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:cp,begin_vertex:lp,beginnormal_vertex:hp,bsdfs:dp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:vp,color_fragment:xp,color_pars_fragment:yp,color_pars_vertex:_p,color_vertex:bp,common:Mp,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Cp,colorspace_fragment:Rp,colorspace_pars_fragment:Ip,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Xp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Wp,lights_toon_fragment:qp,lights_toon_pars_fragment:Yp,lights_phong_fragment:$p,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:Kp,lights_fragment_begin:jp,lights_fragment_maps:Qp,lights_fragment_end:em,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:cm,metalnessmap_fragment:lm,metalnessmap_pars_fragment:hm,morphinstance_vertex:dm,morphcolor_vertex:um,morphnormal_vertex:fm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:vm,normal_pars_fragment:xm,normal_pars_vertex:ym,normal_vertex:_m,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Em,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Cm,project_vertex:Rm,dithering_fragment:Im,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:Vm,specularmap_fragment:Hm,specularmap_pars_fragment:Gm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:qm,transmission_pars_fragment:Ym,uv_pars_fragment:$m,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:Km,background_vert:jm,background_frag:Qm,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:og,distanceRGBA_frag:ag,equirect_vert:cg,equirect_frag:lg,linedashed_vert:hg,linedashed_frag:dg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:vg,meshnormal_vert:xg,meshnormal_frag:yg,meshphong_vert:_g,meshphong_frag:bg,meshphysical_vert:Mg,meshphysical_frag:wg,meshtoon_vert:Sg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Cg,shadow_frag:Rg,sprite_vert:Ig,sprite_frag:Pg},Be={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Yn={basic:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Hn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Hn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Hn([Be.points,Be.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Hn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Hn([Be.common,Be.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Hn([Be.sprite,Be.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Hn([Be.common,Be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Hn([Be.lights,Be.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Yn.physical={uniforms:Hn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Pc={r:0,b:0,g:0},nr=new Ri,Lg=new It;function Dg(i,e,t,n,s,r,o){let a=new vt(0),c=r===!0?0:1,l,u,h=null,f=0,m=null;function d(R){let S=R.isScene===!0?R.background:null;return S&&S.isTexture&&(S=(R.backgroundBlurriness>0?t:e).get(S)),S}function b(R){let S=!1,F=d(R);F===null?p(a,c):F&&F.isColor&&(p(F,1),S=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(R,S){let F=d(S);F&&(F.isCubeTexture||F.mapping===wo)?(u===void 0&&(u=new Yt(new Pr(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:tr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),nr.copy(S.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),u.material.uniforms.envMap.value=F,u.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(nr)),u.material.toneMapped=Lt.getTransfer(F.colorSpace)!==Gt,(h!==F||f!==F.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=F,f=F.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):F&&F.isTexture&&(l===void 0&&(l=new Yt(new Pi(2,2),new oi({name:"BackgroundMaterial",uniforms:tr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=F,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(F.colorSpace)!==Gt,F.matrixAutoUpdate===!0&&F.updateMatrix(),l.material.uniforms.uvTransform.value.copy(F.matrix),(h!==F||f!==F.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=F,f=F.version,m=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function p(R,S){R.getRGB(Pc,$l(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,S,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,p(a,c)},render:b,addToRenderList:g,dispose:M}}function kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,N,H,W,q){let re=!1,$=h(W,H,N);r!==$&&(r=$,l(r.object)),re=m(_,W,H,q),re&&d(_,W,H,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,S(_,N,H,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,N,H){let W=H.wireframe===!0,q=n[_.id];q===void 0&&(q={},n[_.id]=q);let re=q[N.id];re===void 0&&(re={},q[N.id]=re);let $=re[W];return $===void 0&&($=f(c()),re[W]=$),$}function f(_){let N=[],H=[],W=[];for(let q=0;q<t;q++)N[q]=0,H[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:W,object:_,attributes:{},index:null}}function m(_,N,H,W){let q=r.attributes,re=N.attributes,$=0,fe=H.getAttributes();for(let Y in fe)if(fe[Y].location>=0){let be=q[Y],Ye=re[Y];if(Ye===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Ye=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Ye=_.instanceColor)),be===void 0||be.attribute!==Ye||Ye&&be.data!==Ye.data)return!0;$++}return r.attributesNum!==$||r.index!==W}function d(_,N,H,W){let q={},re=N.attributes,$=0,fe=H.getAttributes();for(let Y in fe)if(fe[Y].location>=0){let be=re[Y];be===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(be=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(be=_.instanceColor));let Ye={};Ye.attribute=be,be&&be.data&&(Ye.data=be.data),q[Y]=Ye,$++}r.attributes=q,r.attributesNum=$,r.index=W}function b(){let _=r.newAttributes;for(let N=0,H=_.length;N<H;N++)_[N]=0}function g(_){p(_,0)}function p(_,N){let H=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;H[_]=1,W[_]===0&&(i.enableVertexAttribArray(_),W[_]=1),q[_]!==N&&(i.vertexAttribDivisor(_,N),q[_]=N)}function M(){let _=r.newAttributes,N=r.enabledAttributes;for(let H=0,W=N.length;H<W;H++)N[H]!==_[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function R(_,N,H,W,q,re,$){$===!0?i.vertexAttribIPointer(_,N,H,q,re):i.vertexAttribPointer(_,N,H,W,q,re)}function S(_,N,H,W){b();let q=W.attributes,re=H.getAttributes(),$=N.defaultAttributeValues;for(let fe in re){let Y=re[fe];if(Y.location>=0){let we=q[fe];if(we===void 0&&(fe==="instanceMatrix"&&_.instanceMatrix&&(we=_.instanceMatrix),fe==="instanceColor"&&_.instanceColor&&(we=_.instanceColor)),we!==void 0){let be=we.normalized,Ye=we.itemSize,He=e.get(we);if(He===void 0)continue;let ht=He.buffer,ce=He.type,ve=He.bytesPerElement,Ue=ce===i.INT||ce===i.UNSIGNED_INT||we.gpuType===ja;if(we.isInterleavedBufferAttribute){let Ae=we.data,ee=Ae.stride,xe=we.offset;if(Ae.isInstancedInterleavedBuffer){for(let qe=0;qe<Y.locationSize;qe++)p(Y.location+qe,Ae.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let qe=0;qe<Y.locationSize;qe++)g(Y.location+qe);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let qe=0;qe<Y.locationSize;qe++)R(Y.location+qe,Ye/Y.locationSize,ce,be,ee*ve,(xe+Ye/Y.locationSize*qe)*ve,Ue)}else{if(we.isInstancedBufferAttribute){for(let Ae=0;Ae<Y.locationSize;Ae++)p(Y.location+Ae,we.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ae=0;Ae<Y.locationSize;Ae++)g(Y.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Ae=0;Ae<Y.locationSize;Ae++)R(Y.location+Ae,Ye/Y.locationSize,ce,be,Ye*ve,Ye/Y.locationSize*Ae*ve,Ue)}}else if($!==void 0){let be=$[fe];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(Y.location,be);break;case 3:i.vertexAttrib3fv(Y.location,be);break;case 4:i.vertexAttrib4fv(Y.location,be);break;default:i.vertexAttrib1fv(Y.location,be)}}}}M()}function F(){z();for(let _ in n){let N=n[_];for(let H in N){let W=N[H];for(let q in W)u(W[q].object),delete W[q];delete N[H]}delete n[_]}}function L(_){if(n[_.id]===void 0)return;let N=n[_.id];for(let H in N){let W=N[H];for(let q in W)u(W[q].object),delete W[q];delete N[H]}delete n[_.id]}function I(_){for(let N in n){let H=n[N];if(H[_.id]===void 0)continue;let W=H[_.id];for(let q in W)u(W[q].object),delete W[q];delete H[_.id]}}function z(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:g,disableUnusedAttributes:M}}function Ug(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let d=0;d<h;d++)m+=u[d];t.update(m,n,1)}function c(l,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<l.length;d++)o(l[d],u[d],f[d]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let d=0;for(let b=0;b<h;b++)d+=u[b]*f[b];t.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ng(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==vi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let z=I===Or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Oi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==gi&&!z)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=d>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:d,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:S,vertexTextures:F,maxSamples:L}}function Fg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new _t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let d=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||d===null||d.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,R=M*4,S=p.clippingState||null;c.value=S,S=u(d,f,R,m);for(let F=0;F!==R;++F)S[F]=t[F];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,m,d){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=c.value,d!==!0||g===null){let p=m+b*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,S=m;R!==b;++R,S+=4)o.copy(h[R]).applyMatrix4(M,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Og(i){let e=new WeakMap;function t(o,a){return a===Za?o.mapping=Js:a===Ja&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===Ja)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ea(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zr=4,$d=[.125,.215,.35,.446,.526,.582],rr=20,jl=new ss,Zd=new vt,Ql=null,eh=0,th=0,nh=!1,sr=(1+Math.sqrt(5))/2,Br=1/sr,Jd=[new X(-sr,Br,0),new X(sr,Br,0),new X(-Br,0,sr),new X(Br,0,sr),new X(0,sr,-Br),new X(0,sr,Br),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ql=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,eh,th),this._renderer.xr.enabled=nh,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Or,format:vi,colorSpace:ui,depthBuffer:!1},s=Kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(r)),this._blurMaterial=zg(r,e,t)}return s}_compileMaterial(e){let t=new Yt(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,n,s){let a=new An(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Zd),u.toneMapping=ai,u.autoClear=!1;let m=new pi({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),d=new Yt(new Pr,m),b=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,b=!0):(m.color.copy(Zd),b=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let R=this._cubeSize;Lc(s,M*R,p>2?R:0,R,R),u.setRenderTarget(s),b&&u.render(d,a),u.render(e,a)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Lc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,jl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jd[(s-r-1)%Jd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Yt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*rr-1),b=r/d,g=isFinite(r)?1+Math.floor(u*b):rr;g>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rr}`);let p=[],M=0;for(let I=0;I<rr;++I){let z=I/b,T=Math.exp(-z*z/2);p.push(T),I===0?M+=T:I<g&&(M+=2*T)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:R}=this;f.dTheta.value=d,f.mipInt.value=R-n;let S=this._sizeLods[s],F=3*S*(s>R-zr?s-R+zr:0),L=4*(this._cubeSize-S);Lc(t,F,L,3*S,2*S),c.setRenderTarget(t),c.render(h,jl)}};function Bg(i){let e=[],t=[],n=[],s=i,r=i-zr+1+$d.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-zr?c=$d[o-i+zr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,d=6,b=3,g=2,p=1,M=new Float32Array(b*d*m),R=new Float32Array(g*d*m),S=new Float32Array(p*d*m);for(let L=0;L<m;L++){let I=L%3*2/3-1,z=L>2?0:-1,T=[I,z,0,I+2/3,z,0,I+2/3,z+1,0,I,z,0,I+2/3,z+1,0,I,z+1,0];M.set(T,b*d*L),R.set(f,g*d*L);let _=[L,L,L,L,L,L];S.set(_,p*d*L)}let F=new yn;F.setAttribute("position",new sn(M,b)),F.setAttribute("uv",new sn(R,g)),F.setAttribute("faceIndex",new sn(S,p)),e.push(F),s>zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kd(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function zg(i,e,t){let n=new Float32Array(rr),s=new X(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function jd(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Qd(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Za||c===Ja,u=c===Js||c===Ks;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Es(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Es(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let d in f.attributes)e.remove(f.attributes[d]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function l(h){let f=[],m=h.index,d=h.attributes.position,b=0;if(m!==null){let M=m.array;b=m.version;for(let R=0,S=M.length;R<S;R+=3){let F=M[R+0],L=M[R+1],I=M[R+2];f.push(F,L,L,I,I,F)}}else if(d!==void 0){let M=d.array;b=d.version;for(let R=0,S=M.length/3-1;R<S;R+=3){let F=R+0,L=R+1,I=R+2;f.push(F,L,L,I,I,F)}}else return;let g=new(Yl(f)?uo:ho)(f,1);g.version=b;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Wg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function l(f,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,f*o,d),t.update(m,n,d))}function u(f,m,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,d);let g=0;for(let p=0;p<d;p++)g+=m[p];t.update(g,n,1)}function h(f,m,d,b){if(d===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,m[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,b,0,d);let p=0;for(let M=0;M<d;M++)p+=m[M]*b[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Xg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qg(i,e,t){let n=new WeakMap,s=new Wt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],R=0;m===!0&&(R=1),d===!0&&(R=2),b===!0&&(R=3);let S=a.attributes.position.count*R,F=1;S>e.maxTextureSize&&(F=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let L=new Float32Array(S*F*4*h),I=new lo(L,S,F,h);I.type=gi,I.needsUpdate=!0;let z=R*4;for(let _=0;_<h;_++){let N=g[_],H=p[_],W=M[_],q=S*F*4*_;for(let re=0;re<N.count;re++){let $=re*z;m===!0&&(s.fromBufferAttribute(N,re),L[q+$+0]=s.x,L[q+$+1]=s.y,L[q+$+2]=s.z,L[q+$+3]=0),d===!0&&(s.fromBufferAttribute(H,re),L[q+$+4]=s.x,L[q+$+5]=s.y,L[q+$+6]=s.z,L[q+$+7]=0),b===!0&&(s.fromBufferAttribute(W,re),L[q+$+8]=s.x,L[q+$+9]=s.y,L[q+$+10]=s.z,L[q+$+11]=W.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new At(S,F)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<l.length;b++)m+=l[b];let d=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var xu=new ri,eu=new go(1,1),yu=new lo,_u=new wa,bu=new po,tu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function Gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kc(i,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;ru.set(n),i.uniformMatrix2fv(this.addr,!1,ru),bn(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;su.set(n),i.uniformMatrix3fv(this.addr,!1,su),bn(t,n)}}function ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;iu.set(n),i.uniformMatrix4fv(this.addr,!1,iu),bn(t,n)}}function tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eu.compareFunction=Gl,r=eu):r=xu,t.setTexture2D(e||r,s)}function hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_u,s)}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bu,s)}function uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yu,s)}function fv(i){switch(i){case 5126:return $g;case 35664:return Zg;case 35665:return Jg;case 35666:return Kg;case 35674:return jg;case 35675:return Qg;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return ov;case 36295:return av;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return uv}}function pv(i,e){i.uniform1fv(this.addr,e)}function mv(i,e){let t=Gr(e,this.size,2);i.uniform2fv(this.addr,t)}function gv(i,e){let t=Gr(e,this.size,3);i.uniform3fv(this.addr,t)}function vv(i,e){let t=Gr(e,this.size,4);i.uniform4fv(this.addr,t)}function xv(i,e){let t=Gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yv(i,e){let t=Gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _v(i,e){let t=Gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bv(i,e){i.uniform1iv(this.addr,e)}function Mv(i,e){i.uniform2iv(this.addr,e)}function wv(i,e){i.uniform3iv(this.addr,e)}function Sv(i,e){i.uniform4iv(this.addr,e)}function Ev(i,e){i.uniform1uiv(this.addr,e)}function Tv(i,e){i.uniform2uiv(this.addr,e)}function Av(i,e){i.uniform3uiv(this.addr,e)}function Cv(i,e){i.uniform4uiv(this.addr,e)}function Rv(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xu,r[o])}function Iv(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_u,r[o])}function Pv(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bu,r[o])}function Lv(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yu,r[o])}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return vv;case 35674:return xv;case 35675:return yv;case 35676:return _v;case 5124:case 35670:return bv;case 35667:case 35671:return Mv;case 35668:case 35672:return wv;case 35669:case 35673:return Sv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}var sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fv(t.type)}},rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dv(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function ou(i,e){i.seq.push(e),i.map[e.id]=e}function kv(i,e,t){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let r=ih.exec(n),o=ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ou(t,l===void 0?new sh(a,i,e):new rh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new oh(a),ou(t,h)),t=h}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);kv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Uv=37297,Nv=0;function Fv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cu=new _t;function Ov(i){Lt._getMatrix(cu,Lt.workingColorSpace,i);let e=`mat3( ${cu.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fv(i.getShaderSource(e),o)}else return s}function Bv(i,e){let t=Ov(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zv(i,e){let t;switch(e){case Ed:t="Linear";break;case Td:t="Reinhard";break;case Ad:t="Cineon";break;case Nr:t="ACESFilmic";break;case Rd:t="AgX";break;case Id:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new X;function Vv(){Lt.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Gv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function hu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function du(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(Xv,Yv)}var qv=new Map;function Yv(i,e){let t=Et[e];if(t===void 0){let n=qv.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace($v,Zv)}function Zv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Jv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ur?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Kv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Ks:e="ENVMAP_TYPE_CUBE";break;case wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function Qv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pl:e="ENVMAP_BLENDING_MULTIPLY";break;case wd:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function e0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function t0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Jv(t),l=Kv(t),u=jv(t),h=Qv(t),f=e0(t),m=Hv(t),d=Gv(r),b=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(g=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Et.tonemapping_pars_fragment:"",t.toneMapping!==ai?zv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Bv("linearToOutputTexel",t.outputColorSpace),Vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=ah(o),o=hu(o,t),o=du(o,t),a=ah(a),a=hu(a,t),a=du(a,t),o=uu(o),a=uu(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=M+g+o,S=M+p+a,F=au(s,s.VERTEX_SHADER,R),L=au(s,s.FRAGMENT_SHADER,S);s.attachShader(b,F),s.attachShader(b,L),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function I(N){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(b).trim(),W=s.getShaderInfoLog(F).trim(),q=s.getShaderInfoLog(L).trim(),re=!0,$=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,F,L);else{let fe=lu(s,F,"vertex"),Y=lu(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+fe+`
`+Y)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||q==="")&&($=!1);$&&(N.diagnostics={runnable:re,programLog:H,vertexShader:{log:W,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(F),s.deleteShader(L),z=new Vr(s,b),T=Wv(s,b)}let z;this.getUniforms=function(){return z===void 0&&I(this),z};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,Uv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=F,this.fragmentShader=L,this}var n0=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=n0++,this.code=e,this.usedTimes=0}};function i0(i,e,t,n,s,r,o){let a=new Ir,c=new ch,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,_,N,H,W){let q=H.fog,re=W.geometry,$=T.isMeshStandardMaterial?H.environment:null,fe=(T.isMeshStandardMaterial?t:e).get(T.envMap||$),Y=fe&&fe.mapping===wo?fe.image.height:null,we=d[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let be=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ye=be!==void 0?be.length:0,He=0;re.morphAttributes.position!==void 0&&(He=1),re.morphAttributes.normal!==void 0&&(He=2),re.morphAttributes.color!==void 0&&(He=3);let ht,ce,ve,Ue;if(we){let xt=Yn[we];ht=xt.vertexShader,ce=xt.fragmentShader}else ht=T.vertexShader,ce=T.fragmentShader,c.update(T),ve=c.getVertexShaderID(T),Ue=c.getFragmentShaderID(T);let Ae=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),xe=W.isInstancedMesh===!0,qe=W.isBatchedMesh===!0,wt=!!T.map,it=!!T.matcap,St=!!fe,D=!!T.aoMap,Dt=!!T.lightMap,Qe=!!T.bumpMap,tt=!!T.normalMap,Je=!!T.displacementMap,ct=!!T.emissiveMap,Ge=!!T.metalnessMap,P=!!T.roughnessMap,w=T.anisotropy>0,Z=T.clearcoat>0,ue=T.dispersion>0,K=T.iridescence>0,le=T.sheen>0,Ce=T.transmission>0,Te=w&&!!T.anisotropyMap,Re=Z&&!!T.clearcoatMap,gt=Z&&!!T.clearcoatNormalMap,Se=Z&&!!T.clearcoatRoughnessMap,ze=K&&!!T.iridescenceMap,ie=K&&!!T.iridescenceThicknessMap,ye=le&&!!T.sheenColorMap,he=le&&!!T.sheenRoughnessMap,Fe=!!T.specularMap,_e=!!T.specularColorMap,st=!!T.specularIntensityMap,B=Ce&&!!T.transmissionMap,pe=Ce&&!!T.thicknessMap,Q=!!T.gradientMap,de=!!T.alphaMap,Ie=T.alphaTest>0,Pe=!!T.alphaHash,ut=!!T.extensions,Nt=ai;T.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Bt={shaderID:we,shaderType:T.type,shaderName:T.name,vertexShader:ht,fragmentShader:ce,defines:T.defines,customVertexShaderID:ve,customFragmentShaderID:Ue,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:qe,batchingColor:qe&&W._colorsTexture!==null,instancing:xe,instancingColor:xe&&W.instanceColor!==null,instancingMorph:xe&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ui,alphaToCoverage:!!T.alphaToCoverage,map:wt,matcap:it,envMap:St,envMapMode:St&&fe.mapping,envMapCubeUVHeight:Y,aoMap:D,lightMap:Dt,bumpMap:Qe,normalMap:tt,displacementMap:f&&Je,emissiveMap:ct,normalMapObjectSpace:tt&&T.normalMapType===kd,normalMapTangentSpace:tt&&T.normalMapType===Ic,metalnessMap:Ge,roughnessMap:P,anisotropy:w,anisotropyMap:Te,clearcoat:Z,clearcoatMap:Re,clearcoatNormalMap:gt,clearcoatRoughnessMap:Se,dispersion:ue,iridescence:K,iridescenceMap:ze,iridescenceThicknessMap:ie,sheen:le,sheenColorMap:ye,sheenRoughnessMap:he,specularMap:Fe,specularColorMap:_e,specularIntensityMap:st,transmission:Ce,transmissionMap:B,thicknessMap:pe,gradientMap:Q,opaque:T.transparent===!1&&T.blending===zs&&T.alphaToCoverage===!1,alphaMap:de,alphaTest:Ie,alphaHash:Pe,combine:T.combine,mapUv:wt&&b(T.map.channel),aoMapUv:D&&b(T.aoMap.channel),lightMapUv:Dt&&b(T.lightMap.channel),bumpMapUv:Qe&&b(T.bumpMap.channel),normalMapUv:tt&&b(T.normalMap.channel),displacementMapUv:Je&&b(T.displacementMap.channel),emissiveMapUv:ct&&b(T.emissiveMap.channel),metalnessMapUv:Ge&&b(T.metalnessMap.channel),roughnessMapUv:P&&b(T.roughnessMap.channel),anisotropyMapUv:Te&&b(T.anisotropyMap.channel),clearcoatMapUv:Re&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:gt&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:he&&b(T.sheenRoughnessMap.channel),specularMapUv:Fe&&b(T.specularMap.channel),specularColorMapUv:_e&&b(T.specularColorMap.channel),specularIntensityMapUv:st&&b(T.specularIntensityMap.channel),transmissionMapUv:B&&b(T.transmissionMap.channel),thicknessMapUv:pe&&b(T.thicknessMap.channel),alphaMapUv:de&&b(T.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(tt||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!re.attributes.uv&&(wt||de),fog:!!q,useFog:T.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ee,skinning:W.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:Ye,morphTextureStride:He,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:wt&&T.map.isVideoTexture===!0&&Lt.getTransfer(T.map.colorSpace)===Gt,decodeVideoTextureEmissive:ct&&T.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(T.emissiveMap.colorSpace)===Gt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===kn,flipSided:T.side===dn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ut&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&T.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function p(T){let _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(let N in T.defines)_.push(N),_.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(M(_,T),R(_,T),_.push(i.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function M(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function R(T,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let _=d[T.type],N;if(_){let H=Yn[_];N=Do.clone(H.uniforms)}else N=T.uniforms;return N}function F(T,_){let N;for(let H=0,W=u.length;H<W;H++){let q=u[H];if(q.cacheKey===_){N=q,++N.usedTimes;break}}return N===void 0&&(N=new t0(i,_,T,r),u.push(N)),N}function L(T){if(--T.usedTimes===0){let _=u.indexOf(T);u[_]=u[u.length-1],u.pop(),T.destroy()}}function I(T){c.remove(T)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:F,releaseProgram:L,releaseShaderCache:I,programs:u,dispose:z}}function s0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,m,d,b,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:d,renderOrder:h.renderOrder,z:b,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=d,p.renderOrder=h.renderOrder,p.z=b,p.group=g),e++,p}function a(h,f,m,d,b,g){let p=o(h,f,m,d,b,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(h,f,m,d,b,g){let p=o(h,f,m,d,b,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||r0),n.length>1&&n.sort(f||pu),s.length>1&&s.sort(f||pu)}function u(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function o0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new mu,i.set(n,[o])):s>=r.length?(o=new mu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function a0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new vt};break;case"SpotLight":t={position:new X,direction:new X,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function c0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var l0=0;function h0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d0(i){let e=new a0,t=c0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new It,o=new It;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,d=0,b=0,g=0,p=0,M=0,R=0,S=0,F=0,L=0,I=0;l.sort(h0);for(let T=0,_=l.length;T<_;T++){let N=l[T],H=N.color,W=N.intensity,q=N.distance,re=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=H.r*W,h+=H.g*W,f+=H.b*W;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],W);I++}else if(N.isDirectionalLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let fe=N.shadow,Y=t.get(N);Y.shadowIntensity=fe.intensity,Y.shadowBias=fe.bias,Y.shadowNormalBias=fe.normalBias,Y.shadowRadius=fe.radius,Y.shadowMapSize=fe.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=N.shadow.matrix,M++}n.directional[m]=$,m++}else if(N.isSpotLight){let $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(H).multiplyScalar(W),$.distance=q,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[b]=$;let fe=N.shadow;if(N.map&&(n.spotLightMap[F]=N.map,F++,fe.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[b]=fe.matrix,N.castShadow){let Y=t.get(N);Y.shadowIntensity=fe.intensity,Y.shadowBias=fe.bias,Y.shadowNormalBias=fe.normalBias,Y.shadowRadius=fe.radius,Y.shadowMapSize=fe.mapSize,n.spotShadow[b]=Y,n.spotShadowMap[b]=re,S++}b++}else if(N.isRectAreaLight){let $=e.get(N);$.color.copy(H).multiplyScalar(W),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=$,g++}else if(N.isPointLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let fe=N.shadow,Y=t.get(N);Y.shadowIntensity=fe.intensity,Y.shadowBias=fe.bias,Y.shadowNormalBias=fe.normalBias,Y.shadowRadius=fe.radius,Y.shadowMapSize=fe.mapSize,Y.shadowCameraNear=fe.camera.near,Y.shadowCameraFar=fe.camera.far,n.pointShadow[d]=Y,n.pointShadowMap[d]=re,n.pointShadowMatrix[d]=N.shadow.matrix,R++}n.point[d]=$,d++}else if(N.isHemisphereLight){let $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(W),$.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[p]=$,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==m||z.pointLength!==d||z.spotLength!==b||z.rectAreaLength!==g||z.hemiLength!==p||z.numDirectionalShadows!==M||z.numPointShadows!==R||z.numSpotShadows!==S||z.numSpotMaps!==F||z.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=b,n.rectArea.length=g,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=S+F-L,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,z.directionalLength=m,z.pointLength=d,z.spotLength=b,z.rectAreaLength=g,z.hemiLength=p,z.numDirectionalShadows=M,z.numPointShadows=R,z.numSpotShadows=S,z.numSpotMaps=F,z.numLightProbes=I,n.version=l0++)}function c(l,u){let h=0,f=0,m=0,d=0,b=0,g=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let R=l[p];if(R.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),h++}else if(R.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(R.isRectAreaLight){let S=n.rectArea[d];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(R.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(R.width*.5,0,0),S.halfHeight.set(0,R.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),d++}else if(R.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(R.matrixWorld),S.position.applyMatrix4(g),f++}else if(R.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(R.matrixWorld),S.direction.transformDirection(g),b++}}}return{setup:a,setupView:c,state:n}}function gu(i){let e=new d0(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function u0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gu(i),e.set(s,[a])):r>=o.length?(a=new gu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var f0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function m0(i,e,t){let n=new Lr,s=new At,r=new At,o=new Wt,a=new kr({depthPacking:Dd}),c=new Ia,l={},u=t.maxTextureSize,h={[si]:dn,[dn]:si,[kn]:kn},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:f0,fragmentShader:p0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let d=new yn;d.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Yt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let p=this.type;this.render=function(L,I,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let T=i.getRenderTarget(),_=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(rs),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let W=p!==Fi&&this.type===Fi,q=p===Fi&&this.type!==Fi;for(let re=0,$=L.length;re<$;re++){let fe=L[re],Y=fe.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let we=Y.getFrameExtents();if(s.multiply(we),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/we.x),s.x=r.x*we.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/we.y),s.y=r.y*we.y,Y.mapSize.y=r.y)),Y.map===null||W===!0||q===!0){let Ye=this.type!==Fi?{minFilter:di,magFilter:di}:{};Y.map!==null&&Y.map.dispose(),Y.map=new fi(s.x,s.y,Ye),Y.map.texture.name=fe.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let be=Y.getViewportCount();for(let Ye=0;Ye<be;Ye++){let He=Y.getViewport(Ye);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),H.viewport(o),Y.updateMatrices(fe,Ye),n=Y.getFrustum(),S(I,z,Y.camera,fe,this.type)}Y.isPointLightShadow!==!0&&this.type===Fi&&M(Y,z),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,_,N)};function M(L,I){let z=e.update(b);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(I,null,z,f,b,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(I,null,z,m,b,null)}function R(L,I,z,T){let _=null,N=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(N!==void 0)_=N;else if(_=z.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let H=_.uuid,W=I.uuid,q=l[H];q===void 0&&(q={},l[H]=q);let re=q[W];re===void 0&&(re=_.clone(),q[W]=re,I.addEventListener("dispose",F)),_=re}if(_.visible=I.visible,_.wireframe=I.wireframe,T===Fi?_.side=I.shadowSide!==null?I.shadowSide:I.side:_.side=I.shadowSide!==null?I.shadowSide:h[I.side],_.alphaMap=I.alphaMap,_.alphaTest=I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,z.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let H=i.properties.get(_);H.light=z}return _}function S(L,I,z,T,_){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===Fi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);let W=e.update(L),q=L.material;if(Array.isArray(q)){let re=W.groups;for(let $=0,fe=re.length;$<fe;$++){let Y=re[$],we=q[Y.materialIndex];if(we&&we.visible){let be=R(L,we,T,_);L.onBeforeShadow(i,L,I,z,W,be,Y),i.renderBufferDirect(z,null,W,be,L,Y),L.onAfterShadow(i,L,I,z,W,be,Y)}}}else if(q.visible){let re=R(L,q,T,_);L.onBeforeShadow(i,L,I,z,W,re,null),i.renderBufferDirect(z,null,W,re,L,null),L.onAfterShadow(i,L,I,z,W,re,null)}}let H=L.children;for(let W=0,q=H.length;W<q;W++)S(H[W],I,z,T,_)}function F(L){L.target.removeEventListener("dispose",F);for(let z in l){let T=l[z],_=L.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}var g0={[Ha]:Ga,[Wa]:Ya,[Xa]:$a,[Vs]:qa,[Ga]:Ha,[Ya]:Wa,[$a]:Xa,[qa]:Vs};function v0(i,e){function t(){let B=!1,pe=new Wt,Q=null,de=new Wt(0,0,0,0);return{setMask:function(Ie){Q!==Ie&&!B&&(i.colorMask(Ie,Ie,Ie,Ie),Q=Ie)},setLocked:function(Ie){B=Ie},setClear:function(Ie,Pe,ut,Nt,Bt){Bt===!0&&(Ie*=Nt,Pe*=Nt,ut*=Nt),pe.set(Ie,Pe,ut,Nt),de.equals(pe)===!1&&(i.clearColor(Ie,Pe,ut,Nt),de.copy(pe))},reset:function(){B=!1,Q=null,de.set(-1,0,0,0)}}}function n(){let B=!1,pe=!1,Q=null,de=null,Ie=null;return{setReversed:function(Pe){if(pe!==Pe){let ut=e.get("EXT_clip_control");pe?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);let Nt=Ie;Ie=null,this.setClear(Nt)}pe=Pe},getReversed:function(){return pe},setTest:function(Pe){Pe?Ae(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Pe){Q!==Pe&&!B&&(i.depthMask(Pe),Q=Pe)},setFunc:function(Pe){if(pe&&(Pe=g0[Pe]),de!==Pe){switch(Pe){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Pe}},setLocked:function(Pe){B=Pe},setClear:function(Pe){Ie!==Pe&&(pe&&(Pe=1-Pe),i.clearDepth(Pe),Ie=Pe)},reset:function(){B=!1,Q=null,de=null,Ie=null,pe=!1}}}function s(){let B=!1,pe=null,Q=null,de=null,Ie=null,Pe=null,ut=null,Nt=null,Bt=null;return{setTest:function(xt){B||(xt?Ae(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(xt){pe!==xt&&!B&&(i.stencilMask(xt),pe=xt)},setFunc:function(xt,un,fn){(Q!==xt||de!==un||Ie!==fn)&&(i.stencilFunc(xt,un,fn),Q=xt,de=un,Ie=fn)},setOp:function(xt,un,fn){(Pe!==xt||ut!==un||Nt!==fn)&&(i.stencilOp(xt,un,fn),Pe=xt,ut=un,Nt=fn)},setLocked:function(xt){B=xt},setClear:function(xt){Bt!==xt&&(i.clearStencil(xt),Bt=xt)},reset:function(){B=!1,pe=null,Q=null,de=null,Ie=null,Pe=null,ut=null,Nt=null,Bt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,m=[],d=null,b=!1,g=null,p=null,M=null,R=null,S=null,F=null,L=null,I=new vt(0,0,0),z=0,T=!1,_=null,N=null,H=null,W=null,q=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,fe=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=fe>=1):Y.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=fe>=2);let we=null,be={},Ye=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),ht=new Wt().fromArray(Ye),ce=new Wt().fromArray(He);function ve(B,pe,Q,de){let Ie=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(B,Pe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<Q;ut++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(pe+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Pe}let Ue={};Ue[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(i.DEPTH_TEST),o.setFunc(Vs),Qe(!1),tt(Tl),Ae(i.CULL_FACE),D(rs);function Ae(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function ee(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function xe(B,pe){return h[B]!==pe?(i.bindFramebuffer(B,pe),h[B]=pe,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function qe(B,pe){let Q=m,de=!1;if(B){Q=f.get(pe),Q===void 0&&(Q=[],f.set(pe,Q));let Ie=B.textures;if(Q.length!==Ie.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,ut=Ie.length;Pe<ut;Pe++)Q[Pe]=i.COLOR_ATTACHMENT0+Pe;Q.length=Ie.length,de=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,de=!0);de&&i.drawBuffers(Q)}function wt(B){return d!==B?(i.useProgram(B),d=B,!0):!1}let it={[gs]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};it[cd]=i.MIN,it[ld]=i.MAX;let St={[hd]:i.ZERO,[dd]:i.ONE,[ud]:i.SRC_COLOR,[ma]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[bd]:i.CONSTANT_ALPHA,[Md]:i.ONE_MINUS_CONSTANT_ALPHA};function D(B,pe,Q,de,Ie,Pe,ut,Nt,Bt,xt){if(B===rs){b===!0&&(ee(i.BLEND),b=!1);return}if(b===!1&&(Ae(i.BLEND),b=!0),B!==rd){if(B!==g||xt!==T){if((p!==gs||S!==gs)&&(i.blendEquation(i.FUNC_ADD),p=gs,S=gs),xt)switch(B){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,R=null,F=null,L=null,I.set(0,0,0),z=0,g=B,T=xt}return}Ie=Ie||pe,Pe=Pe||Q,ut=ut||de,(pe!==p||Ie!==S)&&(i.blendEquationSeparate(it[pe],it[Ie]),p=pe,S=Ie),(Q!==M||de!==R||Pe!==F||ut!==L)&&(i.blendFuncSeparate(St[Q],St[de],St[Pe],St[ut]),M=Q,R=de,F=Pe,L=ut),(Nt.equals(I)===!1||Bt!==z)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Bt),I.copy(Nt),z=Bt),g=B,T=!1}function Dt(B,pe){B.side===kn?ee(i.CULL_FACE):Ae(i.CULL_FACE);let Q=B.side===dn;pe&&(Q=!Q),Qe(Q),B.blending===zs&&B.transparent===!1?D(rs):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let de=B.stencilWrite;a.setTest(de),de&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ct(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function tt(B){B!==id?(Ae(i.CULL_FACE),B!==N&&(B===Tl?i.cullFace(i.BACK):B===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),N=B}function Je(B){B!==H&&($&&i.lineWidth(B),H=B)}function ct(B,pe,Q){B?(Ae(i.POLYGON_OFFSET_FILL),(W!==pe||q!==Q)&&(i.polygonOffset(pe,Q),W=pe,q=Q)):ee(i.POLYGON_OFFSET_FILL)}function Ge(B){B?Ae(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+re-1),we!==B&&(i.activeTexture(B),we=B)}function w(B,pe,Q){Q===void 0&&(we===null?Q=i.TEXTURE0+re-1:Q=we);let de=be[Q];de===void 0&&(de={type:void 0,texture:void 0},be[Q]=de),(de.type!==B||de.texture!==pe)&&(we!==Q&&(i.activeTexture(Q),we=Q),i.bindTexture(B,pe||Ue[B]),de.type=B,de.texture=pe)}function Z(){let B=be[we];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ue(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(B){ht.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ht.copy(B))}function he(B){ce.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ce.copy(B))}function Fe(B,pe){let Q=l.get(pe);Q===void 0&&(Q=new WeakMap,l.set(pe,Q));let de=Q.get(B);de===void 0&&(de=i.getUniformBlockIndex(pe,B.name),Q.set(B,de))}function _e(B,pe){let de=l.get(pe).get(B);c.get(pe)!==de&&(i.uniformBlockBinding(pe,de,B.__bindingPointIndex),c.set(pe,de))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},we=null,be={},h={},f=new WeakMap,m=[],d=null,b=!1,g=null,p=null,M=null,R=null,S=null,F=null,L=null,I=new vt(0,0,0),z=0,T=!1,_=null,N=null,H=null,W=null,q=null,ht.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:ee,bindFramebuffer:xe,drawBuffers:qe,useProgram:wt,setBlending:D,setMaterial:Dt,setFlipSided:Qe,setCullFace:tt,setLineWidth:Je,setPolygonOffset:ct,setScissorTest:Ge,activeTexture:P,bindTexture:w,unbindTexture:Z,compressedTexImage2D:ue,compressedTexImage3D:K,texImage2D:ze,texImage3D:ie,updateUBOMapping:Fe,uniformBlockBinding:_e,texStorage2D:gt,texStorage3D:Se,texSubImage2D:le,texSubImage3D:Ce,compressedTexSubImage2D:Te,compressedTexSubImage3D:Re,scissor:ye,viewport:he,reset:st}}function x0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,w){return m?new OffscreenCanvas(P,w):ao("canvas")}function b(P,w,Z){let ue=1,K=Ge(P);if((K.width>Z||K.height>Z)&&(ue=Z/Math.max(K.width,K.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let le=Math.floor(ue*K.width),Ce=Math.floor(ue*K.height);h===void 0&&(h=d(le,Ce));let Te=w?d(le,Ce):h;return Te.width=le,Te.height=Ce,Te.getContext("2d").drawImage(P,0,0,le,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+Ce+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(P,w,Z,ue,K=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le=w;if(w===i.RED&&(Z===i.FLOAT&&(le=i.R32F),Z===i.HALF_FLOAT&&(le=i.R16F),Z===i.UNSIGNED_BYTE&&(le=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.R8UI),Z===i.UNSIGNED_SHORT&&(le=i.R16UI),Z===i.UNSIGNED_INT&&(le=i.R32UI),Z===i.BYTE&&(le=i.R8I),Z===i.SHORT&&(le=i.R16I),Z===i.INT&&(le=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(le=i.RG32F),Z===i.HALF_FLOAT&&(le=i.RG16F),Z===i.UNSIGNED_BYTE&&(le=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RG8UI),Z===i.UNSIGNED_SHORT&&(le=i.RG16UI),Z===i.UNSIGNED_INT&&(le=i.RG32UI),Z===i.BYTE&&(le=i.RG8I),Z===i.SHORT&&(le=i.RG16I),Z===i.INT&&(le=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGB16UI),Z===i.UNSIGNED_INT&&(le=i.RGB32UI),Z===i.BYTE&&(le=i.RGB8I),Z===i.SHORT&&(le=i.RGB16I),Z===i.INT&&(le=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),Z===i.UNSIGNED_INT&&(le=i.RGBA32UI),Z===i.BYTE&&(le=i.RGBA8I),Z===i.SHORT&&(le=i.RGBA16I),Z===i.INT&&(le=i.RGBA32I)),w===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),w===i.RGBA){let Ce=K?ro:Lt.getTransfer(ue);Z===i.FLOAT&&(le=i.RGBA32F),Z===i.HALF_FLOAT&&(le=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(le=Ce===Gt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function S(P,w){let Z;return P?w===null||w===Ss||w===js?Z=i.DEPTH24_STENCIL8:w===gi?Z=i.DEPTH32F_STENCIL8:w===Fr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ss||w===js?Z=i.DEPTH_COMPONENT24:w===gi?Z=i.DEPTH_COMPONENT32F:w===Fr&&(Z=i.DEPTH_COMPONENT16),Z}function F(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==di&&P.minFilter!==Ai?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function L(P){let w=P.target;w.removeEventListener("dispose",L),z(w),w.isVideoTexture&&u.delete(w)}function I(P){let w=P.target;w.removeEventListener("dispose",I),_(w)}function z(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Z=P.source,ue=f.get(Z);if(ue){let K=ue[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&T(P),Object.keys(ue).length===0&&f.delete(Z)}n.remove(P)}function T(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Z=P.source,ue=f.get(Z);delete ue[w.__cacheKey],o.memory.textures--}function _(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let K=0;K<w.__webglFramebuffer[ue].length;K++)i.deleteFramebuffer(w.__webglFramebuffer[ue][K]);else i.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[ue]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=P.textures;for(let ue=0,K=Z.length;ue<K;ue++){let le=n.get(Z[ue]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(Z[ue])}n.remove(P)}let N=0;function H(){N=0}function W(){let P=N;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function q(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function re(P,w){let Z=n.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let ue=P.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(Z,P,w);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function $(P,w){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ce(Z,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function fe(P,w){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ce(Z,P,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function Y(P,w){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ve(Z,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let we={[va]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},be={[di]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[Ai]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Ye={[Ud]:i.NEVER,[Vd]:i.ALWAYS,[Nd]:i.LESS,[Gl]:i.LEQUAL,[Fd]:i.EQUAL,[zd]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function He(P,w){if(w.type===gi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ai||w.magFilter===Ka||w.magFilter===So||w.magFilter===ws||w.minFilter===Ai||w.minFilter===Ka||w.minFilter===So||w.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,we[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,we[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,we[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,be[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,be[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===di||w.minFilter!==So&&w.minFilter!==ws||w.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(P,w){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L));let ue=w.source,K=f.get(ue);K===void 0&&(K={},f.set(ue,K));let le=q(w);if(le!==P.__cacheKey){K[le]===void 0&&(K[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),K[le].usedTimes++;let Ce=K[P.__cacheKey];Ce!==void 0&&(K[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&T(w)),P.__cacheKey=le,P.__webglTexture=K[le].texture}return Z}function ce(P,w,Z){let ue=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=i.TEXTURE_3D);let K=ht(P,w),le=w.source;t.bindTexture(ue,P.__webglTexture,i.TEXTURE0+Z);let Ce=n.get(le);if(le.version!==Ce.__version||K===!0){t.activeTexture(i.TEXTURE0+Z);let Te=Lt.getPrimaries(Lt.workingColorSpace),Re=w.colorSpace===os?null:Lt.getPrimaries(w.colorSpace),gt=w.colorSpace===os||Te===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Se=b(w.image,!1,s.maxTextureSize);Se=ct(w,Se);let ze=r.convert(w.format,w.colorSpace),ie=r.convert(w.type),ye=R(w.internalFormat,ze,ie,w.colorSpace,w.isVideoTexture);He(ue,w);let he,Fe=w.mipmaps,_e=w.isVideoTexture!==!0,st=Ce.__version===void 0||K===!0,B=le.dataReady,pe=F(w,Se);if(w.isDepthTexture)ye=S(w.format===Hs,w.type),st&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ye,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,ye,Se.width,Se.height,0,ze,ie,null));else if(w.isDataTexture)if(Fe.length>0){_e&&st&&t.texStorage2D(i.TEXTURE_2D,pe,ye,Fe[0].width,Fe[0].height);for(let Q=0,de=Fe.length;Q<de;Q++)he=Fe[Q],_e?B&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,he.width,he.height,ze,ie,he.data):t.texImage2D(i.TEXTURE_2D,Q,ye,he.width,he.height,0,ze,ie,he.data);w.generateMipmaps=!1}else _e?(st&&t.texStorage2D(i.TEXTURE_2D,pe,ye,Se.width,Se.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se.width,Se.height,ze,ie,Se.data)):t.texImage2D(i.TEXTURE_2D,0,ye,Se.width,Se.height,0,ze,ie,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ye,Fe[0].width,Fe[0].height,Se.depth);for(let Q=0,de=Fe.length;Q<de;Q++)if(he=Fe[Q],w.format!==vi)if(ze!==null)if(_e){if(B)if(w.layerUpdates.size>0){let Ie=Kl(he.width,he.height,w.format,w.type);for(let Pe of w.layerUpdates){let ut=he.data.subarray(Pe*Ie/he.data.BYTES_PER_ELEMENT,(Pe+1)*Ie/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Pe,he.width,he.height,1,ze,ut)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,he.width,he.height,Se.depth,ze,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ye,he.width,he.height,Se.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,he.width,he.height,Se.depth,ze,ie,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,ye,he.width,he.height,Se.depth,0,ze,ie,he.data)}else{_e&&st&&t.texStorage2D(i.TEXTURE_2D,pe,ye,Fe[0].width,Fe[0].height);for(let Q=0,de=Fe.length;Q<de;Q++)he=Fe[Q],w.format!==vi?ze!==null?_e?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,he.width,he.height,ze,he.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,ye,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?B&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,he.width,he.height,ze,ie,he.data):t.texImage2D(i.TEXTURE_2D,Q,ye,he.width,he.height,0,ze,ie,he.data)}else if(w.isDataArrayTexture)if(_e){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ye,Se.width,Se.height,Se.depth),B)if(w.layerUpdates.size>0){let Q=Kl(Se.width,Se.height,w.format,w.type);for(let de of w.layerUpdates){let Ie=Se.data.subarray(de*Q/Se.data.BYTES_PER_ELEMENT,(de+1)*Q/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,Se.width,Se.height,1,ze,ie,Ie)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,ze,ie,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Se.width,Se.height,Se.depth,0,ze,ie,Se.data);else if(w.isData3DTexture)_e?(st&&t.texStorage3D(i.TEXTURE_3D,pe,ye,Se.width,Se.height,Se.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,ze,ie,Se.data)):t.texImage3D(i.TEXTURE_3D,0,ye,Se.width,Se.height,Se.depth,0,ze,ie,Se.data);else if(w.isFramebufferTexture){if(st)if(_e)t.texStorage2D(i.TEXTURE_2D,pe,ye,Se.width,Se.height);else{let Q=Se.width,de=Se.height;for(let Ie=0;Ie<pe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,ye,Q,de,0,ze,ie,null),Q>>=1,de>>=1}}else if(Fe.length>0){if(_e&&st){let Q=Ge(Fe[0]);t.texStorage2D(i.TEXTURE_2D,pe,ye,Q.width,Q.height)}for(let Q=0,de=Fe.length;Q<de;Q++)he=Fe[Q],_e?B&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ze,ie,he):t.texImage2D(i.TEXTURE_2D,Q,ye,ze,ie,he);w.generateMipmaps=!1}else if(_e){if(st){let Q=Ge(Se);t.texStorage2D(i.TEXTURE_2D,pe,ye,Q.width,Q.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,ie,Se)}else t.texImage2D(i.TEXTURE_2D,0,ye,ze,ie,Se);g(w)&&p(ue),Ce.__version=le.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ve(P,w,Z){if(w.image.length!==6)return;let ue=ht(P,w),K=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let le=n.get(K);if(K.version!==le.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);let Ce=Lt.getPrimaries(Lt.workingColorSpace),Te=w.colorSpace===os?null:Lt.getPrimaries(w.colorSpace),Re=w.colorSpace===os||Ce===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,ze=[];for(let de=0;de<6;de++)!gt&&!Se?ze[de]=b(w.image[de],!0,s.maxCubemapSize):ze[de]=Se?w.image[de].image:w.image[de],ze[de]=ct(w,ze[de]);let ie=ze[0],ye=r.convert(w.format,w.colorSpace),he=r.convert(w.type),Fe=R(w.internalFormat,ye,he,w.colorSpace),_e=w.isVideoTexture!==!0,st=le.__version===void 0||ue===!0,B=K.dataReady,pe=F(w,ie);He(i.TEXTURE_CUBE_MAP,w);let Q;if(gt){_e&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Fe,ie.width,ie.height);for(let de=0;de<6;de++){Q=ze[de].mipmaps;for(let Ie=0;Ie<Q.length;Ie++){let Pe=Q[Ie];w.format!==vi?ye!==null?_e?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,Pe.width,Pe.height,ye,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,Fe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,Pe.width,Pe.height,ye,he,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,Fe,Pe.width,Pe.height,0,ye,he,Pe.data)}}}else{if(Q=w.mipmaps,_e&&st){Q.length>0&&pe++;let de=Ge(ze[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Fe,de.width,de.height)}for(let de=0;de<6;de++)if(Se){_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ze[de].width,ze[de].height,ye,he,ze[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Fe,ze[de].width,ze[de].height,0,ye,he,ze[de].data);for(let Ie=0;Ie<Q.length;Ie++){let ut=Q[Ie].image[de].image;_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,ut.width,ut.height,ye,he,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,Fe,ut.width,ut.height,0,ye,he,ut.data)}}else{_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ye,he,ze[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Fe,ye,he,ze[de]);for(let Ie=0;Ie<Q.length;Ie++){let Pe=Q[Ie];_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,ye,he,Pe.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,Fe,ye,he,Pe.image[de])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),le.__version=K.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ue(P,w,Z,ue,K,le){let Ce=r.convert(Z.format,Z.colorSpace),Te=r.convert(Z.type),Re=R(Z.internalFormat,Ce,Te,Z.colorSpace),gt=n.get(w),Se=n.get(Z);if(Se.__renderTarget=w,!gt.__hasExternalTextures){let ze=Math.max(1,w.width>>le),ie=Math.max(1,w.height>>le);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,le,Re,ze,ie,w.depth,0,Ce,Te,null):t.texImage2D(K,le,Re,ze,ie,0,Ce,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,K,Se.__webglTexture,0,Qe(w)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,K,Se.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(P,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ue=w.depthTexture,K=ue&&ue.isDepthTexture?ue.type:null,le=S(w.stencilBuffer,K),Ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=Qe(w);tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,le,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,le,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,P)}else{let ue=w.textures;for(let K=0;K<ue.length;K++){let le=ue[K],Ce=r.convert(le.format,le.colorSpace),Te=r.convert(le.type),Re=R(le.internalFormat,Ce,Te,le.colorSpace),gt=Qe(w);Z&&tt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Re,w.width,w.height):tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=n.get(w.depthTexture);ue.__renderTarget=w,(!ue.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),re(w.depthTexture,0);let K=ue.__webglTexture,le=Qe(w);if(w.depthTexture.format===Bs)tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(w.depthTexture.format===Hs)tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function xe(P){let w=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){let K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",K)};ue.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=ue}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ee(w.__webglFramebuffer,P)}else if(Z){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=i.createRenderbuffer(),Ae(w.__webglDepthbuffer[ue],P,!1);else{let K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ae(w.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(P,w,Z){let ue=n.get(P);w!==void 0&&Ue(ue.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&xe(P)}function wt(P){let w=P.texture,Z=n.get(P),ue=n.get(w);P.addEventListener("dispose",I);let K=P.textures,le=P.isWebGLCubeRenderTarget===!0,Ce=K.length>1;if(Ce||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=w.version,o.memory.textures++),le){Z.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Te]=[];for(let Re=0;Re<w.mipmaps.length;Re++)Z.__webglFramebuffer[Te][Re]=i.createFramebuffer()}else Z.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Te=0;Te<w.mipmaps.length;Te++)Z.__webglFramebuffer[Te]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let Te=0,Re=K.length;Te<Re;Te++){let gt=n.get(K[Te]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&tt(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Te=0;Te<K.length;Te++){let Re=K[Te];Z.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Te]);let gt=r.convert(Re.format,Re.colorSpace),Se=r.convert(Re.type),ze=R(Re.internalFormat,gt,Se,Re.colorSpace,P.isXRRenderTarget===!0),ie=Qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ze,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),He(i.TEXTURE_CUBE_MAP,w);for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)Ue(Z.__webglFramebuffer[Te][Re],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Re);else Ue(Z.__webglFramebuffer[Te],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Te=0,Re=K.length;Te<Re;Te++){let gt=K[Te],Se=n.get(gt);t.bindTexture(i.TEXTURE_2D,Se.__webglTexture),He(i.TEXTURE_2D,gt),Ue(Z.__webglFramebuffer,P,gt,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),g(gt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ue.__webglTexture),He(Te,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)Ue(Z.__webglFramebuffer[Re],P,w,i.COLOR_ATTACHMENT0,Te,Re);else Ue(Z.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Te,0);g(w)&&p(Te),t.unbindTexture()}P.depthBuffer&&xe(P)}function it(P){let w=P.textures;for(let Z=0,ue=w.length;Z<ue;Z++){let K=w[Z];if(g(K)){let le=M(P),Ce=n.get(K).__webglTexture;t.bindTexture(le,Ce),p(le),t.unbindTexture()}}}let St=[],D=[];function Dt(P){if(P.samples>0){if(tt(P)===!1){let w=P.textures,Z=P.width,ue=P.height,K=i.COLOR_BUFFER_BIT,le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(P),Te=w.length>1;if(Te)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let gt=n.get(w[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,K,i.NEAREST),c===!0&&(St.length=0,D.length=0,St.push(i.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.resolveDepthBuffer===!1&&(St.push(le),D.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let gt=n.get(w[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,gt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Qe(P){return Math.min(s.maxSamples,P.samples)}function tt(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ct(P,w){let Z=P.colorSpace,ue=P.format,K=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==ui&&Z!==os&&(Lt.getTransfer(Z)===Gt?(ue!==vi||K!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function Ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=re,this.setTexture2DArray=$,this.setTexture3D=fe,this.setTextureCube=Y,this.rebindTextures=qe,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=tt}function y0(i,e){function t(n,s=os){let r,o=Lt.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.BYTE;if(n===kl)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Or)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Fl)return i.RGB;if(n===vi)return i.RGBA;if(n===Ol)return i.LUMINANCE;if(n===Bl)return i.LUMINANCE_ALPHA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Vl)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===Eo||n===To||n===Ao||n===Co)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===lc||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===lc)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===uc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===bc||n===Mc||n===wc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Ec||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Ac||n===Cc||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _0={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,d=.005;l.inputState.pinching&&f>m+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new ri,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oi({vertexShader:b0,fragmentShader:M0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends is{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,d=null,b=new hh,g=t.getContextAttributes(),p=null,M=null,R=[],S=[],F=new At,L=null,I=new An;I.viewport=new Wt;let z=new An;z.viewport=new Wt;let T=[I,z],_=new za,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ve=R[ce];return ve===void 0&&(ve=new Uo,R[ce]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ce){let ve=R[ce];return ve===void 0&&(ve=new Uo,R[ce]=ve),ve.getGripSpace()},this.getHand=function(ce){let ve=R[ce];return ve===void 0&&(ve=new Uo,R[ce]=ve),ve.getHandSpace()};function W(ce){let ve=S.indexOf(ce.inputSource);if(ve===-1)return;let Ue=R[ve];Ue!==void 0&&(Ue.update(ce.inputSource,ce.frame,l||o),Ue.dispatchEvent({type:ce.type,data:ce.inputSource}))}function q(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",re);for(let ce=0;ce<R.length;ce++){let ve=S[ce];ve!==null&&(S[ce]=null,R[ce].disconnect(ve))}N=null,H=null,b.reset(),e.setRenderTarget(p),m=null,f=null,h=null,s=null,M=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ce){l=ce},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",q),s.addEventListener("inputsourceschange",re),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){let ve={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new fi(m.framebufferWidth,m.framebufferHeight,{format:vi,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ve=null,Ue=null,Ae=null;g.depth&&(Ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=g.stencil?Hs:Bs,Ue=g.stencil?js:Ss);let ee={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new fi(f.textureWidth,f.textureHeight,{format:vi,type:Oi,depthTexture:new go(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function re(ce){for(let ve=0;ve<ce.removed.length;ve++){let Ue=ce.removed[ve],Ae=S.indexOf(Ue);Ae>=0&&(S[Ae]=null,R[Ae].disconnect(Ue))}for(let ve=0;ve<ce.added.length;ve++){let Ue=ce.added[ve],Ae=S.indexOf(Ue);if(Ae===-1){for(let xe=0;xe<R.length;xe++)if(xe>=S.length){S.push(Ue),Ae=xe;break}else if(S[xe]===null){S[xe]=Ue,Ae=xe;break}if(Ae===-1)break}let ee=R[Ae];ee&&ee.connect(Ue)}}let $=new X,fe=new X;function Y(ce,ve,Ue){$.setFromMatrixPosition(ve.matrixWorld),fe.setFromMatrixPosition(Ue.matrixWorld);let Ae=$.distanceTo(fe),ee=ve.projectionMatrix.elements,xe=Ue.projectionMatrix.elements,qe=ee[14]/(ee[10]-1),wt=ee[14]/(ee[10]+1),it=(ee[9]+1)/ee[5],St=(ee[9]-1)/ee[5],D=(ee[8]-1)/ee[0],Dt=(xe[8]+1)/xe[0],Qe=qe*D,tt=qe*Dt,Je=Ae/(-D+Dt),ct=Je*-D;if(ve.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(ct),ce.translateZ(Je),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),ee[10]===-1)ce.projectionMatrix.copy(ve.projectionMatrix),ce.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let Ge=qe+Je,P=wt+Je,w=Qe-ct,Z=tt+(Ae-ct),ue=it*wt/P*Ge,K=St*wt/P*Ge;ce.projectionMatrix.makePerspective(w,Z,ue,K,Ge,P),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function we(ce,ve){ve===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ve.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let ve=ce.near,Ue=ce.far;b.texture!==null&&(b.depthNear>0&&(ve=b.depthNear),b.depthFar>0&&(Ue=b.depthFar)),_.near=z.near=I.near=ve,_.far=z.far=I.far=Ue,(N!==_.near||H!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),N=_.near,H=_.far),I.layers.mask=ce.layers.mask|2,z.layers.mask=ce.layers.mask|4,_.layers.mask=I.layers.mask|z.layers.mask;let Ae=ce.parent,ee=_.cameras;we(_,Ae);for(let xe=0;xe<ee.length;xe++)we(ee[xe],Ae);ee.length===2?Y(_,I,z):_.projectionMatrix.copy(I.projectionMatrix),be(ce,_,Ae)};function be(ce,ve,Ue){Ue===null?ce.matrix.copy(ve.matrixWorld):(ce.matrix.copy(Ue.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(ve.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(ve.projectionMatrix),ce.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Cr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(ce){c=ce,f!==null&&(f.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let Ye=null;function He(ce,ve){if(u=ve.getViewerPose(l||o),d=ve,u!==null){let Ue=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let Ae=!1;Ue.length!==_.cameras.length&&(_.cameras.length=0,Ae=!0);for(let xe=0;xe<Ue.length;xe++){let qe=Ue[xe],wt=null;if(m!==null)wt=m.getViewport(qe);else{let St=h.getViewSubImage(f,qe);wt=St.viewport,xe===0&&(e.setRenderTargetTextures(M,St.colorTexture,f.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(M))}let it=T[xe];it===void 0&&(it=new An,it.layers.enable(xe),it.viewport=new Wt,T[xe]=it),it.matrix.fromArray(qe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(qe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(wt.x,wt.y,wt.width,wt.height),xe===0&&(_.matrix.copy(it.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ae===!0&&_.cameras.push(it)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")){let xe=h.getDepthInformation(Ue[0]);xe&&xe.isValid&&xe.texture&&b.init(e,xe,s.renderState)}}for(let Ue=0;Ue<R.length;Ue++){let Ae=S[Ue],ee=R[Ue];Ae!==null&&ee!==void 0&&ee.update(Ae,ve,l||o)}Ye&&Ye(ce,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),d=null}let ht=new vu;ht.setAnimationLoop(He),this.setAnimationLoop=function(ce){Ye=ce},this.dispose=function(){}}},ir=new Ri,w0=new It;function S0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,$l(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,R,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,R):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),R=M.envMap,S=M.envMapRotation;R&&(g.envMap.value=R,ir.copy(S),ir.x*=-1,ir.y*=-1,ir.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(ir)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=R*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,R){let S=R.program;n.uniformBlockBinding(M,S)}function l(M,R){let S=s[M.id];S===void 0&&(d(M),S=u(M),s[M.id]=S,M.addEventListener("dispose",g));let F=R.program;n.updateUBOMapping(M,F);let L=e.render.frame;r[M.id]!==L&&(f(M),r[M.id]=L)}function u(M){let R=h();M.__bindingPointIndex=R;let S=i.createBuffer(),F=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,F,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,S),S}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let R=s[M.id],S=M.uniforms,F=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,I=S.length;L<I;L++){let z=Array.isArray(S[L])?S[L]:[S[L]];for(let T=0,_=z.length;T<_;T++){let N=z[T];if(m(N,L,T,F)===!0){let H=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],q=0;for(let re=0;re<W.length;re++){let $=W[re],fe=b($);typeof $=="number"||typeof $=="boolean"?(N.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,H+q,N.__data)):$.isMatrix3?(N.__data[0]=$.elements[0],N.__data[1]=$.elements[1],N.__data[2]=$.elements[2],N.__data[3]=0,N.__data[4]=$.elements[3],N.__data[5]=$.elements[4],N.__data[6]=$.elements[5],N.__data[7]=0,N.__data[8]=$.elements[6],N.__data[9]=$.elements[7],N.__data[10]=$.elements[8],N.__data[11]=0):($.toArray(N.__data,q),q+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,R,S,F){let L=M.value,I=R+"_"+S;if(F[I]===void 0)return typeof L=="number"||typeof L=="boolean"?F[I]=L:F[I]=L.clone(),!0;{let z=F[I];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return F[I]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function d(M){let R=M.uniforms,S=0,F=16;for(let I=0,z=R.length;I<z;I++){let T=Array.isArray(R[I])?R[I]:[R[I]];for(let _=0,N=T.length;_<N;_++){let H=T[_],W=Array.isArray(H.value)?H.value:[H.value];for(let q=0,re=W.length;q<re;q++){let $=W[q],fe=b($),Y=S%F,we=Y%fe.boundary,be=Y+we;S+=we,be!==0&&F-be<fe.storage&&(S+=F-be),H.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=fe.storage}}}let L=S%F;return L>0&&(S+=F-L),M.__size=S,M.__cache={},this}function b(M){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=48,R.storage=48):M.isMatrix4?(R.boundary=64,R.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),R}function g(M){let R=M.target;R.removeEventListener("dispose",g);let S=o.indexOf(R.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Hr=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let d=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,M=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=ai,this.toneMappingExposure=1;let S=this,F=!1,L=0,I=0,z=null,T=-1,_=null,N=new Wt,H=new Wt,W=null,q=new vt(0),re=0,$=t.width,fe=t.height,Y=1,we=null,be=null,Ye=new Wt(0,0,$,fe),He=new Wt(0,0,$,fe),ht=!1,ce=new Lr,ve=!1,Ue=!1,Ae=new It,ee=new It,xe=new X,qe=new Wt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function St(){return z===null?Y:1}let D=n;function Dt(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Va}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),D===null){let G="webgl2";if(D=Dt(G,A),D===null)throw Dt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qe,tt,Je,ct,Ge,P,w,Z,ue,K,le,Ce,Te,Re,gt,Se,ze,ie,ye,he,Fe,_e,st,B;function pe(){Qe=new Hg(D),Qe.init(),_e=new y0(D,Qe),tt=new Ng(D,Qe,e,_e),Je=new v0(D,Qe),tt.reverseDepthBuffer&&f&&Je.buffers.depth.setReversed(!0),ct=new Xg(D),Ge=new s0,P=new x0(D,Qe,Je,Ge,tt,_e,ct),w=new Og(S),Z=new Vg(S),ue=new jf(D),st=new kg(D,ue),K=new Gg(D,ue,ct,st),le=new Yg(D,K,ue,ct),ye=new qg(D,tt,P),Se=new Fg(Ge),Ce=new i0(S,w,Z,Qe,tt,st,Se),Te=new S0(S,Ge),Re=new o0,gt=new u0(Qe),ie=new Dg(S,w,Z,Je,le,m,c),ze=new m0(S,le,tt),B=new E0(D,ct,tt,Je),he=new Ug(D,Qe,ct),Fe=new Wg(D,Qe,ct),ct.programs=Ce.programs,S.capabilities=tt,S.extensions=Qe,S.properties=Ge,S.renderLists=Re,S.shadowMap=ze,S.state=Je,S.info=ct}pe();let Q=new dh(S,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize($,fe,!1))},this.getSize=function(A){return A.set($,fe)},this.setSize=function(A,G,j=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,fe=G,t.width=Math.floor(A*Y),t.height=Math.floor(G*Y),j===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set($*Y,fe*Y).floor()},this.setDrawingBufferSize=function(A,G,j){$=A,fe=G,Y=j,t.width=Math.floor(A*j),t.height=Math.floor(G*j),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(Ye)},this.setViewport=function(A,G,j,v){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,G,j,v),Je.viewport(N.copy(Ye).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(He)},this.setScissor=function(A,G,j,v){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,G,j,v),Je.scissor(H.copy(He).multiplyScalar(Y).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){Je.setScissorTest(ht=A)},this.setOpaqueSort=function(A){we=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(A=!0,G=!0,j=!0){let v=0;if(A){let E=!1;if(z!==null){let V=z.texture.format;E=V===ic||V===nc||V===tc}if(E){let V=z.texture.type,se=V===Oi||V===Ss||V===Fr||V===js||V===Qa||V===ec,me=ie.getClearColor(),Le=ie.getClearAlpha(),nt=me.r,De=me.g,Xe=me.b;se?(d[0]=nt,d[1]=De,d[2]=Xe,d[3]=Le,D.clearBufferuiv(D.COLOR,0,d)):(b[0]=nt,b[1]=De,b[2]=Xe,b[3]=Le,D.clearBufferiv(D.COLOR,0,b))}else v|=D.COLOR_BUFFER_BIT}G&&(v|=D.DEPTH_BUFFER_BIT),j&&(v|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),ie.dispose(),Re.dispose(),gt.dispose(),Ge.dispose(),w.dispose(),Z.dispose(),le.dispose(),st.dispose(),B.dispose(),Ce.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",wn),Q.removeEventListener("sessionend",an),Rn.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let A=ct.autoReset,G=ze.enabled,j=ze.autoUpdate,v=ze.needsUpdate,E=ze.type;pe(),ct.autoReset=A,ze.enabled=G,ze.autoUpdate=j,ze.needsUpdate=v,ze.type=E}function Pe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ut(A){let G=A.target;G.removeEventListener("dispose",ut),Nt(G)}function Nt(A){Bt(A),Ge.remove(A)}function Bt(A){let G=Ge.get(A).programs;G!==void 0&&(G.forEach(function(j){Ce.releaseProgram(j)}),A.isShaderMaterial&&Ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,j,v,E,V){G===null&&(G=wt);let se=E.isMesh&&E.matrixWorld.determinant()<0,me=Wi(A,G,j,v,E);Je.setMaterial(v,se);let Le=j.index,nt=1;if(v.wireframe===!0){if(Le=K.getWireframeAttribute(j),Le===void 0)return;nt=2}let De=j.drawRange,Xe=j.attributes.position,mt=De.start*nt,pt=(De.start+De.count)*nt;V!==null&&(mt=Math.max(mt,V.start*nt),pt=Math.min(pt,(V.start+V.count)*nt)),Le!==null?(mt=Math.max(mt,0),pt=Math.min(pt,Le.count)):Xe!=null&&(mt=Math.max(mt,0),pt=Math.min(pt,Xe.count));let Xt=pt-mt;if(Xt<0||Xt===1/0)return;st.setup(E,v,me,j,Le);let Ct,yt=he;if(Le!==null&&(Ct=ue.get(Le),yt=Fe,yt.setIndex(Ct)),E.isMesh)v.wireframe===!0?(Je.setLineWidth(v.wireframeLinewidth*St()),yt.setMode(D.LINES)):yt.setMode(D.TRIANGLES);else if(E.isLine){let ot=v.linewidth;ot===void 0&&(ot=1),Je.setLineWidth(ot*St()),E.isLineSegments?yt.setMode(D.LINES):E.isLineLoop?yt.setMode(D.LINE_LOOP):yt.setMode(D.LINE_STRIP)}else E.isPoints?yt.setMode(D.POINTS):E.isSprite&&yt.setMode(D.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)yt.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))yt.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{let ot=E._multiDrawStarts,Zt=E._multiDrawCounts,Ut=E._multiDrawCount,Sn=Le?ue.get(Le).bytesPerElement:1,Jt=Ge.get(v).currentProgram.getUniforms();for(let qt=0;qt<Ut;qt++)Jt.setValue(D,"_gl_DrawID",qt),yt.render(ot[qt]/Sn,Zt[qt])}else if(E.isInstancedMesh)yt.renderInstances(mt,Xt,E.count);else if(j.isInstancedBufferGeometry){let ot=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Zt=Math.min(j.instanceCount,ot);yt.renderInstances(mt,Xt,Zt)}else yt.render(mt,Xt)};function xt(A,G,j){A.transparent===!0&&A.side===kn&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,Pt(A,G,j),A.side=si,A.needsUpdate=!0,Pt(A,G,j),A.side=kn):Pt(A,G,j)}this.compile=function(A,G,j=null){j===null&&(j=A),p=gt.get(j),p.init(G),R.push(p),j.traverseVisible(function(E){E.isLight&&E.layers.test(G.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),A!==j&&A.traverseVisible(function(E){E.isLight&&E.layers.test(G.layers)&&(p.pushLight(E),E.castShadow&&p.pushShadow(E))}),p.setupLights();let v=new Set;return A.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;let V=E.material;if(V)if(Array.isArray(V))for(let se=0;se<V.length;se++){let me=V[se];xt(me,j,E),v.add(me)}else xt(V,j,E),v.add(V)}),R.pop(),p=null,v},this.compileAsync=function(A,G,j=null){let v=this.compile(A,G,j);return new Promise(E=>{function V(){if(v.forEach(function(se){Ge.get(se).currentProgram.isReady()&&v.delete(se)}),v.size===0){E(A);return}setTimeout(V,10)}Qe.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let un=null;function fn(A){un&&un(A)}function wn(){Rn.stop()}function an(){Rn.start()}let Rn=new vu;Rn.setAnimationLoop(fn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(A){un=A,Q.setAnimationLoop(A),A===null?Rn.stop():Rn.start()},Q.addEventListener("sessionstart",wn),Q.addEventListener("sessionend",an),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,G,z),p=gt.get(A,R.length),p.init(G),R.push(p),ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ce.setFromProjectionMatrix(ee),Ue=this.localClippingEnabled,ve=Se.init(this.clippingPlanes,Ue),g=Re.get(A,M.length),g.init(),M.push(g),Q.enabled===!0&&Q.isPresenting===!0){let V=S.xr.getDepthSensingMesh();V!==null&&pn(V,G,-1/0,S.sortObjects)}pn(A,G,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(we,be),it=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,it&&ie.addToRenderList(g,A),this.info.render.frame++,ve===!0&&Se.beginShadows();let j=p.state.shadowsArray;ze.render(j,A,G),ve===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let v=g.opaque,E=g.transmissive;if(p.setupLights(),G.isArrayCamera){let V=G.cameras;if(E.length>0)for(let se=0,me=V.length;se<me;se++){let Le=V[se];mn(v,E,A,Le)}it&&ie.render(A);for(let se=0,me=V.length;se<me;se++){let Le=V[se];Zn(g,A,Le,Le.viewport)}}else E.length>0&&mn(v,E,A,G),it&&ie.render(A),Zn(g,A,G);z!==null&&(P.updateMultisampleRenderTarget(z),P.updateRenderTargetMipmap(z)),A.isScene===!0&&A.onAfterRender(S,A,G),st.resetDefaultState(),T=-1,_=null,R.pop(),R.length>0?(p=R[R.length-1],ve===!0&&Se.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function pn(A,G,j,v){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ce.intersectsSprite(A)){v&&qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let se=le.update(A),me=A.material;me.visible&&g.push(A,se,me,j,qe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ce.intersectsObject(A))){let se=le.update(A),me=A.material;if(v&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qe.copy(A.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),qe.copy(se.boundingSphere.center)),qe.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(me)){let Le=se.groups;for(let nt=0,De=Le.length;nt<De;nt++){let Xe=Le[nt],mt=me[Xe.materialIndex];mt&&mt.visible&&g.push(A,se,mt,j,qe.z,Xe)}}else me.visible&&g.push(A,se,me,j,qe.z,null)}}let V=A.children;for(let se=0,me=V.length;se<me;se++)pn(V[se],G,j,v)}function Zn(A,G,j,v){let E=A.opaque,V=A.transmissive,se=A.transparent;p.setupLightsView(j),ve===!0&&Se.setGlobalState(S.clippingPlanes,j),v&&Je.viewport(N.copy(v)),E.length>0&&gn(E,G,j),V.length>0&&gn(V,G,j),se.length>0&&gn(se,G,j),Je.buffers.depth.setTest(!0),Je.buffers.depth.setMask(!0),Je.buffers.color.setMask(!0),Je.setPolygonOffset(!1)}function mn(A,G,j,v){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[v.id]===void 0&&(p.state.transmissionRenderTarget[v.id]=new fi(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Or:Oi,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let V=p.state.transmissionRenderTarget[v.id],se=v.viewport||N;V.setSize(se.z,se.w);let me=S.getRenderTarget();S.setRenderTarget(V),S.getClearColor(q),re=S.getClearAlpha(),re<1&&S.setClearColor(16777215,.5),S.clear(),it&&ie.render(j);let Le=S.toneMapping;S.toneMapping=ai;let nt=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),p.setupLightsView(v),ve===!0&&Se.setGlobalState(S.clippingPlanes,v),gn(A,j,v),P.updateMultisampleRenderTarget(V),P.updateRenderTargetMipmap(V),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Xe=0,mt=G.length;Xe<mt;Xe++){let pt=G[Xe],Xt=pt.object,Ct=pt.geometry,yt=pt.material,ot=pt.group;if(yt.side===kn&&Xt.layers.test(v.layers)){let Zt=yt.side;yt.side=dn,yt.needsUpdate=!0,Qn(Xt,j,v,Ct,yt,ot),yt.side=Zt,yt.needsUpdate=!0,De=!0}}De===!0&&(P.updateMultisampleRenderTarget(V),P.updateRenderTargetMipmap(V))}S.setRenderTarget(me),S.setClearColor(q,re),nt!==void 0&&(v.viewport=nt),S.toneMapping=Le}function gn(A,G,j){let v=G.isScene===!0?G.overrideMaterial:null;for(let E=0,V=A.length;E<V;E++){let se=A[E],me=se.object,Le=se.geometry,nt=v===null?se.material:v,De=se.group;me.layers.test(j.layers)&&Qn(me,G,j,Le,nt,De)}}function Qn(A,G,j,v,E,V){A.onBeforeRender(S,G,j,v,E,V),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),E.onBeforeRender(S,G,j,v,A,V),E.transparent===!0&&E.side===kn&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,S.renderBufferDirect(j,G,v,E,A,V),E.side=si,E.needsUpdate=!0,S.renderBufferDirect(j,G,v,E,A,V),E.side=kn):S.renderBufferDirect(j,G,v,E,A,V),A.onAfterRender(S,G,j,v,E,V)}function Pt(A,G,j){G.isScene!==!0&&(G=wt);let v=Ge.get(A),E=p.state.lights,V=p.state.shadowsArray,se=E.state.version,me=Ce.getParameters(A,E.state,V,G,j),Le=Ce.getProgramCacheKey(me),nt=v.programs;v.environment=A.isMeshStandardMaterial?G.environment:null,v.fog=G.fog,v.envMap=(A.isMeshStandardMaterial?Z:w).get(A.envMap||v.environment),v.envMapRotation=v.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,nt===void 0&&(A.addEventListener("dispose",ut),nt=new Map,v.programs=nt);let De=nt.get(Le);if(De!==void 0){if(v.currentProgram===De&&v.lightsStateVersion===se)return ei(A,me),De}else me.uniforms=Ce.getUniforms(A),A.onBeforeCompile(me,S),De=Ce.acquireProgram(me,Le),nt.set(Le,De),v.uniforms=me.uniforms;let Xe=v.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=Se.uniform),ei(A,me),v.needsLights=cs(A),v.lightsStateVersion=se,v.needsLights&&(Xe.ambientLightColor.value=E.state.ambient,Xe.lightProbe.value=E.state.probe,Xe.directionalLights.value=E.state.directional,Xe.directionalLightShadows.value=E.state.directionalShadow,Xe.spotLights.value=E.state.spot,Xe.spotLightShadows.value=E.state.spotShadow,Xe.rectAreaLights.value=E.state.rectArea,Xe.ltc_1.value=E.state.rectAreaLTC1,Xe.ltc_2.value=E.state.rectAreaLTC2,Xe.pointLights.value=E.state.point,Xe.pointLightShadows.value=E.state.pointShadow,Xe.hemisphereLights.value=E.state.hemi,Xe.directionalShadowMap.value=E.state.directionalShadowMap,Xe.directionalShadowMatrix.value=E.state.directionalShadowMatrix,Xe.spotShadowMap.value=E.state.spotShadowMap,Xe.spotLightMatrix.value=E.state.spotLightMatrix,Xe.spotLightMap.value=E.state.spotLightMap,Xe.pointShadowMap.value=E.state.pointShadowMap,Xe.pointShadowMatrix.value=E.state.pointShadowMatrix),v.currentProgram=De,v.uniformsList=null,De}function ci(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Vr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ei(A,G){let j=Ge.get(A);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Wi(A,G,j,v,E){G.isScene!==!0&&(G=wt),P.resetTextureUnits();let V=G.fog,se=v.isMeshStandardMaterial?G.environment:null,me=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ui,Le=(v.isMeshStandardMaterial?Z:w).get(v.envMap||se),nt=v.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,De=!!j.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),Xe=!!j.morphAttributes.position,mt=!!j.morphAttributes.normal,pt=!!j.morphAttributes.color,Xt=ai;v.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Xt=S.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yt=Ct!==void 0?Ct.length:0,ot=Ge.get(v),Zt=p.state.lights;if(ve===!0&&(Ue===!0||A!==_)){let $t=A===_&&v.id===T;Se.setState(v,A,$t)}let Ut=!1;v.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==Zt.state.version||ot.outputColorSpace!==me||E.isBatchedMesh&&ot.batching===!1||!E.isBatchedMesh&&ot.batching===!0||E.isBatchedMesh&&ot.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&ot.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&ot.instancing===!1||!E.isInstancedMesh&&ot.instancing===!0||E.isSkinnedMesh&&ot.skinning===!1||!E.isSkinnedMesh&&ot.skinning===!0||E.isInstancedMesh&&ot.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&ot.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&ot.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&ot.instancingMorph===!1&&E.morphTexture!==null||ot.envMap!==Le||v.fog===!0&&ot.fog!==V||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Se.numPlanes||ot.numIntersection!==Se.numIntersection)||ot.vertexAlphas!==nt||ot.vertexTangents!==De||ot.morphTargets!==Xe||ot.morphNormals!==mt||ot.morphColors!==pt||ot.toneMapping!==Xt||ot.morphTargetsCount!==yt)&&(Ut=!0):(Ut=!0,ot.__version=v.version);let Sn=ot.currentProgram;Ut===!0&&(Sn=Pt(v,G,E));let Jt=!1,qt=!1,En=!1,zt=Sn.getUniforms(),vn=ot.uniforms;if(Je.useProgram(Sn.program)&&(Jt=!0,qt=!0,En=!0),v.id!==T&&(T=v.id,qt=!0),Jt||_!==A){Je.buffers.depth.getReversed()?(Ae.copy(A.projectionMatrix),Wd(Ae),Xd(Ae),zt.setValue(D,"projectionMatrix",Ae)):zt.setValue(D,"projectionMatrix",A.projectionMatrix),zt.setValue(D,"viewMatrix",A.matrixWorldInverse);let rn=zt.map.cameraPosition;rn!==void 0&&rn.setValue(D,xe.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&zt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&zt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,qt=!0,En=!0)}if(E.isSkinnedMesh){zt.setOptional(D,E,"bindMatrix"),zt.setOptional(D,E,"bindMatrixInverse");let $t=E.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),zt.setValue(D,"boneTexture",$t.boneTexture,P))}E.isBatchedMesh&&(zt.setOptional(D,E,"batchingTexture"),zt.setValue(D,"batchingTexture",E._matricesTexture,P),zt.setOptional(D,E,"batchingIdTexture"),zt.setValue(D,"batchingIdTexture",E._indirectTexture,P),zt.setOptional(D,E,"batchingColorTexture"),E._colorsTexture!==null&&zt.setValue(D,"batchingColorTexture",E._colorsTexture,P));let cn=j.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&ye.update(E,j,Sn),(qt||ot.receiveShadow!==E.receiveShadow)&&(ot.receiveShadow=E.receiveShadow,zt.setValue(D,"receiveShadow",E.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(vn.envMap.value=Le,vn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),qt&&(zt.setValue(D,"toneMappingExposure",S.toneMappingExposure),ot.needsLights&&Bn(vn,En),V&&v.fog===!0&&Te.refreshFogUniforms(vn,V),Te.refreshMaterialUniforms(vn,v,Y,fe,p.state.transmissionRenderTarget[A.id]),Vr.upload(D,ci(ot),vn,P)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(Vr.upload(D,ci(ot),vn,P),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&zt.setValue(D,"center",E.center),zt.setValue(D,"modelViewMatrix",E.modelViewMatrix),zt.setValue(D,"normalMatrix",E.normalMatrix),zt.setValue(D,"modelMatrix",E.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){let $t=v.uniformsGroups;for(let rn=0,li=$t.length;rn<li;rn++){let In=$t[rn];B.update(In,Sn),B.bind(In,Sn)}}return Sn}function Bn(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function cs(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,G,j){Ge.get(A.texture).__webglTexture=G,Ge.get(A.depthTexture).__webglTexture=j;let v=Ge.get(A);v.__hasExternalTextures=!0,v.__autoAllocateDepthBuffer=j===void 0,v.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),v.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){let j=Ge.get(A);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,j=0){z=A,L=G,I=j;let v=!0,E=null,V=!1,se=!1;if(A){let Le=Ge.get(A);if(Le.__useDefaultFramebuffer!==void 0)Je.bindFramebuffer(D.FRAMEBUFFER,null),v=!1;else if(Le.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Le.__hasExternalTextures)P.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xe=A.depthTexture;if(Le.__boundDepthTexture!==Xe){if(Xe!==null&&Ge.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let nt=A.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(se=!0);let De=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[G])?E=De[G][j]:E=De[G],V=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?E=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?E=De[j]:E=De,N.copy(A.viewport),H.copy(A.scissor),W=A.scissorTest}else N.copy(Ye).multiplyScalar(Y).floor(),H.copy(He).multiplyScalar(Y).floor(),W=ht;if(Je.bindFramebuffer(D.FRAMEBUFFER,E)&&v&&Je.drawBuffers(A,E),Je.viewport(N),Je.scissor(H),Je.setScissorTest(W),V){let Le=Ge.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,j)}else if(se){let Le=Ge.get(A.texture),nt=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.__webglTexture,j||0,nt)}T=-1},this.readRenderTargetPixels=function(A,G,j,v,E,V,se){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&se!==void 0&&(me=me[se]),me){Je.bindFramebuffer(D.FRAMEBUFFER,me);try{let Le=A.texture,nt=Le.format,De=Le.type;if(!tt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-v&&j>=0&&j<=A.height-E&&D.readPixels(G,j,v,E,_e.convert(nt),_e.convert(De),V)}finally{let Le=z!==null?Ge.get(z).__webglFramebuffer:null;Je.bindFramebuffer(D.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,G,j,v,E,V,se){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&se!==void 0&&(me=me[se]),me){let Le=A.texture,nt=Le.format,De=Le.type;if(!tt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-v&&j>=0&&j<=A.height-E){Je.bindFramebuffer(D.FRAMEBUFFER,me);let Xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Xe),D.bufferData(D.PIXEL_PACK_BUFFER,V.byteLength,D.STREAM_READ),D.readPixels(G,j,v,E,_e.convert(nt),_e.convert(De),0);let mt=z!==null?Ge.get(z).__webglFramebuffer:null;Je.bindFramebuffer(D.FRAMEBUFFER,mt);let pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gd(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,V),D.deleteBuffer(Xe),D.deleteSync(pt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,j=0){A.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);let v=Math.pow(2,-j),E=Math.floor(A.image.width*v),V=Math.floor(A.image.height*v),se=G!==null?G.x:0,me=G!==null?G.y:0;P.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,se,me,E,V),Je.unbindTexture()};let ti=D.createFramebuffer(),xi=D.createFramebuffer();this.copyTextureToTexture=function(A,G,j=null,v=null,E=0,V=null){A.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),v=arguments[0]||null,A=arguments[1],G=arguments[2],V=arguments[3]||0,j=null),V===null&&(E!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),V=E,E=0):V=0);let se,me,Le,nt,De,Xe,mt,pt,Xt,Ct=A.isCompressedTexture?A.mipmaps[V]:A.image;if(j!==null)se=j.max.x-j.min.x,me=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,nt=j.min.x,De=j.min.y,Xe=j.isBox3?j.min.z:0;else{let cn=Math.pow(2,-E);se=Math.floor(Ct.width*cn),me=Math.floor(Ct.height*cn),A.isDataArrayTexture?Le=Ct.depth:A.isData3DTexture?Le=Math.floor(Ct.depth*cn):Le=1,nt=0,De=0,Xe=0}v!==null?(mt=v.x,pt=v.y,Xt=v.z):(mt=0,pt=0,Xt=0);let yt=_e.convert(G.format),ot=_e.convert(G.type),Zt;G.isData3DTexture?(P.setTexture3D(G,0),Zt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Zt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Zt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let Ut=D.getParameter(D.UNPACK_ROW_LENGTH),Sn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Jt=D.getParameter(D.UNPACK_SKIP_PIXELS),qt=D.getParameter(D.UNPACK_SKIP_ROWS),En=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,nt),D.pixelStorei(D.UNPACK_SKIP_ROWS,De),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe);let zt=A.isDataArrayTexture||A.isData3DTexture,vn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let cn=Ge.get(A),$t=Ge.get(G),rn=Ge.get(cn.__renderTarget),li=Ge.get($t.__renderTarget);Je.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),Je.bindFramebuffer(D.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let In=0;In<Le;In++)zt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,E,Xe+In),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.get(G).__webglTexture,V,Xt+In)),D.blitFramebuffer(nt,De,se,me,mt,pt,se,me,D.DEPTH_BUFFER_BIT,D.NEAREST);Je.bindFramebuffer(D.READ_FRAMEBUFFER,null),Je.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(E!==0||A.isRenderTargetTexture||Ge.has(A)){let cn=Ge.get(A),$t=Ge.get(G);Je.bindFramebuffer(D.READ_FRAMEBUFFER,ti),Je.bindFramebuffer(D.DRAW_FRAMEBUFFER,xi);for(let rn=0;rn<Le;rn++)zt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,cn.__webglTexture,E,Xe+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,cn.__webglTexture,E),vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,V,Xt+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,V),E!==0?D.blitFramebuffer(nt,De,se,me,mt,pt,se,me,D.COLOR_BUFFER_BIT,D.NEAREST):vn?D.copyTexSubImage3D(Zt,V,mt,pt,Xt+rn,nt,De,se,me):D.copyTexSubImage2D(Zt,V,mt,pt,nt,De,se,me);Je.bindFramebuffer(D.READ_FRAMEBUFFER,null),Je.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Zt,V,mt,pt,Xt,se,me,Le,yt,ot,Ct.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Zt,V,mt,pt,Xt,se,me,Le,yt,Ct.data):D.texSubImage3D(Zt,V,mt,pt,Xt,se,me,Le,yt,ot,Ct):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,V,mt,pt,se,me,yt,ot,Ct.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,V,mt,pt,Ct.width,Ct.height,yt,Ct.data):D.texSubImage2D(D.TEXTURE_2D,V,mt,pt,se,me,yt,ot,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ut),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Sn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Jt),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,En),V===0&&G.generateMipmaps&&D.generateMipmap(Zt),Je.unbindTexture()},this.copyTextureToTexture3D=function(A,G,j=null,v=null,E=0){return A.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,v=arguments[1]||null,A=arguments[2],G=arguments[3],E=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,j,v,E)},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Je.unbindTexture()},this.resetState=function(){L=0,I=0,z=null,Je.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var Mu=new xn,Uc=new X,Bi=class extends bo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Qt(e,3)),this.setAttribute("uv",new Qt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ms(t,6,1);return this.setAttribute("instanceStart",new Ii(n,3,0)),this.setAttribute("instanceEnd",new Ii(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ms(t,6,1);return this.setAttribute("instanceColorStart",new Ii(n,3,0)),this.setAttribute("instanceColorEnd",new Ii(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new vo(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Mu.setFromBufferAttribute(t),this.boundingBox.union(Mu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Uc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Uc)),Uc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Uc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Be.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new At(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yn.line={uniforms:Do.merge([Be.common,Be.fog,Be.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Ts=class extends oi{constructor(e){super({type:"LineMaterial",uniforms:Do.clone(Yn.line.uniforms),vertexShader:Yn.line.vertexShader,fragmentShader:Yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var fh=new Wt,wu=new X,Su=new X,Un=new Wt,Nn=new Wt,zi=new Wt,ph=new X,mh=new It,Fn=new Mo,Eu=new X,Nc=new xn,Fc=new Ci,Vi=new Wt,Hi,or;function Tu(i,e,t){return Vi.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Vi.multiplyScalar(1/Vi.w),Vi.x=or/t.width,Vi.y=or/t.height,Vi.applyMatrix4(i.projectionMatrixInverse),Vi.multiplyScalar(1/Vi.w),Math.abs(Math.max(Vi.x,Vi.y))}function T0(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Fn.start.fromBufferAttribute(s,a),Fn.end.fromBufferAttribute(r,a),Fn.applyMatrix4(t);let l=new X,u=new X;Hi.distanceSqToSegment(Fn.start,Fn.end,u,l),u.distanceTo(l)<or*.5&&e.push({point:u,pointOnLine:l,distance:Hi.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function A0(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),h=-e.near;Hi.at(1,zi),zi.w=1,zi.applyMatrix4(e.matrixWorldInverse),zi.applyMatrix4(n),zi.multiplyScalar(1/zi.w),zi.x*=r.x/2,zi.y*=r.y/2,zi.z=0,ph.copy(zi),mh.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(Un.fromBufferAttribute(c,f),Nn.fromBufferAttribute(l,f),Un.w=1,Nn.w=1,Un.applyMatrix4(mh),Nn.applyMatrix4(mh),Un.z>h&&Nn.z>h)continue;if(Un.z>h){let R=Un.z-Nn.z,S=(Un.z-h)/R;Un.lerp(Nn,S)}else if(Nn.z>h){let R=Nn.z-Un.z,S=(Nn.z-h)/R;Nn.lerp(Un,S)}Un.applyMatrix4(n),Nn.applyMatrix4(n),Un.multiplyScalar(1/Un.w),Nn.multiplyScalar(1/Nn.w),Un.x*=r.x/2,Un.y*=r.y/2,Nn.x*=r.x/2,Nn.y*=r.y/2,Fn.start.copy(Un),Fn.start.z=0,Fn.end.copy(Nn),Fn.end.z=0;let b=Fn.closestPointToPointParameter(ph,!0);Fn.at(b,Eu);let g=ql.lerp(Un.z,Nn.z,b),p=g>=-1&&g<=1,M=ph.distanceTo(Eu)<or*.5;if(p&&M){Fn.start.fromBufferAttribute(c,f),Fn.end.fromBufferAttribute(l,f),Fn.start.applyMatrix4(o),Fn.end.applyMatrix4(o);let R=new X,S=new X;Hi.distanceSqToSegment(Fn.start,Fn.end,S,R),t.push({point:S,pointOnLine:R,distance:Hi.origin.distanceTo(S),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var as=class extends Yt{constructor(e=new Bi,t=new Ts({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)wu.fromBufferAttribute(t,o),Su.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+wu.distanceTo(Su);let r=new Ms(s,2,1);return e.setAttribute("instanceDistanceStart",new Ii(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ii(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Hi=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;or=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Fc.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=or*.5;else{let h=Math.max(s.near,Fc.distanceToPoint(Hi.origin));l=Tu(s,h,c.resolution)}if(Fc.radius+=l,Hi.intersectsSphere(Fc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Nc.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=or*.5;else{let h=Math.max(s.near,Nc.distanceToPoint(Hi.origin));u=Tu(s,h,c.resolution)}Nc.expandByScalar(u),Hi.intersectsBox(Nc)!==!1&&(n?T0(this,t):A0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(fh),this.material.uniforms.resolution.value.set(fh.z,fh.w))}};var Iu=180/Math.PI,ar=1e-4,Au=i=>i.kind==="face"&&(i.type==="c"||i.type==="k"||i.type==="t")||i.kind==="edge"&&i.type==="c"?{o:i.o,d:i.d}:null,vh=i=>i.kind==="point"?i.p:i.kind==="face"&&i.type==="s"||i.kind==="edge"&&i.type==="c"?i.o:null,Fo=i=>i.kind==="face"&&(i.type==="c"||i.type==="s")||i.kind==="edge"&&i.type==="c"?i.r:i.kind==="point"?0:null,Cu=i=>i.kind==="face"&&i.type==="p"?{o:i.o,n:i.n}:null,Ru=i=>i.kind==="edge"&&i.type==="l"?{o:i.a,d:i.b.clone().sub(i.a).normalize()}:null;function Bc(i,e){let t=i.o.clone().sub(e.o),n=new X().crossVectors(i.d,e.d),s=n.length();return s<ar?t.sub(i.d.clone().multiplyScalar(t.dot(i.d))).length():Math.abs(t.dot(n))/s}var C0=(i,e)=>{let t=i.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},Oc=(i,e)=>Math.acos(Math.min(1,Math.abs(i.dot(e))))*Iu;function xh(i,e,t){let n=1/0,s=-1/0,r=i.pts;if(!r||!r.length){let a=(vh(i)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<n&&(n=a),a>s&&(s=a)}return[n,s]}function Pu(i,e){let t=i.length/3,n=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*n/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let h=i[3*u],f=i[3*u+1],m=i[3*u+2];for(let d=0;d<n;d+=s){let b=e[3*d]-h,g=e[3*d+1]-f,p=e[3*d+2]-m,M=b*b+g*g+p*p;M<r&&(r=M,o=u,a=d)}}let c=new X(i[3*o],i[3*o+1],i[3*o+2]),l=new X(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:l,approx:s>1}}var R0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function zc(i){if(i.kind==="part")return"Part";if(i.kind==="point")return"Point";if(i.kind==="edge")return i.type==="c"?Math.abs(i.length-2*Math.PI*i.r)<.001*i.r?"Circle":"Arc":i.type==="l"?"Line":"Edge";let e=R0[i.type]||"Face";return(i.type==="c"||i.type==="k"||i.type==="s")&&i.inner?e+" (hole)":e}function I0(i){let e=[];if(i.kind==="part")return i.volume&&e.push(["Volume",i.volume,"\xB3"]),i.area&&e.push(["Surface area",i.area,"\xB2"]),i.size&&e.push(["Size",i.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(i.kind==="point")return[["x",i.p.x,""],["y",i.p.y,""],["z",i.p.z,""]];if(i.kind==="edge"){if(i.type==="c"){let t=Math.abs(i.length-2*Math.PI*i.r)<.001*i.r;e.push(["Diameter",2*i.r],["Radius",i.r]),t||e.push(["Arc length",i.length])}else e.push(["Length",i.length]);return e}if(i.type==="c"&&e.push(["Diameter",2*i.r]),i.type==="s"&&e.push(["Diameter",2*i.r]),i.type==="k"&&e.push(["Half-angle",i.half*Iu,"\xB0"]),i.type==="t"&&e.push(["Major radius",i.R],["Minor radius",i.r]),e.push(["Area",i.area,"\xB2"]),i.type==="c"&&i.pts){let[t,n]=xh(i,i.d,i.o);e.push(["Length along axis",n-t])}return e}function P0(i,e,t,n){let s=Bc(t,n),r=Fo(i),o=Fo(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[l,u]=xh(i,t.d,t.o),[h,f]=xh(e,t.d,t.o),m=Math.max(0,h-u,l-f),d=Math.max(Math.abs(f-l),Math.abs(u-h)),b=[["Centre distance",s]];return m>1e-6&&b.push(["Axial gap",m]),b.unshift(["Minimum distance",Math.hypot(a,m)]),b.push(["Maximum distance",Math.hypot(c,d)]),b}function L0(i,e){let t=Cu(i),n=Cu(e),s=Au(i),r=Au(e),o=Ru(i),a=Ru(e),c=vh(i),l=vh(e);if(t&&n)return Math.abs(t.n.dot(n.n))>1-ar?[["Distance",Math.abs(n.o.clone().sub(t.o).dot(t.n))]]:[["Angle",Oc(t.n,n.n),"\xB0"],...No(i,e)];let u=t||n,h=t?r||a:s||o,f=t?e:i;if(u&&h){let g=Math.abs(h.d.dot(u.n));if(g<ar){let p=Math.abs(h.o.clone().sub(u.o).dot(u.n)),M=Fo(f);return M?[["Minimum distance",Math.max(0,p-M)],["Centre distance",p],["Maximum distance",p+M]]:[["Distance",p]]}return g>1-ar&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-Oc(h.d,u.n),"\xB0"],...No(i,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-ar?P0(i,e,s,r):[["Angle between axes",Oc(s.d,r.d),"\xB0"],["Axis distance",Bc(s,r)],...No(i,e)];let m=g=>g.kind==="point"?g.p:null,d=m(i),b=m(e);if(d&&(r||a)||b&&(s||o)){let g=d||b,p=d?r||a:s||o,M=d?e:i,R=C0(g,p),S=Fo(M);return S?[["Minimum distance",Math.abs(R-S)],["Distance to axis",R],["Maximum distance",R+S]]:[["Distance",R]]}if(d&&n||b&&t){let g=d||b,p=t||n;return[["Distance",Math.abs(g.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-ar?[["Distance",Bc(o,a)]]:[["Angle",Oc(o.d,a.d),"\xB0"],...No(i,e)];if(o&&r||a&&s){let g=o||a,p=s||r;if(Math.abs(g.d.dot(p.d))>1-ar){let M=s?i:e,R=Bc(g,p);return[["Minimum distance",Math.max(0,R-Fo(M))],["Distance to axis",R]]}}if(c&&l){let g=[["Centre distance",c.distanceTo(l)]],p=l.clone().sub(c);return g.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),g}return No(i,e)}function No(i,e){if(!i.pts||!e.pts)return[];let t=Pu(i.pts,e.pts),n=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",n.x],["\u0394y",n.y],["\u0394z",n.z]]}function yh(i){if(!i.length)return{rows:[]};if(i.length===1)return{rows:I0(i[0])};if(i.length===2){let s=L0(i[0],i[1]),r=null,[o,a]=i;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=Pu(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=i.filter(s=>s.kind==="face"),t=i.filter(s=>s.kind==="edge"),n=[];return e.length&&n.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&n.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:n}}function Lu(i,e){let t=0,n=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<i.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],i[o+a]),r[a]=Math.max(r[a],i[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,l=e[o+2]*3,u=i[a],h=i[a+1],f=i[a+2],m=i[c],d=i[c+1],b=i[c+2],g=i[l],p=i[l+1],M=i[l+2];t+=(u*(d*M-b*p)-h*(m*M-b*g)+f*(m*p-d*g))/6;let R=m-u,S=d-h,F=b-f,L=g-u,I=p-h,z=M-f;n+=Math.hypot(S*z-F*I,F*L-R*z,R*I-S*L)/2}return{volume:Math.abs(t),area:n,size:[0,1,2].map(o=>r[o]-s[o])}}var rt=X,cr=Math.PI,Vc=30*cr/180;function D0(i,e){let t=i.length/3,n=new Int32Array(i.buffer,i.byteOffset,i.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let l=n[3*c],u=n[3*c+1],h=n[3*c+2],f=Math.imul(Math.imul(Math.imul(l,73856093)^u,19349663)^h,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(n[3*m]===l&&n[3*m+1]===u&&n[3*m+2]===h)break}r[f]<0?r[f]=c:a++,o[c]=r[f]}return a?Uint32Array.from(e,c=>o[c]):e}function k0(i,e,t=null){let n=D0(i,e),s=n.length/3,r=i.length/3,o=new Float32Array(s*3),a=new Float32Array(s*3),c=Math.cos(35*cr/180);for(let I=0;I<s;I++){let z=n[3*I]*3,T=n[3*I+1]*3,_=n[3*I+2]*3,N=i[T]-i[z],H=i[T+1]-i[z+1],W=i[T+2]-i[z+2],q=i[_]-i[z],re=i[_+1]-i[z+1],$=i[_+2]-i[z+2],fe=H*$-W*re,Y=W*q-N*$,we=N*re-H*q,be=Math.hypot(fe,Y,we)||1;o[3*I]=fe,o[3*I+1]=Y,o[3*I+2]=we,a[3*I]=fe/be,a[3*I+1]=Y/be,a[3*I+2]=we/be}let l=new Uint32Array(r+1);for(let I=0;I<n.length;I++)l[n[I]+1]++;for(let I=0;I<r;I++)l[I+1]+=l[I];let u=l.slice(0,r),h=new Uint32Array(n.length);for(let I=0;I<n.length;I++)h[u[n[I]]++]=I;let f=t?new Int32Array(s).fill(-1):null,m=[0,0,0];t&&t.forEach((I,z)=>{I.v?.length&&f.fill(z,I.t0,I.t0+I.n)});let d=(I,z)=>{let T=a[3*I],_=a[3*I+1],N=a[3*I+2],H=f&&f[I]>=0?t[f[I]]:null,W=0,q=0,re=0;if(H){let $=H.v,fe=i[3*z]-$[0],Y=i[3*z+1]-$[1],we=i[3*z+2]-$[2];if(H.type==="p")W=$[3],q=$[4],re=$[5];else if(H.type==="s")W=fe,q=Y,re=we;else{let He=fe*$[3]+Y*$[4]+we*$[5];W=fe-He*$[3],q=Y-He*$[4],re=we-He*$[5];let ht=Math.hypot(W,q,re);if(ht<.001)W=q=re=0;else if(H.type==="k"){let ce=Math.sign(He)*Math.sin(Math.abs($[6])),ve=Math.cos($[6])/ht;W=W*ve-ce*$[3],q=q*ve-ce*$[4],re=re*ve-ce*$[5]}else if(H.type==="t"){let ce=$[6]/ht;W=fe-W*ce,q=Y-q*ce,re=we-re*ce}}let be=Math.hypot(W,q,re),Ye=be&&(W*T+q*_+re*N)/be;if(Math.abs(Ye)>.5){let He=Math.sign(Ye)/be;return m[0]=W*He,m[1]=q*He,m[2]=re*He,m}}return m[0]=T,m[1]=_,m[2]=N,m},b=I=>{let z=I-I%3,T=n[I]*3,_=n[z+(I+1)%3]*3,N=n[z+(I+2)%3]*3,H=i[_]-i[T],W=i[_+1]-i[T+1],q=i[_+2]-i[T+2],re=i[N]-i[T],$=i[N+1]-i[T+1],fe=i[N+2]-i[T+2];return Math.atan2(Math.hypot(W*fe-q*$,q*re-H*fe,H*$-W*re),H*re+W*$+q*fe)},g=new Uint32Array(n.length),p=[],M=[],R=new Float32Array(Math.max(9,r*3*1.5)|0),S=new Float32Array(R.length),F=0;for(let I=0;I<r;I++){p.length=0,M.length=0;let z=F;for(let T=l[I];T<l[I+1];T++){let _=h[T],N=_/3|0,H=0;for(;H<p.length;H++){let re=p[H];if(a[3*N]*a[3*re]+a[3*N+1]*a[3*re+1]+a[3*N+2]*a[3*re+2]>=c)break}H===p.length&&(p.push(N),M.push(0,0,0));let W=b(_),q=d(N,I);M[3*H]+=W*q[0],M[3*H+1]+=W*q[1],M[3*H+2]+=W*q[2],g[_]=z+H}if((F+p.length)*3>R.length){let T=_=>{let N=new Float32Array(_.length*2);return N.set(_),N};R=T(R),S=T(S)}for(let T=0;T<p.length;T++){let _=M[3*T],N=M[3*T+1],H=M[3*T+2],W=Math.hypot(_,N,H)||1,q=3*F++;R[q]=i[3*I],R[q+1]=i[3*I+1],R[q+2]=i[3*I+2],S[q]=_/W,S[q+1]=N/W,S[q+2]=H/W}}let L=new yn;return L.setAttribute("position",new sn(R.slice(0,3*F),3)),L.setAttribute("normal",new sn(S.slice(0,3*F),3)),L.setIndex(new sn(F>65535?g:Uint16Array.from(g),1)),L.computeBoundingSphere(),L}function Oo(i){return new Bi().setPositions(i)}var Du=new Bi;function ku(i){return i._g?i._g:i._g=i.meshes.map(e=>{let t=e.edges?Oo(e.edges):null,n=()=>t||(t=(()=>{let s=new yn;return s.setAttribute("position",new sn(e.pos,3)),s.setIndex(new sn(e.idx,1)),e.crease=new Ws(s,30).attributes.position.array,Oo(e.crease)})());return{geom:k0(e.pos,e.idx,e.faces),edgesOf:n,soft:e.soft?Oo(e.soft):null}})}function Hc(i){if(i._faces)return i._faces;let e=i.idx.length/3,t=new Int32Array(e);if(i.faces)return i.faces.forEach((h,f)=>t.fill(f,h.t0,h.t0+h.n)),i._faces={list:i.faces,tri:t,cad:!0};let n=i.pos,s=i.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let h=0;h<e;h++){let f=s[3*h]*3,m=s[3*h+1]*3,d=s[3*h+2]*3,b=n[m]-n[f],g=n[m+1]-n[f+1],p=n[m+2]-n[f+2],M=n[d]-n[f],R=n[d+1]-n[f+1],S=n[d+2]-n[f+2],F=g*S-p*R,L=p*M-b*S,I=b*R-g*M,z=Math.hypot(F,L,I)||1;r[3*h]=F/z,r[3*h+1]=L/z,r[3*h+2]=I/z,o[h]=z/2}let a=new Map;for(let h=0;h<e;h++)for(let f=0;f<3;f++){let m=s[3*h+f],d=s[3*h+(f+1)%3],b=m<d?m*4294967296+d:d*4294967296+m,g=a.get(b);g?g.push(h):a.set(b,[h])}t.fill(-1);let c=[],l=Math.cos(30*cr/180),u=[];for(let h=0;h<e;h++){if(t[h]>=0)continue;let f=c.length,m=[],d=!0,b=0;for(t[h]=f,u.push(h);u.length;){let p=u.pop();m.push(p),b+=o[p],r[3*p]*r[3*h]+r[3*p+1]*r[3*h+1]+r[3*p+2]*r[3*h+2]<.99995&&(d=!1);for(let M=0;M<3;M++){let R=s[3*p+M],S=s[3*p+(M+1)%3],F=R<S?R*4294967296+S:S*4294967296+R;for(let L of a.get(F))t[L]<0&&r[3*p]*r[3*L]+r[3*p+1]*r[3*L+1]+r[3*p+2]*r[3*L+2]>=l&&(t[L]=f,u.push(L))}}let g=s[3*h]*3;c.push(d?{tris:Uint32Array.from(m),type:"p",size:b,v:[n[g],n[g+1],n[g+2],r[3*h],r[3*h+1],r[3*h+2]]}:{tris:Uint32Array.from(m),type:"o",size:b,v:[]})}return i._faces={list:c,tri:t,cad:!1}}function Uu(i,e){if(i.tris)for(let t of i.tris)e(t);else for(let t=i.t0;t<i.t0+i.n;t++)e(t)}var Nu={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},U0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],N0=i=>Nu[i.mat]||Nu[(U0.find(e=>e[0].test(i.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function _h(i,e={}){Lt.enabled=!1;let t=new Hr({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=ui,t.localClippingEnabled=!0;let n=t.domElement;n.tabIndex=0,n.style.display="block",n.style.width=n.style.height="100%",n.style.outline="none",n.style.touchAction="none",i.insertBefore(n,i.firstChild);let s=new vs,r=new An(30,1,.1,5e3),o=new ss(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*cr,sun:.72*cr,fill:.2*cr},l=new $s(16777215,7038560,c.hemi),u=new bs(16775923,c.sun),h=new bs(14674175,c.fill);s.add(l,u,u.target,h,h.target),t.shadowMap.type=Ur,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let f=new jn(new rt(0,0,-1),1e9),m=new Cn,d=new Cn,b=new Cn;s.add(m,d,b);let g={value:0},p={value:0},M={value:0},R=y=>{let k=new xs(Object.assign({metalness:.15,roughness:.42,side:kn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},y));return k.onBeforeCompile=U=>{Object.assign(U.uniforms,{faceK:g,faceC:p,faceHi:M}),U.vertexShader=`uniform float faceK, faceC, faceHi;
`+U.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`)},k},S=()=>t.getPixelRatio(),F=.06,L={value:0},I={value:0},z={value:0},T=y=>{let k=new Ts(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},y));return k.onBeforeCompile=U=>{Object.assign(U.uniforms,{lineBias:L,lineK:I,lineHi:z}),U.vertexShader=`uniform float lineBias, lineK, lineHi;
`+U.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},k},_=T({transparent:!1}),N=T({transparent:!1}),H=[_,N],W=R({color:3126106}),q=R({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),re=(y,k)=>new pi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Gs,side:y,clippingPlanes:[f],stencilFail:k,stencilZFail:k,stencilZPass:k}),$=re(dn,Io),fe=re(si,Po),Y=new Pi(1,1),we=T({transparent:!1,depthWrite:!0,clippingPlanes:[]});H.push(we);let be=new as(new Bi,we);be.renderOrder=1e7,be.frustumCulled=!1,be.visible=!1,s.add(be);let Ye=new Cn;s.add(Ye);let He=(y,k)=>R({color:y,emissive:y,emissiveIntensity:.35,transparent:!0,opacity:k,depthWrite:!1,polygonOffsetUnits:-4}),ht=He(15764480,.85),ce=He(16101441,.45),ve=He(16761963,.32),Ue=T({color:15227148,transparent:!1}),Ae=T({color:16097024,transparent:!1});H.push(Ue,Ae);let ee={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,axis:"off",normal:new rt(1,0,0),at:0,flip:!1,preset:-1},xe={target:new rt,dist:100,q:new qn,R:50,C:new rt},qe=new xn,wt=new rt,it=[],St=null,D=[],Dt=null,Qe=!0,tt=[-1,1],Je=!1,ct={},Ge=(y,k)=>(ct[y]||[]).forEach(U=>U(k)),P=()=>{Qe=!0,Ge("change")};function w(){let y=getComputedStyle(i),k=(U,J)=>y.getPropertyValue(U).trim()||J;s.background=new vt(e.background||k("--cv-view","#dfe3e8")),_.color.set(k("--cv-edge","#2b3033")),N.color.set(k("--cv-soft-edge","#9aa3a8")),we.color.set(k("--cv-cut","#000000")),Qe=!0}w();let Z=null;function ue(){let y=new vs,k=new Xs(100,32,16),U=k.attributes.position,J=[];for(let Oe=0;Oe<U.count;Oe++){let $e=.5+.5*U.getZ(Oe)/100;J.push(.16+.5*$e,.17+.5*$e,.19+.52*$e)}k.setAttribute("color",new Qt(J,3)),y.add(new Yt(k,new pi({vertexColors:!0,side:dn})));let ke=(Oe,$e,ge,Ve,Ze,dt)=>{let et=new Yt(new Pi(Oe,$e),new pi({color:new vt(dt,dt,dt),side:kn}));et.position.set(ge,Ve,Ze),et.lookAt(0,0,0),y.add(et)};ke(60,40,0,40,70,6),ke(40,30,-70,-30,20,3),ke(40,30,75,-20,10,2.5),ke(80,20,0,60,-60,1.2);let Ee=new Es(t),Ke=Ee.fromScene(y,.035).texture;return Ee.dispose(),Ke}function K(y){let[k,U,J]=N0(y);return new qs({color:new vt(k||y.c).convertSRGBToLinear(),metalness:U,roughness:J,clearcoat:U?0:.25,clearcoatRoughness:.4,transparent:y.a<1,opacity:y.a,depthWrite:y.a>=1,side:kn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function le(y){ee.photo=!!y,y&&!Z&&(Z=ue()),t.toneMapping=y?Nr:ai,t.toneMappingExposure=.85,t.outputColorSpace=y?Ln:ui,t.shadowMap.enabled=y,s.environment=y?Z:null,u.castShadow=y,u.intensity=y?1.5:c.sun,l.intensity=y?.25:c.hemi,h.intensity=y?0:c.fill;for(let k of D)y&&!k.pm&&(k.pm=K(k.p)),k.base=y?k.pm:k.sm,k.mat!==W&&(k.mat=k.base),k.mesh.material=k.mat,k.mesh.castShadow=k.mesh.receiveShadow=y&&k.p.a>=1,k.capMat.color.copy(k.capSrgb),y&&k.capMat.color.convertSRGBToLinear();s.traverse(k=>{k.material&&(k.material.needsUpdate=!0)}),Pt(),Ce()}function Ce(){let y=i.clientWidth||1,k=i.clientHeight||1,U=y/k,J=new rt(0,0,1).applyQuaternion(xe.q),ke=xe.dist*Math.tan(Vc/2),Ee=xe.R*(1+1.3*ee.explode)*(un()?2:1);a=ee.ortho?o:r;let Ke=xe.target.distanceTo(xe.C),Oe=ee.ortho?Math.max(xe.dist,4*Ee+Ke):xe.dist;a.position.copy(xe.target).addScaledVector(J,Oe),a.quaternion.copy(xe.q);let $e=Oe+J.dot(new rt().subVectors(xe.target,xe.C));ee.ortho?Object.assign(o,{left:-ke*U,right:ke*U,top:ke,bottom:-ke,near:Math.max(.01,$e-3*Ee),far:$e+4*Ee}):Object.assign(r,{aspect:U,near:$e>3.2*Ee?$e-3*Ee:Math.max(.05,Math.min(Oe,Math.max($e,0))/300),far:$e+4*Ee}),a.updateProjectionMatrix(),a.updateMatrixWorld();let ge=3*2*Math.tan(Vc/2)/k;if(L.value=ee.ortho?ge*xe.dist:0,I.value=ee.ortho?0:ge,z.value=Math.min(.004*Ee,F),p.value=L.value/3,g.value=I.value/3,M.value=5*z.value,u.position.copy(a.position).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,0),-.4*Oe).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,1),.6*Oe),u.target.position.copy(xe.target),u.target.updateMatrixWorld(),h.position.copy(a.position).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,0),.7*Oe).addScaledVector(new rt().setFromMatrixColumn(a.matrixWorld,1),-.3*Oe),h.target.position.copy(xe.target),h.target.updateMatrixWorld(),ee.photo){let Ve=u.shadow.camera;Ve.left=Ve.bottom=-1.3*Ee,Ve.right=Ve.top=1.3*Ee,Ve.near=.1,Ve.far=2*Oe+6*Ee,Ve.updateProjectionMatrix()}P()}let Te=()=>2*xe.dist*Math.tan(Vc/2)/(i.clientHeight||1),Re=y=>new rt().setFromMatrixColumn(a.matrixWorld,y);function gt(y,k,U){let J=Te();if(U&&!ee.ortho){let ke=new rt().subVectors(U,a.position).dot(Re(2))*-1;ke>0&&(J*=ke/xe.dist)}xe.target.addScaledVector(Re(0),-y*J).addScaledVector(Re(1),k*J),Ce()}function Se(y,k,U,J){if(J){let Ve=Math.min(Math.max(xe.dist*y,xe.R*.002),xe.R*30),Ze=Ve/xe.dist;xe.target.sub(J).multiplyScalar(Ze).add(J),xe.dist=Ve,Ce();return}let ke=n.getBoundingClientRect(),Ee=(k??ke.left+ke.width/2)-ke.left-ke.width/2,Ke=(U??ke.top+ke.height/2)-ke.top-ke.height/2,Oe=Math.min(Math.max(xe.dist*y,xe.R*.01),xe.R*30),$e=1-Oe/xe.dist,ge=Te();xe.target.addScaledVector(Re(0),Ee*ge*$e).addScaledVector(Re(1),-Ke*ge*$e),xe.dist=Oe,Ce()}let ze=[new rt(1,0,0),new rt(0,1,0),new rt(0,0,1)],ie=new qn,ye=new qn;function he(y,k,U){ye.copy(xe.q).invert(),xe.q.multiply(ie.setFromAxisAngle(ze[1],y)).multiply(ie.setFromAxisAngle(ze[0],k)).normalize(),U&&xe.target.sub(U).applyQuaternion(ye.premultiply(xe.q)).add(U),Ce()}function Fe(y){xe.q.multiply(ie.setFromAxisAngle(ze[2],y)).normalize(),Ce()}function _e(y,k,U){xe.q.setFromRotationMatrix(new It().makeBasis(y,k,U))}let st={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function B(y,k){let U=new rt(...y).normalize(),J=new rt(...k||(Math.abs(U.z)>.99?[0,U.z>0?1:-1,0]:[0,0,1]));Math.abs(U.z)>.99&&!k&&J.set(0,1,0);let ke=new rt().crossVectors(J,U).normalize();J.crossVectors(U,ke),_e(ke,J,U)}function pe(y,k){if(Array.isArray(y))B(y);else if(st[y])B(st[y]);else return!1;return k?Ce():de(),!0}function Q(){let y=new It().makeRotationFromQuaternion(xe.q),k=(Ee,Ke)=>{let Oe=-1;for(let $e=0;$e<3;$e++)$e!==Ke&&(Oe<0||Math.abs(Ee.getComponent($e))>Math.abs(Ee.getComponent(Oe)))&&(Oe=$e);return[new rt().setComponent(Oe,Ee.getComponent(Oe)<0?-1:1),Oe]},[U,J]=k(new rt().setFromMatrixColumn(y,2),-1),[ke]=k(new rt().setFromMatrixColumn(y,1),J);_e(new rt().crossVectors(ke,U),ke,U),Ce()}function de(){qe.makeEmpty();for(let ge of D)ge.holder.visible&&qe.expandByObject(ge.holder);qe.isEmpty()&&qe.setFromObject(m),qe.isEmpty()&&qe.set(new rt(-50,-50,-50),new rt(50,50,50)),xe.target.copy(qe.getCenter(new rt));let y=(i.clientWidth||1)/(i.clientHeight||1),k=new It().makeRotationFromQuaternion(xe.q),U=new rt().setFromMatrixColumn(k,0),J=new rt().setFromMatrixColumn(k,1),ke=new rt().setFromMatrixColumn(k,2),Ee=Math.tan(Vc/2),Ke=1.08,Oe=new rt,$e=0;for(let ge=0;ge<8;ge++){Oe.set(ge&1?qe.max.x:qe.min.x,ge&2?qe.max.y:qe.min.y,ge&4?qe.max.z:qe.min.z).sub(xe.target);let Ve=Math.max(Math.abs(Oe.dot(J)),Math.abs(Oe.dot(U))/y)*Ke;$e=Math.max($e,ee.ortho?Ve/Ee:Ve/Ee+Oe.dot(ke))}xe.dist=Math.max($e,.001),Ce()}function Ie(y=!1){let k=f.normal.clone().negate(),U=new rt,J=new rt;Math.abs(k.z)<.7?(J.set(0,0,1),U.crossVectors(J,k).normalize(),J.crossVectors(k,U)):(J.set(0,1,0),U.crossVectors(J,k).normalize(),J.crossVectors(k,U)),_e(U,J,k),ee.ortho=!0,y?de():Ce()}function Pe(y,k,U){if(!k)return U.set(0,0,0);let J=y.p.e;return Array.isArray(J)?U.set(J[0],J[1],J[2]).multiplyScalar(k):U.copy(y.center).sub(wt).multiplyScalar(1.2*k)}function ut(y,k){for(let ge of[m,d,b])for(;ge.children.length;)ge.remove(ge.children[0]);let U=new Map(D.map(ge=>[ge.p.n,ge.on]));D=[],an=[],Dt=null,v=[],E=null,Ct();let J=ku(y),ke={};it=[];let Ee=new Map;for(let ge of y.bodies||[]){let Ve=ge.joint||null,Ze={n:ge.n,parent:Ee.get(ge.parent)||null,joint:Ve,q:Ve?Ve.home??0:0,M:new It,kids:[]};Ve&&(Ze.o=new rt(...Ve.o),Ze.d=new rt(...Ve.d).normalize()),it.push(Ze),Ee.set(ge.n,Ze),Ze.parent?.kids.push(Ze)}y.parts.forEach((ge,Ve)=>{let Ze=ge.c+"|"+ge.a,dt=ke[Ze]||(ke[Ze]=R({color:ge.c,transparent:ge.a<1,opacity:ge.a,depthWrite:ge.a>=1})),et=new Cn,We=new Cn,je=J[ge.m],at=y.meshes[ge.m].pos;if(ge.x){We.matrixAutoUpdate=!1,We.matrix.set(...ge.x);let nn=at,Pn=ge.x;at=new Float32Array(nn.length);for(let Mi=0;Mi<nn.length;Mi+=3){let Ls=nn[Mi],fr=nn[Mi+1],Ds=nn[Mi+2];at[Mi]=Pn[0]*Ls+Pn[1]*fr+Pn[2]*Ds+Pn[3],at[Mi+1]=Pn[4]*Ls+Pn[5]*fr+Pn[6]*Ds+Pn[7],at[Mi+2]=Pn[8]*Ls+Pn[9]*fr+Pn[10]*Ds+Pn[11]}}let ft=ee.photo?K(ge):null,ln=ft||dt,Mt=new Yt(je.geom,ln);Mt.renderOrder=ge.a<1?2:0,Mt.castShadow=Mt.receiveShadow=ee.photo&&ge.a>=1;let Ft=new as(Du,_),Tt=je.soft?new as(je.soft,N):null;Ft.frustumCulled=!1,Ft.renderOrder=1,Tt&&(Tt.frustumCulled=!1,Tt.renderOrder=1);let tn=new Yt(je.geom,$),on=new Yt(je.geom,fe),Kn=(ge.t?Ve+y.parts.length:Ve)*3;tn.renderOrder=Kn+1,on.renderOrder=Kn+2;let Di=new vt(ge.c).multiplyScalar(.92),Yi=new pi({color:Di.clone(),transparent:ge.a<1,opacity:ge.a<1?.3:1,depthWrite:ge.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Lo,stencilFail:Qs,stencilZFail:Qs,stencilZPass:Qs,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:kn,toneMapped:!1});ee.photo&&Yi.color.convertSRGBToLinear();let _i=new Yt(Y,Yi);_i.renderOrder=Kn+3,_i.onAfterRender=nn=>nn.clearStencil(),_i.frustumCulled=!1,We.add(Mt,Ft,tn,on),Tt&&We.add(Tt),et.add(We),m.add(et),d.add(_i);let $i=new rt(1/0,1/0,1/0),bi=new rt(-1/0,-1/0,-1/0);for(let nn=0;nn<at.length;nn+=3)$i.min(new rt(at[nn],at[nn+1],at[nn+2])),bi.max(new rt(at[nn],at[nn+1],at[nn+2]));D.push({k:Ve,p:ge,g:je,holder:et,inner:We,mesh:Mt,line:Ft,soft:Tt,sb:tn,sf:on,cap:_i,capMat:Yi,capSrgb:Di,mat:ln,base:ln,sm:dt,pm:ft,world:at,idx:y.meshes[ge.m].idx,src:y.meshes[ge.m],center:$i.clone().add(bi).multiplyScalar(.5),lo:$i,hi:bi,off:new rt,on:k&&U.has(ge.n)?U.get(ge.n):ge.o!==0})});for(let ge of D)ge.body=Ee.get(ge.p.k)||null,ge.holder.matrixAutoUpdate=!1;let Ke=new Set(D.map(ge=>ge.p.g+`
`+(ge.body?.n??"")));for(let ge of D){let Ve=ge.body?.parent;ge.listedWith=Ve&&ge.p.g&&Ke.has(ge.p.g+`
`+Ve.n)?Ve:ge.body}xt(),m.updateMatrixWorld(!0);let Oe=new xn;for(let ge of D)Oe.expandByPoint(ge.lo),Oe.expandByPoint(ge.hi);Oe.isEmpty()&&Oe.set(new rt(-1,-1,-1),new rt(1,1,1)),Oe.getCenter(wt);let $e=Oe.getSize(new rt).length()||100;xe.C.copy(wt),xe.R=$e/2,Y.dispose(),Y=new Pi($e*3,$e*3);for(let ge of D)ge.cap.geometry=Y;F=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[y.units]||1),St=y,y._tris=y.parts.reduce((ge,Ve)=>ge+(y.meshes[Ve.m]?.idx.length||0)/3,0),k?Pt():(ee.axis="off",ee.preset=-1,ee.explode=0,Pt(),pe("iso")),Ge("load",y)}let Nt=new It,Bt=new It;function xt(){for(let y of it){if(y.M.copy(y.parent?y.parent.M:Nt.identity()),!y.joint)continue;let k=y.q-(y.joint.home??0);y.joint.type==="slide"?y.M.multiply(Bt.makeTranslation(y.d.x*k,y.d.y*k,y.d.z*k)):y.M.multiply(Bt.makeTranslation(y.o.x,y.o.y,y.o.z)).multiply(Nt.makeRotationAxis(y.d,k*Math.PI/180)).multiply(Bt.makeTranslation(-y.o.x,-y.o.y,-y.o.z))}}let un=()=>it.some(y=>y.joint&&y.q!==(y.joint.home??0));function fn(y,k){let U=typeof y=="number"?it.filter(ke=>ke.joint)[y]:it.find(ke=>ke.n===y||ke.joint?.n===y);if(!U?.joint)return!1;let J=U.joint;return U.q=Math.min(J.hi??1/0,Math.max(J.lo??-1/0,+k||0)),xt(),Pt(),Ce(),Ge("pose",U),!0}let wn=y=>!!y&&!!y.on!==ee.under,an=[],Rn=new Map,pn=y=>wn(y)&&!y.see&&!y.vg;function Zn(y){let k=Rn.get(y.mat);return k||(k=y.mat.clone(),Object.assign(k,{transparent:!0,opacity:.07,depthWrite:!1}),Rn.set(y.mat,k)),k}function mn(y,k,U=!1){if(U){let J=an.pop();if(!J)return!1;J.vg=!1}else{let J=G(y,k);if(!J)return!1;J.it.vg=!0,an.push(J.it)}return Pt(),Ct(),Zt(mt(y,k)),!0}function gn(){if(an.length){for(let y of an)y.vg=!1;an=[];for(let y of Rn.values())y.dispose();Rn.clear(),Pt(),Ct()}}function Qn(y){return y.seeM&&y.seeFor===y.mat||(y.seeM?.dispose(),y.seeFor=y.mat,y.seeM=y.mat.clone(),Object.assign(y.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),y.seeM}function Pt(){let y=ee.axis!=="off";ee.under&&D.every(U=>U.on)&&(ee.under=!1,Ge("side","empty"));for(let U of D)Pe(U,ee.explode,U.off),U.holder.matrix.makeTranslation(U.off.x,U.off.y,U.off.z),U.body&&U.holder.matrix.premultiply(U.body.M),U.holder.matrixWorldNeedsUpdate=!0,U.holder.visible=wn(U),U.mesh.material=U.vg?Zn(U):U.see?Qn(U):U.mat,U.line.visible=ee.edges&&!ee.photo&&U.p.a>=1&&!U.see&&!U.vg,U.line.visible&&U.line.geometry===Du&&(U.line.geometry=U.g.edgesOf()),U.soft&&(U.soft.visible=U.line.visible&&ee.tangent),U.sb.visible=U.sf.visible=y,U.cap.visible=y&&pn(U);(v.some(U=>!wn(D[U.k]))||E&&!wn(D[E.k]))&&(v=v.filter(U=>wn(D[U.k])),E&&!wn(D[E.k])&&(E=null),Ct(),Ge("selection",v));let k=new Map(D.map(U=>[U.p.n,wn(U)]));for(let U of b.children)U.visible=k.has(U.userData.n)?k.get(U.userData.n):!ee.under;if(!y)f.normal.set(0,0,-1),f.constant=1e9,be.visible=!1;else{m.updateMatrixWorld(!0);let U=new xn().setFromObject(m),J=ee.normal,ke=1/0,Ee=-1/0;for(let Ve=0;Ve<8;Ve++){let Ze=J.x*(Ve&1?U.max.x:U.min.x)+J.y*(Ve&2?U.max.y:U.min.y)+J.z*(Ve&4?U.max.z:U.min.z);ke=Math.min(ke,Ze),Ee=Math.max(Ee,Ze)}tt=[ke-.5,Ee+.5];let Ke=Math.min(Math.max(ee.at,tt[0]),tt[1]),Oe=ee.flip?-1:1;f.normal.copy(J).multiplyScalar(Oe),f.constant=-Oe*Ke;let $e=J.clone().multiplyScalar(Ke),ge=$e.clone().add(f.normal);for(let Ve of D)Ve.cap.position.copy($e),Ve.cap.lookAt(ge);cancelAnimationFrame(ci),ci=requestAnimationFrame(()=>cs(Ke))}P()}let ci=0,ei=new Float32Array(0),Wi=new It,Bn=new rt;function cs(y){let k=ee.normal,U=k.x,J=k.y,ke=k.z,Ee=new Float32Array(65536),Ke=0,Oe=(Ve,Ze,dt,et,We,je)=>{let at=et/(et-We);Ee[Ke++]=Ve[Ze]+(Ve[dt]-Ve[Ze])*at+je.x,Ee[Ke++]=Ve[Ze+1]+(Ve[dt+1]-Ve[Ze+1])*at+je.y,Ee[Ke++]=Ve[Ze+2]+(Ve[dt+2]-Ve[Ze+2])*at+je.z},$e=new It,ge=new rt;for(let Ve of D){if(!wn(Ve))continue;let Ze=Ve.holder.matrix;$e.copy(Ze).invert(),ge.copy(k).transformDirection($e);let dt=ge.x,et=ge.y,We=ge.z,je=new rt().setFromMatrixPosition(Ze),at=Ke,ft=Ve.world,ln=Ve.idx,Mt={x:0,y:0,z:0},Ft=y-k.dot(je);for(let Tt=0;Tt<ln.length;Tt+=3){let tn=ln[Tt]*3,on=ln[Tt+1]*3,Kn=ln[Tt+2]*3,Di=ft[tn]*dt+ft[tn+1]*et+ft[tn+2]*We-Ft,Yi=ft[on]*dt+ft[on+1]*et+ft[on+2]*We-Ft,_i=ft[Kn]*dt+ft[Kn+1]*et+ft[Kn+2]*We-Ft,$i=Di>0,bi=Yi>0,nn=_i>0;if(!($i===bi&&bi===nn)){if(Ke+9>Ee.length){let Pn=new Float32Array(Ee.length*2);Pn.set(Ee),Ee=Pn}$i!==bi&&Oe(ft,tn,on,Di,Yi,Mt),bi!==nn&&Oe(ft,on,Kn,Yi,_i,Mt),nn!==$i&&Oe(ft,Kn,tn,_i,Di,Mt)}}if(!Ze.equals(Wi))for(let Tt=at;Tt<Ke;Tt+=3)Bn.set(Ee[Tt],Ee[Tt+1],Ee[Tt+2]).applyMatrix4(Ze),Ee[Tt]=Bn.x,Ee[Tt+1]=Bn.y,Ee[Tt+2]=Bn.z}be.geometry.dispose(),be.geometry=Oo(Ee.slice(0,Ke)),be.visible=ee.axis!=="off"&&Ke>0,ei=Ee.subarray(0,Ke),Qe=!0}function ti(y){if(!y||y.axis==="off"){ee.axis="off",ee.preset=-1,Pt();return}y.normal?(ee.normal.set(...y.normal).normalize(),ee.axis="n"):(ee.axis=y.axis,ee.normal.copy(ze["xyz".indexOf(y.axis)])),ee.at=y.at??0,ee.preset=y.preset??-1,ee.flip=y.flip??ee.normal.z>.9,Pt(),y.face!==!1&&Ie(!0)}function xi(y){let k=St?.views?.[y];if(!k)return!1;let U=St.out===-1?-1:1;if(k.normal)ti({normal:k.normal,at:k.at||0,flip:k.flip,preset:y});else if(k.k==="c")ti({normal:[0,0,1],at:k.z,flip:U>=0,preset:y});else{let J=(k.deg??90)*cr/180;ti({normal:[Math.sin(J),-Math.cos(J),0],at:0,flip:U<=0,preset:y})}return!0}let A=new Zs;function G(y,k,U=!1){let J=n.getBoundingClientRect();A.setFromCamera({x:(y-J.left)/J.width*2-1,y:-(k-J.top)/J.height*2+1},a);let ke=D.filter($e=>pn($e)||U&&$e.vg),Ee=A.intersectObjects(ke.map($e=>$e.mesh),!1).filter($e=>f.distanceToPoint($e.point)>=-1e-6),Ke=$e=>ke.find(ge=>ge.mesh===$e.object),Oe=Ee.find($e=>Ke($e).p.a>=1)||Ee[0];return Oe?{h:Oe,it:Ke(Oe)}:null}function j(y){typeof y=="string"&&(y=D.find(k=>k.p.n===y)||null),typeof y=="number"&&(y=D[y]||null),yt(y?[{k:y.k,kind:"part"}]:[])}let v=[],E=null,V=[],se=(y,k)=>y&&k&&y.k===k.k&&y.kind===k.kind&&y.i===k.i&&(y.kind!=="point"||y.p.every((U,J)=>Math.abs(U-k.p[J])<1e-6)),me=y=>{if(y._segs)return y._segs;let k=y.edges||y.crease||new Float32Array(0),U=y.soft||new Float32Array(0),J=new Float32Array(k.length+U.length);return J.set(k),J.set(U,k.length),y._segs=J},Le=(y,k)=>{let U=y.edgeInfo;if(!U)return-1;let J=0,ke=U.length-1;for(;J<ke;){let Ee=J+ke+1>>1;U[Ee].t0<=k?J=Ee:ke=Ee-1}return J},nt=new It,De=new rt,Xe=new rt;function mt(y,k){let U=G(y,k);if(!U)return null;let J=U.it,ke=J.src,Ee=n.getBoundingClientRect(),Ke=y-Ee.left,Oe=k-Ee.top,$e=U.h.face&&U.h.face.normal.clone().transformDirection(J.mesh.matrixWorld).dot(A.ray.direction)>0;if(ee.axis!=="off"&&$e)return{k:J.k,kind:"part",cut:!0};let ge=me(ke),Ve=J.mesh.matrixWorld,Ze=U.h.distance+.01*xe.R;nt.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Ve);let dt=(Mt,Ft)=>(De.set(ge[Mt],ge[Mt+1],ge[Mt+2]).applyMatrix4(nt),Ft[0]=(De.x+1)/2*Ee.width,Ft[1]=(1-De.y)/2*Ee.height,De.z<=1),et=Mt=>(Xe.set(ge[Mt],ge[Mt+1],ge[Mt+2]).applyMatrix4(Ve),Xe.distanceTo(A.ray.origin)<=Ze&&f.distanceToPoint(Xe)>=-1e-6),We={d:5,s:-1,end:null},je=[0,0],at=[0,0],ft=ee.tangent?ge.length:(ke.edges||ke.crease||ge).length;if(ke.edgeInfo){for(let Mt of ke.edgeInfo)for(let Ft of[Mt.t0*6,(Mt.t0+Mt.n)*6-3]){if(Ft>=ft||!dt(Ft,je))continue;let Tt=Math.hypot(je[0]-Ke,je[1]-Oe);Tt<7&&(!We.end||Tt<We.dEnd)&&et(Ft)&&(Xe.set(ge[Ft],ge[Ft+1],ge[Ft+2]).applyMatrix4(Ve),We.end=Xe.toArray().map(tn=>+tn.toFixed(5)),We.dEnd=Tt)}if(We.end)return{k:J.k,kind:"point",p:We.end};for(let Mt=0;Mt<ft;Mt+=6){if(!dt(Mt,je)||!dt(Mt+3,at))continue;let Ft=at[0]-je[0],Tt=at[1]-je[1],tn=Ft*Ft+Tt*Tt,on=tn?Math.max(0,Math.min(1,((Ke-je[0])*Ft+(Oe-je[1])*Tt)/tn)):0,Kn=Math.hypot(je[0]+on*Ft-Ke,je[1]+on*Tt-Oe);Kn<We.d&&(et(Mt)||et(Mt+3))&&(We={d:Kn,s:Mt/6})}if(We.s>=0)return{k:J.k,kind:"edge",i:Le(ke,We.s)}}let ln=Hc(ke);return{k:J.k,kind:"face",i:ln.tri[U.h.faceIndex]}}function pt(y){let k=D[y.k];if(!k)return null;let U=k.src,J=k.mesh.matrixWorld,ke=k.p.n,Ee=(et,We=0)=>new rt(et[We],et[We+1],et[We+2]).applyMatrix4(J),Ke=(et,We)=>new rt(et[We],et[We+1],et[We+2]).transformDirection(J),Oe=(et,We)=>{let je=new Float32Array(We.length*3);return We.forEach((at,ft)=>{De.set(et[3*at],et[3*at+1],et[3*at+2]).applyMatrix4(J),je[3*ft]=De.x,je[3*ft+1]=De.y,je[3*ft+2]=De.z}),je};if(y.kind==="point")return{kind:"point",name:ke,p:new rt(...y.p)};if(y.kind==="part"){let et=U.pos,We=new Float32Array(et.length);for(let je=0;je<et.length;je+=3)De.set(et[je],et[je+1],et[je+2]).applyMatrix4(J),We[je]=De.x,We[je+1]=De.y,We[je+2]=De.z;return{kind:"part",name:ke,...Lu(We,U.idx),pts:We}}if(y.kind==="face"){let et=Hc(U).list[y.i];if(!et)return null;let We=new Set;Uu(et,ft=>{We.add(U.idx[3*ft]),We.add(U.idx[3*ft+1]),We.add(U.idx[3*ft+2])});let je=et.v,at={kind:"face",name:ke,type:et.type,area:et.size,pts:Oe(U.pos,[...We])};return et.type==="p"?Object.assign(at,{o:Ee(je),n:Ke(je,3)}):et.type==="c"?Object.assign(at,{o:Ee(je),d:Ke(je,3),r:je[6],inner:!!je[7]}):et.type==="k"?Object.assign(at,{o:Ee(je),d:Ke(je,3),half:je[6],inner:!!je[7]}):et.type==="s"?Object.assign(at,{o:Ee(je),r:je[3],inner:!!je[4]}):et.type==="t"&&Object.assign(at,{o:Ee(je),d:Ke(je,3),R:je[6],r:je[7]}),at}let $e=U.edgeInfo?.[y.i];if(!$e)return null;let ge=me(U),Ve=[];for(let et=$e.t0;et<$e.t0+$e.n;et++)Ve.push(2*et,2*et+1);let Ze=$e.v,dt={kind:"edge",name:ke,type:$e.type,length:$e.size,pts:Oe(ge,Ve)};return $e.type==="l"?Object.assign(dt,{a:Ee(Ze),b:Ee(Ze,3)}):$e.type==="c"&&Object.assign(dt,{o:Ee(Ze),d:Ke(Ze,3),r:Ze[6]}),dt}function Xt(y,k){let U=D[y.k];if(!wn(U)||U.vg)return null;if(y.kind==="part"){let J=new Yt(U.g.geom,k?ce:ht);return J.renderOrder=5,[U,J]}if(y.kind==="face"){let J=Hc(U.src).list[y.i];if(!J)return null;let ke=U.g.geom,Ee=ke.index.array,Ke=J.tris?J.tris.length:J.n,Oe=new Uint32Array(Ke*3),$e=0;Uu(J,Ze=>{Oe[$e++]=Ee[3*Ze],Oe[$e++]=Ee[3*Ze+1],Oe[$e++]=Ee[3*Ze+2]});let ge=new yn;ge.setAttribute("position",ke.attributes.position),ge.setAttribute("normal",ke.attributes.normal),ge.setIndex(new sn(Oe,1));let Ve=new Yt(ge,k?ce:ht);return Ve.renderOrder=5,Ve.userData.own=!0,[U,Ve]}if(y.kind==="edge"){let J=U.src.edgeInfo?.[y.i];if(!J)return null;let ke=new as(Oo(me(U.src).slice(J.t0*6,(J.t0+J.n)*6)),k?Ae:Ue);return ke.renderOrder=6,ke.frustumCulled=!1,ke.userData.own=!0,[U,ke]}return null}function Ct(){for(let k of V)if(k.parent?.remove(k),k.userData.own){let U=k.geometry;U.index&&(U.deleteAttribute("position"),U.deleteAttribute("normal")),U.dispose()}V.length=0;let y=new Set(v.filter(k=>k.kind!=="part").map(k=>k.k));for(let k of v)k.kind==="part"&&y.delete(k.k);for(let k of y){let U=D[k];if(wn(U)&&!U.vg){let J=new Yt(U.g.geom,ve);J.renderOrder=4,U.inner.add(J),V.push(J)}}for(let[k,U]of[...v.map(J=>[J,!1]),...E&&!v.some(J=>se(J,E))?[[E,!0]]:[]]){let J=Xt(k,U);J&&(J[0].inner.add(J[1]),V.push(J[1]))}Dt=v.length===1&&v[0].kind==="part"?D[v[0].k]:null,Qe=!0}function yt(y){v=y.filter(U=>D[U.k]),Ct(),Ge("selection",v);let k=v.length?D[v[v.length-1].k]:null;Ge("select",k?{name:k.p.n,group:k.p.g,index:k.k}:null)}function ot(y){if(!y)return;let k=v.findIndex(U=>se(U,y));yt(k>=0?v.filter((U,J)=>J!==k):[...v,y])}function Zt(y){se(y,E)||!y&&!E||(E=y,Ct(),Ge("hover",y))}let Ut=y=>{let k=n.getBoundingClientRect(),U=y.clone().project(a);return[(U.x+1)/2*k.width,(1-U.y)/2*k.height]};function Sn(y,k,U){let J=n.getBoundingClientRect(),ke=y-J.left,Ee=k-J.top,Ke=G(y,k),Oe=null,$e=!1,ge=!1;if(ee.axis!=="off"&&Ke){let Ve=A.ray.intersectPlane(f,new rt);Ve&&Ve.distanceTo(A.ray.origin)<Ke.h.distance-1e-6&&Ke.h.face.normal.clone().transformDirection(Ke.h.object.matrixWorld).dot(A.ray.direction)>0&&(Oe=Ve,$e=!0)}if(!Oe&&Ke&&(Oe=Ke.h.point.clone()),!Oe)return null;if(!U){let Ve=10,Ze=null,dt=12*Te(),et=at=>{let[ft,ln]=Ut(at),Mt=Math.hypot(ft-ke,ln-Ee);Mt<Ve&&(Ve=Mt,Ze=at)};if(Ke&&!$e){let at=Ke.h.object.geometry.attributes.position,ft=Ke.h.face;for(let ln of[ft.a,ft.b,ft.c])et(new rt().fromBufferAttribute(at,ln).applyMatrix4(Ke.h.object.matrixWorld))}let We=be.visible&&ei.length?ei:null,je=(at,ft)=>at.set(We[3*ft],We[3*ft+1],We[3*ft+2]);if(We)for(let at=0;at<We.length/3;at++){let ft=je(new rt,at);ft.distanceTo(Oe)<dt&&et(ft)}if(!Ze&&We){let at=dt,ft=new rt,ln=new rt,Mt=new rt,Ft=new rt;for(let Tt=0;Tt+1<We.length/3;Tt+=2){je(ft,Tt),je(ln,Tt+1),Ft.subVectors(ln,ft);let tn=Math.max(0,Math.min(1,Ft.lengthSq()?Mt.subVectors(Oe,ft).dot(Ft)/Ft.lengthSq():0));Mt.copy(ft).addScaledVector(Ft,tn);let on=Mt.distanceTo(Oe);on<at&&(at=on,Ze=Mt.clone())}}Ze&&(Oe=Ze.clone(),ge=!0)}return{p:Oe,part:Ke?Ke.it.p.n:"",onCut:$e,snapped:ge}}function Jt(y){for(;b.children.length;)b.remove(b.children[0]);for(let Ze of D)Ze.mat=Ze.base,Ze.mesh.material=Ze.base;if(!y)return Qe=!0,null;let k=Ze=>Ze.h||JSON.stringify([Ze.m,Ze.x,Ze.c]),U=Ze=>{let dt={};return Ze.map(et=>{let We=et.g+"/"+et.n;return dt[We]=(dt[We]||0)+1,[We+"#"+dt[We],et]})},J=U(St.parts),ke=U(y.parts),Ee=new Map(J.map(([Ze,dt])=>[dt,Ze])),Ke=new Map(ke),Oe=new Map(J),$e=0,ge=0;for(let Ze of D){let dt=Ke.get(Ee.get(Ze.p));(!dt||k(dt)!==k(Ze.p)||!Ze.p.h&&y.meshes[dt.m]?.pos.length!==St.meshes[Ze.p.m].pos.length)&&(Ze.mat=W,Ze.mesh.material=W,$e++)}let Ve=ku(y);for(let[Ze,dt]of ke){let et=Oe.get(Ze);if(et&&k(et)===k(dt)&&(dt.h||y.meshes[dt.m].pos.length===St.meshes[et.m].pos.length))continue;ge++;let We=new Cn,je=new Cn;dt.x&&(je.matrixAutoUpdate=!1,je.matrix.set(...dt.x));let at=new Yt(Ve[dt.m].geom,q);at.renderOrder=3,je.add(at),We.add(je),We.userData.n=dt.n,b.add(We)}return Pt(),{added:$e,removed:ge}}let qt=(y,k)=>{let U=n.getBoundingClientRect(),J=Math.max(28,.08*Math.min(U.width,U.height));return y-U.left<J||U.right-y<J||k-U.top<J||U.bottom-k<J},En=(y,k)=>{let U=n.getBoundingClientRect();return Math.atan2(k-U.top-U.height/2,y-U.left-U.width/2)},zt=y=>Math.atan2(Math.sin(y),Math.cos(y)),vn=(y,k)=>{let U=hr()?null:G(y,k);return U?U.h.point.clone():null},cn=null,$t=null,rn=!1,li=null,In=null;function Cs(y,k){let U=n.getBoundingClientRect(),J=Math.abs(k.x-y.x),ke=Math.abs(k.y-y.y);if(J<6||ke<6)return;let Ee=(y.x+k.x)/2,Ke=(y.y+k.y)/2,Oe=vn(Ee,Ke);gt(U.left+U.width/2-Ee,U.top+U.height/2-Ke,Oe),Se(Math.max(J/U.width,ke/U.height),U.left+U.width/2,U.top+U.height/2,Oe&&Oe.clone())}let en=new Map,Kt=null,qr=0,Rs=0,Vt=0,Is=0,lr=null,Yr=0,hr=()=>(St?._tris||0)>(e.hoverLimit??1e7);function dr(y,k){lr=[y,k],!(Yr||e.hover===!1)&&(Yr=requestAnimationFrame(()=>{Yr=0,!(!lr||en.size||hr())&&Zt(mt(...lr))}))}let ur=e.rim!==!1;n.addEventListener("contextmenu",y=>y.preventDefault()),n.addEventListener("pointerdown",y=>{y.preventDefault(),n.focus({preventScroll:!0});try{n.setPointerCapture(y.pointerId)}catch{}if(en.set(y.pointerId,{x:y.clientX,y:y.clientY}),qr=0,Is=y.button,en.size===1&&rn&&y.button===0){Kt="box",li={x:y.clientX,y:y.clientY},In=Object.assign(document.createElement("div"),{className:"cv-zbox"}),i.append(In);return}if(en.size===1&&(Kt=y.button===1||y.shiftKey||y.button===2&&(y.ctrlKey||y.metaKey)?"pan":y.altKey||ur&&qt(y.clientX,y.clientY)?"roll":"orbit"),en.size===1)Kt!=="roll"&&(cn=vn(y.clientX,y.clientY));else{Kt="pinch";let k=[...en.values()];Rs=Math.hypot(k[0].x-k[1].x,k[0].y-k[1].y),Vt=Math.atan2(k[1].y-k[0].y,k[1].x-k[0].x)}i.classList.toggle("cv-rolling",Kt==="roll")}),n.addEventListener("mousedown",y=>{y.button===1&&y.preventDefault()});let Zc=(y,k)=>{Jn={x:y,y:k}},Jn=null,Xi=null,Li=null,$r=0;window.addEventListener("keydown",yi),window.addEventListener("keyup",yi),window.addEventListener("blur",gn);function yi(y){y.key==="Alt"&&(Jn&&y.preventDefault(),y.type==="keyup"&&gn())}n.addEventListener("pointermove",y=>{Zc(y.clientX,y.clientY),an.length&&!en.size&&(y.altKey?$r||($r=requestAnimationFrame(()=>{$r=0,Jn&&an.length&&!G(Jn.x,Jn.y,!0)&&gn()})):gn());let k=en.get(y.pointerId);if(!k){en.size||(ur&&i.classList.toggle("cv-rim",qt(y.clientX,y.clientY)),y.pointerType==="mouse"&&dr(y.clientX,y.clientY));return}let U=y.clientX-k.x,J=y.clientY-k.y,ke=En(k.x,k.y);if(k.x=y.clientX,k.y=y.clientY,qr+=Math.abs(U)+Math.abs(J),Kt==="box"){let Ee=i.getBoundingClientRect();Object.assign(In.style,{left:Math.min(li.x,k.x)-Ee.left+"px",top:Math.min(li.y,k.y)-Ee.top+"px",width:Math.abs(k.x-li.x)+"px",height:Math.abs(k.y-li.y)+"px"})}else if(Kt==="orbit")he(-U*.0075,-J*.0075,cn);else if(Kt==="roll")Fe(zt(En(k.x,k.y)-ke));else if(Kt==="pan")gt(U,J,cn);else if(Kt==="pinch"&&en.size>=2){let Ee=[...en.values()],Ke=Math.hypot(Ee[0].x-Ee[1].x,Ee[0].y-Ee[1].y),Oe=Math.atan2(Ee[1].y-Ee[0].y,Ee[1].x-Ee[0].x);Fe(zt(Oe-Vt)),Vt=Oe,gt(U/2,J/2),Rs>0&&Ke>0&&Se(Rs/Ke,(Ee[0].x+Ee[1].x)/2,(Ee[0].y+Ee[1].y)/2),Rs=Ke}}),n.addEventListener("pointerleave",()=>{en.size||i.classList.remove("cv-rim"),lr=null,Jn=null,gn(),Zt(null)});let Zr=y=>{if(!en.has(y.pointerId))return;if(Kt==="box"){let U=en.get(y.pointerId);en.delete(y.pointerId);try{n.releasePointerCapture(y.pointerId)}catch{}In?.remove(),In=null,Kt=null,Ps.zoomBox(!1),y.type==="pointerup"&&Cs(li,U);return}let k=en.size===1&&qr<6&&y.type==="pointerup";en.delete(y.pointerId);try{n.releasePointerCapture(y.pointerId)}catch{}Kt=en.size===1?"orbit":null,cn=null,i.classList.remove("cv-rolling"),k&&Is===1?Xi&&y.timeStamp-Xi.t<450&&Math.hypot(y.clientX-Xi.x,y.clientY-Xi.y)<8?(Xi=null,de()):Xi={x:y.clientX,y:y.clientY,t:y.timeStamp}:Xi=null,k&&Is===2?Ge("menu",{x:y.clientX,y:y.clientY}):k&&Is===0&&Ge("tap",{x:y.clientX,y:y.clientY,shift:y.shiftKey,ctrl:y.ctrlKey||y.metaKey})};n.addEventListener("pointerup",Zr),n.addEventListener("pointercancel",Zr),n.addEventListener("lostpointercapture",Zr),n.addEventListener("wheel",y=>{if(y.altKey&&!y.ctrlKey&&!y.metaKey){y.preventDefault();let U=y.deltaY||y.deltaX;if(!U)return;let J=Li;if(!J||y.timeStamp-J.t>150||Math.sign(U)!==J.s)Li={t:y.timeStamp,s:Math.sign(U),sum:0,last:y.timeStamp};else{if(J.t=y.timeStamp,J.sum+=Math.abs(U)*(y.deltaMode===1?16:1),J.sum<60||y.timeStamp-J.last<90)return;J.sum=0,J.last=y.timeStamp}mn(y.clientX,y.clientY,U>0);return}if(e.wheel==="ctrl"&&!y.ctrlKey&&!y.metaKey&&!document.fullscreenElement?.contains(i))return;y.preventDefault();let k=y.deltaY*(y.deltaMode===1?16:y.deltaMode===2?120:1);(!$t||Math.hypot(y.clientX-$t.x,y.clientY-$t.y)>3||y.timeStamp-$t.t>400)&&($t={x:y.clientX,y:y.clientY,p:vn(y.clientX,y.clientY)}),$t.t=y.timeStamp,Se(Math.exp(Math.max(-150,Math.min(150,k))*(y.ctrlKey?.012:.0016)),y.clientX,y.clientY,$t.p)},{passive:!1}),n.addEventListener("dblclick",()=>{ee.axis!=="off"&&(ee.flip=!ee.flip,Pt(),Ie())});let Vo=new Map([[_,1.1],[N,1],[we,1.8],[Ue,3],[Ae,2.5]]),Jr=()=>{let y=i.clientWidth,k=i.clientHeight;if(!y||!k)return;t.setSize(y,k,!1);let U=t.getDrawingBufferSize(new At);for(let J of H)J.resolution.copy(U),J.linewidth=(Vo.get(J)||1)*S();Ce()},Kr=new ResizeObserver(Jr);Kr.observe(i),function y(){Je||(requestAnimationFrame(y),Qe&&(Qe=!1,t.render(s,a),Ge("frame")))}(),Jr();let qi=y=>+y.toFixed(4);function Ho(){return{q:xe.q.toArray().map(qi),t:xe.target.toArray().map(qi),d:qi(xe.dist),o:ee.ortho?1:0,e:ee.edges?1:0,te:ee.tangent?1:0,ph:ee.photo?1:0,x:qi(ee.explode),s:ee.axis==="off"?null:{n:ee.normal.toArray().map(qi),at:qi(ee.at),f:ee.flip?1:0,p:ee.preset},hide:D.filter(y=>!y.on).map(y=>y.k),see:D.filter(y=>y.see).map(y=>y.k),pose:un()?Object.fromEntries(it.filter(y=>y.joint).map(y=>[y.n,qi(y.q)])):void 0}}function Wn(y){if(y){if(y.q&&xe.q.fromArray(y.q).normalize(),y.t&&xe.target.fromArray(y.t),y.d&&(xe.dist=y.d),y.o!==void 0&&(ee.ortho=!!y.o),y.e!==void 0&&(ee.edges=!!y.e),y.te!==void 0&&(ee.tangent=!!y.te),y.x!==void 0&&(ee.explode=y.x),y.hide){let k=new Set(y.hide);for(let U of D)U.on=!k.has(U.k)}if(y.see){let k=new Set(y.see);for(let U of D)U.see=k.has(U.k)}for(let k of it)k.joint&&(k.q=y.pose?.[k.n]??k.joint.home??0);xt(),y.s?(ee.normal.fromArray(y.s.n),ee.axis="n",ee.at=y.s.at,ee.flip=!!y.s.f,ee.preset=y.s.p??-1):y.s===null&&(ee.axis="off"),y.ph!==void 0&&!!y.ph!==ee.photo&&le(!!y.ph),Pt(),Ce()}}let Ps={THREE:gh,renderer:t,scene:s,canvas:n,host:i,get camera(){return a},get model(){return St},get items(){return D},state:ee,cam:xe,clip:f,cutLines:be,get cutRange(){return tt},edgeMat:_,load(y,k={}){ut(y,!!k.keepView)},view:pe,fit:de,snap:Q,turn:he,roll:Fe,pan:gt,zoom:Se,faceCut:Ie,section:ti,preset:xi,place:Ce,setExplode(y){ee.explode=+y||0,Pt(),Ce()},setEdges(y){ee.edges=!!y,Pt()},setTangent(y){ee.tangent=!!y,Pt()},setPhoto:le,setOrtho(y){ee.ortho=!!y,Ce()},setCut(y){ee.at=y,ee.preset=-1,Pt()},flipCut(){ee.flip=!ee.flip,Pt()},show(y,k=!0){let U=new Set([].concat(y));for(let J of D)(U.has(J.p.n)||U.has(J.k))&&(J.on=k);Pt()},showAll(){for(let y of D)y.on=!0;Pt()},setSeeThrough(y,k){for(let U of[].concat(y))D[U]&&(D[U].see=!!k);Pt()},clearSeeThrough(){for(let y of D)y.see=!1;Pt()},get zoomBoxArmed(){return rn},emit:Ge,get hovered(){return E},get bodies(){return it},get joints(){return it.filter(y=>y.joint).map(y=>({n:y.joint.n||y.n,body:y.n,q:y.q,lo:y.joint.lo??-180,hi:y.joint.hi??180,home:y.joint.home??0,type:y.joint.type||"turn"}))},setJoint:fn,resetPose(){for(let y of it)y.joint&&(y.q=y.joint.home??0);xt(),Pt(),Ce(),Ge("pose",null)},zoomBox(y=!0){rn=!!y,i.classList.toggle("cv-boxing",rn)},only(y){let k=new Set([].concat(y));for(let U of D)U.on=k.has(U.p.n)||k.has(U.k);Pt()},refresh:Pt,shown:wn,get under(){return ee.under},setUnder(y){return y&&D.every(k=>k.on)?!1:(!!y!==ee.under&&(gn(),ee.under=!!y,Pt(),Ge("side",ee.under?"under":"up")),!0)},ghostStep(y){return Jn?mn(Jn.x,Jn.y,y):!1},clearGhosts:gn,get ghosts(){return an.map(y=>y.k)},select:j,hitAt:G,pointAt:Sn,pickAt:mt,toScreen:Ut,perPixel:Te,compare:Jt,getState:Ho,setState:Wn,theme:w,get picked(){return Dt},get selection(){return v},setSelection:yt,toggle:ot,hover:Zt,entity:pt,marks:V,facesOf:Hc,clearSelection(){yt([])},on(y,k){return(ct[y]||(ct[y]=[])).push(k),()=>{ct[y]=ct[y].filter(U=>U!==k)}},redraw(){Qe=!0},renderNow(){t.render(s,a)},dispose(){Je=!0,window.removeEventListener("keydown",yi),window.removeEventListener("keyup",yi),window.removeEventListener("blur",gn),Kr.disconnect(),t.dispose(),n.remove()}};return Ps}async function Bo(i,e={}){let t=i.THREE,{renderer:n,scene:s}=i,r=e.style||"light",o=n.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=i.host.clientWidth||800,l=i.host.clientHeight||600,u=e.scale||2,h=Math.round((e.width||c)*u),f=Math.round((e.height||l)*u),m=Math.min(1,a/h,a/f,Math.sqrt(4e7/(h*f)));if(m<1){if(e.ortho)throw new Error(`${h} x ${f} px is more than this browser renders (${a} px a side)`);h=Math.floor(h*m),f=Math.floor(f*m),u*=m}let d=e.ink??Math.max(1,.9*u),b=Math.cos((e.crease??28)*Math.PI/180),g=e.background??"#ffffff",p=g==="transparent",M=i.camera,R={l:M.left,r:M.right,t:M.top,b:M.bottom,a:M.aspect};if(e.ortho){let ie=t.Vector3,ye=e.ortho,he=new ie(...ye.center),Fe=new ie(...ye.look).normalize(),_e=new ie(...ye.up).normalize(),st=h/2/ye.pxPerUnit,B=f/2/ye.pxPerUnit,pe=new t.Box3;for(let Pe of i.items)Pe.holder.visible&&pe.expandByObject(Pe.holder);let Q=pe.isEmpty()?1e3:pe.getSize(new ie).length()+he.distanceTo(pe.getCenter(new ie)),de=2*Q+10;M=new t.OrthographicCamera(-st,st,B,-B,.1,2*de+2*Q),M.position.copy(he).addScaledVector(Fe,-de),M.up.copy(_e),M.lookAt(he),M.updateProjectionMatrix(),M.updateMatrixWorld();let Ie=s.children.find(Pe=>Pe.isDirectionalLight);Ie&&(Ie.position.copy(M.position).addScaledVector(new ie().setFromMatrixColumn(M.matrixWorld,0),-.4*de).addScaledVector(new ie().setFromMatrixColumn(M.matrixWorld,1),.6*de),Ie.target.position.copy(he),Ie.target.updateMatrixWorld())}else{if(M.isOrthographicCamera){let ie=(M.top-M.bottom)/2;M.left=-ie*h/f,M.right=ie*h/f}else M.aspect=h/f;M.updateProjectionMatrix()}let S=i.items,F=[],L=ie=>{ie&&ie.visible&&(ie.visible=!1,F.push(ie))};for(let ie of S)L(ie.line),L(ie.soft);for(let ie of i.marks||[])L(ie);L(i.cutLines);let I=s.background,z=n.toneMapping,T=n.outputColorSpace,_=new t.WebGLRenderTarget(h,f,{stencilBuffer:!0,depthBuffer:!0}),N=(ie,ye,he)=>{let Fe=S.map(pe=>pe.mesh.material),_e=S.map(pe=>pe.cap.material),st=S.map(pe=>pe.mesh.visible);S.forEach((pe,Q)=>{let de=ie(pe,Q);de?pe.mesh.material=de:pe.mesh.visible=!1,pe.cap.material=ye(pe,Q)}),s.background=new t.Color(he),n.toneMapping=t.NoToneMapping,n.setRenderTarget(_),n.clear(),n.render(s,M);let B=new Uint8Array(h*f*4);return n.readRenderTargetPixels(_,0,0,h,f,B),n.setRenderTarget(null),S.forEach((pe,Q)=>{pe.mesh.material=Fe[Q],pe.cap.material=_e[Q],pe.mesh.visible=st[Q]}),B},H={clippingPlanes:[i.clip],side:t.DoubleSide},W=(ie,ye)=>{let he=ie.capMat.clone();return he.color=new t.Color(ye),he.transparent=!1,he.opacity=1,he.toneMapped=!1,he},q=[],re=ie=>(q.push(ie),ie),$={},Y=performance.now(),we=ie=>{let ye=performance.now();$[ie]=Math.round(ye-Y),Y=ye},be=N((ie,ye)=>ie.p.a<1?null:re(new t.MeshBasicMaterial({color:ye+1,toneMapped:!1,...H})),(ie,ye)=>re(W(ie,8388608|ye+1)),0),Ye=i.clip.normal.clone().transformDirection(M.matrixWorldInverse),He=new t.Color(Ye.x*.5+.5,Ye.y*.5+.5,Ye.z*.5+.5),ht=N(ie=>ie.p.a<1?null:re(new t.MeshNormalMaterial(H)),ie=>re(W(ie,He)),0);_.dispose();let ce=null;try{let ie=new t.WebGLRenderTarget(h,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),ye=B=>{let pe=B.capMat,Q=new t.MeshDepthMaterial({side:t.DoubleSide});for(let de of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])Q[de]=pe[de];return re(Q)},he=S.map(B=>B.mesh.material),Fe=S.map(B=>B.cap.material),_e=S.map(B=>B.mesh.visible);S.forEach(B=>{B.p.a<1||B.see?B.mesh.visible=!1:B.mesh.material=re(new t.MeshDepthMaterial(H)),B.cap.material=ye(B)}),s.background=new t.Color(0),n.setRenderTarget(ie),n.clear(),n.render(s,M);let st=new Float32Array(h*f*4);n.readRenderTargetPixels(ie,0,0,h,f,st),n.setRenderTarget(null),S.forEach((B,pe)=>{B.mesh.material=he[pe],B.cap.material=Fe[pe],B.mesh.visible=_e[pe]}),ie.dispose(),ce=st}catch{ce=null}we("id, normal and depth passes");let ve=document.createElement("canvas");ve.width=h,ve.height=f;let Ue=ve.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":g),n.toneMapping=z,r==="lines")Ue.fillStyle=p?"#ffffff":g,Ue.fillRect(0,0,h,f);else{let ie=S.map(_e=>_e.mesh.material),ye=S.map(_e=>_e.cap.material);r==="light"&&S.forEach(_e=>{let st=new t.Color(_e.p.c).lerp(new t.Color(1,1,1),.72);_e.mesh.material=re(new t.MeshStandardMaterial({color:st,roughness:.9,metalness:0,transparent:_e.p.a<1||!!_e.see,opacity:_e.see?.15:_e.p.a,depthWrite:_e.p.a>=1&&!_e.see,...H,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),_e.cap.material=re(W(_e,"#ffffff"))});let he=n.getPixelRatio(),Fe=n.getSize(new t.Vector2);n.setPixelRatio(1),n.setSize(h,f,!1),n.render(s,M),Ue.drawImage(n.domElement,0,0),n.setPixelRatio(he),n.setSize(Fe.x,Fe.y,!1),S.forEach((_e,st)=>{_e.mesh.material=ie[st],_e.cap.material=ye[st]})}for(let ie of q)ie.dispose();s.background=I,n.toneMapping=z,n.outputColorSpace=T;for(let ie of F)ie.visible=!0;e.ortho?i.place():(Object.assign(M,{left:R.l,right:R.r,top:R.t,bottom:R.b}),R.a&&(M.aspect=R.a),M.updateProjectionMatrix()),i.redraw(),we("shading");let Ae=Ue.getImageData(0,0,h,f),ee=Ae.data,xe=h*f,qe=new Int32Array(xe),wt=new Float32Array(xe),it=new Float32Array(xe),St=new Float32Array(xe);for(let ie=0;ie<f;ie++)for(let ye=0;ye<h;ye++){let he=((f-1-ie)*h+ye)*4,Fe=ie*h+ye;qe[Fe]=be[he]<<16|be[he+1]<<8|be[he+2],wt[Fe]=ht[he]/127.5-1,it[Fe]=ht[he+1]/127.5-1,St[Fe]=ht[he+2]/127.5-1}F0(qe,h,f);let D=new Uint8Array(xe),Dt=(ie,ye)=>qe[ie]!==qe[ye]||qe[ie]&&wt[ie]*wt[ye]+it[ie]*it[ye]+St[ie]*St[ye]<b,Qe=null,tt=0;if(ce){Qe=new Float32Array(xe);let ie=M.near,ye=M.far,he=M.isOrthographicCamera;for(let Fe=0;Fe<f;Fe++)for(let _e=0;_e<h;_e++){let st=1-ce[((f-1-Fe)*h+_e)*4];Qe[Fe*h+_e]=he?ie+st*(ye-ie):ie*ye/(ye-st*(ye-ie))}tt=(e.stepPx??1)*(he?(M.top-M.bottom)/f:2*Math.tan(M.fov*Math.PI/360)/f)}let Je=(ie,ye,he,Fe)=>{if(!Qe||!qe[ie]||!qe[ye]||!qe[he]||!qe[Fe])return;let _e=M.isOrthographicCamera?tt:tt*Qe[ye],st=Qe[ye]-Qe[ie],B=Qe[he]-Qe[ye],pe=Qe[Fe]-Qe[he];Math.abs(B)>_e&&Math.abs(B-st)>_e&&Math.abs(B-pe)>_e&&(D[B>0?ye:he]=1)};for(let ie=0;ie<f;ie++)for(let ye=0;ye<h;ye++){let he=ie*h+ye;ye+1<h&&Dt(he,he+1)&&(D[he]=1),ie+1<f&&Dt(he,he+h)&&(D[he]=1),ye>0&&ye+2<h&&Je(he-1,he,he+1,he+2),ie>0&&ie+2<f&&Je(he-h,he,he+h,he+2*h)}let ct=B0(D,h,f,d),Ge=e.hatch??r!=="shaded",P=Math.max(5,7*u),w=Math.max(.6,.45*u),Z=O0(e.inkColor||"#1a1a1a"),ue=r==="shaded"?.6:1;for(let ie=0;ie<xe;ie++){let ye=ie*4,he=ct[ie]/255*ue,Fe=qe[ie];if(Ge&&Fe&8388608){let _e=Fe&65535,st=ie%h,B=ie/h|0,pe=(_e%2?st+B:st-B+1e6)+_e*2.3*u,Q=Math.abs((pe%P+P)%P-P/2);he=Math.max(he,Math.min(1,Math.max(0,w-(P/2-Q)+.5))*.55)}if(he>0)for(let _e=0;_e<3;_e++)ee[ye+_e]=ee[ye+_e]*(1-he)+Z[_e]*he;p&&(ee[ye+3]=Fe||ct[ie]?255:0)}Ue.putImageData(Ae,0,0),we("ink");let K=M.isOrthographicCamera,le=K?f/(M.top-M.bottom):null;M.updateMatrixWorld();let Ce=ie=>new t.Vector3().setFromMatrixColumn(M.matrixWorld,ie).normalize(),Te=Ce(2).negate(),Re=M.position.clone(),gt=e.ortho?new t.Vector3(...e.ortho.center):i.cam?.target||Re;Re.addScaledVector(Te,gt.clone().sub(Re).dot(Te));let Se={right:Ce(0).toArray(),up:Ce(1).toArray(),look:Te.toArray(),centre:Re.toArray()};(e.scaleBar??!0)&&K&&z0(Ue,h,f,le,u,i.model?.units||"mm"),e.label&&(Ue.font=`${Math.round(12*u)}px system-ui, sans-serif`,Ue.fillStyle="#333",Ue.fillText(e.label,14*u,22*u));let ze=await new Promise(ie=>ve.toBlob(ie,"image/png"));return we("png"),{blob:ze,width:h,height:f,pxPerUnit:le,frame:Se,canvas:ve,ids:e.ids?qe:void 0,timing:$}}function F0(i,e,t){for(let n=0;n<2;n++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=i[a],l=i[a-1],u=i[a+1],h=i[a-e],f=i[a+e];if(!((l===c)+(u===c)+(h===c)+(f===c)>1)){for(let m of[l,u,h,f])if(m!==c&&(l===m)+(u===m)+(h===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)i[s[r]]=s[r+1]}}function O0(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function B0(i,e,t,n){let s=Math.max(0,Math.ceil(n/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<i.length;a++)r[a]=i[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let l=-1e9,u=c*e;for(let h=0;h<e;h++)i[u+h]?l=h:h-l<=s&&(a[u+h]=1);l=1e9;for(let h=e-1;h>=0;h--)i[u+h]?(l=h,a[u+h]=1):l-h<=s&&(a[u+h]=1)}for(let c=0;c<e;c++){let l=-1e9;for(let u=0;u<t;u++){let h=u*e+c;a[h]&&(l=u),u-l<=s&&(r[h]=255)}l=1e9;for(let u=t-1;u>=0;u--){let h=u*e+c;a[h]&&(l=u),l-u<=s&&(r[h]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let l=a*e+c;if(r[l]){o[l]=255;continue}let u=r[l-1]+r[l+1]+r[l-e]+r[l+e]+(r[l-e-1]+r[l-e+1]+r[l+e-1]+r[l+e+1])/2;o[l]=Math.min(255,u/4)}return o}function z0(i,e,t,n,s,r){let o=e*.18/n,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,l=c*n,u=16*s,h=t-16*s,f=Math.max(1,1.5*s);i.fillStyle="#1a1a1a",i.fillRect(u,h-f,l,f);for(let m of[0,.5,1])i.fillRect(u+m*l-(m===1?f:0),h-(m===.5?4:7)*s,f,(m===.5?4:7)*s);i.font=`${Math.round(11*s)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(`${+c.toPrecision(3)} ${r}`,u,h-9*s)}var zo=new TextDecoder;async function V0(i){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Gc(i,e){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i))return i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength);if(typeof Blob<"u"&&i instanceof Blob)return i.arrayBuffer();let t=await fetch(i,{cache:"no-cache"});if(!t.ok)throw new Error(`${i}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let n=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:l,value:u}=await r.read();if(l)break;s.push(u),o+=u.length,e(o,n)}let a=new Uint8Array(o),c=0;for(let l of s)a.set(l,c),c+=l.length;return a.buffer}async function Wc(i,e=""){let t=new Uint8Array(i);t[0]===31&&t[1]===139&&(i=await V0(i),t=new Uint8Array(i));let n=zo.decode(t.subarray(0,5));if(n.startsWith("CVZ1"))return{kind:"model",model:H0(i)};if(Bu(i)||/^solid/i.test(n)&&/\.stl$/i.test(e))return{kind:"model",model:Ou(i,e)};let s=zo.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(zo.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:G0(r)}}if(/^solid/i.test(n))return{kind:"model",model:Ou(i,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function H0(i){let e=new DataView(i),t=e.getUint32(4,!0),n=JSON.parse(zo.decode(new Uint8Array(i,8,t))),s=8+t+(4-t%4)%4,r=(c,l)=>c?new l(i,s+c[0],c[1]/l.BYTES_PER_ELEMENT):null,o=(c,l)=>{let u=new Float32Array(c.length),h=[0,1,2].map(f=>(l[f+3]-l[f])/65535);for(let f=0;f<c.length;f+=3)for(let m=0;m<3;m++)u[f+m]=l[m]+c[f+m]*h[m];return u},a=n.meshes.map(c=>{let l=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:l instanceof Uint32Array?l.slice():Uint32Array.from(l),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?Fu(c.f):null,edgeInfo:c.g?Fu(c.g):null}});return bh(n,a)}function Fu(i){let e=0;return i.map(([t,n,s,...r])=>{let o={t0:e,n:t,type:n,size:s,v:r};return e+=t,o})}function G0(i){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=i.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),n=i.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return bh({...i,parts:n},t)}function bh(i,e){return{title:i.title||"",units:i.units||"mm",note:i.note||"",time:i.time||"",v:i.v,views:i.views||[],meta:i.meta||{},out:i.out,bodies:i.bodies||[],meshes:e,parts:i.parts.map((t,n)=>({n:t.n||`part ${n+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??n,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function Bu(i){return i.byteLength<84?!1:84+new DataView(i).getUint32(80,!0)*50===i.byteLength}function Ou(i,e){let t;if(Bu(i)){let a=new DataView(i),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let l=0;l<c;l++)for(let u=0;u<9;u++)t[l*9+u]=a.getFloat32(84+l*50+12+u*4,!0)}else{let a=[...zo.decode(i).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let n=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],l=n.get(c);l===void 0&&(l=s.length/3,n.set(c,l),s.push(t[a],t[a+1],t[a+2])),r[a/3]=l}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return bh({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var W0="rgba(255,255,255,0.82)";function Mh(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)e=Math.min(e,r),t=Math.min(t,o),n=Math.max(n,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(n)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function zu(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function Vu(i,e,t=0,n=0){i.beginPath(),e.forEach(([s,r],o)=>o?i.lineTo(s-t,r-n):i.moveTo(s-t,r-n)),i.closePath()}function wh(i,e,t){let[n,s,r,o]=Mh(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");Vu(c,e,n,s),c.clip();for(let l of i)c.drawImage(l,-n,-s);if(t){let l=c.getImageData(0,0,a.width,a.height),u=l.data;for(let h=0;h<u.length;h+=4)u[h]>244&&u[h+1]>244&&u[h+2]>244&&(u[h+3]=0);c.putImageData(l,0,0)}return{c:a,bx:n,by:s}}function Xc(i,e,t){let{c:n,bx:s,by:r}=wh([i.canvas],e.poly,t);i.save(),Vu(i,e.poly),t?(i.fillStyle=W0,i.fill()):(i.globalCompositeOperation="destination-out",i.fill()),i.restore(),i.drawImage(n,s+e.dx,r+e.dy)}async function Gu(i){if(i){let e=X0(i);if(await e.ping())return e}return Sh()}function X0(i){i=i.replace(/\/$/,"");let e=async s=>{let r=await fetch(i+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(i+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},n=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:i,where:"the sketches folder on this computer",async ping(){try{return(await fetch(i+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await n(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var q0="cadview-sketches",Hu=null;function Y0(){return Hu||(Hu=new Promise((i,e)=>{let t=indexedDB.open(q0,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})),Hu}async function Gi(i,e,t){let n=await Y0();return new Promise((s,r)=>{let o=n.transaction(i,e),a;Promise.resolve(t(...[].concat(i).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Wr=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});function Sh(){let i=(t,n,s)=>`${t.view}/${n}.${s}`,e=async t=>{let n=await Gi("files","readonly",s=>Wr(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(n.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,n){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Gi(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(n,s+"/picture")}),{set:"browser",view:s}},async sheet(t,n){let s=await Gi("pics","readonly",o=>Wr(o.get(n)));if(!s)throw new Error("no picture "+n+" in this browser");let r=s.req;return{set:"browser",view:n,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(n),views:[]}},async underlay(t){return Gi("files","readonly",n=>Wr(n.get(t.view+"/picture")))},async file(t,n,s){let r=await Gi("files","readonly",o=>Wr(o.get(i(t,n,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,n,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Gi(["files","pics"],"readwrite",(c,l)=>{if(c.put(a,i(t,n,s)),s==="png"){let u=l.get(t.view);u.onsuccess=()=>{let h=u.result;h&&(h.ink||(h.ink={}),h.ink[n]=/ink=1/.test(o),h.edited||(h.edited={}),h.edited[n]=/edited=1/.test(o),h.t=Date.now(),l.put(h))}}})},async del(t,n){await Gi("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(i(t,n,r))})},async gallery(){let t=await Gi("pics","readonly",s=>Wr(s.getAll())),n=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;n.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>$0(this,s.id,r)})}return n},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let n=await Gi("pics","readonly",r=>Wr(r.getAll())),s=0;for(let r of n){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),l=await t.importShot({...r.req,taken:r.taken},c),u=await t.sheet(l.set,l.view);for(let h of o){let f=await this.file(a,h,"under");f&&await t.save(u,h,"under",f),await t.save(u,h,"png",await this.file(a,h,"png"),`?ink=1&edited=${r.edited?.[h]?1:0}`);let m=await this.file(a,h,"json");m&&await t.save(u,h,"json",m)}s++}await Gi(["pics","files"],"readwrite",(c,l)=>{c.delete(r.id),l.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function $0(i,e,t){let n={view:e},[s,r,o]=await Promise.all([i.underlay(n),i.file(n,t,"under"),i.file(n,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),l=c.getContext("2d");return l.drawImage(a,0,0),o&&l.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var qc={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},Wu=[.3,.6,1.2],Xu=5,qu=.45,Z0=1200,J0="http://www.w3.org/2000/svg",K0={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Yu={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},bt=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(Boolean)),n},On=(i,e,t={})=>bt("button",{type:"button","data-tip":e,"aria-label":i?null:e.split(/[.:(]/)[0],text:i,...t}),As=(i,e,t={})=>On("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Yu[i]}</svg>`,...t}),j0=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error("picture did not load")),n.src=i}),Eh=(i,e)=>[(i[0]+e[0])/2,(i[1]+e[1])/2,(i[2]+e[2])/2],Yc=i=>new Promise(e=>i.toBlob(e,"image/png"));function $u(i,e){let t=e.say||(()=>{}),n=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,l=null,u=!1,h=!1,f=!1,m=[],d=v=>{let E=URL.createObjectURL(v);return m.push(E),E},b=async v=>v?j0(d(v)):null,g=Object.keys(qc).map(v=>On("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[v],{class:"cv-sk-ink","data-ink":v,onclick:()=>Qn(v)})),p=[0,1,2].map(v=>On("",["Fine (1)","Medium (2)","Bold (3)"][v],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][v]}px"></i>`,onclick:()=>{s.size=v,mn()}})),M={erase:As("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,Pt(!1)}}),lasso:On("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Yu.lasso}</svg><span>Lasso</span>`,onclick:()=>Pt(!s.select)}),undo:As("undo","Undo (Cmd+Z)",{onclick:()=>Z()}),redo:As("redo","Redo (Shift+Cmd+Z)",{onclick:()=>ue()}),zout:As("zout","Zoom out (\u2212)",{onclick:()=>wt(1/1.5)}),zpct:bt("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:As("zin","Zoom in (+)",{onclick:()=>wt(1.5)}),fit:As("fit","Fit (0, or a middle click)",{onclick:()=>{xe(),Ue=!1}}),fade:As("fade","Fade the picture under the ink (F)",{onclick:()=>{_.classList.toggle("cv-sk-faded"),M.fade.setAttribute("aria-pressed",String(_.classList.contains("cv-sk-faded")))}}),prev:On("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Ie(-1)}),which:bt("span",{class:"cv-sk-which"}),next:On("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Ie(1)}),add:On("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Pe()}),del:As("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>ut()}),list:On("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>xt()}),copy:On("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>fn()}),down:On("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>wn()}),send:On("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>pn(Y,M.send)}),help:On("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>pn(we,M.help)}),done:On("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>xi()})},R=bt("span",{class:"cv-sk-status",role:"status"}),S=bt("span",{class:"cv-sk-where"}),F=bt("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),L=bt("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Nt(r.set,L.value)}),I=(...v)=>bt("div",{class:"cv-sk-grp"},...v),z=bt("div",{class:"cv-sk-bar"},I(...g),I(M.erase,M.lasso),I(...p),I(M.undo,M.redo),I(M.zout,M.zpct,M.zin,M.fit,M.fade),I(L,M.prev,M.which,M.next,M.add,M.del),bt("div",{class:"cv-sk-gap"}),S,F,M.list,M.copy,M.down,M.send,M.help,R,M.done),T=bt("img",{alt:"",draggable:"false"}),_=bt("div",{class:"cv-sk-stage"},T),N=bt("div",{class:"cv-sk-cursor"}),H=bt("div",{class:"cv-sk-board"},_,N),W=bt("div",{class:"cv-sk-hint"}),q=bt("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),re=bt("select",{"aria-label":"Who gets it"}),$=bt("span",{class:"cv-sk-msg"}),fe=On("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>Rn()}),Y=bt("div",{class:"cv-sk-panel",hidden:!0},bt("b",{text:"Send to agent"}),bt("label",{},bt("span",{text:"To"}),re),q,bt("div",{class:"cv-sk-row"},$,On("Cancel","Close this",{onclick:()=>pn(Y,M.send,!1)}),fe)),we=bt("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),be=bt("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),Ye=[...i.classList].filter(v=>v==="cv-dark"||v==="cv-light").join(" "),He=bt("div",{class:`cv cv-sk ${Ye}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},z,H,W,Y,we,be),ht=()=>{let v=document.fullscreenElement||document.body;He.parentNode!==v&&v.append(He)};ht(),e.tips?.(He),document.addEventListener("fullscreenchange",ht);function ce(){let v=z.getBoundingClientRect(),E=v.width&&document.elementFromPoint(v.left+Math.min(40,v.width/2),v.top+v.height/2);return E&&!He.contains(E)&&(console.error("cadview sketch: toolbar covered by",E),He.parentNode.append(He),He.style.zIndex="2147483647"),!E||He.contains(E)}let ve=()=>H.getBoundingClientRect(),Ue=!1;function Ae(){_.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),M.zpct.textContent=Math.round(a.s*100)+"%",gn()}let ee=()=>{let v=ve();return Math.min((v.width-24)/r.width_px,(v.height-40)/r.height_px)};function xe(){if(!r)return;let v=ve(),E=ee();a={s:E,x:(v.width-r.width_px*E)/2,y:(v.height-28-r.height_px*E)/2},Ae()}function qe(v,E,V){Ue=!0;let se=Math.min(4,Math.max(ee()*.5,a.s*V)),me=se/a.s;a={s:se,x:v-(v-a.x)*me,y:E-(E-a.y)*me},Ae()}let wt=v=>{let E=ve();qe(E.width/2,E.height/2,v)},it=v=>{let E=ve();return[v.clientX-E.left,v.clientY-E.top]},St=v=>{let[E,V]=it(v);return[(E-a.x)/a.s,(V-a.y)/a.s]};function D(v,E){v.globalCompositeOperation=E.erase?"destination-out":"source-over",v.strokeStyle=v.fillStyle=qc[E.ink]||qc.black,v.lineCap=v.lineJoin="round"}function Dt(v,E,V){let se=V===1?E[0]:Eh(E[V-2],E[V-1]),me=E[V-1],Le=Eh(E[V-1],E[V]);v.lineWidth=Math.max(.5,me[2]),v.beginPath(),v.moveTo(se[0],se[1]),v.quadraticCurveTo(me[0],me[1],Le[0],Le[1]),v.stroke()}function Qe(v,E){let V=E.length;if(V===1){v.beginPath(),v.arc(E[0][0],E[0][1],Math.max(.5,E[0][2]/2),0,7),v.fill();return}let se=Eh(E[V-2],E[V-1]),me=E[V-1];v.lineWidth=Math.max(.5,me[2]),v.beginPath(),v.moveTo(se[0],se[1]),v.lineTo(me[0],me[1]),v.stroke()}let tt=(v,E,V)=>{v.save(),D(v,E),V(),v.restore()};function Je(v,E){if(E.move)return Xc(v,E,!1);tt(v,E,()=>{for(let V=1;V<E.pts.length;V++)Dt(v,E.pts,V);Qe(v,E.pts)})}function ct(v){let E=v.ctx;E.clearRect(0,0,v.canvas.width,v.canvas.height),v.base&&E.drawImage(v.base,0,0),v.strokes.forEach(V=>Je(E,V)),(v.uc||v.uEdited||v.strokes.some(V=>V.move))&&Se(v)}function Ge(v){let E=Wu[s.size]*(r.px_per_mm||4)*(l&&l.erase?Xu:1);return v.pointerType!=="pen"?E*.7:E*(.2+.8*Math.pow(v.pressure||0,.8))}function P(v){let[E,V]=St(v),se=Ge(v),me=l.pts,Le=l.sm;l.raw=[E,V,Le?Le[2]:se],Le?(Le[0]+=(E-Le[0])*qu,Le[1]+=(V-Le[1])*qu,Le[2]+=(se-Le[2])*.5):l.sm=[E,V,se];let nt=l.sm.map(Xe=>Math.round(Xe*10)/10),De=me[me.length-1];De&&Math.hypot(nt[0]-De[0],nt[1]-De[1])<.6||(me.push(nt),me.length>1&&tt(o.ctx,l,()=>Dt(o.ctx,me,me.length-1)))}function w(){if(!l)return;let v={ink:l.ink,erase:l.erase,pts:l.pts},E=l.raw;if(l=null,!v.pts.length)return;let V=v.pts[v.pts.length-1];E&&Math.hypot(E[0]-V[0],E[1]-V[1])>=.6&&(v.pts.push(E.map(se=>Math.round(se*10)/10)),tt(o.ctx,v,()=>Dt(o.ctx,v.pts,v.pts.length-1))),tt(o.ctx,v,()=>Qe(o.ctx,v.pts)),o.strokes.push(v),o.redo=[],he()}function Z(){if(!o?.strokes.length)return;Re();let v=o.strokes.pop();o.uDirty||(o.uDirty=!!v.move),o.redo.push(v),ct(o),he()}function ue(){if(!o?.redo.length)return;Re();let v=o.redo.pop();o.uDirty||(o.uDirty=!!v.move),o.strokes.push(v),ct(o),he()}let K={poly:null,lasso:null,grab:null,float:null},le=document.createElementNS(J0,"svg");le.setAttribute("class","cv-sk-sel"),le.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let Ce=v=>v?v.map(E=>E.join(",")).join(" "):"";function Te(){let[v,E,V]=le.children;E.setAttribute("points",Ce(K.poly)),V.setAttribute("points",Ce(K.lasso)),v.setAttribute("points",Ce(K.grab?.poly)),Zn()}function Re(){K.poly=K.lasso=K.grab=null,K.float?.remove(),K.float=null,Te()}async function gt(v){return v.uc||(v.uc=bt("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),v.uBase||(v.uBase=T)),v.uc}async function Se(v){let E=v.strokes.filter(me=>me.move);if(!E.length&&!v.uEdited){v.uc&&(v.uc.remove(),v.uc=null),v===o&&B();return}let V=await gt(v),se=V.getContext("2d");se.globalCompositeOperation="source-over",se.clearRect(0,0,V.width,V.height),se.drawImage(v.uBase,0,0),E.forEach(me=>Xc(se,me,!0)),v===o&&B()}function ze(v){let[E,V]=St(v);if(K.poly&&zu(K.poly,E,V)){let se=wh([o.uc||T,o.canvas],K.poly,!0);K.float=se.c,K.float.className="cv-sk-float",Object.assign(K.float.style,{left:se.bx+"px",top:se.by+"px"}),K.grab={x:E,y:V,poly:K.poly,bx:se.bx,by:se.by,dx:0,dy:0},B(),Te();return}K.poly=null,K.lasso=[[Math.round(E),Math.round(V)]],Te()}function ie(v){let[E,V]=St(v);if(K.grab){let se=K.grab;se.dx=Math.round(E-se.x),se.dy=Math.round(V-se.y),Object.assign(K.float.style,{left:se.bx+se.dx+"px",top:se.by+se.dy+"px"})}else if(K.lasso){let se=K.lasso[K.lasso.length-1];Math.hypot(E-se[0],V-se[1])>2/a.s&&K.lasso.push([Math.round(E),Math.round(V)]),Te()}}async function ye(){if(K.grab){let v=K.grab;if(K.grab=null,K.float?.remove(),K.float=null,v.dx||v.dy){let E={move:!0,poly:v.poly,dx:v.dx,dy:v.dy};o.strokes.push(E),o.redo=[],o.uDirty=!0,Xc(o.ctx,E,!1),await Se(o),K.poly=v.poly.map(([V,se])=>[V+v.dx,se+v.dy]),he()}Te()}else if(K.lasso){let v=K.lasso;K.lasso=null;let[,,E,V]=Mh(v);K.poly=v.length>3&&E*a.s>8&&V*a.s>8?v:null,Te()}}function he(){o&&(o.dirty=!0,_e("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Fe(o),Z0),mn())}async function Fe(v){if(clearTimeout(v.timer),!(!v.dirty||v.deleted)){v.dirty=!1,_e("saving");try{v.uDirty&&v.uc&&await n.save(r,v.n,"under",await Yc(v.uc)),v.uDirty=!1;let E=v.history.length+v.strokes.length>0||v.base?1:0;await n.save(r,v.n,"png",await Yc(v.canvas),`?ink=${E}&edited=${v.uc?1:0}`),await n.save(r,v.n,"json",new Blob([JSON.stringify({strokes:v.history.concat(v.strokes),resumed_from_png:!!v.base})],{type:"application/json"})),r.sheets.includes(v.n)||r.sheets.push(v.n),e.onSaved?.({set:r.set,view:r.view,n:v.n}),_e(v.dirty?"unsaved":n.kind==="browser"?"saved in this browser":"saved"),de()}catch(E){v.dirty=!0,_e("not saved, retrying: "+E.message,!0),clearTimeout(v.timer),v.timer=setTimeout(()=>Fe(v),4e3)}}}function _e(v,E){R.textContent=v,R.classList.toggle("cv-sk-err",!!E)}async function st(v){let E=bt("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),V={n:v,canvas:E,ctx:E.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(v)){try{V.base=await b(await n.file(r,v,"png"))}catch{}try{V.history=JSON.parse(await(await n.file(r,v,"json"))?.text()||"{}").strokes||[]}catch{}if(V.history.some(se=>se.move)){V.uEdited=!0;try{V.uBase=await b(await n.file(r,v,"under"))||void 0}catch{}}}return ct(V),V}function B(){for(let v of[..._.children])v!==T&&v.remove();T.style.visibility=o.uc?"hidden":"visible",o.uc&&_.append(o.uc),le.setAttribute("width",r.width_px),le.setAttribute("height",r.height_px),le.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),_.append(o.canvas,le),K.float&&_.append(K.float)}function pe(v){o=v,Re(),B(),v.T?(a={...v.T},Ae()):xe(),de(),mn()}let Q=()=>[...new Set([...r.sheets,o.n])].sort((v,E)=>v-E);function de(){if(!o)return;let v=Q(),E=v.indexOf(o.n);M.which.textContent=`sheet ${E+1}/${v.length}`,M.prev.disabled=E<=0,M.next.disabled=E>=v.length-1}async function Ie(v){let E=Q(),V=E[E.indexOf(o.n)+v];if(V===void 0)return;await Fe(o);let se=o.T,me=await st(V);me.T=se,pe(me)}async function Pe(){o.dirty=!0,await Fe(o);let v=await st(Math.max(0,...r.sheets,o.n)+1);v.T=o.T,pe(v),v.dirty=!0,await Fe(v)}async function ut(){let v=o;if(!confirm(`Delete sheet ${Q().indexOf(v.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(v.timer),v.dirty=!1,v.deleted=!0,Re();try{await n.del(r,v.n)}catch(se){_e("not deleted: "+se.message,!0);return}r.sheets=r.sheets.filter(se=>se!==v.n);let E=r.sheets.filter(se=>se<v.n).pop()??r.sheets[0]??1,V=await st(E);V.T=v.T,pe(V),_e("deleted (kept in deleted/)")}async function Nt(v,E,V,se){o?.dirty&&await Fe(o),_e("loading"),r=await n.sheet(v,E),T.src=d(V||await n.underlay(r)),await T.decode().catch(()=>{}),T.width=r.width_px,T.height=r.height_px,_.style.width=r.width_px+"px",_.style.height=r.height_px+"px",L.hidden=!(r.views?.length>1),L.textContent="";for(let me of r.views||[])L.append(bt("option",{value:me,text:me,selected:me===r.view}));S.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),S.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${n.where}`,F.hidden=n.kind!=="browser",o=null,Ue=!1,pe(await st(se??Math.max(1,...r.sheets))),_e(n.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(ce)}let Bt=!1;async function xt(v=be.hidden){if(be.hidden=!v,M.list.setAttribute("aria-expanded",String(v)),M.list.setAttribute("aria-pressed",String(v)),!!v){be.textContent="Loading\u2026";try{let E=await n.gallery(),V=(e.model||"").toLowerCase(),se=De=>!V||[De.model,De.version_name].some(Xe=>Xe&&Xe.toLowerCase()===V),me=Bt?E:E.filter(se);be.textContent="";let Le=bt("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([De,Xe])=>On(De,Xe?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Bt===Xe),onclick:()=>{Bt=Xe,xt(!0)}})));be.append(bt("div",{class:"cv-sk-lhead"},bt("b",{text:"Sketches"}),V?Le:null,bt("span",{class:"cv-sk-lnote",text:`${me.length} kept${n.kind==="browser"?" in this browser":""}`}),On("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>xt(!1)}))),me.length||be.append(bt("p",{text:Bt||!V?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let nt=new Map;for(let De of me){let Xe=(Bt?(De.model||De.set)+" \xB7 ":"")+(De.version?"v"+De.version+(De.version_name?" \xB7 "+De.version_name:""):De.version_name||"no version");nt.has(Xe)||nt.set(Xe,[]),nt.get(Xe).push(De)}for(let[De,Xe]of nt){let mt=bt("div",{class:"cv-sk-cards"});be.append(bt("h4",{text:De}),mt);for(let pt of Xe.slice(0,60)){let Xt=bt("img",{alt:""}),Ct=new Date(pt.t*1e3);mt.append(bt("button",{type:"button",class:"cv-sk-card","data-tip":`${pt.view}, sheet ${pt.n} \xB7 ${Ct.toLocaleString()}${pt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&pt.set===r.set&&pt.view===r.view&&pt.n===o?.n),onclick:async()=>{xt(!1),await Nt(pt.set,pt.view,null,pt.n)}},Xt,bt("span",{text:Ct.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Ct.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(pt.n>1?` \xB7 sheet ${pt.n}`:"")}))),pt.img().then(yt=>{Xt.src=d(yt)}).catch(()=>{})}}}catch(E){be.textContent="Could not list the sketches: "+E.message}}}function un(){let v=bt("canvas",{width:r.width_px,height:r.height_px}),E=v.getContext("2d");return E.drawImage(o.uc||T,0,0),E.drawImage(o.canvas,0,0),v}async function fn(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":Yc(un())})]),_e("copied: paste it anywhere")}catch(v){_e("not copied ("+v.message+"): use Download",!0)}}async function wn(){let v=bt("a",{href:d(await Yc(un())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(v),v.click(),v.remove()}async function an(){let v=await n.agents().catch(()=>[]);re.textContent="";for(let V of v)re.append(bt("option",{value:V.id,text:V.name}));let E=localStorage.getItem("cadview.agent");E&&v.some(V=>V.id===E)&&(re.value=E),fe.disabled=!v.length,v.length||($.textContent=n.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function Rn(){let v=re.value;localStorage.setItem("cadview.agent",v),fe.disabled=!0,$.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Fe(o),await new Promise(V=>setTimeout(V,1800));let E=await n.send({agent:v,set:r.set,view:r.view,n:o.n,note:q.value});q.value="",$.textContent=`Sent to ${E.to}.`,_e(`sent to ${E.to}`),setTimeout(()=>pn(Y,M.send,!1),1500)}catch(E){$.textContent="Not sent: "+E.message}fe.disabled=!1}function pn(v,E,V=v.hidden){for(let[se,me]of[[Y,M.send],[we,M.help]])se.hidden=se!==v||!V,me.setAttribute("aria-expanded",String(!se.hidden));V&&v===Y&&($.textContent="",an(),q.focus())}function Zn(){let v=s.select?K.grab?"lasso3":K.lasso?"looping":K.poly?"lasso2":"lasso1":"draw";W.textContent=K0[v],W.classList.toggle("cv-sk-hl",v!=="draw")}function mn(){g.forEach(v=>v.setAttribute("aria-pressed",String(!s.erase&&!s.select&&v.dataset.ink===s.ink))),p.forEach((v,E)=>v.setAttribute("aria-pressed",String(E===s.size))),M.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),M.lasso.setAttribute("aria-pressed",String(s.select)),H.classList.toggle("cv-sk-selecting",s.select),o&&(M.undo.disabled=!o.strokes.length,M.redo.disabled=!o.redo.length),Zn(),gn()}function gn(){if(!r)return;let v=Math.max(4,Wu[s.size]*(r.px_per_mm||4)*(s.erase?Xu:1)*a.s);N.style.width=N.style.height=v+"px",N.style.borderColor=s.erase?"rgba(0,0,0,.6)":qc[s.ink]}let Qn=v=>{s.ink=v,s.erase=s.select=!1,Re(),mn()},Pt=v=>{s.select=v,v||Re(),mn()};H.addEventListener("pointerdown",v=>{if(!(!o||c||l)){v.preventDefault();try{H.setPointerCapture(v.pointerId)}catch{}if(h||v.button===1||v.button===2||v.pointerType==="touch"){let[E,V]=it(v);c={x:E,y:V,tx:a.x,ty:a.y,s:a.s,zoom:v.button===1&&!h,moved:0},H.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&v.button===0?(u=!0,ze(v)):(v.button===0||v.button===5)&&(l={ink:s.ink,erase:s.erase||v.button===5||(v.buttons&32)!==0,pts:[],sm:null},P(v))}}),H.addEventListener("pointermove",v=>{let[E,V]=it(v);if(N.style.display="block",N.style.left=E+"px",N.style.top=V+"px",c){c.moved=Math.max(c.moved,Math.hypot(E-c.x,V-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},qe(c.x,c.y,Math.exp((c.y-V)/150))):(Ue=!0,a.x=c.tx+E-c.x,a.y=c.ty+V-c.y,Ae());return}if(u)return ie(v);if(!l)return;let se=v.getCoalescedEvents?v.getCoalescedEvents():[];(se.length?se:[v]).forEach(P)});let ci=()=>{c&&(c.zoom&&c.moved<4&&(xe(),Ue=!1),c=null,H.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,ye()),w()};H.addEventListener("pointerup",ci),H.addEventListener("pointercancel",ci),H.addEventListener("pointerleave",()=>{l||(N.style.display="none")}),H.addEventListener("contextmenu",v=>v.preventDefault()),H.addEventListener("wheel",v=>{v.preventDefault();let[E,V]=it(v);qe(E,V,Math.exp(-v.deltaY*(v.ctrlKey?.01:.0015)))},{passive:!1});let ei=new ResizeObserver(()=>{He.style.setProperty("--cv-sk-bar",z.offsetHeight+"px"),o&&!Ue&&xe()});ei.observe(H),ei.observe(z);let Wi=v=>v.target.closest?.("input, textarea, select, [contenteditable]");function Bn(v){if(Wi(v))return;v.stopPropagation();let E=v.metaKey||v.ctrlKey,V=v.key.toLowerCase();if(V===" "){h=!0,H.classList.add("cv-sk-pan"),v.preventDefault();return}if(E&&V==="z"){v.preventDefault(),v.shiftKey?ue():Z();return}if(E&&V==="y"){v.preventDefault(),ue();return}if(E&&V==="s"){v.preventDefault(),o&&(o.dirty=!0,Fe(o));return}if(E)return;let se={r:()=>Qn("red"),u:()=>Qn("blue"),g:()=>Qn("green"),k:()=>Qn("black"),e:()=>M.erase.click(),b:()=>{s.erase=!1,Pt(!1)},l:()=>Pt(!s.select),1:()=>{s.size=0,mn()},2:()=>{s.size=1,mn()},3:()=>{s.size=2,mn()},0:xe,"=":()=>wt(1.5),"+":()=>wt(1.5),"-":()=>wt(1/1.5),f:()=>M.fade.click(),"[":()=>Ie(-1),"]":()=>Ie(1),escape:()=>{be.hidden?!Y.hidden||!we.hidden?pn(Y,M.send,!1):K.poly||K.lasso?Re():xi():xt(!1)}};se[V]&&(v.preventDefault(),se[V]())}let cs=v=>{!Wi(v)&&v.key===" "&&(h=!1,H.classList.remove("cv-sk-pan"))},ti=v=>{o?.dirty&&v.preventDefault()};window.addEventListener("keydown",Bn,!0),window.addEventListener("keyup",cs,!0),window.addEventListener("beforeunload",ti);async function xi(){if(!f){if(o?.dirty&&(_e("saving"),await Fe(o),o.dirty)){_e("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,ei.disconnect(),window.removeEventListener("keydown",Bn,!0),window.removeEventListener("keyup",cs,!0),window.removeEventListener("beforeunload",ti),document.removeEventListener("fullscreenchange",ht),He.remove(),setTimeout(()=>m.forEach(v=>URL.revokeObjectURL(v)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}mn(),_e("loading");async function A(){n=await Gu(e.api||""),n.kind==="server"&&G(n);let v=e.set,E=e.view;e.shot&&({set:v,view:E}=await n.importShot(e.shot.req,e.shot.blob)),await Nt(v,E,e.shot?.blob)}async function G(v){try{let E=await Sh().syncTo(v);E&&t(`${E} sketch${E>1?"es":""} kept in this browser went to the sketches folder`)}catch(E){console.warn("cadview sketch: browser sketches not moved yet",E)}}let j=A().catch(v=>{_e("could not open the picture: "+v.message,!0),t?.("Sketch: "+v.message),console.error(v)});return{close:xi,ready:j,checkOnTop:ce,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:n?.kind}},toImg:(v,E)=>{let V=ve();return[(v-V.left-a.x)/a.s,(E-V.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Fe(o))}}var Q0=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],ex=64,tx=260;function Zu(i,e,{onHome:t}={}){let n=i.THREE,s=(S,F,L)=>{let I=document.createElement(S);return F&&(I.className=F),L&&(I.textContent=L),I},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[S,F,L,I]of Q0){let z=s("div","cv-cube-face");z.append(s("span","cv-cube-label",S));for(let T=0;T<3;T++)for(let _=0;_<3;_++){let N=[0,1,2].map(W=>F[W]+(_-1)*L[W]+(1-T)*I[W]),H=s("i","cv-cube-cell"+(_===1&&T===1?" mid":_!==1&&T!==1?" corner":" edge"));H.dataset.dir=N.join(","),H.dataset.tip=_===1&&T===1?`${S} view`:_!==1&&T!==1?"Look from this corner":"Look from between these two faces",z.append(H)}o.append(z),a.push({f:z,n:new n.Vector3(...F),u:new n.Vector3(...L),w:new n.Vector3(...I)})}let c=(S,F,L)=>{let I=s("button","cv-cube-btn "+S);return I.type="button",I.dataset.tip=F,I.setAttribute("aria-label",F.split(":")[0]),I.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${L}</svg>`,I},l=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),h=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,l,u,h),e.append(r);let f=new n.Quaternion,m=new n.Vector3,d=S=>(m.copy(S).applyQuaternion(f),[m.x,-m.y,m.z]);function b(){f.copy(i.cam.q).invert();let S=ex/2;for(let{f:F,n:L,u:I,w:z}of a){let T=d(I),_=d(z).map(H=>-H),N=d(L);F.style.transform=`matrix3d(${T[0]},${T[1]},${T[2]},0,${_[0]},${_[1]},${_[2]},0,${N[0]},${N[1]},${N[2]},0,${N[0]*S},${N[1]*S},${N[2]*S},1)`,F.classList.toggle("back",N[2]<.02)}}let g=0;function p(S,F){let L=i.cam.q.clone(),I=i.cam.target.clone(),z=i.cam.dist;i.view(S);let T=i.cam.q.clone(),_=i.cam.target.clone(),N=i.cam.dist,H=performance.now(),W=++g;i.cam.q.copy(L),i.cam.target.copy(I),i.cam.dist=z,i.place(),function q(re){if(W!==g)return;let $=Math.min(1,(re-H)/tx),fe=$<.5?2*$*$:1-(-2*$+2)**2/2;i.cam.q.slerpQuaternions(L,T,fe),i.cam.target.lerpVectors(I,_,fe),i.cam.dist=z+(N-z)*fe,i.place(),$<1?requestAnimationFrame(q):F?.()}(H)}let M=null;r.addEventListener("pointerdown",S=>{S.target.closest(".cv-cube-btn")||(S.preventDefault(),S.stopPropagation(),r.setPointerCapture(S.pointerId),M={x:S.clientX,y:S.clientY,moved:0,cell:S.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",S=>{if(!M)return;let F=S.clientX-M.x,L=S.clientY-M.y;M.x=S.clientX,M.y=S.clientY,M.moved+=Math.abs(F)+Math.abs(L),M.moved>3&&(g++,i.turn(-F*.012,-L*.012))});let R=()=>{M&&M.moved<=3&&M.cell&&p(M.cell.dataset.dir.split(",").map(Number)),M=null};return r.addEventListener("pointerup",R),r.addEventListener("pointercancel",()=>{M=null}),r.addEventListener("pointerover",S=>{let F=S.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(L=>L.classList.remove("hot")),F)for(let L of r.querySelectorAll(`[data-dir="${F.dataset.dir}"]`))L.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(S=>S.classList.remove("hot"))),l.onclick=()=>t?t():p([1,-1,1]),u.onclick=()=>{g++,i.roll(Math.PI/2)},h.onclick=()=>{g++,i.roll(-Math.PI/2)},i.on("frame",b),b(),{el:r,go:p,draw:b}}var Xr="cadview.views.",nx=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,Ju=i=>(i.p.g||"")+"/"+(i.label||i.p.n);function Ku(i){let e="",t=[],n=()=>{try{let u=JSON.parse(localStorage.getItem(Xr+e)||"[]");return Array.isArray(u)?u.filter(h=>h&&h.n&&h.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(Xr+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=i.getState(),h=b=>b.map(g=>Ju(i.items[g])),{hide:f,see:m,...d}=u;return{...d,hide:h(f),see:h(m)}}function o(u){let h=new Map(i.items.map(m=>[Ju(m),m.k])),f=m=>(m||[]).map(d=>h.get(d)).filter(d=>d!==void 0);i.setState({...u,x:u.x||0,s:u.s||null,hide:f(u.hide),see:f(u.see)})}function a(){let u=[],h=i.items.filter(d=>nx.test((d.p.g||"").replace(/[_/]/g," ")+" "+d.p.n.replace(/_/g," "))),f={x:0,s:null,see:[],hide:[],pose:i.getState().pose},m=(d,b)=>()=>{i.setState({...f,...d}),i.view("iso"),b?.()};return h.length&&h.length<i.items.length&&u.push({n:"Covers off",go:m({hide:h.map(d=>d.k)})}),u.push({n:"Cut in half",go:m({},()=>{i.section({axis:"y"}),i.view("iso")})}),i.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{i.setExplode(.6),i.fit()})}),u}function c(u,h=132,f=88){let m=i.getState();try{return u(),l(h,f,!0)}finally{i.setState(m),i.renderNow()}}function l(u=132,h=88,f=!1){i.renderNow();let m=i.canvas,d=document.createElement("canvas");d.width=u*2,d.height=h*2;let b=d.getContext("2d");b.fillStyle=getComputedStyle(i.host).backgroundColor,b.fillRect(0,0,d.width,d.height);let[g,p,M,R]=[0,0,m.width,m.height];if(f){let F=document.createElement("canvas"),L=F.width=160,I=F.height=Math.max(1,Math.round(160*m.height/m.width)),z=F.getContext("2d",{willReadFrequently:!0});z.drawImage(m,0,0,L,I);let T=z.getImageData(0,0,L,I).data,_=L,N=I,H=-1,W=-1;for(let q=0;q<I;q++)for(let re=0;re<L;re++){let $=4*(q*L+re);Math.abs(T[$]-T[0])+Math.abs(T[$+1]-T[1])+Math.abs(T[$+2]-T[2])+Math.abs(T[$+3]-T[3])>24&&(_=Math.min(_,re),H=Math.max(H,re),N=Math.min(N,q),W=Math.max(W,q))}if(H>=_){let q=m.width/L;[g,p,M,R]=[(_-2)*q,(N-2)*q,(H-_+5)*q,(W-N+5)*q]}}let S=f?Math.min(d.width/M,d.height/R):Math.max(d.width/M,d.height/R);return b.imageSmoothingQuality="high",b.drawImage(m,g,p,M,R,(d.width-M*S)/2,(d.height-R*S)/2,M*S,R*S),d.toDataURL("image/jpeg",.8)}return{open(u,h){if(u!==e){try{let f=localStorage.getItem(Xr+h);f&&u!==h&&!localStorage.getItem(Xr+u)&&(localStorage.setItem(Xr+u,f),localStorage.removeItem(Xr+h))}catch{}e=u,t=n()}},get list(){return t},suggested:a,picture:c,apply:o,add(u){let h={n:u,s:r(),img:l(),at:Date.now()};return t.push(h),s()?h:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(h=>h.n==="View "+u);)u++;return"View "+u},remove(u){let h=t.indexOf(u);return h<0?()=>{}:(t.splice(h,1),s(),()=>{t.splice(h,0,u),s()})}}}var ix=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),oe=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(s=>s!=null&&s!==!1)),n},Ot=(i,e,t={})=>oe("button",{type:"button","data-tip":e||null,"aria-label":t.label||(i&&i.trim()?null:e?e.split(":")[0]:null),text:i,...t}),Mn=(i,e)=>i&&i.setAttribute("aria-pressed",e?"true":"false"),Gn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};Gn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';Gn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Gn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Gn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Gn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';Gn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Gn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';Gn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';Gn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Gn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';Gn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';Gn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';var $n=(i,e,t={})=>{let n=Ot("",e,{class:"cv-ib",...t});return n.innerHTML=Gn[i],n},sx=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],rx=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],ox="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",ax=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],ju={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},cx=15e5;function Th(i,e={}){let t=e.ui||"full",n=t!=="none";i.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=oe("div",{class:"cv-view"}),r=oe("div",{class:"cv-msg hb-loading",role:"status"},oe("span",{class:"cv-spin","aria-hidden":"true"}),oe("span",{text:"Loading\u2026"})),o=oe("div",{class:"cv-rimband","aria-hidden":"true"}),a=x=>{let C=document.createElementNS("http://www.w3.org/2000/svg","svg");return C.setAttribute("class",x),C.setAttribute("aria-hidden","true"),C},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let l=a("cv-mline"),u=oe("div",{class:"cv-mlabel",hidden:!0}),h=oe("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=oe("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=oe("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,l,u,h,m,f);let d=_h(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:n&&e.hover!==!1}),b=null,g="",p=null,M=null,R=null,S=!1,F=!1,L=0,I=e.title||"",z=[],T=new Map,_={},N,H,W,q,re,$,fe,Y,we,be,Ye,He=oe("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),ht=oe("div",{class:"cv-corner"});if(t==="full"){N=oe("h1",{text:I||" "}),H=oe("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),q=Ot("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>at()}),W=oe("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},q),fe=Ot("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=$n("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),_.parts.append(oe("span",{text:"Parts"})),Y=oe("div",{class:"cv-stamp",role:"status",hidden:!0});let x=oe("div",{class:"cv-head",role:"banner"},oe("div",{class:"cv-chip"},_.parts,N,H,W,fe),Y);s.append(x),be=oe("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),Ye=oe("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),_.showAll=Ot("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=Ot("Expand","Open every level of the tree (click again to close them)"),_.treeType=Ot("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>cn("type")}),_.treeKin=Ot("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>cn("kin")});let C=oe("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=oe("b",{text:"Parts"}),_.undoVis=$n("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>dr(!1)}),_.redoVis=$n("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>dr(!0)}),we=oe("aside",{class:"cv-side","aria-label":"Parts"},oe("div",{class:"cv-sidehead"},_.treeTitle,C,_.undoVis,_.redoVis,_.expand,_.showAll),Ye,be),_.modeBox=C,i.append(oe("main",{class:"cv-main"},we,s))}else i.append(s);if(n){s.append(He,ht);let x=()=>{s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",ht.offsetWidth+"px"),t==="full"&&(s.classList.toggle("cv-stack",s.clientWidth<He.offsetWidth+380),s.style.setProperty("--cv-strip",He.offsetWidth+"px"),i.style.setProperty("--cv-top",He.offsetTop+He.offsetHeight+8+"px")),Je()},C=new ResizeObserver(x);C.observe(s),C.observe(ht),C.observe(He)}let ce=null;t==="full"&&(ce=Zu(d,s),_.flip=$n("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>qr()}),_.under=oe("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let ve=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),Ue=0,Ae=null,ee=null;function xe(x,C,O,te,ne=i){if(!x)return;ee=ne._tip,ee.textContent="",ee.append(oe("span",{text:x})),C&&ee.append(oe("kbd",{text:C})),ee.hidden=!1;let ae=ne.getBoundingClientRect(),Ne=ee.offsetWidth,Me=ee.offsetHeight;ee.style.left=Math.max(4,Math.min(O-ae.left+12,ae.width-Ne-4))+"px",ee.style.top=(te-ae.top+20+Me>ae.height?te-ae.top-Me-10:te-ae.top+20)+"px"}let qe=()=>{clearTimeout(Ue),ee&&(ee.hidden=!0),Ae=null};function wt(x){x._tip=oe("div",{class:"cv-tip",role:"tooltip",hidden:!0}),x.append(x._tip),x.addEventListener("pointerover",C=>{let O=C.target.closest?.("[data-tip]");!O||O===Ae||!x.contains(O)||(qe(),ve&&(Ae=O,Ue=setTimeout(()=>{Ae===O&&xe(O.dataset.tip,O.dataset.key,C.clientX,C.clientY,x)},450)))}),x.addEventListener("pointerout",C=>{Ae&&!Ae.contains(C.relatedTarget)&&qe()}),x.addEventListener("pointerdown",qe,!0)}wt(i),ee=i._tip;let it=null;d.canvas.addEventListener("pointermove",x=>{x.buttons||!ve||!n||x.pointerType!=="mouse"||(it=[x.clientX,x.clientY],clearTimeout(Ue),Ae||(ee.hidden=!0),Ue=setTimeout(()=>{let C=d.pickAt(...it);C&&!Ae&&xe(St(C),"",...it)},650))}),d.canvas.addEventListener("pointerleave",()=>{Ae||qe()});function St(x){let C=d.entity(x);if(!C)return"";let O=d.items[x.k],ne=C.kind==="face"&&(C.type==="c"||C.type==="s")||C.kind==="edge"&&C.type==="c"?` \u2300${me(2*C.r)}`:C.kind==="edge"?` ${me(C.length)} ${Le()}`:"",ae=d.selection.some(Ne=>Ne.k===x.k&&Ne.kind===x.kind&&Ne.i===x.i);return`${O.label||O.p.n} \xB7 ${x.cut?"cut face":zc(C)}${ne} \xB7 ${ae?"click to deselect":"click to select"}`}let D=null,Dt=null,Qe=!1,tt=()=>{D&&(D.pop.hidden=!0,Mn(D.b,!1),D=null,He.classList.remove("cv-open")),Qe=!1};function Je(){if(!D)return;let{pop:x,b:C}=D,O=x.style,te=8;He.classList.add("cv-open"),O.left=O.top=O.maxHeight="",O.maxWidth=s.clientWidth-2*te+"px";let ne=s.getBoundingClientRect(),ae=x.parentNode.getBoundingClientRect(),Ne=x.offsetHeight,Me=ne.bottom-te-(C.getBoundingClientRect().bottom+5),lt=Math.min(Ne,Math.max(Me,Math.min(220,ne.height-2*te)));O.maxHeight=lt+"px",O.left=Math.max(ne.left+te,Math.min(ae.left,ne.right-te-x.offsetWidth))-ae.left+"px",O.top=Math.min(C.getBoundingClientRect().bottom+5,ne.bottom-te-lt)-ae.top+"px"}let ct=()=>{Dt?.remove(),Dt=null};function Ge(x,C,O,te,ne="",ae=null){let Ne=$n(C,null,{class:"cv-ib cv-mb",label:x,"aria-haspopup":"true","aria-pressed":"false"}),Me=oe("div",{class:"cv-pop "+ne,hidden:!0,role:ne?"dialog":"menu","aria-label":x}),lt=oe("div",{class:"cv-menu"},Ne,Me),kt=()=>oe("div",{class:"cv-poph"},oe("b",{text:x}),O?oe("kbd",{text:O}):null);Me.append(kt()),te(Me,kt);let ki=0,Ah=Go=>{D?.pop!==Me&&(tt(),qe(),ae?.(),Me.hidden=!1,Mn(Ne,!0),D={pop:Me,b:Ne},Li(),Je()),Qe=Qe||Go};return Ne.onclick=()=>{clearTimeout(ki),D?.pop===Me&&Qe?tt():Ah(!0)},Me.addEventListener("pointerdown",()=>{D?.pop===Me&&(Qe=!0)}),lt.addEventListener("pointerenter",Go=>{clearTimeout(ki),Go.pointerType==="mouse"&&!Go.buttons&&!Qe&&(ki=setTimeout(()=>{Qe||Ah(!1)},D?60:140))}),lt.addEventListener("pointerleave",()=>{clearTimeout(ki),ki=setTimeout(()=>{D?.pop===Me&&!Qe&&tt()},280)}),lt}let P=(x,C,O,te={})=>oe("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:O,...te},oe("span",{text:x}),C?oe("kbd",{text:C}):null),w=(x,C,O)=>{let te=P(x,C,O,{role:"menuitemcheckbox","aria-checked":"false"});return te.prepend(oe("i",{class:"ck","aria-hidden":"true"})),te},Z=null,ue="type",K,le,Ce,Te,Re,gt,Se,ze,ie,ye,he,Fe,_e,st,B,pe,Q,de,Ie,Pe=Ku(d);t==="full"?(He.append(B=Ge("View","cube","Shift+V",x=>{Ie=oe("div",{class:"cv-saved"}),x.append(Ie,oe("i",{text:"Look from"}),oe("div",{class:"cv-from"},...ax.map(([C,O,te])=>Ot(C,null,{"data-tip":C+" view","data-key":te,onclick:()=>{tt(),d.section(null),d.view(O)}})))),x.append(oe("hr"),P("Fit everything","F",()=>{tt(),d.fit()}),P("Look at the selected face","N",()=>{tt(),ot()}),P("Zoom to a box","W",()=>{tt(),d.zoomBox(!0)}),P("Square up","Shift+N",()=>{tt(),d.snap()}),oe("hr"),ye=w("Parallel projection","O",()=>d.setOrtho(!d.state.ortho)))},"",()=>fn())),He.append(_e=Ge("Section","cut","Shift+X",x=>{K=oe("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let C of["off","x","y","z"])K.append(Ot(C==="off"?"Off":C.toUpperCase(),C==="off"?"No section":`Section across ${C.toUpperCase()}; press again to flip which side stays`,{"data-key":C==="off"?"Alt+0":"Alt+"+C.toUpperCase(),"data-ax":C,"aria-pressed":"false",onclick:()=>tn(C)}));le=oe("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[C,O]=d.cutRange;d.setCut(C+(O-C)*+le.value)},ondblclick:()=>d.setCut(0)}),Ce=oe("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>d.setCut(+Ce.value||0)}),Fe=P("Through the selected face","",()=>{tt(),Ut()}),Te=oe("div",{class:"cv-presets"}),x.append(K,oe("label",{class:"cv-sl"},le,Ce),oe("div",{class:"cv-row"},Ot("Flip","Keep the other side",{onclick:()=>{d.flipCut(),d.faceCut()}}),Ot("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>d.faceCut()})),Fe,Te)})),He.append(st=Ge("Display","look","",x=>{Se=w("Edges","E",()=>d.setEdges(!d.state.edges)),ze=w("Tangent edges","",()=>d.setTangent(!d.state.tangent)),ze.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",ie=w("Photo rendering","G",()=>d.setPhoto(!d.state.photo)),Re=oe("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>d.setExplode(+Re.value)}),gt=oe("output",{text:"0%"}),he=w("Show changes","C",()=>Mt()),he.hidden=!0,x.append(Se,ze,ie,he,oe("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",Re,gt))})),_.measure=$n("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Ct()}),_.shot=$n("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>E()}),_.pose=Ge("Pose","joint","",x=>{Z=x},"cv-posepop",()=>vn()),_.pose.hidden=!0,_.sketch=$n("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>v()}),He.append(_.pose,oe("span",{class:"cv-sep"}),_.measure,_.sketch,_.shot)):t==="min"&&(_.fit=$n("fit","Back to the starting view",{onclick:()=>{d.section(null),Ke(e.view||"iso")}}),_.sec=$n("cut","Section on / off",{"aria-pressed":"false",onclick:()=>d.state.axis==="off"?d.model?.views?.length?d.preset(0):d.section({axis:"x"}):(d.section(null),Ke(e.view||"iso"))}),_.shot=$n("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>E()}),He.append(_.fit,_.sec,_.shot));let ut=()=>getComputedStyle(i).colorScheme==="dark";if(n){let x=()=>{ve=!ve,Mn(_.tips,ve),Li();try{localStorage.setItem("cadview.tips",ve?"1":"0")}catch{}qe()},C=te=>{i.classList.toggle("cv-dark",te==="dark"),i.classList.toggle("cv-light",te==="light"),_.theme&&(_.theme.innerHTML=Gn[ut()?"sun":"moon"]),d.theme(),Li()},O=()=>{let te=ut()?"light":"dark";try{localStorage.setItem("cadview.theme",te)}catch{}C(te)};if(t==="full"?(pe=Ge("More","more","",te=>{te.append(Q=w("Dark","",O),de=w("Hover tips","",x),oe("hr"),P("Mouse and keyboard shortcuts","?",()=>{tt(),pn()}))}),ht.append(oe("span",{class:"cv-sep"}),pe)):(_.tips=$n("tip","Hover tips on / off",{"aria-pressed":String(ve),onclick:x}),_.keys=$n("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>pn()}),_.theme=$n("moon","Light / dark",{onclick:O}),ht.append(_.theme,_.tips,_.keys)),t==="full"&&document.fullscreenEnabled){let te=()=>!!document.fullscreenElement?.contains(i);_.full=$n("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(te()?document.exitFullscreen():i.requestFullscreen()).catch(ne=>Jt("Full screen was refused: "+ne.message))}),document.addEventListener("fullscreenchange",()=>Mn(_.full,te())),_.full.append(oe("span",{text:"Full screen"})),ht.append(_.full)}t==="full"&&He.append(ht);try{let te=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>C(te||""))}catch{requestAnimationFrame(()=>C(""))}}document.addEventListener("pointerdown",x=>{D&&!D.pop.parentNode.contains(x.target)&&tt(),Dt&&!Dt.contains(x.target)&&ct()},!0);let Nt=new Map,Bt=null,xt="",un=()=>{let x=b&&p?b.base:g;return(x?new URL(x,location.href).pathname+"#":"")+(b&&p?p.id||p.title:I)};function fn(){if(!Ie||!d.model)return;Ie.textContent="",Pe.open(un(),I);let x=getComputedStyle(s).backgroundColor;(Bt!==d.model||xt!==x)&&(Bt=d.model,xt=x,Nt=new Map);let C=Me=>()=>{tt(),d.under&&d.setUnder(!1),Me(),Kt()},O=(Me,lt,kt,ki)=>oe("div",{class:"cv-sv"},oe("button",{type:"button",class:"cv-svb","aria-label":Me,onclick:C(kt)},lt?oe("img",{src:lt,alt:""}):oe("em",{text:"3-D"}),oe("span",{text:Me})),ki&&Ot("\u2715","Remove this view",{label:"Remove "+Me,class:"cv-svx",onclick:ki})),te=oe("div",{class:"cv-svgrid"});for(let Me of Pe.suggested())!Nt.has(Me.n)&&!d.under&&wn(()=>Nt.set(Me.n,Pe.picture(Me.go))),te.append(O(Me.n,Nt.get(Me.n),Me.go));for(let Me of Pe.list)te.append(O(Me.n,Me.img,()=>Pe.apply(Me.s),()=>{let lt=Pe.remove(Me);fn(),Je(),Jt(`Removed \u201C${Me.n}\u201D`,["Undo",()=>{lt(),fn(),Je()}])}));let ne=oe("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:Pe.nextName()}),ae=Ot("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{ne.hidden?(ne.hidden=!1,ae.textContent="Save",ne.focus(),ne.select(),Je()):Ne()}}),Ne=()=>{let Me=Pe.add(ne.value.trim()||Pe.nextName());fn(),Je(),Jt(Me?`Saved \u201C${Me.n}\u201D in this browser`:"This browser has no room or does not allow saving")};ne.onkeydown=Me=>{Me.stopPropagation(),Me.key==="Enter"?Ne():Me.key==="Escape"&&(fn(),Je())},Ie.append(te,oe("div",{class:"cv-row cv-svrow"},ne,ae))}function wn(x){let C=Vt.busy,O=yi;Vt.busy=yi=!0;try{x()}finally{Vt.busy=C,yi=O}}let an=oe("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},oe("div",{class:"cv-khead"},oe("b",{text:"Mouse and keys"}),Ot("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>pn(!1)})),oe("div",{class:"cv-common"},Rn(rx)),oe("div",{class:"cv-allkeys"},oe("p",{text:ox}),...sx.map(([x,C])=>oe("section",{},oe("h3",{text:x}),Rn(C)))),oe("p",{class:"cv-kfoot"},"Same as Onshape, except ",oe("i",{class:"cv-own",text:"*"})," (this viewer only). ",oe("button",{type:"button",class:"cv-link",onclick:x=>{let C=an.classList.toggle("cv-all");x.target.textContent=C?"Fewer keys":"All keys"}},"All keys")));function Rn(x){return oe("div",{class:"cv-kgrid"},...x.filter(([C])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(C)).flatMap(([C,O,te])=>[oe("kbd",{text:C}),oe("span",{},O,te?null:oe("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(an);function pn(x=an.hidden){an.hidden=!x,Mn(_.keys,x)}let Zn=oe("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),mn=(x,C,O)=>oe("div",{class:"cv-seg",role:"radiogroup","aria-label":x},...C.map(([te,ne])=>Ot(ne,`${x}: ${ne}`,{"data-v":te,"aria-pressed":te===O?"true":"false",onclick:ae=>{for(let Ne of ae.target.parentNode.children)Mn(Ne,Ne===ae.target)}}))),gn=mn("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),Qn=mn("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),Pt=mn("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),ci=oe("input",{type:"checkbox",checked:!0}),ei=Ot("Download PNG","Save the picture"),Wi=Ot("Copy","Copy the picture to the clipboard"),Bn=oe("div",{class:"cv-note"}),cs=Ot("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>v()});Zn.append(oe("div",{class:"cv-khead"},oe("b",{text:"Snapshot"}),Ot("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>E(!1)})),oe("div",{class:"cv-row"},oe("span",{text:"Style"}),gn),oe("div",{class:"cv-row"},oe("span",{text:"Size"}),Qn),oe("div",{class:"cv-row"},oe("span",{text:"Background"}),Pt),oe("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},ci,oe("span",{text:"Parallel projection, with a scale bar"})),oe("div",{class:"cv-row"},ei,Wi,cs),Bn),s.append(Zn);let ti=x=>[...x.children].find(C=>C.getAttribute("aria-pressed")==="true")?.dataset.v;async function xi(){let x=d.state.ortho;ci.checked&&!x&&d.setOrtho(!0),Bn.textContent="Rendering\u2026";try{let C=await Bo(d,{style:ti(gn),scale:+ti(Qn),background:ti(Pt)});return Bn.textContent=`${C.width} \xD7 ${C.height} px`+(C.pxPerUnit?` \xB7 ${C.pxPerUnit.toFixed(2)} px per ${Le()}`:""),C}finally{!x&&ci.checked&&d.setOrtho(!1)}}let A=()=>`${(I||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;ei.onclick=async()=>{let x=await xi(),C=oe("a",{href:URL.createObjectURL(x.blob),download:A()});document.body.append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),5e3)},Wi.onclick=async()=>{try{let x=await xi();await navigator.clipboard.write([new ClipboardItem({"image/png":x.blob})]),Bn.textContent+=" \xB7 copied"}catch(x){Bn.textContent="Copy is not allowed here: use Download. ("+x.message+")"}};async function G(){let x=await xi(),C=x.frame,O=(ae,Ne)=>ae[0]*Ne[0]+ae[1]*Ne[1]+ae[2]*Ne[2],te=(p?.versions||[]).find(ae=>ae.v===M?.v)?.name||"";return{req:{source:"cadview",name:[I||"model",M?.v?"v"+M.v:""].filter(Boolean).join(" "),view:"cadview",width_px:x.width,height_px:x.height,to_scale:!!x.pxPerUnit,px_per_mm:x.pxPerUnit||null,right:C.right,up:C.up,look:C.look,center_uv_mm:[O(C.centre,C.right),O(C.centre,C.up)],plane_point_mm:C.centre,units:Le(),model:I||"",version:M?.v??null,version_name:te,hidden:d.items.filter(ae=>!d.shown(ae)).map(ae=>ae.p.n),section:d.state.axis&&d.state.axis!=="off"?d.state.axis:null},blob:x.blob}}let j=null;async function v(x,C){if(j||!e.sketchpad)return;let O=null;if(!x){if(!d.model)return;Jt("Taking the picture for the sketch\u2026");try{O=await G()}catch(te){Jt("Could not take the picture: "+te.message);return}E(!1)}i.classList.add("cv-sketching"),tt?.(),qe(),j=$u(i,{api:e.sketchpad===!0?"":e.sketchpad,shot:O,set:x,view:C,model:I,say:Jt,tips:wt,onClose:()=>{j=null,Ds.sketch=null,i.classList.remove("cv-sketching")}}),Ds.sketch=j}function E(x=Zn.hidden){Zn.hidden=!x,Mn(_.shot,x),Bn.textContent=""}let V=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function se(){let x=d.cam.q.clone().invert(),C=[[1,0,0],[0,1,0],[0,0,1]].map((O,te)=>({v:new d.THREE.Vector3(...O).applyQuaternion(x),k:te})).sort((O,te)=>O.v.z-te.v.z);c.innerHTML=C.map(({v:O,k:te})=>`<line x1="0" y1="0" x2="${(26*O.x).toFixed(1)}" y2="${(-26*O.y).toFixed(1)}" stroke="${V[te][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*O.x).toFixed(1)}" y="${(-34*O.y+3.5).toFixed(1)}" fill="${V[te][1]}">${V[te][0]}</text>`).join("")}let me=x=>(Math.abs(x)<5e-7?0:x).toFixed(Math.abs(x)>=1e3?1:2),Le=()=>d.model?.units||"mm",nt=(x,C)=>C==="\xB0"?"\xB0":C==="\xB2"?" "+Le()+"\xB2":C==="\xB3"?" "+Le()+"\xB3":C===""?/^(x|y|z|Δ)/.test(x)?" "+Le():"":" "+Le(),De=null,Xe=([x,C,O])=>oe("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(x)?" key":"")},oe("span",{text:x}),oe("b",{text:typeof C=="number"?me(C)+nt(x,O):C+(O===""?" "+Le():"")}));function mt(){let x=[],C=d.selection;if(De=null,F){if(x.push(oe("div",{class:"cv-mh"},oe("b",{text:"Point to point"}),Ot("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Ct(!1)}))),z.length||x.push(oe("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),z.forEach((O,te)=>x.push(oe("p",{class:"cv-ent"},oe("b",{text:`P${te+1} `}),`${me(O.p.x)}, ${me(O.p.y)}, ${me(O.p.z)}`,oe("span",{text:(O.onCut?" \xB7 on the cut":"")+(O.part?" \xB7 "+O.part:"")})))),z.length===2){let[O,te]=z.map(ae=>ae.p),ne=te.clone().sub(O);De=[O,te];for(let ae of[["Distance",ne.length()],["\u0394x",ne.x,""],["\u0394y",ne.y,""],["\u0394z",ne.z,""]])x.push(Xe(ae))}}else if(C.length){let O=C.map(ne=>d.entity(ne)),te=yh(O.filter(Boolean));if(De=te.line||null,x.push(oe("div",{class:"cv-mh"},oe("b",{text:C.length===1&&O[0]?zc(O[0])+(C[0].kind==="part"?": "+(d.items[C[0].k].label||""):""):`${C.length} selected`}),Ot("Copy","Copy these values",{class:"cv-copy",onclick:pt}),Ot("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>d.clearSelection()}))),!(C.length===1&&C[0].kind==="part")){let ne=oe("ul",{class:"cv-sel"});C.forEach((ae,Ne)=>{let Me=d.items[ae.k],lt=O[Ne];!lt||!Me||ne.append(oe("li",{onpointerenter:()=>d.hover(ae),onpointerleave:()=>d.hover(null)},oe("span",{text:zc(lt)}),oe("span",{class:"pn",text:Me.label||Me.p.n}),Ot("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>d.toggle(ae)})))}),x.push(ne)}for(let ne of te.rows)x.push(Xe(ne));te.rows.length||x.push(oe("p",{class:"cv-hint",text:"Nothing to measure between these."})),C.length===1&&C[0].kind!=="part"&&x.push(oe("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}h.textContent="",h.append(...x),h.hidden=!x.length||t==="none",Xt()}function pt(){let x=[...h.querySelectorAll(".cv-mr")].map(C=>C.children[0].textContent+"	"+C.children[1].textContent).join(`
`);navigator.clipboard?.writeText(x).catch(()=>{})}function Xt(){let x=s.clientWidth,C=s.clientHeight,O="",te=F?z.map(ne=>ne.p):d.selection.filter(ne=>ne.kind==="point").map(ne=>new d.THREE.Vector3(...ne.p));if(De){let[ne,ae]=De.map(Ne=>d.toScreen(Ne));O+=`<line x1="${ne[0]}" y1="${ne[1]}" x2="${ae[0]}" y2="${ae[1]}"/>`,u.textContent=me(De[0].distanceTo(De[1]))+" "+Le(),u.style.left=(ne[0]+ae[0])/2+"px",u.style.top=(ne[1]+ae[1])/2+"px"}u.hidden=!De;for(let ne of te){let[ae,Ne]=d.toScreen(ne);O+=`<circle cx="${ae}" cy="${Ne}" r="4.5"/>`}l.setAttribute("viewBox",`0 0 ${x||1} ${C||1}`),l.innerHTML=O}function Ct(x=!F){F=x,Mn(_.measure,F),s.classList.toggle("cv-measuring",F),z.length=0,F&&d.clearSelection(),mt()}d.on("frame",()=>{se(),(De||z.length||d.selection.some(x=>x.kind==="point"))&&Xt()}),d.on("selection",()=>{mt(),ur(),Li(),Ls({event:"selection",selection:d.selection})}),d.on("tap",x=>{if(ct(),F){let O=d.pointAt(x.x,x.y,x.shift);if(!O)return;z.length>=2&&(z.length=0),z.push(O),mt();return}if(t==="none")return;let C=d.pickAt(x.x,x.y);if(!C){d.clearSelection();return}d.toggle(C),Zc(d.items[C.k])}),d.on("select",x=>{x&&(e.onSelect?.(x),Ls({event:"select",part:x}))}),d.on("menu",x=>{if(ct(),t==="none")return;let C=d.pickAt(x.x,x.y),O=C&&d.items[C.k],te=C&&d.entity(C),ne=s.getBoundingClientRect(),ae=d.selection,Ne=new Set(ae.map(lt=>lt.k));O&&Ne.add(O.k);let Me=[];if(O){let lt=Ne.size>1?`${Ne.size} parts`:O.label||O.p.n;Me.push(P(`${d.under?"Show":"Hide"} ${lt}${d.under?" again":""}`,"Y",()=>{for(let kt of Ne)d.items[kt].on=d.under;Kt(),ct()})),Me.push(P(`Isolate ${lt}`,"Shift+I",()=>{ct(),d.setSeeThrough(d.items.filter(kt=>d.shown(kt)&&!Ne.has(kt.k)).map(kt=>kt.k),!0)})),Me.push(P(`Make ${lt} see-through`,"Shift+T",()=>{ct(),d.setSeeThrough([...Ne],!0)})),d.under||Me.push(P(`Show only ${lt}`,"",()=>{for(let kt of d.items)kt.on=Ne.has(kt.k);Kt(),ct(),d.fit()})),Me.push(P("Select the whole part","",()=>{d.setSelection([{k:O.k,kind:"part"}]),ct()})),te&&te.kind==="face"&&te.type==="p"&&Me.push(P("Section through this face","",()=>{ct(),Zt(te)})),te&&(te.n||te.d)&&Me.push(P("Look at this face","N",()=>{ct(),yt(te)}))}d.items.some(lt=>lt.see)&&Me.push(P("Leave isolate / see-through","Esc",()=>{d.clearSeeThrough(),ct()})),Me.push(P("Show all parts","Shift+Y",()=>{Jn(),ct()})),ae.length&&Me.push(P("Clear the selection","Space",()=>{d.clearSelection(),ct()})),d.state.axis!=="off"&&Me.push(P("No section","Alt+0",()=>{tn("off"),ct()})),Dt=oe("div",{class:"cv-pop cv-ctx",role:"menu"},...Me),Dt.style.maxHeight=ne.height-10+"px",s.append(Dt),Dt.style.left=Math.max(4,Math.min(x.x-ne.left,ne.width-Dt.offsetWidth-6))+"px",Dt.style.top=Math.max(4,Math.min(x.y-ne.top,ne.height-Dt.offsetHeight-6))+"px"});function yt(x,C=!1){let O=x.n||x.d||x.a&&x.b&&x.b.clone().sub(x.a).normalize();if(!O)return!1;let te=C?-1:1;return d.view([te*O.x,te*O.y,te*O.z],!0),!0}function ot(){let x=d.selection[d.selection.length-1]||d.hovered,C=x&&d.entity(x),O=x&&JSON.stringify(x),te=JSON.stringify(d.getState().q),ne=!!on&&on.key===O&&on.q===te&&!on.flip;if(!C||!yt(C,ne))return on=null,Jt("Select or point at a flat face, a cylinder or a straight edge, then press N");on={key:O,q:JSON.stringify(d.getState().q),flip:ne}}function Zt(x){d.section({normal:x.n.toArray(),at:x.n.dot(x.o),flip:!0})}function Ut(){let x=d.selection.map(C=>d.entity(C)).find(C=>C&&C.kind==="face"&&C.type==="p");x?Zt(x):Jt("Select a flat face first")}let Sn=0;function Jt(x,C){m.textContent=x,C&&m.append(Ot(C[0],null,{onclick:()=>{m.hidden=!0,C[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(Sn),Sn=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},C?6e3:2600)}let qt=[],En=null;function zt(x){return ue!=="kin"||!d.bodies.length?(x.p.g||"").split("/").filter(Boolean):[(d.items[x.k].listedWith||d.bodies[0]).n]}function vn(){if(!Z)return;Z.textContent="";let x=oe("div",{class:"cv-mh"},oe("b",{text:"Pose"}),Ot("Home","Every joint back to the pose in the file",{onclick:()=>{d.resetPose(),vn()}}));Z.append(x);for(let C of d.joints){let O=C.type==="slide"?Le():"\xB0",te=C.type==="slide"?.5:1,ne=oe("input",{type:"number",step:te,value:+C.q.toFixed(1),"aria-label":C.n+" "+O,class:"cv-num"}),ae=oe("input",{type:"range",min:C.lo,max:C.hi,step:te,value:C.q,"aria-label":C.n});ae.oninput=()=>{d.setJoint(C.body,+ae.value),ne.value=+(+ae.value).toFixed(1)},ne.onchange=()=>{d.setJoint(C.body,+ne.value),ae.value=ne.value},Z.append(oe("label",{class:"cv-sl cv-joint","data-tip":`${C.body}: ${C.lo} to ${C.hi}${O}`},oe("span",{text:C.n}),ae,ne,oe("span",{class:"cv-u",text:O})))}}function cn(x){ue=x,Mn(_.treeType,x==="type"),Mn(_.treeKin,x==="kin"),d.model&&$t(d.model)}function $t(x){if(_.modeBox){let ae=!!d.bodies.length;_.modeBox.hidden=!ae,_.treeTitle.hidden=ae,!ae&&ue==="kin"&&(ue="type",Mn(_.treeType,!0),Mn(_.treeKin,!1))}_.pose&&(_.pose.hidden=!d.joints.length);for(let ae of d.items)ae.row=null,ae.visBtn=null;let C={},O={};for(let ae of d.items)C[ae.p.g+"/"+ae.p.n]=(C[ae.p.g+"/"+ae.p.n]||0)+1;for(let ae of d.items){let Ne=ae.p.g+"/"+ae.p.n;O[Ne]=(O[Ne]||0)+1,ae.label=C[Ne]>1?`${ae.p.n} <${O[Ne]}>`:ae.p.n}if(!be)return;if(En={name:x.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},qt=[En],ue==="kin")for(let ae of d.bodies){if(!d.items.some(Me=>(Me.listedWith||d.bodies[0])===ae))continue;let Ne={name:ae.n,kids:new Map,leaves:[],open:!1,up:En,depth:1};En.kids.set(ae.n,Ne),qt.push(Ne)}for(let ae of d.items){let Ne=En;for(let Me of zt(ae)){if(!Ne.kids.has(Me)){let lt={name:Me,kids:new Map,leaves:[],open:!1,up:Ne,depth:Ne.depth+1};Ne.kids.set(Me,lt),qt.push(lt)}Ne=Ne.kids.get(Me)}Ne.leaves.push(ae),ae.node=Ne}let te=ae=>ae.all=ae.leaves.concat(...[...ae.kids.values()].map(te));if(te(En),d.items.length<=60)for(let ae of qt)ae.open=!0;be.textContent="";let ne=oe("ul",{role:"group"});be.append(ne),rn(En,ne),Ye.hidden=d.items.length<15,Ye.value="",_.expand.hidden=qt.length<2,_.expand.textContent=qt.slice(1).every(ae=>ae.open)?"Collapse":"Expand",ur()}function rn(x,C){let O=Ot(x.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+x.name,"aria-expanded":String(x.open)}),te=Ot("","Show or hide "+x.name,{class:"vis"}),ne=oe("span",{class:"nm grp",text:x.name,"data-tip":"Click: select all of it. Double-click: open or close"}),ae=Ot("only","Show only "+x.name,{class:"only"}),Ne=oe("div",{class:"row",role:"treeitem"},O,te,ne,oe("span",{class:"ct",text:x.all.length}),ae),Me=oe("ul",{role:"group",hidden:!x.open});C.append(oe("li",{},Ne,Me)),Object.assign(x,{row:Ne,vis:te,tw:O,ul:Me,drawn:!1}),x.fill=()=>{if(!x.drawn){x.drawn=!0;for(let lt of x.kids.values())rn(lt,Me);for(let lt of x.leaves)li(lt,Me);en(),ur()}},x.open&&x.fill(),O.onclick=()=>Cs(x,!x.open),te.onclick=()=>{let lt=!x.all.every(d.shown);for(let kt of x.all)kt.on=lt!==d.under;Kt()},ne.onclick=()=>d.setSelection(x.all.filter(d.shown).map(lt=>({k:lt.k,kind:"part"}))),ne.ondblclick=()=>Cs(x,!x.open),ae.onclick=()=>{for(let lt of d.items)lt.on=!1;for(let lt of x.all)lt.on=!0;Kt(),d.fit()}}function li(x,C){let O=Ot("","Show or hide this part",{class:"vis"}),te=oe("span",{class:"sw"});te.style.background=x.p.c;let ne=oe("span",{class:"nm",text:x.label}),ae=Ot("only","Show only this part",{class:"only"}),Ne=oe("div",{class:"row",role:"treeitem"},oe("span",{class:"tw leaf","aria-hidden":"true"}),O,te,ne,ae);C.append(oe("li",{},Ne)),x.row=Ne,x.visBtn=O,O.onclick=()=>{x.on=!x.on,Kt()},ne.onclick=Me=>{let lt={k:x.k,kind:"part"};Me.shiftKey||Me.metaKey||Me.ctrlKey?d.toggle(lt):d.setSelection([lt])},ae.onclick=()=>{for(let Me of d.items)Me.on=!1;x.on=!0,Kt(),d.fit()},Ne.onpointerenter=()=>{d.shown(x)&&d.hover({k:x.k,kind:"part"})},Ne.onpointerleave=()=>d.hover(null),In(O,d.shown(x))}let In=(x,C,O)=>{x&&(x.innerHTML=C||O?Gn.eye:Gn.shut,x.classList.toggle("off",!C),x.classList.toggle("some",!!O&&!C),x.setAttribute("aria-pressed",String(!!C)))};function Cs(x,C){x.open=C,C&&x.fill(),x.ul.hidden=!C,x.tw.textContent=C?"\u25BE":"\u25B8",x.tw.setAttribute("aria-expanded",String(C))}function en(){for(let x of d.items)In(x.visBtn,d.shown(x));for(let x of qt)if(x.vis){let C=x.all.filter(d.shown).length;In(x.vis,C===x.all.length,C>0)}}function Kt(){d.refresh(),en()}function qr(){d.setUnder(!d.under)||Jt("Nothing is hidden, so there is nothing upside down")}function Rs(){if(!_.flip)return;let x=d.under?d.items.filter(C=>!C.on).length:0;Mn(_.flip,d.under),i.classList.toggle("cv-isunder",d.under),_.under.hidden=!d.under,_.under.textContent=`Upside down: ${x} hidden ${x===1?"part":"parts"}. Y shows the selected one again.`}d.on("side",x=>{m.hidden=!0,Rs(),en(),x==="empty"&&Jt("Nothing is hidden any more: back the right way up")});let Vt={undo:[],redo:[],last:"",busy:!1},Is=()=>{let x="";for(let C of d.items)x+=C.on?C.see?"S":"1":C.see?"s":"0";return x};function lr(){if(Vt.busy||!d.items.length)return;let x=Is();x!==Vt.last&&(Vt.last.length===x.length&&(Vt.undo.push(Vt.last),Vt.undo.length>200&&Vt.undo.shift(),Vt.redo=[]),Vt.last=x,hr())}function Yr(){Vt.undo=[],Vt.redo=[],Vt.last=Is(),hr()}function hr(){_.undoVis&&(_.undoVis.disabled=!Vt.undo.length,_.redoVis.disabled=!Vt.redo.length)}function dr(x){let C=x?Vt.redo:Vt.undo,O=x?Vt.undo:Vt.redo;if(!C.length)return Jt(x?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");O.push(Vt.last);let te=C.pop();Vt.busy=!0,d.items.forEach((ne,ae)=>{ne.on=te[ae]==="1"||te[ae]==="S",ne.see=te[ae]==="S"||te[ae]==="s"}),d.refresh(),en(),Vt.busy=!1,Vt.last=te,hr()}function ur(){let x=new Set(d.selection.map(C=>C.k));for(let C of d.items)C.row?.classList.toggle("sel",x.has(C.k))}function Zc(x){if(!x?.node||!be)return;let C=[];for(let O=x.node;O;O=O.up)C.unshift(O);for(let O of C)O.open||Cs(O,!0);x.row?.scrollIntoView({block:"nearest"})}let Jn=()=>{d.showAll(),Kt()};function Xi(x){x=x.trim().toLowerCase();for(let C of qt)C.match=!1;for(let C of d.items)if(C.hit=!x||C.label.toLowerCase().includes(x)||(C.p.g||"").toLowerCase().includes(x),C.hit&&x)for(let O=C.node;O;O=O.up)O.match=!0,O.open||Cs(O,!0);for(let C of d.items)C.row&&(C.row.parentNode.hidden=!C.hit);for(let C of qt)C.row&&C!==En&&(C.row.parentNode.hidden=!!x&&!C.match)}function Li(){let x=d.state;Mn(_.sec,x.axis!=="off");let C=(O,te)=>O&&O.setAttribute("aria-checked",String(!!te));if(C(ye,x.ortho),C(Se,x.edges),C(ze,x.tangent),ze&&(ze.disabled=!x.edges),C(ie,x.photo),C(he,S),Q&&(C(Q,ut()),C(de,ve)),Re&&(Re.value=x.explode,gt.textContent=Math.round(x.explode*100)+"%"),K)for(let O of K.children){let te=O.dataset.ax,ne=te===x.axis||te==="off"&&x.axis==="off";Mn(O,ne),te!=="off"&&(O.textContent=(ne&&x.flip?"\u2212":"")+te.toUpperCase())}if(Te)for(let O of Te.children)O.classList.toggle("on",+O.dataset.i===x.preset);if(le){let O=x.axis!=="off",[te,ne]=d.cutRange;le.disabled=Ce.disabled=!O,O?(le.value=(x.at-te)/(ne-te),document.activeElement!==Ce&&(Ce.value=+x.at.toFixed(3))):Ce.value=""}Fe&&(Fe.disabled=!d.selection.some(O=>O.kind==="face"&&d.entity(O)?.type==="p")),_e?.firstChild.classList.toggle("on",x.axis!=="off"),st?.firstChild.classList.toggle("on",x.photo||x.explode>0||S||!x.edges)}d.on("change",()=>{Li(),Zr(),lr(),Rs()});let $r=0,yi=!1;function Zr(){!e.hash||yi||(clearTimeout($r),$r=setTimeout(()=>{let x=d.getState(),C=new URLSearchParams(location.hash.slice(1));C.set("view",btoa(JSON.stringify(x)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+C.toString())}catch{}},400))}function Vo(){try{let x=new URLSearchParams(location.hash.slice(1)).get("view");return x?JSON.parse(atob(x)):null}catch{return null}}let Jr=()=>new URLSearchParams(location.hash.slice(1)).get("m"),Kr=x=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=x,r.firstChild.hidden=!0},qi=(x="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=x},Ho=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof y<"u"&&(y.hidden=!0)},Wn=(x,C)=>new URL(x,C||location.href).href,Ps=x=>(x/1048576).toFixed(x<10485760?1:0)+" MB",y=oe("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},oe("i"));s.append(y);function k(x="Loading\u2026",C=null){if(!d.model)return qi(x);y.hidden=!1,y.dataset.tip=x,y.classList.toggle("cv-indet",C===null),y.firstChild.style.width=C===null?"":Math.max(3,C*100).toFixed(1)+"%"}let U=(x,C)=>{(x>2e6||d.model)&&k(C?`Loading ${Ps(x)} of ${Ps(C)}\u2026`:`Loading ${Ps(x)}\u2026`,C?x/C:null)},J=8e6;async function ke(x){let C=T.get(x);C||(C={p:Gc(x,U).then(ne=>Wc(ne,x))},C.p.catch(()=>T.delete(x))),T.delete(x),T.set(x,C);let O=(await C.p).model;C.m=O,C.tris=O._tris||0;let te=0;for(let[ne,ae]of[...T.entries()].reverse())te+=ae.tris||0,te>J&&ae.m&&ae.m!==O&&ae.m!==M&&T.delete(ne);return O}function Ee(x,C,O){M=x;let te=!d.model;if(d.load(x,{keepView:C}),I=e.title||(b&&p?p.title:"")||x.title||I,N&&(N.textContent=I),t!=="full"&&I&&s.setAttribute("aria-label",I+" (3-D view)"),$t(x),Oe(x),Yr(),te){let ae=e.hash?Vo():null;ae?(yi=!0,d.setState(ae),yi=!1,Kt()):e.view&&Ke(e.view)}let ne=x._tris||0;Y&&(Y.textContent=[x.v?"v"+x.v:"",x.time,x.note,x.parts.length+(x.parts.length===1?" body":" bodies"),ne>=1e5?(ne/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),N.dataset.tip=Y.textContent,Y.hidden=!0),ne>cx&&t==="full"?(m.textContent="",m.append(oe("b",{text:"Large model"}),`: ${(ne/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${ne>1e7?" Highlighting under the pointer is off at this size.":""} `,Ot("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(Sn),Sn=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),S&&ln(),Li(),mt(),Ho(),Ls({event:"load",title:I,parts:x.parts.length,src:O})}function Ke(x){/^section-?[xyz]$/.test(x)?d.section({axis:x.slice(-1)}):/^preset-?\d+$/.test(x)?d.preset(+x.replace(/\D/g,"")-1):d.view(x)}function Oe(x){Te&&(Te.textContent="",x.views?.length&&Te.append(oe("i",{text:"From the file"})),(x.views||[]).forEach((C,O)=>Te.append(P(C.n||"Section "+(O+1),O<9?String(O+1):"",()=>{tt(),d.preset(O)},{"data-i":O}))))}async function $e(x){if(typeof x!="string"||!(e.maxMB>0))return;let C=0;try{C=+(await fetch(x,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!C||C<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(O=>r.lastChild.append(Ot(`Load the 3-D model (${Ps(C)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:O}))),r.classList.remove("cv-gate"))}async function ge(x,C=!1){let O=++L;try{if(await $e(x),O!==L)return;k();let te=typeof x=="string"?x:x&&x.name||"",ne=await Wc(await Gc(x,U),te);if(O!==L)return;ne.kind==="index"?(b={...ne.index,base:typeof x=="string"?Wn(x):location.href},Ze(),await dt(Jr()||e.model||b.models[0].id)):(b=null,p=null,g=typeof x=="string"?Wn(x):"",H&&(H.hidden=!0,N.hidden=!1),W&&(W.hidden=!0,fe.hidden=!0),Ee(ne.model,C,te))}catch(te){O===L&&Ve("This model could not be loaded: "+te.message),console.error(te)}}function Ve(x){d.model?(y.hidden=!0,Jt(x)):Kr(x)}function Ze(){if(H){H.textContent="",H.hidden=b.models.length<2;for(let x of b.models)H.append(Ot(x.title||x.id,"Open "+(x.title||x.id),{"data-id":x.id,"aria-pressed":"false",onclick:()=>dt(x.id)}))}}async function dt(x,C){let O=b.models.find(Me=>Me.id===x)||b.models[0],te=!!p&&p.id===O.id,ne=O.versions||[{v:1,file:O.file}],ae=ne.find(Me=>Me.v===C)||ne[ne.length-1],Ne=++L;k(`Loading v${ae.v}${ae.name?" \xB7 "+ae.name:""}\u2026`);try{let Me=await ke(Wn(ae.file,b.base));if(Ne!==L)return;let lt=te?d.selection.map(kt=>({...kt,n:d.items[kt.k]?.p.n})):[];if(p=O,Me.v=Me.v??ae.v,Me.note=Me.note||ae.note||"",Me.time=Me.time||ae.time||"",Ee(Me,!!M||!!e.hash&&!!Vo()),lt.length&&d.setSelection(lt.filter(kt=>d.items[kt.k]?.p.n===kt.n).map(({n:kt,...ki})=>ki)),q&&et(ne,ae.v),H)for(let kt of H.children)Mn(kt,kt.dataset.id===O.id);if(H&&N){N.hidden=!H.hidden&&I===(O.title||O.id);for(let kt of H.children)kt.dataset.tip=kt.dataset.id===O.id?N.dataset.tip:"Open "+kt.textContent}if(e.hash&&b.models.length>1&&Jr()!==O.id){let kt=new URLSearchParams(location.hash.slice(1));kt.set("m",O.id),kt.delete("view"),location.hash=kt.toString()}}catch(Me){Ne===L&&Ve("This model could not be loaded: "+Me.message)}}function et(x,C){let O=x.find(ne=>ne.v===C),te=x.length>1&&C===x[x.length-1].v;q.textContent=`v${C}${O?.name?" \xB7 "+O.name:""}${te?" (newest)":""} \u25BE`,q.dataset.tip=(O?.note?O.note+" \xB7 ":"")+(O?.time?O.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",W.hidden=x.length<2,fe.hidden=x.length<2,he&&(he.hidden=x.length<2),We.hidden||je()}let We=oe("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function je(){if(p?.versions){if(p.id==="live"&&Ft)try{let x=await fetch(Wn("versions",Wn(Ft)),{cache:"no-store"});x.ok&&(p.versions=await x.json())}catch{}We.textContent="";for(let x of[...p.versions].reverse()){let C=oe("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(x.v===M?.v),"data-tip":[x.note,x.time].filter(Boolean).join(" \xB7 "),onclick:()=>{at(!1),x.v!==M?.v&&dt(p.id,x.v)}},x.thumb?oe("img",{src:Wn(x.thumb,b.base),alt:"",loading:"lazy",decoding:"async"}):oe("i",{class:"cv-vnone",text:"v"+x.v}),oe("b",{text:`v${x.v}`}),oe("span",{text:x.name||""}));We.append(C)}}}function at(x=We.hidden){We.hidden=!x,q?.setAttribute("aria-expanded",String(x)),Mn(q,x),x&&je().then(()=>We.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let ft=x=>{if(!p?.versions)return;let C=p.versions,O=C.findIndex(te=>te.v===M.v)+x;O>=0&&O<C.length&&dt(p.id,C[O].v)};async function ln(){if(!S){d.compare(null);return}let x=R;if(p?.versions){let O=p.versions,te=O.findIndex(ne=>ne.v===M.v);x=te>0?await ke(Wn(O[te-1].file,b.base)):null}let C=d.compare(x);Y&&C&&(Y.innerHTML=ix(Y.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${C.added} new or changed (green)</span>, <span class="del">${C.removed} as they were (red)</span>`),Y&&(Y.hidden=!C)}let Mt=()=>{!fe||fe.hidden||(S=!S,Mn(fe,S),ln(),Li())},Ft=null;function Tt(x){Ft=x;let C=new EventSource(x),O=0;return C.addEventListener("model",async te=>{let ne=JSON.parse(te.data);O++;let ae=null;try{let lt=await fetch(Wn("versions",Wn(x)),{cache:"no-store"});lt.ok&&(ae=await lt.json())}catch{}if(Array.isArray(ae)&&ae.length&&t==="full")return T.delete(Wn(ne.file,Wn(x))),b={models:[{id:"live",title:e.title||"",versions:ae}],base:Wn(x)},f.hidden=!0,dt("live",ne.v);let Ne=await ke(Wn(ne.file));R=M,Ne.v=ne.v,Ne.time=ne.time,Ne.note=ne.note||Ne.note;let Me=d.selection.map(lt=>({...lt,n:d.items[lt.k]?.p.n}));Ee(Ne,!!d.model),d.setSelection(Me.filter(lt=>d.items[lt.k]?.p.n===lt.n).map(({n:lt,...kt})=>kt)),fe&&O>1&&(fe.hidden=!1,he&&(he.hidden=!1)),f.hidden=!0}),C.addEventListener("log",te=>{let ne=JSON.parse(te.data);ne.level==="error"&&(f.textContent=ne.text,f.hidden=!1,Ho())}),C.onerror=()=>{Y&&!Y.textContent.includes("(server stopped?)")&&(Y.textContent+=" (server stopped?)",Y.hidden=!1)},C}if(t==="full"){fe.onclick=Mt,s.append(We),We.addEventListener("wheel",O=>{Math.abs(O.deltaY)>Math.abs(O.deltaX)&&We.scrollWidth>We.clientWidth&&(We.scrollLeft+=O.deltaY,O.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",O=>{!We.hidden&&!We.contains(O.target)&&!q.contains(O.target)&&at(!1)},!0),_.showAll.onclick=Jn,_.expand.onclick=()=>{let O=!qt.slice(1).every(te=>te.open);for(let te of qt)te!==En&&Cs(te,O);_.expand.textContent=O?"Collapse":"Expand"},Ye.oninput=()=>Xi(Ye.value);let x=(O,te)=>{if(we.classList.toggle("closed",!O),Mn(_.parts,O),_.parts.setAttribute("aria-expanded",String(O)),te)try{localStorage.setItem("cadview.parts",O?"1":"0")}catch{}};_.parts.onclick=()=>x(we.classList.contains("closed"),!0);let C=!1;try{C=localStorage.getItem("cadview.parts")==="1"}catch{}x(C&&i.clientWidth>760)}function tn(x){if(x==="off")return d.section(null);x===d.state.axis?(d.flipCut(),d.faceCut()):d.section({axis:x})}let on=null;function Kn(x){if(t==="none"||j||/^(INPUT|TEXTAREA|SELECT)$/.test(x.target.tagName)||!i.contains(document.activeElement)&&document.activeElement!==document.body||x.key===" "&&x.target.tagName==="BUTTON")return;let C=x.key.length===1?x.key.toLowerCase():x.key,O=x.shiftKey,te=x.code,ne=x.ctrlKey||x.metaKey,ae={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[x.key],Ne;if(ne){if(C==="z"||C==="y")return x.preventDefault(),dr(C==="y"||O);if(!ae)return;if(O){let Me=s.clientHeight*.1;Ne=()=>d.pan(-ae[0]*Me,-ae[1]*Me)}else{let Me=5*Math.PI/180;Ne=()=>d.turn(ae[0]*Me,ae[1]*Me)}}else if(x.altKey)Ne={KeyX:()=>tn("x"),KeyY:()=>tn("y"),KeyZ:()=>tn("z"),KeyG:()=>d.ghostStep(),Digit0:()=>tn("off")}[te];else if(O&&ju[te])Ne=()=>{d.section(null),d.view(ju[te])};else if(ae){let Me=(O?90:15)*Math.PI/180;Ne=()=>d.turn(ae[0]*Me,ae[1]*Me)}else O?Ne={z:()=>d.zoom(.8),n:()=>d.snap(),y:Jn,t:_i,i:$i,s:()=>v(),x:()=>bi(_e),v:()=>bi(B),"?":()=>pn(),"{":()=>ft(-1),"}":()=>ft(1)}[C]:/^[1-9]$/.test(C)&&d.model?.views?.[+C-1]?Ne=()=>d.preset(+C-1):Ne={f:()=>d.fit(),n:ot,z:()=>d.zoom(1.25),w:()=>{d.zoomBox(!0),Jt("Drag a box to zoom to (Esc to cancel)")},y:Yi,s:()=>Pn(),"[":()=>t==="full"&&Ct()," ":()=>{d.clearSelection(),F&&(z.length=0,mt())},o:()=>d.setOrtho(!d.state.ortho),e:()=>d.setEdges(!d.state.edges),g:()=>d.setPhoto(!d.state.photo),c:()=>Mt(),r:()=>E(),Enter:()=>{Zn.hidden||v()},PageUp:()=>ft(-1),PageDown:()=>ft(1),Escape:()=>{We.hidden?d.zoomBoxArmed?d.zoomBox(!1):Dt?ct():D?tt():an.hidden?Zn.hidden?F&&z.length?(z.length=0,mt()):F?Ct(!1):d.items.some(Me=>Me.see)?d.clearSeeThrough():d.clearSelection():E(!1):pn(!1):at(!1)},",":()=>d.roll(15*Math.PI/180),".":()=>d.roll(-15*Math.PI/180),"+":()=>d.zoom(.85),"=":()=>d.zoom(.85),"-":()=>d.zoom(1/.85),"?":()=>pn()}[C];Ne&&(x.preventDefault(),Ne())}let Di=()=>new Set(d.selection.map(x=>x.k));function Yi(){let x=Di();if(!x.size)return Jt("Select a part, face or edge first, then press Y");for(let C of x)d.items[C].on=d.under;Kt()}function _i(){let x=Di();if(!x.size)return Jt("Select a part, face or edge first, then press Shift+T");let C=![...x].every(O=>d.items[O].see);d.setSeeThrough([...x],C),d.clearSelection()}function $i(){if(d.items.some(C=>C.see))return d.clearSeeThrough();let x=Di();if(!x.size)return Jt("Select a part, face or edge first, then press Shift+I");d.setSeeThrough(d.items.filter(C=>d.shown(C)&&!x.has(C.k)).map(C=>C.k),!0)}function bi(x){if(!x)return;let C=x.firstChild;C.getAttribute("aria-pressed")!=="true"&&C.click()}let nn=null;s.addEventListener("pointermove",x=>{nn={x:x.clientX,y:x.clientY}});function Pn(){let x=s.getBoundingClientRect();d.emit("menu",nn||{x:x.left+x.width/2,y:x.top+x.height/2})}window.addEventListener("keydown",Kn);let Mi=()=>d.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Mi),new MutationObserver(Mi).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",x=>{x.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",x=>{x.preventDefault(),s.classList.remove("cv-drop");let C=x.dataTransfer.files[0];C&&ge(C)});function Ls(x){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(x))},"*")}catch{}}let fr=()=>yh(d.selection.map(x=>d.entity(x)).filter(Boolean));window.addEventListener("message",async x=>{if(x.source!==window.parent||!x.data||!x.data.cadview)return;let C=x.data.cadview,O=ne=>x.source.postMessage({cadview:{id:C.id,result:ne}},x.origin==="null"?"*":x.origin),te={view:ne=>Ke(ne),section:ne=>d.section(ne),explode:ne=>d.setExplode(ne),edges:ne=>d.setEdges(ne),tangent:ne=>d.setTangent(ne),photo:ne=>d.setPhoto(ne),ortho:ne=>d.setOrtho(ne),only:ne=>{d.only(ne),Kt()},showAll:Jn,select:ne=>d.select(ne),getState:()=>d.getState(),setState:ne=>d.setState(ne),selection:()=>d.selection,measure:()=>fr().rows,snapshot:async ne=>{let ae=await Bo(d,ne||{});return{width:ae.width,height:ae.height,pxPerUnit:ae.pxPerUnit,png:await ae.blob.arrayBuffer(),ids:ae.ids&&ae.ids.buffer}}};if(te[C.do])try{O(await te[C.do](C.arg))}catch(ne){O({error:ne.message})}}),d.theme();let Ds={viewer:d,cube:ce,undoVis:dr,open:ge,live:Tt,snapshot:x=>Bo(d,x),show:dt,toggleShot:E,applyView:Ke,measure:fr,sketchMode:v,sketch:null};if(e.src?ge(e.src).then(()=>{e.live&&Tt(e.live)}):e.live?Tt(e.live):e.sketch||Kr(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[x,C]=e.sketch.split("/");x&&C&&v(x,C)}return Ds}function ef(){if(document.getElementById("cv-style"))return;let i=document.createElement("style");i.id="cv-style",i.textContent=Ch,document.head.append(i)}var tf="http://127.0.0.1:8779",$c=i=>i!=null&&i!=="0"&&i!=="false";function nf(i){return{src:i("src"),ui:i("ui")||void 0,view:i("view")||void 0,title:i("title")||void 0,model:i("model")||void 0,live:i("live")||void 0,edges:i("edges")===null?void 0:$c(i("edges")),tangent:$c(i("tangent")),wheel:i("wheel")||void 0,maxMB:i("max-mb")===null?void 0:+i("max-mb"),hover:i("hover")===null?void 0:$c(i("hover")),mode:i("mode")||void 0,sketchpad:/^(1|on|true)$/.test(i("sketchpad")||"")?tf:i("sketchpad")||void 0,sketch:i("sketch")||void 0}}function sf(i,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),n=i.sketchpad&&i.sketchpad!=="0",s=i.mode==="public"||i.sketchpad==="0"?"public":i.mode==="internal"||n||t?"internal":"public",r=s!=="internal"?void 0:n?i.sketchpad:i.sketch&&t?location.origin:tf;return{...i,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;ef(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let i=nf(e=>this.getAttribute(e));i.src&&(i.src=new URL(i.src,document.baseURI).href),this.app=Th(this,{...sf(i,!1),ui:i.ui||"min",wheel:i.wheel||"ctrl",maxMB:i.maxMB??15})}});var Qu=()=>{let i=document.getElementById("cadview");if(!i||i.app)return;ef();let e=new URLSearchParams(location.search),t=nf(s=>e.get(s));!t.src&&i.dataset.src&&(t.src=i.dataset.src);let n=!0;try{n=window.top!==window}catch{}i.app=Th(i,{...sf(t,!0),hash:!n||$c(e.get("hash"))}),window.cadview=i.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Qu):Qu());export{Gc as bytesOf,_h as createViewer,Th as mountApp,Wc as parse,Bo as snapshot};
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

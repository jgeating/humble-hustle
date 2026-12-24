var Tf=Object.defineProperty;var Af=(i,e)=>{for(var t in e)Tf(i,t,{get:e[t],enumerable:!0})};var Zh=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
/* simulation results: load cases and verdict under the title, the scale at the bottom, labelled points on the part */
.cv-res { display: grid; gap: 5px; justify-items: start; max-width: 100%; pointer-events: auto; }
.cv-cases { display: flex; flex-wrap: wrap; gap: 2px; padding: 3px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 2px 10px rgb(0 0 0 / .1); }
.cv .cv-cases button { background: none; border-color: transparent; padding: 7px 9px; } .cv .cv-cases button:hover { background: var(--cv-soft); }
.cv .cv-cases button[aria-pressed="true"] { background: color-mix(in srgb, var(--cv-accent) 16%, transparent); color: var(--cv-accent); }
.cv { --cv-ok: #1a7f4b; --cv-warn: #9a6200; --cv-bad: #b3122e; } .cv.cv-dark { --cv-ok: #4cc483; --cv-warn: #f0b349; --cv-bad: #ff7a83; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .cv:not(.cv-light) { --cv-ok: #4cc483; --cv-warn: #f0b349; --cv-bad: #ff7a83; } } :root[data-theme="dark"] .cv:not(.cv-light) { --cv-ok: #4cc483; --cv-warn: #f0b349; --cv-bad: #ff7a83; }
.cv-cases button[data-s]::before { content: ''; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; background: var(--cv-muted); }
.cv-cases button[data-s="holds"]::before { background: var(--cv-ok); } .cv-cases button[data-s="marginal"]::before { background: var(--cv-warn); } .cv-cases button[data-s="fails"]::before { background: var(--cv-bad); }
.cv-verdict { width: min(330px, 100%); box-sizing: border-box; padding: 9px 12px 10px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 2px 10px rgb(0 0 0 / .1); }
.cv-verdict p { margin: 3px 0 5px; font-size: 13.5px; line-height: 1.4; } .cv-verdict small, .cv-scale small { color: var(--cv-muted); font-size: 11.5px; line-height: 1.35; display: block; }
.cv-stat { color: var(--cv-muted); font-weight: 650; } .cv-stat[data-s="holds"] { color: var(--cv-ok); } .cv-stat[data-s="marginal"] { color: var(--cv-warn); } .cv-stat[data-s="fails"] { color: var(--cv-bad); }
.cv-bend { display: flex; align-items: center; gap: 6px; margin-top: 7px; font-size: 12.5px; cursor: pointer; } .cv-bend input { accent-color: var(--cv-accent); margin: 0; }
.cv-scale { position: absolute; left: 50%; transform: translateX(-50%); bottom: 10px; z-index: 3; width: min(430px, calc(100% - 200px)); box-sizing: border-box; padding: 8px 16px 9px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 2px 10px rgb(0 0 0 / .1); }
.cv-scale b { font-weight: 600; font-size: 12.5px; } .cv-ramp { display: flex; gap: 3px; margin-top: 5px; margin-right: -14px; } .cv-ramp i { height: 11px; flex: 1; border-radius: 3px; } .cv-ramp i.over { flex: 0 0 11px; }
.cv-ticks { position: relative; height: 16px; margin: 3px 0 4px; font-size: 11.5px; } .cv-ticks span { position: absolute; transform: translateX(-50%); }
.cv-hasres .cv-banner { bottom: 128px; } .cv-hasres .cv-underbar { bottom: 128px; }
.cv-pins { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 2; }
.cv-pin i { position: absolute; height: 0; border-top: 1.5px solid var(--cv-ink); transform-origin: 0 0; } .cv-pin i::before { content: ''; position: absolute; left: -4px; top: -5px; width: 8px; height: 8px; border-radius: 50%; background: var(--cv-panel); border: 1.5px solid var(--cv-ink); box-sizing: border-box; }
.cv-pin span { position: absolute; max-width: 190px; width: max-content; padding: 4px 8px; font-size: 12.5px; line-height: 1.3; background: var(--cv-panel); border: 1px solid var(--cv-ink); border-radius: 6px; } .cv-pin.back { opacity: .28; }
.cv-hasres .cv-side, .cv-main:has(.cv-res:not([hidden])) .cv-side { top: var(--cv-head); max-height: calc(100% - var(--cv-head) - 86px); }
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
`;var Lh={};Af(Lh,{ACESFilmicToneMapping:()=>Gr,AlwaysStencilFunc:()=>Zs,BackSide:()=>dn,Box3:()=>mn,BufferAttribute:()=>Qt,BufferGeometry:()=>gn,Color:()=>gt,ColorManagement:()=>Dt,DecrementWrapStencilOp:()=>Oo,DirectionalLight:()=>Ps,DoubleSide:()=>Rn,EdgesGeometry:()=>Js,Float32BufferAttribute:()=>tn,FloatType:()=>Mi,FrontSide:()=>hi,Group:()=>wn,HemisphereLight:()=>er,IncrementWrapStencilOp:()=>Fo,LineBasicMaterial:()=>zr,LineMaterial:()=>Ns,LineSegments:()=>Mo,LineSegments2:()=>ps,LineSegmentsGeometry:()=>Wi,LinearSRGBColorSpace:()=>xi,Matrix4:()=>Pt,Mesh:()=>$t,MeshBasicMaterial:()=>_i,MeshDepthMaterial:()=>Vr,MeshNormalMaterial:()=>Eo,MeshPhysicalMaterial:()=>js,MeshStandardMaterial:()=>Cs,NoToneMapping:()=>fi,NotEqualStencilFunc:()=>Bo,OrthographicCamera:()=>ds,PCFSoftShadowMap:()=>Hr,PMREMGenerator:()=>Us,PerspectiveCamera:()=>Mn,Plane:()=>ti,PlaneGeometry:()=>ki,Quaternion:()=>Zn,Raycaster:()=>tr,ReplaceStencilOp:()=>rr,SRGBColorSpace:()=>An,Scene:()=>As,SphereGeometry:()=>Ks,Triangle:()=>li,Vector2:()=>Rt,Vector3:()=>q,WebGLRenderTarget:()=>yi,WebGLRenderer:()=>Zr});var ec="171";var Sd=0,Hl=1,Ed=2;var Gl=1,Hr=2,Hi=3,hi=0,dn=1,Rn=2,us=0,qs=1,Wl=2,Xl=3,ql=4,Td=5,Ts=100,Ad=101,Cd=102,Rd=103,Id=104,Pd=200,Ld=201,Dd=202,kd=203,Ca=204,Ra=205,Ud=206,Nd=207,Fd=208,Od=209,Bd=210,zd=211,Vd=212,Hd=213,Gd=214,tc=0,nc=1,ic=2,Ys=3,sc=4,rc=5,oc=6,ac=7,Yl=0,Wd=1,Xd=2,fi=0,qd=1,Yd=2,$d=3,Gr=4,Zd=5,Jd=6,Kd=7;var $l=300,nr=301,ir=302,cc=303,lc=304,Io=306,Ia=1e3,Es=1001,Pa=1002,vi=1003,jd=1004;var Po=1005;var Ii=1006,hc=1007;var Ds=1008;var Gi=1009,Zl=1010,Jl=1011,Wr=1012,dc=1013,ks=1014,Mi=1015,Xr=1016,uc=1017,fc=1018,sr=1020,Kl=35902,jl=1021,Ql=1022,wi=1023,eh=1024,th=1025,Xs=1026,$s=1027,nh=1028,pc=1029,ih=1030,mc=1031;var gc=1033,Lo=33776,Do=33777,ko=33778,Uo=33779,vc=35840,xc=35841,yc=35842,_c=35843,bc=36196,Mc=37492,wc=37496,Sc=37808,Ec=37809,Tc=37810,Ac=37811,Cc=37812,Rc=37813,Ic=37814,Pc=37815,Lc=37816,Dc=37817,kc=37818,Uc=37819,Nc=37820,Fc=37821,No=36492,Oc=36494,Bc=36495,sh=36283,zc=36284,Vc=36285,Hc=36286;var uo=2300,La=2301,Aa=2302,Ul=2400,Nl=2401,Fl=2402;var Qd=3200,eu=3201;var Gc=0,tu=1,fs="",An="srgb",xi="srgb-linear",fo="linear",Wt="srgb";var Ws=7680,rr=7681;var Fo=34055,Oo=34056;var Bo=517;var Zs=519,nu=512,iu=513,su=514,rh=515,ru=516,ou=517,au=518,cu=519,Da=35044;var oh="300 es",zi=2e3,po=2001,hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,Dr=Math.PI/180,Ur=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function ah(i,e){return(i%e+e)%e}function Rf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function If(i,e,t){return i!==e?(t-i)/(e-i):0}function ho(i,e,t){return(1-t)*i+t*e}function Pf(i,e,t,n){return ho(i,e,1-Math.exp(-t*n))}function Lf(i,e=1){return e-Math.abs(ah(i,e*2)-e)}function Df(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Uf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nf(i,e){return i+Math.random()*(e-i)}function Ff(i){return i*(.5-Math.random())}function Of(i){i!==void 0&&(Jh=i);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bf(i){return i*Dr}function zf(i){return i*Ur}function Vf(i){return(i&i-1)===0&&i!==0}function Hf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),l=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*f,a*h);break;case"YZY":i.set(c*f,a*u,c*d,a*h);break;case"ZXZ":i.set(c*d,c*f,a*u,a*h);break;case"XZX":i.set(a*u,c*l,c*m,a*h);break;case"YXY":i.set(c*m,a*u,c*l,a*h);break;case"ZYZ":i.set(c*l,c*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ch={DEG2RAD:Dr,RAD2DEG:Ur,generateUUID:cs,clamp:It,euclideanModulo:ah,mapLinear:Rf,inverseLerp:If,lerp:ho,damp:Pf,pingpong:Lf,smoothstep:Df,smootherstep:kf,randInt:Uf,randFloat:Nf,randFloatSpread:Ff,seededRandom:Of,degToRad:Bf,radToDeg:zf,isPowerOfTwo:Vf,ceilPowerOfTwo:Hf,floorPowerOfTwo:Gf,setQuaternionFromProperEuler:Wf,normalize:Gt,denormalize:Ri},Rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class i{constructor(e,t,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],d=n[7],f=n[2],m=n[5],l=n[8],b=s[0],v=s[3],p=s[6],M=s[1],R=s[4],w=s[7],O=s[2],k=s[5],F=s[8];return r[0]=o*b+a*M+c*O,r[3]=o*v+a*R+c*k,r[6]=o*p+a*w+c*F,r[1]=h*b+u*M+d*O,r[4]=h*v+u*R+d*k,r[7]=h*p+u*w+d*F,r[2]=f*b+m*M+l*O,r[5]=f*v+m*R+l*k,r[8]=f*p+m*w+l*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=u*o-a*h,f=a*c-u*r,m=h*r-o*c,l=t*d+n*f+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/l;return e[0]=d*b,e[1]=(s*h-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=f*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(n*c-h*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new wt;function lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=mo("canvas");return i.style.display="block",i}var Kh={};function or(i){i in Kh||(Kh[i]=!0,console.warn(i))}function hu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function du(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function uu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var jh=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?fo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var Dt=Xf();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,ka=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{br===void 0&&(br=mo("canvas")),br.width=e.width,br.height=e.height;let n=br.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=br}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qf=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fl(s[o].image)):r.push(fl(s[o]))}else r=fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,di=class i extends hs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Es,s=Es,r=Ii,o=Ds,a=wi,c=Gi,h=i.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=cs(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ia:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ia:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=$l;di.DEFAULT_ANISOTROPY=1;var Xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],f=c[1],m=c[5],l=c[9],b=c[2],v=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(l-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(l+v)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,w=(m+1)/2,O=(p+1)/2,k=(u+f)/4,F=(d+b)/4,U=(l+v)/4;return R>w&&R>O?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=k/n,r=F/n):w>O?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=k/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=F/r,s=U/r),this.set(n,s,r,t),this}let M=Math.sqrt((v-l)*(v-l)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(v-l)/M,this.y=(d-b)/M,this.z=(f-u)/M,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new di(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new go(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends di{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends di{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vi,this.minFilter=vi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],l=r[o+2],b=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=l,e[t+3]=b;return}if(d!==b||c!==f||h!==m||u!==l){let v=1-a,p=c*f+h*m+u*l+d*b,M=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let O=Math.sqrt(R),k=Math.atan2(O,p*M);v=Math.sin(v*k)/O,a=Math.sin(a*k)/O}let w=a*M;if(c=c*v+f*w,h=h*v+m*w,u=u*v+l*w,d=d*v+b*w,v===1-a){let O=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=O,h*=O,u*=O,d*=O}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o],f=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+u*d+c*m-h*f,e[t+1]=c*l+u*f+h*d-a*m,e[t+2]=h*l+u*m+a*f-c*d,e[t+3]=u*l-a*d-c*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"YXZ":this._x=f*u*d+h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"ZXY":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d-f*m*l;break;case"ZYX":this._x=f*u*d-h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d+f*m*l;break;case"YZX":this._x=f*u*d+h*m*l,this._y=h*m*d+f*u*l,this._z=h*u*l-f*m*d,this._w=h*u*d-f*m*l;break;case"XZY":this._x=f*u*d-h*m*l,this._y=h*m*d-f*u*l,this._z=h*u*l+f*m*d,this._w=h*u*d+f*m*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,f=Math.sin(t*u)/h;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*h+o*d-a*u,this.y=n+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new q,ed=new Zn,mn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),sa.subVectors(this.max,ro),Mr.subVectors(e.a,ro),wr.subVectors(e.b,ro),Sr.subVectors(e.c,ro),ys.subVectors(wr,Mr),_s.subVectors(Sr,wr),zs.subVectors(Mr,Sr);let t=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-zs.z,zs.y,ys.z,0,-ys.x,_s.z,0,-_s.x,zs.z,0,-zs.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-zs.y,zs.x,0];return!ml(t,Mr,wr,Sr,sa)||(t=[1,0,0,0,1,0,0,0,1],!ml(t,Mr,wr,Sr,sa))?!1:(ra.crossVectors(ys,_s),t=[ra.x,ra.y,ra.z],ml(t,Mr,wr,Sr,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},is=[new q,new q,new q,new q,new q,new q,new q,new q],Ti=new q,ia=new mn,Mr=new q,wr=new q,Sr=new q,ys=new q,_s=new q,zs=new q,ro=new q,sa=new q,ra=new q,Vs=new q;function ml(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=e.dot(Vs),h=t.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var $f=new mn,oo=new q,gl=new q,Pi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$f.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(gl)),this.expandByPoint(oo.copy(e.center).sub(gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ss=new q,vl=new q,oa=new q,bs=new q,xl=new q,aa=new q,yl=new q,Nr=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oa),a=bs.dot(this.direction),c=-bs.dot(oa),h=bs.lengthSq(),u=Math.abs(1-o*o),d,f,m,l;if(u>0)if(d=o*c-a,f=o*a-c,l=r*u,d>=0)if(f>=-l)if(f<=l){let b=1/u;d*=b,f*=b,m=d*(d+o*f+2*a)+f*(o*d+f+2*c)+h}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;else f<=-l?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h):f<=l?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(oa,f),m}intersectSphere(e,t){ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){xl.subVectors(t,e),aa.subVectors(n,e),yl.crossVectors(xl,aa);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,e);let c=a*this.direction.dot(aa.crossVectors(bs,aa));if(c<0)return null;let h=a*this.direction.dot(xl.cross(bs));if(h<0||c+h>o)return null;let u=-a*bs.dot(yl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class i{constructor(e,t,n,s,r,o,a,c,h,u,d,f,m,l,b,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,u,d,f,m,l,b,v)}set(e,t,n,s,r,o,a,c,h,u,d,f,m,l,b,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=l,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,m=o*d,l=a*u,b=a*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=m+l*h,t[5]=f-b*h,t[9]=-a*c,t[2]=b-f*h,t[6]=l+m*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*d,l=h*u,b=h*d;t[0]=f+b*a,t[4]=l*a-m,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-l,t[6]=b+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*d,l=h*u,b=h*d;t[0]=f-b*a,t[4]=-o*d,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*u,t[9]=b-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*d,l=a*u,b=a*d;t[0]=c*u,t[4]=l*h-m,t[8]=f*h+b,t[1]=c*d,t[5]=b*h+f,t[9]=m*h-l,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*u,t[4]=b-f*d,t[8]=l*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*d+l,t[10]=f-b*d}else if(e.order==="XZY"){let f=o*c,m=o*h,l=a*c,b=a*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=f*d+b,t[5]=o*u,t[9]=m*d-l,t[2]=l*d-m,t[6]=a*u,t[10]=b*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zf,e,Jf)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Ms.crossVectors(n,ai),Ms.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Ms.crossVectors(n,ai)),Ms.normalize(),ca.crossVectors(ai,Ms),s[0]=Ms.x,s[4]=ca.x,s[8]=ai.x,s[1]=Ms.y,s[5]=ca.y,s[9]=ai.y,s[2]=Ms.z,s[6]=ca.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],d=n[5],f=n[9],m=n[13],l=n[2],b=n[6],v=n[10],p=n[14],M=n[3],R=n[7],w=n[11],O=n[15],k=s[0],F=s[4],U=s[8],A=s[12],_=s[1],N=s[5],G=s[9],W=s[13],$=s[2],te=s[6],K=s[10],he=s[14],Z=s[3],Te=s[7],Ae=s[11],He=s[15];return r[0]=o*k+a*_+c*$+h*Z,r[4]=o*F+a*N+c*te+h*Te,r[8]=o*U+a*G+c*K+h*Ae,r[12]=o*A+a*W+c*he+h*He,r[1]=u*k+d*_+f*$+m*Z,r[5]=u*F+d*N+f*te+m*Te,r[9]=u*U+d*G+f*K+m*Ae,r[13]=u*A+d*W+f*he+m*He,r[2]=l*k+b*_+v*$+p*Z,r[6]=l*F+b*N+v*te+p*Te,r[10]=l*U+b*G+v*K+p*Ae,r[14]=l*A+b*W+v*he+p*He,r[3]=M*k+R*_+w*$+O*Z,r[7]=M*F+R*N+w*te+O*Te,r[11]=M*U+R*G+w*K+O*Ae,r[15]=M*A+R*W+w*he+O*He,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],d=e[6],f=e[10],m=e[14],l=e[3],b=e[7],v=e[11],p=e[15];return l*(+r*c*d-s*h*d-r*a*f+n*h*f+s*a*m-n*c*m)+b*(+t*c*m-t*h*f+r*o*f-s*o*m+s*h*u-r*c*u)+v*(+t*h*d-t*a*m-r*o*d+n*o*m+r*a*u-n*h*u)+p*(-s*a*u-t*c*d+t*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=e[9],f=e[10],m=e[11],l=e[12],b=e[13],v=e[14],p=e[15],M=d*v*h-b*f*h+b*c*m-a*v*m-d*c*p+a*f*p,R=l*f*h-u*v*h-l*c*m+o*v*m+u*c*p-o*f*p,w=u*b*h-l*d*h+l*a*m-o*b*m-u*a*p+o*d*p,O=l*d*c-u*b*c-l*a*f+o*b*f+u*a*v-o*d*v,k=t*M+n*R+s*w+r*O;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/k;return e[0]=M*F,e[1]=(b*f*r-d*v*r-b*s*m+n*v*m+d*s*p-n*f*p)*F,e[2]=(a*v*r-b*c*r+b*s*h-n*v*h-a*s*p+n*c*p)*F,e[3]=(d*c*r-a*f*r-d*s*h+n*f*h+a*s*m-n*c*m)*F,e[4]=R*F,e[5]=(u*v*r-l*f*r+l*s*m-t*v*m-u*s*p+t*f*p)*F,e[6]=(l*c*r-o*v*r-l*s*h+t*v*h+o*s*p-t*c*p)*F,e[7]=(o*f*r-u*c*r+u*s*h-t*f*h-o*s*m+t*c*m)*F,e[8]=w*F,e[9]=(l*d*r-u*b*r-l*n*m+t*b*m+u*n*p-t*d*p)*F,e[10]=(o*b*r-l*a*r+l*n*h-t*b*h-o*n*p+t*a*p)*F,e[11]=(u*a*r-o*d*r-u*n*h+t*d*h+o*n*m-t*a*m)*F,e[12]=O*F,e[13]=(u*b*s-l*d*s+l*n*f-t*b*f-u*n*v+t*d*v)*F,e[14]=(l*a*s-o*b*s-l*n*c+t*b*c+o*n*v-t*a*v)*F,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*f+t*a*f)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,d=a+a,f=r*h,m=r*u,l=r*d,b=o*u,v=o*d,p=a*d,M=c*h,R=c*u,w=c*d,O=n.x,k=n.y,F=n.z;return s[0]=(1-(b+p))*O,s[1]=(m+w)*O,s[2]=(l-R)*O,s[3]=0,s[4]=(m-w)*k,s[5]=(1-(f+p))*k,s[6]=(v+M)*k,s[7]=0,s[8]=(l+R)*F,s[9]=(v-M)*F,s[10]=(1-(f+b))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),a=Er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ai.copy(this);let h=1/r,u=1/o,d=1/a;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,t.setFromRotationMatrix(Ai),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zi){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,l;if(a===zi)m=-(o+r)/(o-r),l=-2*o*r/(o-r);else if(a===po)m=-o/(o-r),l=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zi){let c=this.elements,h=1/(t-e),u=1/(n-s),d=1/(o-r),f=(t+e)*h,m=(n+s)*u,l,b;if(a===zi)l=(o+r)*d,b=-2*d;else if(a===po)l=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new q,Ai=new Pt,Zf=new q(0,0,0),Jf=new q(1,1,1),Ms=new q,ca=new q,ai=new q,td=new Pt,nd=new Zn,Li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kf=0,id=new q,Tr=new Zn,rs=new Pt,la=new q,ao=new q,jf=new q,Qf=new Zn,sd=new q(1,0,0),rd=new q(0,1,0),od=new q(0,0,1),ad={type:"added"},ep={type:"removed"},Ar={type:"childadded",child:null},_l={type:"childremoved",child:null},Cn=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Li,n=new Zn,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new wt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ao,la,this.up):rs.lookAt(la,ao,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(rs),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),l.length>0&&(n.nodes=l)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new q(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new q,os=new q,bl=new q,as=new q,Cr=new q,Rr=new q,cd=new q,Ml=new q,wl=new q,Sl=new q,El=new Xt,Tl=new Xt,Al=new Xt,li=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),os.subVectors(n,t),bl.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(os),c=Ci.dot(bl),h=os.dot(os),u=os.dot(bl),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(h*c-a*u)*f,l=(o*u-a*c)*f;return r.set(1-m-l,l,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return El.setScalar(0),Tl.setScalar(0),Al.setScalar(0),El.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),Al.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),os.subVectors(e,t),Ci.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,n),Rr.subVectors(r,n),Ml.subVectors(e,n);let c=Cr.dot(Ml),h=Rr.dot(Ml);if(c<=0&&h<=0)return t.copy(n);wl.subVectors(e,s);let u=Cr.dot(wl),d=Rr.dot(wl);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Cr,o);Sl.subVectors(e,r);let m=Cr.dot(Sl),l=Rr.dot(Sl);if(l>=0&&m<=l)return t.copy(r);let b=m*h-c*l;if(b<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(Rr,a);let v=u*l-m*d;if(v<=0&&d-u>=0&&m-l>=0)return cd.subVectors(r,s),a=(d-u)/(d-u+(m-l)),t.copy(s).addScaledVector(cd,a);let p=1/(v+b+f);return o=b*p,a=f*p,t.copy(n).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Cl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=ah(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cl(o,r,e+1/3),this.g=Cl(o,r,e),this.b=Cl(o,r,e-1/3)}return Dt.toWorkingColorSpace(this,s),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return Dt.fromWorkingColorSpace(zn.copy(this),e),Math.round(It(zn.r*255,0,255))*65536+Math.round(It(zn.g*255,0,255))*256+Math.round(It(zn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=An){Dt.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(ha);let n=ho(ws.h,ha.h,t),s=ho(ws.s,ha.s,t),r=ho(ws.l,ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new gt;gt.NAMES=fu;var tp=0,Vi=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=qs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Ra,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_i=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hn=new q,da=new Rt,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Da,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Da&&(e.usage=this.usage),e}};var xo=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yo=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tn=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},np=0,gi=new Pt,Rl=new Cn,Ir=new q,ci=new mn,co=new mn,bn=new q,gn=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lh(e)?yo:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(ci.min,co.min),ci.expandByPoint(bn),bn.addVectors(ci.max,co.max),ci.expandByPoint(bn)):(ci.expandByPoint(co.min),ci.expandByPoint(co.max))}ci.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)bn.fromBufferAttribute(a,h),c&&(Ir.fromBufferAttribute(e,h),bn.add(Ir)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new q,c[U]=new q;let h=new q,u=new q,d=new q,f=new Rt,m=new Rt,l=new Rt,b=new q,v=new q;function p(U,A,_){h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,A),l.fromBufferAttribute(r,_),u.sub(h),d.sub(h),m.sub(f),l.sub(f);let N=1/(m.x*l.y-l.x*m.y);isFinite(N)&&(b.copy(u).multiplyScalar(l.y).addScaledVector(d,-m.y).multiplyScalar(N),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-l.x).multiplyScalar(N),a[U].add(b),a[A].add(b),a[_].add(b),c[U].add(v),c[A].add(v),c[_].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,A=M.length;U<A;++U){let _=M[U],N=_.start,G=_.count;for(let W=N,$=N+G;W<$;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let R=new q,w=new q,O=new q,k=new q;function F(U){O.fromBufferAttribute(s,U),k.copy(O);let A=a[U];R.copy(A),R.sub(O.multiplyScalar(O.dot(A))).normalize(),w.crossVectors(k,A);let N=w.dot(c[U])<0?-1:1;o.setXYZW(U,R.x,R.y,R.z,N)}for(let U=0,A=M.length;U<A;++U){let _=M[U],N=_.start,G=_.count;for(let W=N,$=N+G;W<$;W+=3)F(e.getX(W+0)),F(e.getX(W+1)),F(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,h=new q,u=new q,d=new q;if(e)for(let f=0,m=e.count;f<m;f+=3){let l=e.getX(f+0),b=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,l),c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,v),a.add(u),c.add(u),h.add(u),n.setXYZ(l,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,d=a.normalized,f=new h.constructor(c.length*u),m=0,l=0;for(let b=0,v=c.length;b<v;b++){a.isInterleavedBufferAttribute?m=c[b]*a.data.stride+a.offset:m=c[b]*u;for(let p=0;p<u;p++)f[l++]=h[m++]}return new Qt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let f=h[u],m=e(f,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ld=new Pt,Hs=new Nr,ua=new Pi,hd=new q,fa=new q,pa=new q,ma=new q,Il=new q,ga=new q,dd=new q,va=new q,$t=class extends Cn{constructor(e=new gn,t=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ga.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(Il.fromBufferAttribute(d,e),o?ga.addScaledVector(Il,u):ga.addScaledVector(Il.sub(t),u))}t.add(ga)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(ua.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ua,hd)===null||Hs.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],M=Math.max(v.start,m.start),R=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let w=M,O=R;w<O;w+=3){let k=a.getX(w),F=a.getX(w+1),U=a.getX(w+2);s=xa(this,p,e,n,h,u,d,k,F,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let M=a.getX(v),R=a.getX(v+1),w=a.getX(v+2);s=xa(this,o,e,n,h,u,d,M,R,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,b=f.length;l<b;l++){let v=f[l],p=o[v.materialIndex],M=Math.max(v.start,m.start),R=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let w=M,O=R;w<O;w+=3){let k=w,F=w+1,U=w+2;s=xa(this,p,e,n,h,u,d,k,F,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let v=l,p=b;v<p;v+=3){let M=v,R=v+1,w=v+2;s=xa(this,o,e,n,h,u,d,M,R,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function ip(i,e,t,n,s,r,o,a){let c;if(e.side===dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===hi,a),c===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(va);return h<t.near||h>t.far?null:{distance:h,point:va.clone(),object:i}}function xa(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,fa),i.getVertexPosition(c,pa),i.getVertexPosition(h,ma);let u=ip(i,e,t,n,fa,pa,ma,dd);if(u){let d=new q;li.getBarycoord(dd,fa,pa,ma,d),s&&(u.uv=li.getInterpolatedAttribute(s,a,c,h,d,new Rt)),r&&(u.uv1=li.getInterpolatedAttribute(r,a,c,h,d,new Rt)),o&&(u.normal=li.getInterpolatedAttribute(o,a,c,h,d,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new q,materialIndex:0};li.getNormal(fa,pa,ma,f.normal),u.face=f,u.barycoord=d}return u}var Or=class i extends gn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],f=0,m=0;l("z","y","x",-1,-1,n,t,e,o,r,0),l("z","y","x",1,-1,n,t,-e,o,r,1),l("x","z","y",1,1,e,n,t,s,o,2),l("x","z","y",1,-1,e,n,-t,s,o,3),l("x","y","z",1,-1,e,t,n,s,r,4),l("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function l(b,v,p,M,R,w,O,k,F,U,A){let _=w/F,N=O/U,G=w/2,W=O/2,$=k/2,te=F+1,K=U+1,he=0,Z=0,Te=new q;for(let Ae=0;Ae<K;Ae++){let He=Ae*N-W;for(let tt=0;tt<te;tt++){let ot=tt*_-G;Te[b]=ot*M,Te[v]=He*R,Te[p]=$,h.push(Te.x,Te.y,Te.z),Te[b]=0,Te[v]=0,Te[p]=k>0?1:-1,u.push(Te.x,Te.y,Te.z),d.push(tt/F),d.push(1-Ae/U),he+=1}}for(let Ae=0;Ae<U;Ae++)for(let He=0;He<F;He++){let tt=f+He+te*Ae,ot=f+He+te*(Ae+1),ae=f+(He+1)+te*(Ae+1),ve=f+(He+1)+te*Ae;c.push(tt,ot,ve),c.push(ot,ae,ve),Z+=6}a.addGroup(m,Z,A),m+=Z,f+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let s in n)e[s]=n[s]}return e}function sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var zo={clone:ar,merge:Vn},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_o=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new q,ud=new Rt,fd=new Rt,Mn=class extends _o{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,ud,fd),t.subVectors(fd,ud)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Lr=1,Fa=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Pr,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Pr,Lr,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Pr,Lr,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Pr,Lr,e,t);a.layers=this.layers,this.add(a);let c=new Mn(Pr,Lr,e,t);c.layers=this.layers,this.add(c);let h=new Mn(Pr,Lr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=l,n.texture.needsPMREMUpdate=!0}},bo=class extends di{constructor(e,t,n,s,r,o,a,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:us});r.uniforms.tEquirect.value=t;let o=new $t(s,r),a=t.minFilter;return t.minFilter===Ds&&(t.minFilter=Ii),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var As=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Da,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$n=new q,Di=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Pl=new q,ap=new q,cp=new wt,ti=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pl.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cp.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new Pi,ya=new q,Br=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],l=s[9],b=s[10],v=s[11],p=s[12],M=s[13],R=s[14],w=s[15];if(n[0].setComponents(c-r,f-h,v-m,w-p).normalize(),n[1].setComponents(c+r,f+h,v+m,w+p).normalize(),n[2].setComponents(c+o,f+u,v+l,w+M).normalize(),n[3].setComponents(c-o,f-u,v-l,w-M).normalize(),n[4].setComponents(c-a,f-d,v-b,w-R).normalize(),t===zi)n[5].setComponents(c+a,f+d,v+b,w+R).normalize();else if(t===po)n[5].setComponents(a,d,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new q,Va=new q,pd=new Pt,lo=new Nr,_a=new Pi,Ll=new q,md=new q,Ha=class extends Cn{constructor(e=new gn,t=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)za.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=za.distanceTo(Va);e.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;pd.copy(s).invert(),lo.copy(e.ray).applyMatrix4(pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),l=Math.min(u.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=u.getX(b),M=u.getX(b+1),R=ba(this,e,lo,c,p,M);R&&t.push(R)}if(this.isLineLoop){let b=u.getX(l-1),v=u.getX(m),p=ba(this,e,lo,c,b,v);p&&t.push(p)}}else{let m=Math.max(0,o.start),l=Math.min(f.count,o.start+o.count);for(let b=m,v=l-1;b<v;b+=h){let p=ba(this,e,lo,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=ba(this,e,lo,c,l-1,m);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ba(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),t.distanceSqToSegment(za,Va,Ll,md)>n)return;Ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ll);if(!(c<e.near||c>e.far))return{distance:c,point:md.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new q,vd=new q,Mo=class extends Ha{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),vd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(vd);e.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var wo=class extends di{constructor(e,t,n,s,r,o,a,c,h,u=Xs){if(u!==Xs&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Xs&&(n=ks),n===void 0&&u===$s&&(n=sr),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vi,this.minFilter=c!==void 0?c:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Ma=new q,wa=new q,Dl=new q,Sa=new li,Js=class extends gn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Dr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),f={},m=[];for(let l=0;l<c;l+=3){o?(h[0]=o.getX(l),h[1]=o.getX(l+1),h[2]=o.getX(l+2)):(h[0]=l,h[1]=l+1,h[2]=l+2);let{a:b,b:v,c:p}=Sa;if(b.fromBufferAttribute(a,h[0]),v.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),Sa.getNormal(Dl),d[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,d[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let R=(M+1)%3,w=d[M],O=d[R],k=Sa[u[M]],F=Sa[u[R]],U=`${w}_${O}`,A=`${O}_${w}`;A in f&&f[A]?(Dl.dot(f[A].normal)<=r&&(m.push(k.x,k.y,k.z),m.push(F.x,F.y,F.z)),f[A]=null):U in f||(f[U]={index0:h[M],index1:h[R],normal:Dl.clone()})}}for(let l in f)if(f[l]){let{index0:b,index1:v}=f[l];Ma.fromBufferAttribute(a,b),wa.fromBufferAttribute(a,v),m.push(Ma.x,Ma.y,Ma.z),m.push(wa.x,wa.y,wa.z)}this.setAttribute("position",new tn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var ki=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,d=e/a,f=t/c,m=[],l=[],b=[],v=[];for(let p=0;p<u;p++){let M=p*f-o;for(let R=0;R<h;R++){let w=R*d-r;l.push(w,-M,0),b.push(0,0,1),v.push(R/a),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let R=M+h*p,w=M+h*(p+1),O=M+1+h*(p+1),k=M+1+h*p;m.push(R,w,k),m.push(w,O,k)}this.setIndex(m),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(b,3)),this.setAttribute("uv",new tn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ks=class i extends gn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new q,f=new q,m=[],l=[],b=[],v=[];for(let p=0;p<=n;p++){let M=[],R=p/n,w=0;p===0&&o===0?w=.5/t:p===n&&c===Math.PI&&(w=-.5/t);for(let O=0;O<=t;O++){let k=O/t;d.x=-e*Math.cos(s+k*r)*Math.sin(o+R*a),d.y=e*Math.cos(o+R*a),d.z=e*Math.sin(s+k*r)*Math.sin(o+R*a),l.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),v.push(k+w,1-R),M.push(h++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let R=u[p][M+1],w=u[p][M],O=u[p+1][M],k=u[p+1][M+1];(p!==0||o>0)&&m.push(R,w,k),(p!==n-1||c<Math.PI)&&m.push(w,O,k)}this.setIndex(m),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(b,3)),this.setAttribute("uv",new tn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var So=class extends gn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new q,r=new q;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,u=c.length;h<u;++h){let d=c[h],f=d.start,m=d.count;for(let l=f,b=f+m;l<b;l+=3)for(let v=0;v<3;v++){let p=a.getX(l+v),M=a.getX(l+(v+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),xd(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let h=0;h<3;h++){let u=3*a+h,d=3*a+(h+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),xd(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new tn(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xd(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var Cs=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},js=class extends Cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Eo=class extends Vi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Vr=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends Qs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,a=2*t-n;break;case Fl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:o=e,c=2*n-t;break;case Fl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,l=(n-t)/(s-t),b=l*l,v=b*l,p=-f*v+2*f*b-f*l,M=(1+f)*v+(-1.5-2*f)*b+(-.5+f)*l+1,R=(-1-m)*v+(1.5+m)*b+.5*l,w=m*v-m*b;for(let O=0;O!==a;++O)r[O]=p*o[u+O]+M*o[h+O]+R*o[c+O]+w*o[d+O];return r}},Xa=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[c+f]*u;return r}},qa=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&lp(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let d=a*n,f=d-n,m=d+n;for(let l=0;l!==n;++l){let b=t[d+l];if(b!==t[f+l]||b!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=La;var Rs=class extends bi{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=uo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends bi{};Ya.prototype.ValueTypeName="color";var $a=class extends bi{};$a.prototype.ValueTypeName="number";var Za=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)Zn.slerpFlat(r,0,o,h-a,o,h,c);return r}},To=class extends bi{InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends bi{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=uo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends bi{};Ja.prototype.ValueTypeName="vector";var Ka=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let m=h[d],l=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return l}return null}}},pu=new Ka,ja=class{constructor(e){this.manager=e!==void 0?e:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},er=class extends Ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new Pt,yd=new q,_d=new q,Ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(yd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ds=class extends _o{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=class extends Ol{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Co=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qa=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var dh="\\[\\]\\.:\\/",hp=new RegExp("["+dh+"]","g"),uh="[^"+dh+"]",dp="[^"+dh.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",uh),fp=/(WCOD+)?/.source.replace("WCOD",dp),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),gp=new RegExp("^"+up+fp+pp+mp+"$"),vp=["material","materials","bones","map"],zl=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=zl;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var Ls=class extends Ba{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var bd=new Pt,tr=class{constructor(e,t,n=0,s=1/0){this.ray=new Nr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(e,t=!0,n=[]){return Vl(e,this,n,t),n.sort(Md),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vl(e[s],this,n,t);return n.sort(Md),n}};function Md(i,e){return i.distance-e.distance}function Vl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vl(r[o],e,t,!0)}}var wd=new q,Ta=new q,Ro=class{constructor(e=new q,t=new q){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){wd.subVectors(e,this.start),Ta.subVectors(this.end,this.start);let n=Ta.dot(Ta),r=Ta.dot(wd)/n;return t&&(r=It(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function fh(i,e,t,n){let s=xp(n);switch(t){case jl:return i*e;case eh:return i*e;case th:return i*e*2;case nh:return i*e/s.components*s.byteLength;case pc:return i*e/s.components*s.byteLength;case ih:return i*e*2/s.components*s.byteLength;case mc:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case wi:return i*e*4/s.components*s.byteLength;case gc:return i*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case _c:return Math.max(i,16)*Math.max(e,8)/4;case vc:case yc:return Math.max(i,8)*Math.max(e,8)/2;case bc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sh:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xp(i){switch(i){case Gi:case Zl:return{byteLength:1,components:1};case Wr:case Jl:case Xr:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case ks:case dc:case Mi:return{byteLength:4,components:1};case Kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);function Ou(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yp(i){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((m,l)=>m.start-l.start);let f=0;for(let m=1;m<d.length;m++){let l=d[f],b=d[m];b.start<=l.start+l.count+1?l.count=Math.max(l.count,b.start+b.count-l.start):(++f,d[f]=b)}d.length=f+1;for(let m=0,l=d.length;m<l;m++){let b=d[m];i.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,ym=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:_p,alphahash_pars_fragment:bp,alphamap_fragment:Mp,alphamap_pars_fragment:wp,alphatest_fragment:Sp,alphatest_pars_fragment:Ep,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Cp,batching_vertex:Rp,begin_vertex:Ip,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:Vp,color_vertex:Hp,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:qp,displacementmap_vertex:Yp,emissivemap_fragment:$p,emissivemap_pars_fragment:Zp,colorspace_fragment:Jp,colorspace_pars_fragment:Kp,envmap_fragment:jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:am,lightmap_pars_fragment:cm,lights_lambert_fragment:lm,lights_lambert_pars_fragment:hm,lights_pars_begin:dm,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:vm,lights_physical_pars_fragment:xm,lights_fragment_begin:ym,lights_fragment_maps:_m,lights_fragment_end:bm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Em,map_fragment:Tm,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:km,morphtarget_pars_vertex:Um,morphtarget_vertex:Nm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:$m,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:Km,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:og,skinning_vertex:ag,skinnormal_vertex:cg,specularmap_fragment:lg,specularmap_pars_fragment:hg,tonemapping_fragment:dg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:vg,worldpos_vertex:xg,background_vert:yg,background_frag:_g,backgroundCube_vert:bg,backgroundCube_frag:Mg,cube_vert:wg,cube_frag:Sg,depth_vert:Eg,depth_frag:Tg,distanceRGBA_vert:Ag,distanceRGBA_frag:Cg,equirect_vert:Rg,equirect_frag:Ig,linedashed_vert:Pg,linedashed_frag:Lg,meshbasic_vert:Dg,meshbasic_frag:kg,meshlambert_vert:Ug,meshlambert_frag:Ng,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:Bg,meshnormal_frag:zg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:qg,points_vert:Yg,points_frag:$g,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:Kg,sprite_frag:jg},Ve={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Jn={basic:{uniforms:Vn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Vn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Vn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Vn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Vn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Vn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Vn([Ve.points,Ve.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Vn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Vn([Ve.common,Ve.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Vn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Vn([Ve.sprite,Ve.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:Vn([Ve.common,Ve.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:Vn([Ve.lights,Ve.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Jn.physical={uniforms:Vn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Wc={r:0,b:0,g:0},cr=new Li,Qg=new Pt;function ev(i,e,t,n,s,r,o){let a=new gt(0),c=r===!0?0:1,h,u,d=null,f=0,m=null;function l(R){let w=R.isScene===!0?R.background:null;return w&&w.isTexture&&(w=(R.backgroundBlurriness>0?t:e).get(w)),w}function b(R){let w=!1,O=l(R);O===null?p(a,c):O&&O.isColor&&(p(O,1),w=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,w){let O=l(w);O&&(O.isCubeTexture||O.mapping===Io)?(u===void 0&&(u=new $t(new Or(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ar(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cr.copy(w.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(cr)),u.material.toneMapped=Dt.getTransfer(O.colorSpace)!==Wt,(d!==O||f!==O.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=O,f=O.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new $t(new ki(2,2),new ui({name:"BackgroundMaterial",uniforms:ar(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=Dt.getTransfer(O.colorSpace)!==Wt,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(d!==O||f!==O.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=O,f=O.version,m=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function p(R,w){R.getRGB(Wc,hh(i)),n.buffers.color.setClear(Wc.r,Wc.g,Wc.b,w,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,p(a,c)},render:b,addToRenderList:v,dispose:M}}function tv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,N,G,W,$){let te=!1,K=d(W,G,N);r!==K&&(r=K,h(r.object)),te=m(_,W,G,$),te&&l(_,W,G,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,w(_,N,G,W),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function d(_,N,G){let W=G.wireframe===!0,$=n[_.id];$===void 0&&($={},n[_.id]=$);let te=$[N.id];te===void 0&&(te={},$[N.id]=te);let K=te[W];return K===void 0&&(K=f(c()),te[W]=K),K}function f(_){let N=[],G=[],W=[];for(let $=0;$<t;$++)N[$]=0,G[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:W,object:_,attributes:{},index:null}}function m(_,N,G,W){let $=r.attributes,te=N.attributes,K=0,he=G.getAttributes();for(let Z in he)if(he[Z].location>=0){let Ae=$[Z],He=te[Z];if(He===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(He=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(He=_.instanceColor)),Ae===void 0||Ae.attribute!==He||He&&Ae.data!==He.data)return!0;K++}return r.attributesNum!==K||r.index!==W}function l(_,N,G,W){let $={},te=N.attributes,K=0,he=G.getAttributes();for(let Z in he)if(he[Z].location>=0){let Ae=te[Z];Ae===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(Ae=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(Ae=_.instanceColor));let He={};He.attribute=Ae,Ae&&Ae.data&&(He.data=Ae.data),$[Z]=He,K++}r.attributes=$,r.attributesNum=K,r.index=W}function b(){let _=r.newAttributes;for(let N=0,G=_.length;N<G;N++)_[N]=0}function v(_){p(_,0)}function p(_,N){let G=r.newAttributes,W=r.enabledAttributes,$=r.attributeDivisors;G[_]=1,W[_]===0&&(i.enableVertexAttribArray(_),W[_]=1),$[_]!==N&&(i.vertexAttribDivisor(_,N),$[_]=N)}function M(){let _=r.newAttributes,N=r.enabledAttributes;for(let G=0,W=N.length;G<W;G++)N[G]!==_[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function R(_,N,G,W,$,te,K){K===!0?i.vertexAttribIPointer(_,N,G,$,te):i.vertexAttribPointer(_,N,G,W,$,te)}function w(_,N,G,W){b();let $=W.attributes,te=G.getAttributes(),K=N.defaultAttributeValues;for(let he in te){let Z=te[he];if(Z.location>=0){let Te=$[he];if(Te===void 0&&(he==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),he==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),Te!==void 0){let Ae=Te.normalized,He=Te.itemSize,tt=e.get(Te);if(tt===void 0)continue;let ot=tt.buffer,ae=tt.type,ve=tt.bytesPerElement,Oe=ae===i.INT||ae===i.UNSIGNED_INT||Te.gpuType===dc;if(Te.isInterleavedBufferAttribute){let Le=Te.data,at=Le.stride,Ke=Te.offset;if(Le.isInstancedInterleavedBuffer){for(let $e=0;$e<Z.locationSize;$e++)p(Z.location+$e,Le.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let $e=0;$e<Z.locationSize;$e++)v(Z.location+$e);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let $e=0;$e<Z.locationSize;$e++)R(Z.location+$e,He/Z.locationSize,ae,Ae,at*ve,(Ke+He/Z.locationSize*$e)*ve,Oe)}else{if(Te.isInstancedBufferAttribute){for(let Le=0;Le<Z.locationSize;Le++)p(Z.location+Le,Te.meshPerAttribute);_.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Le=0;Le<Z.locationSize;Le++)v(Z.location+Le);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Le=0;Le<Z.locationSize;Le++)R(Z.location+Le,He/Z.locationSize,ae,Ae,He*ve,He/Z.locationSize*Le*ve,Oe)}}else if(K!==void 0){let Ae=K[he];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(Z.location,Ae);break;case 3:i.vertexAttrib3fv(Z.location,Ae);break;case 4:i.vertexAttrib4fv(Z.location,Ae);break;default:i.vertexAttrib1fv(Z.location,Ae)}}}}M()}function O(){U();for(let _ in n){let N=n[_];for(let G in N){let W=N[G];for(let $ in W)u(W[$].object),delete W[$];delete N[G]}delete n[_]}}function k(_){if(n[_.id]===void 0)return;let N=n[_.id];for(let G in N){let W=N[G];for(let $ in W)u(W[$].object),delete W[$];delete N[G]}delete n[_.id]}function F(_){for(let N in n){let G=n[N];if(G[_.id]===void 0)continue;let W=G[_.id];for(let $ in W)u(W[$].object),delete W[$];delete G[_.id]}}function U(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:k,releaseStatesOfProgram:F,initAttributes:b,enableAttribute:v,disableUnusedAttributes:M}}function nv(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let m=0;for(let l=0;l<d;l++)m+=u[l];t.update(m,n,1)}function c(h,u,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<h.length;l++)o(h[l],u[l],f[l]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,f,0,d);let l=0;for(let b=0;b<d;b++)l+=u[b]*f[b];t.update(l,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function iv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==wi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let U=F===Xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Gi&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Mi&&!U)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),l=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=l>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:l,maxTextureSize:b,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:w,vertexTextures:O,maxSamples:k}}function sv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let l=d.clippingPlanes,b=d.clipIntersection,v=d.clipShadows,p=i.get(d);if(!s||l===null||l.length===0||r&&!v)r?u(null):h();else{let M=r?0:n,R=M*4,w=p.clippingState||null;c.value=w,w=u(l,f,R,m);for(let O=0;O!==R;++O)w[O]=t[O];p.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,l){let b=d!==null?d.length:0,v=null;if(b!==0){if(v=c.value,l!==!0||v===null){let p=m+b*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<p)&&(v=new Float32Array(p));for(let R=0,w=m;R!==b;++R,w+=4)o.copy(d[R]).applyMatrix4(M,a),o.normal.toArray(v,w),v[w+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}function rv(i){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=nr:a===lc&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===lc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Oa(c.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Yr=4,mu=[.125,.215,.35,.446,.526,.582],dr=20,ph=new ds,gu=new gt,mh=null,gh=0,vh=0,xh=!1,hr=(1+Math.sqrt(5))/2,qr=1/hr,vu=[new q(-hr,qr,0),new q(hr,qr,0),new q(-qr,0,hr),new q(qr,0,hr),new q(0,hr,-qr),new q(0,hr,qr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Us=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mh,gh,vh),this._renderer.xr.enabled=xh,e.scissorTest=!1,Xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:Xr,format:wi,colorSpace:xi,depthBuffer:!1},s=xu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(r)),this._blurMaterial=av(r,e,t)}return s}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,ph)}_sceneToCubeUV(e,t,n,s){let a=new Mn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(gu),u.toneMapping=fi,u.autoClear=!1;let m=new _i({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),l=new $t(new Or,m),b=!1,v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,b=!0):(m.color.copy(gu),b=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(h[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,h[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,h[p]));let R=this._cubeSize;Xc(s,M*R,p>2?R:0,R,R),u.setRenderTarget(s),b&&u.render(l,a),u.render(e,a)}l.geometry.dispose(),l.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Xc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vu[(s-r-1)%vu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new $t(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[n]-1,l=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*dr-1),b=r/l,v=isFinite(r)?1+Math.floor(u*b):dr;v>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${dr}`);let p=[],M=0;for(let F=0;F<dr;++F){let U=F/b,A=Math.exp(-U*U/2);p.push(A),F===0?M+=A:F<v&&(M+=2*A)}for(let F=0;F<p.length;F++)p[F]=p[F]/M;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:R}=this;f.dTheta.value=l,f.mipInt.value=R-n;let w=this._sizeLods[s],O=3*w*(s>R-Yr?s-R+Yr:0),k=4*(this._cubeSize-w);Xc(t,O,k,3*w,2*w),c.setRenderTarget(t),c.render(d,ph)}};function ov(i){let e=[],t=[],n=[],s=i,r=i-Yr+1+mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Yr?c=mu[o-i+Yr-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,l=6,b=3,v=2,p=1,M=new Float32Array(b*l*m),R=new Float32Array(v*l*m),w=new Float32Array(p*l*m);for(let k=0;k<m;k++){let F=k%3*2/3-1,U=k>2?0:-1,A=[F,U,0,F+2/3,U,0,F+2/3,U+1,0,F,U,0,F+2/3,U+1,0,F,U+1,0];M.set(A,b*l*k),R.set(f,v*l*k);let _=[k,k,k,k,k,k];w.set(_,p*l*k)}let O=new gn;O.setAttribute("position",new Qt(M,b)),O.setAttribute("uv",new Qt(R,v)),O.setAttribute("faceIndex",new Qt(w,p)),e.push(O),s>Yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xu(i,e,t){let n=new yi(i,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function av(i,e,t){let n=new Float32Array(dr),s=new q(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function yu(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function _u(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function cv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===cc||c===lc,u=c===nr||c===ir;if(h||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Us(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Us(i)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function hv(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let l in f.attributes)e.remove(f.attributes[l]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function h(d){let f=[],m=d.index,l=d.attributes.position,b=0;if(m!==null){let M=m.array;b=m.version;for(let R=0,w=M.length;R<w;R+=3){let O=M[R+0],k=M[R+1],F=M[R+2];f.push(O,k,k,F,F,O)}}else if(l!==void 0){let M=l.array;b=l.version;for(let R=0,w=M.length/3-1;R<w;R+=3){let O=R+0,k=R+1,F=R+2;f.push(O,k,k,F,F,O)}}else return;let v=new(lh(f)?yo:xo)(f,1);v.version=b;let p=r.get(d);p&&e.remove(p),r.set(d,v)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function dv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function h(f,m,l){l!==0&&(i.drawElementsInstanced(n,m,r,f*o,l),t.update(m,n,l))}function u(f,m,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,l);let v=0;for(let p=0;p<l;p++)v+=m[p];t.update(v,n,1)}function d(f,m,l,b){if(l===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)h(f[p]/o,m[p],b[p]);else{v.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,b,0,l);let p=0;for(let M=0;M<l;M++)p+=m[M]*b[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function uv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fv(i,e,t){let n=new WeakMap,s=new Xt;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let A=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],R=0;m===!0&&(R=1),l===!0&&(R=2),b===!0&&(R=3);let w=a.attributes.position.count*R,O=1;w>e.maxTextureSize&&(O=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let k=new Float32Array(w*O*4*d),F=new vo(k,w,O,d);F.type=Mi,F.needsUpdate=!0;let U=R*4;for(let _=0;_<d;_++){let N=v[_],G=p[_],W=M[_],$=w*O*4*_;for(let te=0;te<N.count;te++){let K=te*U;m===!0&&(s.fromBufferAttribute(N,te),k[$+K+0]=s.x,k[$+K+1]=s.y,k[$+K+2]=s.z,k[$+K+3]=0),l===!0&&(s.fromBufferAttribute(G,te),k[$+K+4]=s.x,k[$+K+5]=s.y,k[$+K+6]=s.z,k[$+K+7]=0),b===!0&&(s.fromBufferAttribute(W,te),k[$+K+8]=s.x,k[$+K+9]=s.y,k[$+K+10]=s.z,k[$+K+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:F,size:new Rt(w,O)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",l),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function pv(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Bu=new di,bu=new wo(1,1),zu=new vo,Vu=new Na,Hu=new bo,Mu=[],wu=[],Su=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yc(i,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),xn(t,n)}}function _v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),xn(t,n)}}function bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),xn(t,n)}}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function Iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bu.compareFunction=rh,r=bu):r=Bu,t.setTexture2D(e||r,s)}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vu,s)}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hu,s)}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zu,s)}function kv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return xv;case 35674:return yv;case 35675:return _v;case 35676:return bv;case 5124:case 35670:return Mv;case 35667:case 35671:return wv;case 35668:case 35672:return Sv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Av;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Uv(i,e){i.uniform1fv(this.addr,e)}function Nv(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fv(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ov(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Bv(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zv(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vv(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hv(i,e){i.uniform1iv(this.addr,e)}function Gv(i,e){i.uniform2iv(this.addr,e)}function Wv(i,e){i.uniform3iv(this.addr,e)}function Xv(i,e){i.uniform4iv(this.addr,e)}function qv(i,e){i.uniform1uiv(this.addr,e)}function Yv(i,e){i.uniform2uiv(this.addr,e)}function $v(i,e){i.uniform3uiv(this.addr,e)}function Zv(i,e){i.uniform4uiv(this.addr,e)}function Jv(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bu,r[o])}function Kv(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vu,r[o])}function jv(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hu,r[o])}function Qv(i,e,t){let n=this.cache,s=e.length,r=Yc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zu,r[o])}function e0(i){switch(i){case 5126:return Uv;case 35664:return Nv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return zv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return $v;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e0(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Au(i,e){i.seq.push(e),i.map[e.id]=e}function t0(i,e,t){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Au(t,h===void 0?new _h(a,i,e):new bh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Mh(a),Au(t,d)),t=d}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);t0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Cu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var n0=37297,i0=0;function s0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ru=new wt;function r0(i){Dt._getMatrix(Ru,Dt.workingColorSpace,i);let e=`mat3( ${Ru.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case fo:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Iu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+s0(i.getShaderSource(e),o)}else return s}function o0(i,e){let t=r0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a0(i,e){let t;switch(e){case qd:t="Linear";break;case Yd:t="Reinhard";break;case $d:t="Cineon";break;case Gr:t="ACESFilmic";break;case Jd:t="AgX";break;case Kd:t="Neutral";break;case Zd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new q;function c0(){Dt.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function h0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vo(i){return i!==""}function Pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(u0,p0)}var f0=new Map;function p0(i,e){let t=Ct[e];if(t===void 0){let n=f0.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wh(t)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(m0,g0)}function g0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function v0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function x0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function _0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yl:e="ENVMAP_BLENDING_MULTIPLY";break;case Wd:e="ENVMAP_BLENDING_MIX";break;case Xd:e="ENVMAP_BLENDING_ADD";break}return e}function b0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function M0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v0(t),h=x0(t),u=y0(t),d=_0(t),f=b0(t),m=l0(t),l=h0(r),b=s.createProgram(),v,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Vo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Vo).join(`
`),p.length>0&&(p+=`
`)):(v=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),p=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Ct.tonemapping_pars_fragment:"",t.toneMapping!==fi?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,o0("linearToOutputTexel",t.outputColorSpace),c0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=wh(o),o=Pu(o,t),o=Lu(o,t),a=wh(a),a=Pu(a,t),a=Lu(a,t),o=Du(o),a=Du(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=M+v+o,w=M+p+a,O=Cu(s,s.VERTEX_SHADER,R),k=Cu(s,s.FRAGMENT_SHADER,w);s.attachShader(b,O),s.attachShader(b,k),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function F(N){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(b).trim(),W=s.getShaderInfoLog(O).trim(),$=s.getShaderInfoLog(k).trim(),te=!0,K=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,O,k);else{let he=Iu(s,O,"vertex"),Z=Iu(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+he+`
`+Z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||$==="")&&(K=!1);K&&(N.diagnostics={runnable:te,programLog:G,vertexShader:{log:W,prefix:v},fragmentShader:{log:$,prefix:p}})}s.deleteShader(O),s.deleteShader(k),U=new $r(s,b),A=d0(s,b)}let U;this.getUniforms=function(){return U===void 0&&F(this),U};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(b,n0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i0++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=k,this}var w0=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function S0(i,e,t,n,s,r,o){let a=new Fr,c=new Sh,h=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return h.add(A),A===0?"uv":`uv${A}`}function v(A,_,N,G,W){let $=G.fog,te=W.geometry,K=A.isMeshStandardMaterial?G.environment:null,he=(A.isMeshStandardMaterial?t:e).get(A.envMap||K),Z=he&&he.mapping===Io?he.image.height:null,Te=l[A.type];A.precision!==null&&(m=s.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));let Ae=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,He=Ae!==void 0?Ae.length:0,tt=0;te.morphAttributes.position!==void 0&&(tt=1),te.morphAttributes.normal!==void 0&&(tt=2),te.morphAttributes.color!==void 0&&(tt=3);let ot,ae,ve,Oe;if(Te){let Mt=Jn[Te];ot=Mt.vertexShader,ae=Mt.fragmentShader}else ot=A.vertexShader,ae=A.fragmentShader,c.update(A),ve=c.getVertexShaderID(A),Oe=c.getFragmentShaderID(A);let Le=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ke=W.isInstancedMesh===!0,$e=W.isBatchedMesh===!0,ce=!!A.map,we=!!A.matcap,vt=!!he,z=!!A.aoMap,Ft=!!A.lightMap,qe=!!A.bumpMap,Se=!!A.normalMap,Ze=!!A.displacementMap,ut=!!A.emissiveMap,je=!!A.metalnessMap,I=!!A.roughnessMap,S=A.anisotropy>0,H=A.clearcoat>0,pe=A.dispersion>0,ee=A.iridescence>0,le=A.sheen>0,Ye=A.transmission>0,Ie=S&&!!A.anisotropyMap,Ue=H&&!!A.clearcoatMap,st=H&&!!A.clearcoatNormalMap,Me=H&&!!A.clearcoatRoughnessMap,Xe=ee&&!!A.iridescenceMap,se=ee&&!!A.iridescenceThicknessMap,ye=le&&!!A.sheenColorMap,de=le&&!!A.sheenRoughnessMap,We=!!A.specularMap,_e=!!A.specularColorMap,ct=!!A.specularIntensityMap,B=Ye&&!!A.transmissionMap,xe=Ye&&!!A.thicknessMap,ne=!!A.gradientMap,ue=!!A.alphaMap,Ne=A.alphaTest>0,ze=!!A.alphaHash,ft=!!A.extensions,Et=fi;A.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Et=i.toneMapping);let qt={shaderID:Te,shaderType:A.type,shaderName:A.name,vertexShader:ot,fragmentShader:ae,defines:A.defines,customVertexShaderID:ve,customFragmentShaderID:Oe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:$e,batchingColor:$e&&W._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&W.instanceColor!==null,instancingMorph:Ke&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:xi,alphaToCoverage:!!A.alphaToCoverage,map:ce,matcap:we,envMap:vt,envMapMode:vt&&he.mapping,envMapCubeUVHeight:Z,aoMap:z,lightMap:Ft,bumpMap:qe,normalMap:Se,displacementMap:f&&Ze,emissiveMap:ut,normalMapObjectSpace:Se&&A.normalMapType===tu,normalMapTangentSpace:Se&&A.normalMapType===Gc,metalnessMap:je,roughnessMap:I,anisotropy:S,anisotropyMap:Ie,clearcoat:H,clearcoatMap:Ue,clearcoatNormalMap:st,clearcoatRoughnessMap:Me,dispersion:pe,iridescence:ee,iridescenceMap:Xe,iridescenceThicknessMap:se,sheen:le,sheenColorMap:ye,sheenRoughnessMap:de,specularMap:We,specularColorMap:_e,specularIntensityMap:ct,transmission:Ye,transmissionMap:B,thicknessMap:xe,gradientMap:ne,opaque:A.transparent===!1&&A.blending===qs&&A.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ne,alphaHash:ze,combine:A.combine,mapUv:ce&&b(A.map.channel),aoMapUv:z&&b(A.aoMap.channel),lightMapUv:Ft&&b(A.lightMap.channel),bumpMapUv:qe&&b(A.bumpMap.channel),normalMapUv:Se&&b(A.normalMap.channel),displacementMapUv:Ze&&b(A.displacementMap.channel),emissiveMapUv:ut&&b(A.emissiveMap.channel),metalnessMapUv:je&&b(A.metalnessMap.channel),roughnessMapUv:I&&b(A.roughnessMap.channel),anisotropyMapUv:Ie&&b(A.anisotropyMap.channel),clearcoatMapUv:Ue&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:st&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:se&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:de&&b(A.sheenRoughnessMap.channel),specularMapUv:We&&b(A.specularMap.channel),specularColorMapUv:_e&&b(A.specularColorMap.channel),specularIntensityMapUv:ct&&b(A.specularIntensityMap.channel),transmissionMapUv:B&&b(A.transmissionMap.channel),thicknessMapUv:xe&&b(A.thicknessMap.channel),alphaMapUv:ue&&b(A.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Se||S),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!te.attributes.uv&&(ce||ue),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:at,skinning:W.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:tt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:ce&&A.map.isVideoTexture===!0&&Dt.getTransfer(A.map.colorSpace)===Wt,decodeVideoTextureEmissive:ut&&A.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(A.emissiveMap.colorSpace)===Wt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Rn,flipSided:A.side===dn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ft&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&A.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return qt.vertexUv1s=h.has(1),qt.vertexUv2s=h.has(2),qt.vertexUv3s=h.has(3),h.clear(),qt}function p(A){let _=[];if(A.shaderID?_.push(A.shaderID):(_.push(A.customVertexShaderID),_.push(A.customFragmentShaderID)),A.defines!==void 0)for(let N in A.defines)_.push(N),_.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(M(_,A),R(_,A),_.push(i.outputColorSpace)),_.push(A.customProgramCacheKey),_.join()}function M(A,_){A.push(_.precision),A.push(_.outputColorSpace),A.push(_.envMapMode),A.push(_.envMapCubeUVHeight),A.push(_.mapUv),A.push(_.alphaMapUv),A.push(_.lightMapUv),A.push(_.aoMapUv),A.push(_.bumpMapUv),A.push(_.normalMapUv),A.push(_.displacementMapUv),A.push(_.emissiveMapUv),A.push(_.metalnessMapUv),A.push(_.roughnessMapUv),A.push(_.anisotropyMapUv),A.push(_.clearcoatMapUv),A.push(_.clearcoatNormalMapUv),A.push(_.clearcoatRoughnessMapUv),A.push(_.iridescenceMapUv),A.push(_.iridescenceThicknessMapUv),A.push(_.sheenColorMapUv),A.push(_.sheenRoughnessMapUv),A.push(_.specularMapUv),A.push(_.specularColorMapUv),A.push(_.specularIntensityMapUv),A.push(_.transmissionMapUv),A.push(_.thicknessMapUv),A.push(_.combine),A.push(_.fogExp2),A.push(_.sizeAttenuation),A.push(_.morphTargetsCount),A.push(_.morphAttributeCount),A.push(_.numDirLights),A.push(_.numPointLights),A.push(_.numSpotLights),A.push(_.numSpotLightMaps),A.push(_.numHemiLights),A.push(_.numRectAreaLights),A.push(_.numDirLightShadows),A.push(_.numPointLightShadows),A.push(_.numSpotLightShadows),A.push(_.numSpotLightShadowsWithMaps),A.push(_.numLightProbes),A.push(_.shadowMapType),A.push(_.toneMapping),A.push(_.numClippingPlanes),A.push(_.numClipIntersection),A.push(_.depthPacking)}function R(A,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),A.push(a.mask)}function w(A){let _=l[A.type],N;if(_){let G=Jn[_];N=zo.clone(G.uniforms)}else N=A.uniforms;return N}function O(A,_){let N;for(let G=0,W=u.length;G<W;G++){let $=u[G];if($.cacheKey===_){N=$,++N.usedTimes;break}}return N===void 0&&(N=new M0(i,_,A,r),u.push(N)),N}function k(A){if(--A.usedTimes===0){let _=u.indexOf(A);u[_]=u[u.length-1],u.pop(),A.destroy()}}function F(A){c.remove(A)}function U(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:w,acquireProgram:O,releaseProgram:k,releaseShaderCache:F,programs:u,dispose:U}}function E0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Uu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,l,b,v){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:l,renderOrder:d.renderOrder,z:b,group:v},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=l,p.renderOrder=d.renderOrder,p.z=b,p.group=v),e++,p}function a(d,f,m,l,b,v){let p=o(d,f,m,l,b,v);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(d,f,m,l,b,v){let p=o(d,f,m,l,b,v);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function h(d,f){t.length>1&&t.sort(d||T0),n.length>1&&n.sort(f||Uu),s.length>1&&s.sort(f||Uu)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function A0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nu,i.set(n,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new gt};break;case"SpotLight":t={position:new q,direction:new q,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I0=0;function P0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i){let e=new C0,t=R0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new q);let s=new q,r=new Pt,o=new Pt;function a(h){let u=0,d=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,l=0,b=0,v=0,p=0,M=0,R=0,w=0,O=0,k=0,F=0;h.sort(P0);for(let A=0,_=h.length;A<_;A++){let N=h[A],G=N.color,W=N.intensity,$=N.distance,te=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=G.r*W,d+=G.g*W,f+=G.b*W;else if(N.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(N.sh.coefficients[K],W);F++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let he=N.shadow,Z=t.get(N);Z.shadowIntensity=he.intensity,Z.shadowBias=he.bias,Z.shadowNormalBias=he.normalBias,Z.shadowRadius=he.radius,Z.shadowMapSize=he.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=N.shadow.matrix,M++}n.directional[m]=K,m++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(G).multiplyScalar(W),K.distance=$,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,n.spot[b]=K;let he=N.shadow;if(N.map&&(n.spotLightMap[O]=N.map,O++,he.updateMatrices(N),N.castShadow&&k++),n.spotLightMatrix[b]=he.matrix,N.castShadow){let Z=t.get(N);Z.shadowIntensity=he.intensity,Z.shadowBias=he.bias,Z.shadowNormalBias=he.normalBias,Z.shadowRadius=he.radius,Z.shadowMapSize=he.mapSize,n.spotShadow[b]=Z,n.spotShadowMap[b]=te,w++}b++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy(G).multiplyScalar(W),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=K,v++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let he=N.shadow,Z=t.get(N);Z.shadowIntensity=he.intensity,Z.shadowBias=he.bias,Z.shadowNormalBias=he.normalBias,Z.shadowRadius=he.radius,Z.shadowMapSize=he.mapSize,Z.shadowCameraNear=he.camera.near,Z.shadowCameraFar=he.camera.far,n.pointShadow[l]=Z,n.pointShadowMap[l]=te,n.pointShadowMatrix[l]=N.shadow.matrix,R++}n.point[l]=K,l++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(W),K.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[p]=K,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==m||U.pointLength!==l||U.spotLength!==b||U.rectAreaLength!==v||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==R||U.numSpotShadows!==w||U.numSpotMaps!==O||U.numLightProbes!==F)&&(n.directional.length=m,n.spot.length=b,n.rectArea.length=v,n.point.length=l,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=w+O-k,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=F,U.directionalLength=m,U.pointLength=l,U.spotLength=b,U.rectAreaLength=v,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=R,U.numSpotShadows=w,U.numSpotMaps=O,U.numLightProbes=F,n.version=I0++)}function c(h,u){let d=0,f=0,m=0,l=0,b=0,v=u.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){let R=h[p];if(R.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),d++}else if(R.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),m++}else if(R.isRectAreaLight){let w=n.rectArea[l];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(v),o.identity(),r.copy(R.matrixWorld),r.premultiply(v),o.extractRotation(r),w.halfWidth.set(R.width*.5,0,0),w.halfHeight.set(0,R.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),l++}else if(R.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(v),f++}else if(R.isHemisphereLight){let w=n.hemi[b];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(v),b++}}}return{setup:a,setupView:c,state:n}}function Fu(i){let e=new L0(i),t=[],n=[];function s(u){h.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function D0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fu(i),e.set(s,[a])):r>=o.length?(a=new Fu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`;function N0(i,e,t){let n=new Br,s=new Rt,r=new Rt,o=new Xt,a=new Vr({depthPacking:eu}),c=new Ga,h={},u=t.maxTextureSize,d={[hi]:dn,[dn]:hi,[Rn]:Rn},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:k0,fragmentShader:U0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let l=new gn;l.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $t(l,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let p=this.type;this.render=function(k,F,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||k.length===0)return;let A=i.getRenderTarget(),_=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(us),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let W=p!==Hi&&this.type===Hi,$=p===Hi&&this.type!==Hi;for(let te=0,K=k.length;te<K;te++){let he=k[te],Z=he.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let Te=Z.getFrameExtents();if(s.multiply(Te),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Te.x),s.x=r.x*Te.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Te.y),s.y=r.y*Te.y,Z.mapSize.y=r.y)),Z.map===null||W===!0||$===!0){let He=this.type!==Hi?{minFilter:vi,magFilter:vi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new yi(s.x,s.y,He),Z.map.texture.name=he.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let Ae=Z.getViewportCount();for(let He=0;He<Ae;He++){let tt=Z.getViewport(He);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),G.viewport(o),Z.updateMatrices(he,He),n=Z.getFrustum(),w(F,U,Z.camera,he,this.type)}Z.isPointLightShadow!==!0&&this.type===Hi&&M(Z,U),Z.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(A,_,N)};function M(k,F){let U=e.update(b);f.defines.VSM_SAMPLES!==k.blurSamples&&(f.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=k.map.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(F,null,U,f,b,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(F,null,U,m,b,null)}function R(k,F,U,A){let _=null,N=U.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(N!==void 0)_=N;else if(_=U.isPointLight===!0?c:a,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let G=_.uuid,W=F.uuid,$=h[G];$===void 0&&($={},h[G]=$);let te=$[W];te===void 0&&(te=_.clone(),$[W]=te,F.addEventListener("dispose",O)),_=te}if(_.visible=F.visible,_.wireframe=F.wireframe,A===Hi?_.side=F.shadowSide!==null?F.shadowSide:F.side:_.side=F.shadowSide!==null?F.shadowSide:d[F.side],_.alphaMap=F.alphaMap,_.alphaTest=F.alphaTest,_.map=F.map,_.clipShadows=F.clipShadows,_.clippingPlanes=F.clippingPlanes,_.clipIntersection=F.clipIntersection,_.displacementMap=F.displacementMap,_.displacementScale=F.displacementScale,_.displacementBias=F.displacementBias,_.wireframeLinewidth=F.wireframeLinewidth,_.linewidth=F.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let G=i.properties.get(_);G.light=U}return _}function w(k,F,U,A,_){if(k.visible===!1)return;if(k.layers.test(F.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&_===Hi)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,k.matrixWorld);let W=e.update(k),$=k.material;if(Array.isArray($)){let te=W.groups;for(let K=0,he=te.length;K<he;K++){let Z=te[K],Te=$[Z.materialIndex];if(Te&&Te.visible){let Ae=R(k,Te,A,_);k.onBeforeShadow(i,k,F,U,W,Ae,Z),i.renderBufferDirect(U,null,W,Ae,k,Z),k.onAfterShadow(i,k,F,U,W,Ae,Z)}}}else if($.visible){let te=R(k,$,A,_);k.onBeforeShadow(i,k,F,U,W,te,null),i.renderBufferDirect(U,null,W,te,k,null),k.onAfterShadow(i,k,F,U,W,te,null)}}let G=k.children;for(let W=0,$=G.length;W<$;W++)w(G[W],F,U,A,_)}function O(k){k.target.removeEventListener("dispose",O);for(let U in h){let A=h[U],_=k.target.uuid;_ in A&&(A[_].dispose(),delete A[_])}}}var F0={[tc]:nc,[ic]:oc,[sc]:ac,[Ys]:rc,[nc]:tc,[oc]:ic,[ac]:sc,[rc]:Ys};function O0(i,e){function t(){let B=!1,xe=new Xt,ne=null,ue=new Xt(0,0,0,0);return{setMask:function(Ne){ne!==Ne&&!B&&(i.colorMask(Ne,Ne,Ne,Ne),ne=Ne)},setLocked:function(Ne){B=Ne},setClear:function(Ne,ze,ft,Et,qt){qt===!0&&(Ne*=Et,ze*=Et,ft*=Et),xe.set(Ne,ze,ft,Et),ue.equals(xe)===!1&&(i.clearColor(Ne,ze,ft,Et),ue.copy(xe))},reset:function(){B=!1,ne=null,ue.set(-1,0,0,0)}}}function n(){let B=!1,xe=!1,ne=null,ue=null,Ne=null;return{setReversed:function(ze){if(xe!==ze){let ft=e.get("EXT_clip_control");xe?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);let Et=Ne;Ne=null,this.setClear(Et)}xe=ze},getReversed:function(){return xe},setTest:function(ze){ze?Le(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(ze){ne!==ze&&!B&&(i.depthMask(ze),ne=ze)},setFunc:function(ze){if(xe&&(ze=F0[ze]),ue!==ze){switch(ze){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ze}},setLocked:function(ze){B=ze},setClear:function(ze){Ne!==ze&&(xe&&(ze=1-ze),i.clearDepth(ze),Ne=ze)},reset:function(){B=!1,ne=null,ue=null,Ne=null,xe=!1}}}function s(){let B=!1,xe=null,ne=null,ue=null,Ne=null,ze=null,ft=null,Et=null,qt=null;return{setTest:function(Mt){B||(Mt?Le(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Mt){xe!==Mt&&!B&&(i.stencilMask(Mt),xe=Mt)},setFunc:function(Mt,Zt,sn){(ne!==Mt||ue!==Zt||Ne!==sn)&&(i.stencilFunc(Mt,Zt,sn),ne=Mt,ue=Zt,Ne=sn)},setOp:function(Mt,Zt,sn){(ze!==Mt||ft!==Zt||Et!==sn)&&(i.stencilOp(Mt,Zt,sn),ze=Mt,ft=Zt,Et=sn)},setLocked:function(Mt){B=Mt},setClear:function(Mt){qt!==Mt&&(i.clearStencil(Mt),qt=Mt)},reset:function(){B=!1,xe=null,ne=null,ue=null,Ne=null,ze=null,ft=null,Et=null,qt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,M=null,R=null,w=null,O=null,k=null,F=new gt(0,0,0),U=0,A=!1,_=null,N=null,G=null,W=null,$=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,he=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=he>=1):Z.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=he>=2);let Te=null,Ae={},He=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ot=new Xt().fromArray(He),ae=new Xt().fromArray(tt);function ve(B,xe,ne,ue){let Ne=new Uint8Array(4),ze=i.createTexture();i.bindTexture(B,ze),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<ne;ft++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(xe+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return ze}let Oe={};Oe[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Le(i.DEPTH_TEST),o.setFunc(Ys),qe(!1),Se(Hl),Le(i.CULL_FACE),z(us);function Le(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function at(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ke(B,xe){return d[B]!==xe?(i.bindFramebuffer(B,xe),d[B]=xe,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function $e(B,xe){let ne=m,ue=!1;if(B){ne=f.get(xe),ne===void 0&&(ne=[],f.set(xe,ne));let Ne=B.textures;if(ne.length!==Ne.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,ft=Ne.length;ze<ft;ze++)ne[ze]=i.COLOR_ATTACHMENT0+ze;ne.length=Ne.length,ue=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ne)}function ce(B){return l!==B?(i.useProgram(B),l=B,!0):!1}let we={[Ts]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};we[Rd]=i.MIN,we[Id]=i.MAX;let vt={[Pd]:i.ZERO,[Ld]:i.ONE,[Dd]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(B,xe,ne,ue,Ne,ze,ft,Et,qt,Mt){if(B===us){b===!0&&(at(i.BLEND),b=!1);return}if(b===!1&&(Le(i.BLEND),b=!0),B!==Td){if(B!==v||Mt!==A){if((p!==Ts||w!==Ts)&&(i.blendEquation(i.FUNC_ADD),p=Ts,w=Ts),Mt)switch(B){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,R=null,O=null,k=null,F.set(0,0,0),U=0,v=B,A=Mt}return}Ne=Ne||xe,ze=ze||ne,ft=ft||ue,(xe!==p||Ne!==w)&&(i.blendEquationSeparate(we[xe],we[Ne]),p=xe,w=Ne),(ne!==M||ue!==R||ze!==O||ft!==k)&&(i.blendFuncSeparate(vt[ne],vt[ue],vt[ze],vt[ft]),M=ne,R=ue,O=ze,k=ft),(Et.equals(F)===!1||qt!==U)&&(i.blendColor(Et.r,Et.g,Et.b,qt),F.copy(Et),U=qt),v=B,A=!1}function Ft(B,xe){B.side===Rn?at(i.CULL_FACE):Le(i.CULL_FACE);let ne=B.side===dn;xe&&(ne=!ne),qe(ne),B.blending===qs&&B.transparent===!1?z(us):z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ue=B.stencilWrite;a.setTest(ue),ue&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ut(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function Se(B){B!==Sd?(Le(i.CULL_FACE),B!==N&&(B===Hl?i.cullFace(i.BACK):B===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),N=B}function Ze(B){B!==G&&(K&&i.lineWidth(B),G=B)}function ut(B,xe,ne){B?(Le(i.POLYGON_OFFSET_FILL),(W!==xe||$!==ne)&&(i.polygonOffset(xe,ne),W=xe,$=ne)):at(i.POLYGON_OFFSET_FILL)}function je(B){B?Le(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function I(B){B===void 0&&(B=i.TEXTURE0+te-1),Te!==B&&(i.activeTexture(B),Te=B)}function S(B,xe,ne){ne===void 0&&(Te===null?ne=i.TEXTURE0+te-1:ne=Te);let ue=Ae[ne];ue===void 0&&(ue={type:void 0,texture:void 0},Ae[ne]=ue),(ue.type!==B||ue.texture!==xe)&&(Te!==ne&&(i.activeTexture(ne),Te=ne),i.bindTexture(B,xe||Oe[B]),ue.type=B,ue.texture=xe)}function H(){let B=Ae[Te];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xe(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(B){ot.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ot.copy(B))}function de(B){ae.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ae.copy(B))}function We(B,xe){let ne=h.get(xe);ne===void 0&&(ne=new WeakMap,h.set(xe,ne));let ue=ne.get(B);ue===void 0&&(ue=i.getUniformBlockIndex(xe,B.name),ne.set(B,ue))}function _e(B,xe){let ue=h.get(xe).get(B);c.get(xe)!==ue&&(i.uniformBlockBinding(xe,ue,B.__bindingPointIndex),c.set(xe,ue))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Te=null,Ae={},d={},f=new WeakMap,m=[],l=null,b=!1,v=null,p=null,M=null,R=null,w=null,O=null,k=null,F=new gt(0,0,0),U=0,A=!1,_=null,N=null,G=null,W=null,$=null,ot.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Le,disable:at,bindFramebuffer:Ke,drawBuffers:$e,useProgram:ce,setBlending:z,setMaterial:Ft,setFlipSided:qe,setCullFace:Se,setLineWidth:Ze,setPolygonOffset:ut,setScissorTest:je,activeTexture:I,bindTexture:S,unbindTexture:H,compressedTexImage2D:pe,compressedTexImage3D:ee,texImage2D:Xe,texImage3D:se,updateUBOMapping:We,uniformBlockBinding:_e,texStorage2D:st,texStorage3D:Me,texSubImage2D:le,texSubImage3D:Ye,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ue,scissor:ye,viewport:de,reset:ct}}function B0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Rt,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(I,S){return m?new OffscreenCanvas(I,S):mo("canvas")}function b(I,S,H){let pe=1,ee=je(I);if((ee.width>H||ee.height>H)&&(pe=H/Math.max(ee.width,ee.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let le=Math.floor(pe*ee.width),Ye=Math.floor(pe*ee.height);d===void 0&&(d=l(le,Ye));let Ie=S?l(le,Ye):d;return Ie.width=le,Ie.height=Ye,Ie.getContext("2d").drawImage(I,0,0,le,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+Ye+")."),Ie}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function v(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(I,S,H,pe,ee=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let le=S;if(S===i.RED&&(H===i.FLOAT&&(le=i.R32F),H===i.HALF_FLOAT&&(le=i.R16F),H===i.UNSIGNED_BYTE&&(le=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.R8UI),H===i.UNSIGNED_SHORT&&(le=i.R16UI),H===i.UNSIGNED_INT&&(le=i.R32UI),H===i.BYTE&&(le=i.R8I),H===i.SHORT&&(le=i.R16I),H===i.INT&&(le=i.R32I)),S===i.RG&&(H===i.FLOAT&&(le=i.RG32F),H===i.HALF_FLOAT&&(le=i.RG16F),H===i.UNSIGNED_BYTE&&(le=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.RG8UI),H===i.UNSIGNED_SHORT&&(le=i.RG16UI),H===i.UNSIGNED_INT&&(le=i.RG32UI),H===i.BYTE&&(le=i.RG8I),H===i.SHORT&&(le=i.RG16I),H===i.INT&&(le=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.RGB8UI),H===i.UNSIGNED_SHORT&&(le=i.RGB16UI),H===i.UNSIGNED_INT&&(le=i.RGB32UI),H===i.BYTE&&(le=i.RGB8I),H===i.SHORT&&(le=i.RGB16I),H===i.INT&&(le=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),H===i.UNSIGNED_INT&&(le=i.RGBA32UI),H===i.BYTE&&(le=i.RGBA8I),H===i.SHORT&&(le=i.RGBA16I),H===i.INT&&(le=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),S===i.RGBA){let Ye=ee?fo:Dt.getTransfer(pe);H===i.FLOAT&&(le=i.RGBA32F),H===i.HALF_FLOAT&&(le=i.RGBA16F),H===i.UNSIGNED_BYTE&&(le=Ye===Wt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function w(I,S){let H;return I?S===null||S===ks||S===sr?H=i.DEPTH24_STENCIL8:S===Mi?H=i.DEPTH32F_STENCIL8:S===Wr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ks||S===sr?H=i.DEPTH_COMPONENT24:S===Mi?H=i.DEPTH_COMPONENT32F:S===Wr&&(H=i.DEPTH_COMPONENT16),H}function O(I,S){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==vi&&I.minFilter!==Ii?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function k(I){let S=I.target;S.removeEventListener("dispose",k),U(S),S.isVideoTexture&&u.delete(S)}function F(I){let S=I.target;S.removeEventListener("dispose",F),_(S)}function U(I){let S=n.get(I);if(S.__webglInit===void 0)return;let H=I.source,pe=f.get(H);if(pe){let ee=pe[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&A(I),Object.keys(pe).length===0&&f.delete(H)}n.remove(I)}function A(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let H=I.source,pe=f.get(H);delete pe[S.__cacheKey],o.memory.textures--}function _(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(S.__webglFramebuffer[pe]))for(let ee=0;ee<S.__webglFramebuffer[pe].length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[pe][ee]);else i.deleteFramebuffer(S.__webglFramebuffer[pe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pe])}else{if(Array.isArray(S.__webglFramebuffer))for(let pe=0;pe<S.__webglFramebuffer.length;pe++)i.deleteFramebuffer(S.__webglFramebuffer[pe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pe=0;pe<S.__webglColorRenderbuffer.length;pe++)S.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=I.textures;for(let pe=0,ee=H.length;pe<ee;pe++){let le=n.get(H[pe]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(H[pe])}n.remove(I)}let N=0;function G(){N=0}function W(){let I=N;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function $(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function te(I,S){let H=n.get(I);if(I.isVideoTexture&&Ze(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let pe=I.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(H,I,S);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function K(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ae(H,I,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function he(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ae(H,I,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function Z(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ve(H,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let Te={[Ia]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Ae={[vi]:i.NEAREST,[jd]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},He={[nu]:i.NEVER,[cu]:i.ALWAYS,[iu]:i.LESS,[rh]:i.LEQUAL,[su]:i.EQUAL,[au]:i.GEQUAL,[ru]:i.GREATER,[ou]:i.NOTEQUAL};function tt(I,S){if(S.type===Mi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ii||S.magFilter===hc||S.magFilter===Po||S.magFilter===Ds||S.minFilter===Ii||S.minFilter===hc||S.minFilter===Po||S.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Te[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Te[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Te[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ae[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ae[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,He[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vi||S.minFilter!==Po&&S.minFilter!==Ds||S.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ot(I,S){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",k));let pe=S.source,ee=f.get(pe);ee===void 0&&(ee={},f.set(pe,ee));let le=$(S);if(le!==I.__cacheKey){ee[le]===void 0&&(ee[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[le].usedTimes++;let Ye=ee[I.__cacheKey];Ye!==void 0&&(ee[I.__cacheKey].usedTimes--,Ye.usedTimes===0&&A(S)),I.__cacheKey=le,I.__webglTexture=ee[le].texture}return H}function ae(I,S,H){let pe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pe=i.TEXTURE_3D);let ee=ot(I,S),le=S.source;t.bindTexture(pe,I.__webglTexture,i.TEXTURE0+H);let Ye=n.get(le);if(le.version!==Ye.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let Ie=Dt.getPrimaries(Dt.workingColorSpace),Ue=S.colorSpace===fs?null:Dt.getPrimaries(S.colorSpace),st=S.colorSpace===fs||Ie===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Me=b(S.image,!1,s.maxTextureSize);Me=ut(S,Me);let Xe=r.convert(S.format,S.colorSpace),se=r.convert(S.type),ye=R(S.internalFormat,Xe,se,S.colorSpace,S.isVideoTexture);tt(pe,S);let de,We=S.mipmaps,_e=S.isVideoTexture!==!0,ct=Ye.__version===void 0||ee===!0,B=le.dataReady,xe=O(S,Me);if(S.isDepthTexture)ye=w(S.format===$s,S.type),ct&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ye,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,ye,Me.width,Me.height,0,Xe,se,null));else if(S.isDataTexture)if(We.length>0){_e&&ct&&t.texStorage2D(i.TEXTURE_2D,xe,ye,We[0].width,We[0].height);for(let ne=0,ue=We.length;ne<ue;ne++)de=We[ne],_e?B&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,Xe,se,de.data):t.texImage2D(i.TEXTURE_2D,ne,ye,de.width,de.height,0,Xe,se,de.data);S.generateMipmaps=!1}else _e?(ct&&t.texStorage2D(i.TEXTURE_2D,xe,ye,Me.width,Me.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Xe,se,Me.data)):t.texImage2D(i.TEXTURE_2D,0,ye,Me.width,Me.height,0,Xe,se,Me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_e&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ye,We[0].width,We[0].height,Me.depth);for(let ne=0,ue=We.length;ne<ue;ne++)if(de=We[ne],S.format!==wi)if(Xe!==null)if(_e){if(B)if(S.layerUpdates.size>0){let Ne=fh(de.width,de.height,S.format,S.type);for(let ze of S.layerUpdates){let ft=de.data.subarray(ze*Ne/de.data.BYTES_PER_ELEMENT,(ze+1)*Ne/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ze,de.width,de.height,1,Xe,ft)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,Me.depth,Xe,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ye,de.width,de.height,Me.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,Me.depth,Xe,se,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ye,de.width,de.height,Me.depth,0,Xe,se,de.data)}else{_e&&ct&&t.texStorage2D(i.TEXTURE_2D,xe,ye,We[0].width,We[0].height);for(let ne=0,ue=We.length;ne<ue;ne++)de=We[ne],S.format!==wi?Xe!==null?_e?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,Xe,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ye,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?B&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de.width,de.height,Xe,se,de.data):t.texImage2D(i.TEXTURE_2D,ne,ye,de.width,de.height,0,Xe,se,de.data)}else if(S.isDataArrayTexture)if(_e){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ye,Me.width,Me.height,Me.depth),B)if(S.layerUpdates.size>0){let ne=fh(Me.width,Me.height,S.format,S.type);for(let ue of S.layerUpdates){let Ne=Me.data.subarray(ue*ne/Me.data.BYTES_PER_ELEMENT,(ue+1)*ne/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,Me.width,Me.height,1,Xe,se,Ne)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Xe,se,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Me.width,Me.height,Me.depth,0,Xe,se,Me.data);else if(S.isData3DTexture)_e?(ct&&t.texStorage3D(i.TEXTURE_3D,xe,ye,Me.width,Me.height,Me.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Xe,se,Me.data)):t.texImage3D(i.TEXTURE_3D,0,ye,Me.width,Me.height,Me.depth,0,Xe,se,Me.data);else if(S.isFramebufferTexture){if(ct)if(_e)t.texStorage2D(i.TEXTURE_2D,xe,ye,Me.width,Me.height);else{let ne=Me.width,ue=Me.height;for(let Ne=0;Ne<xe;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,ye,ne,ue,0,Xe,se,null),ne>>=1,ue>>=1}}else if(We.length>0){if(_e&&ct){let ne=je(We[0]);t.texStorage2D(i.TEXTURE_2D,xe,ye,ne.width,ne.height)}for(let ne=0,ue=We.length;ne<ue;ne++)de=We[ne],_e?B&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Xe,se,de):t.texImage2D(i.TEXTURE_2D,ne,ye,Xe,se,de);S.generateMipmaps=!1}else if(_e){if(ct){let ne=je(Me);t.texStorage2D(i.TEXTURE_2D,xe,ye,ne.width,ne.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,se,Me)}else t.texImage2D(i.TEXTURE_2D,0,ye,Xe,se,Me);v(S)&&p(pe),Ye.__version=le.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ve(I,S,H){if(S.image.length!==6)return;let pe=ot(I,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let le=n.get(ee);if(ee.version!==le.__version||pe===!0){t.activeTexture(i.TEXTURE0+H);let Ye=Dt.getPrimaries(Dt.workingColorSpace),Ie=S.colorSpace===fs?null:Dt.getPrimaries(S.colorSpace),Ue=S.colorSpace===fs||Ye===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let st=S.isCompressedTexture||S.image[0].isCompressedTexture,Me=S.image[0]&&S.image[0].isDataTexture,Xe=[];for(let ue=0;ue<6;ue++)!st&&!Me?Xe[ue]=b(S.image[ue],!0,s.maxCubemapSize):Xe[ue]=Me?S.image[ue].image:S.image[ue],Xe[ue]=ut(S,Xe[ue]);let se=Xe[0],ye=r.convert(S.format,S.colorSpace),de=r.convert(S.type),We=R(S.internalFormat,ye,de,S.colorSpace),_e=S.isVideoTexture!==!0,ct=le.__version===void 0||pe===!0,B=ee.dataReady,xe=O(S,se);tt(i.TEXTURE_CUBE_MAP,S);let ne;if(st){_e&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,We,se.width,se.height);for(let ue=0;ue<6;ue++){ne=Xe[ue].mipmaps;for(let Ne=0;Ne<ne.length;Ne++){let ze=ne[Ne];S.format!==wi?ye!==null?_e?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,0,0,ze.width,ze.height,ye,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,We,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,0,0,ze.width,ze.height,ye,de,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,We,ze.width,ze.height,0,ye,de,ze.data)}}}else{if(ne=S.mipmaps,_e&&ct){ne.length>0&&xe++;let ue=je(Xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,We,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Me){_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Xe[ue].width,Xe[ue].height,ye,de,Xe[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,Xe[ue].width,Xe[ue].height,0,ye,de,Xe[ue].data);for(let Ne=0;Ne<ne.length;Ne++){let ft=ne[Ne].image[ue].image;_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,0,0,ft.width,ft.height,ye,de,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,We,ft.width,ft.height,0,ye,de,ft.data)}}else{_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ye,de,Xe[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,ye,de,Xe[ue]);for(let Ne=0;Ne<ne.length;Ne++){let ze=ne[Ne];_e?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,0,0,ye,de,ze.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,We,ye,de,ze.image[ue])}}}v(S)&&p(i.TEXTURE_CUBE_MAP),le.__version=ee.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Oe(I,S,H,pe,ee,le){let Ye=r.convert(H.format,H.colorSpace),Ie=r.convert(H.type),Ue=R(H.internalFormat,Ye,Ie,H.colorSpace),st=n.get(S),Me=n.get(H);if(Me.__renderTarget=S,!st.__hasExternalTextures){let Xe=Math.max(1,S.width>>le),se=Math.max(1,S.height>>le);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,Ue,Xe,se,S.depth,0,Ye,Ie,null):t.texImage2D(ee,le,Ue,Xe,se,0,Ye,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Se(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,Me.__webglTexture,0,qe(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,Me.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(I,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let pe=S.depthTexture,ee=pe&&pe.isDepthTexture?pe.type:null,le=w(S.stencilBuffer,ee),Ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=qe(S);Se(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,le,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,le,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,I)}else{let pe=S.textures;for(let ee=0;ee<pe.length;ee++){let le=pe[ee],Ye=r.convert(le.format,le.colorSpace),Ie=r.convert(le.type),Ue=R(le.internalFormat,Ye,Ie,le.colorSpace),st=qe(S);H&&Se(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Ue,S.width,S.height):Se(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,Ue,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(S.depthTexture);pe.__renderTarget=S,(!pe.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),te(S.depthTexture,0);let ee=pe.__webglTexture,le=qe(S);if(S.depthTexture.format===Xs)Se(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(S.depthTexture.format===$s)Se(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ke(I){let S=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let pe=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pe){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pe.removeEventListener("dispose",ee)};pe.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=pe}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");at(S.__webglFramebuffer,I)}else if(H){S.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[pe]),S.__webglDepthbuffer[pe]===void 0)S.__webglDepthbuffer[pe]=i.createRenderbuffer(),Le(S.__webglDepthbuffer[pe],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Le(S.__webglDepthbuffer,I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(I,S,H){let pe=n.get(I);S!==void 0&&Oe(pe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ke(I)}function ce(I){let S=I.texture,H=n.get(I),pe=n.get(S);I.addEventListener("dispose",F);let ee=I.textures,le=I.isWebGLCubeRenderTarget===!0,Ye=ee.length>1;if(Ye||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=S.version,o.memory.textures++),le){H.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[Ie]=[];for(let Ue=0;Ue<S.mipmaps.length;Ue++)H.__webglFramebuffer[Ie][Ue]=i.createFramebuffer()}else H.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Ie=0;Ie<S.mipmaps.length;Ie++)H.__webglFramebuffer[Ie]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let Ie=0,Ue=ee.length;Ie<Ue;Ie++){let st=n.get(ee[Ie]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Se(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ie=0;Ie<ee.length;Ie++){let Ue=ee[Ie];H.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Ie]);let st=r.convert(Ue.format,Ue.colorSpace),Me=r.convert(Ue.type),Xe=R(Ue.internalFormat,st,Me,Ue.colorSpace,I.isXRRenderTarget===!0),se=qe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Xe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,H.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),tt(i.TEXTURE_CUBE_MAP,S);for(let Ie=0;Ie<6;Ie++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)Oe(H.__webglFramebuffer[Ie][Ue],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ue);else Oe(H.__webglFramebuffer[Ie],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);v(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Ie=0,Ue=ee.length;Ie<Ue;Ie++){let st=ee[Ie],Me=n.get(st);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),tt(i.TEXTURE_2D,st),Oe(H.__webglFramebuffer,I,st,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,0),v(st)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,pe.__webglTexture),tt(Ie,S),S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)Oe(H.__webglFramebuffer[Ue],I,S,i.COLOR_ATTACHMENT0,Ie,Ue);else Oe(H.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Ie,0);v(S)&&p(Ie),t.unbindTexture()}I.depthBuffer&&Ke(I)}function we(I){let S=I.textures;for(let H=0,pe=S.length;H<pe;H++){let ee=S[H];if(v(ee)){let le=M(I),Ye=n.get(ee).__webglTexture;t.bindTexture(le,Ye),p(le),t.unbindTexture()}}}let vt=[],z=[];function Ft(I){if(I.samples>0){if(Se(I)===!1){let S=I.textures,H=I.width,pe=I.height,ee=i.COLOR_BUFFER_BIT,le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=n.get(I),Ie=S.length>1;if(Ie)for(let Ue=0;Ue<S.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ue=0;Ue<S.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ue]);let st=n.get(S[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,H,pe,0,0,H,pe,ee,i.NEAREST),c===!0&&(vt.length=0,z.length=0,vt.push(i.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.resolveDepthBuffer===!1&&(vt.push(le),z.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let Ue=0;Ue<S.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ue]);let st=n.get(S[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function qe(I){return Math.min(s.maxSamples,I.samples)}function Se(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ze(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function ut(I,S){let H=I.colorSpace,pe=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==xi&&H!==fs&&(Dt.getTransfer(H)===Wt?(pe!==wi||ee!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=te,this.setTexture2DArray=K,this.setTexture3D=he,this.setTextureCube=Z,this.rebindTextures=$e,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Se}function z0(i,e){function t(n,s=fs){let r,o=Dt.getTransfer(s);if(n===Gi)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Xr)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===wi)return i.RGBA;if(n===eh)return i.LUMINANCE;if(n===th)return i.LUMINANCE_ALPHA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===nh)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===ko||n===Uo)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===xc||n===yc||n===_c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Mc||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Mc)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sc||n===Ec||n===Tc||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===kc||n===Uc||n===Nc||n===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Oc||n===Bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===zc||n===Vc||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var V0={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let b of e.hand.values()){let v=t.getJointPose(b,n),p=this._getHandJoint(h,b);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,l=.005;h.inputState.pinching&&f>m+l?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-l&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new di,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:H0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends hs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,f=null,m=null,l=null,b=new Th,v=t.getContextAttributes(),p=null,M=null,R=[],w=[],O=new Rt,k=null,F=new Mn;F.viewport=new Xt;let U=new Mn;U.viewport=new Xt;let A=[F,U],_=new Qa,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ve=R[ae];return ve===void 0&&(ve=new Ho,R[ae]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ae){let ve=R[ae];return ve===void 0&&(ve=new Ho,R[ae]=ve),ve.getGripSpace()},this.getHand=function(ae){let ve=R[ae];return ve===void 0&&(ve=new Ho,R[ae]=ve),ve.getHandSpace()};function W(ae){let ve=w.indexOf(ae.inputSource);if(ve===-1)return;let Oe=R[ve];Oe!==void 0&&(Oe.update(ae.inputSource,ae.frame,h||o),Oe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",te);for(let ae=0;ae<R.length;ae++){let ve=w[ae];ve!==null&&(w[ae]=null,R[ae].disconnect(ve))}N=null,G=null,b.reset(),e.setRenderTarget(p),m=null,f=null,d=null,s=null,M=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ae){h=ae},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new yi(m.framebufferWidth,m.framebufferHeight,{format:wi,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ve=null,Oe=null,Le=null;v.depth&&(Le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?$s:Xs,Oe=v.stencil?sr:ks);let at={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(at),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new yi(f.textureWidth,f.textureHeight,{format:wi,type:Gi,depthTexture:new wo(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function te(ae){for(let ve=0;ve<ae.removed.length;ve++){let Oe=ae.removed[ve],Le=w.indexOf(Oe);Le>=0&&(w[Le]=null,R[Le].disconnect(Oe))}for(let ve=0;ve<ae.added.length;ve++){let Oe=ae.added[ve],Le=w.indexOf(Oe);if(Le===-1){for(let Ke=0;Ke<R.length;Ke++)if(Ke>=w.length){w.push(Oe),Le=Ke;break}else if(w[Ke]===null){w[Ke]=Oe,Le=Ke;break}if(Le===-1)break}let at=R[Le];at&&at.connect(Oe)}}let K=new q,he=new q;function Z(ae,ve,Oe){K.setFromMatrixPosition(ve.matrixWorld),he.setFromMatrixPosition(Oe.matrixWorld);let Le=K.distanceTo(he),at=ve.projectionMatrix.elements,Ke=Oe.projectionMatrix.elements,$e=at[14]/(at[10]-1),ce=at[14]/(at[10]+1),we=(at[9]+1)/at[5],vt=(at[9]-1)/at[5],z=(at[8]-1)/at[0],Ft=(Ke[8]+1)/Ke[0],qe=$e*z,Se=$e*Ft,Ze=Le/(-z+Ft),ut=Ze*-z;if(ve.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(ut),ae.translateZ(Ze),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),at[10]===-1)ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let je=$e+Ze,I=ce+Ze,S=qe-ut,H=Se+(Le-ut),pe=we*ce/I*je,ee=vt*ce/I*je;ae.projectionMatrix.makePerspective(S,H,pe,ee,je,I),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Te(ae,ve){ve===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ve.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let ve=ae.near,Oe=ae.far;b.texture!==null&&(b.depthNear>0&&(ve=b.depthNear),b.depthFar>0&&(Oe=b.depthFar)),_.near=U.near=F.near=ve,_.far=U.far=F.far=Oe,(N!==_.near||G!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),N=_.near,G=_.far),F.layers.mask=ae.layers.mask|2,U.layers.mask=ae.layers.mask|4,_.layers.mask=F.layers.mask|U.layers.mask;let Le=ae.parent,at=_.cameras;Te(_,Le);for(let Ke=0;Ke<at.length;Ke++)Te(at[Ke],Le);at.length===2?Z(_,F,U):_.projectionMatrix.copy(F.projectionMatrix),Ae(ae,_,Le)};function Ae(ae,ve,Oe){Oe===null?ae.matrix.copy(ve.matrixWorld):(ae.matrix.copy(Oe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ve.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ur*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(ae){c=ae,f!==null&&(f.fixedFoveation=ae),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ae)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_)};let He=null;function tt(ae,ve){if(u=ve.getViewerPose(h||o),l=ve,u!==null){let Oe=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let Le=!1;Oe.length!==_.cameras.length&&(_.cameras.length=0,Le=!0);for(let Ke=0;Ke<Oe.length;Ke++){let $e=Oe[Ke],ce=null;if(m!==null)ce=m.getViewport($e);else{let vt=d.getViewSubImage(f,$e);ce=vt.viewport,Ke===0&&(e.setRenderTargetTextures(M,vt.colorTexture,f.ignoreDepthValues?void 0:vt.depthStencilTexture),e.setRenderTarget(M))}let we=A[Ke];we===void 0&&(we=new Mn,we.layers.enable(Ke),we.viewport=new Xt,A[Ke]=we),we.matrix.fromArray($e.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray($e.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ce.x,ce.y,ce.width,ce.height),Ke===0&&(_.matrix.copy(we.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Le===!0&&_.cameras.push(we)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let Ke=d.getDepthInformation(Oe[0]);Ke&&Ke.isValid&&Ke.texture&&b.init(e,Ke,s.renderState)}}for(let Oe=0;Oe<R.length;Oe++){let Le=w[Oe],at=R[Oe];Le!==null&&at!==void 0&&at.update(Le,ve,h||o)}He&&He(ae,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),l=null}let ot=new Ou;ot.setAnimationLoop(tt),this.setAnimationLoop=function(ae){He=ae},this.dispose=function(){}}},lr=new Li,W0=new Pt;function X0(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,hh(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,M,R,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),d(v,p)):p.isMeshPhongMaterial?(r(v,p),u(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&m(v,p,w)):p.isMeshMatcapMaterial?(r(v,p),l(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),b(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?c(v,p,M,R):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===dn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===dn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let M=e.get(p),R=M.envMap,w=M.envMapRotation;R&&(v.envMap.value=R,lr.copy(w),lr.x*=-1,lr.y*=-1,lr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),v.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(lr)),v.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,M,R){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*M,v.scale.value=R*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function m(v,p,M){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function l(v,p){p.matcap&&(v.matcap.value=p.matcap)}function b(v,p){let M=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,R){let w=R.program;n.uniformBlockBinding(M,w)}function h(M,R){let w=s[M.id];w===void 0&&(l(M),w=u(M),s[M.id]=w,M.addEventListener("dispose",v));let O=R.program;n.updateUBOMapping(M,O);let k=e.render.frame;r[M.id]!==k&&(f(M),r[M.id]=k)}function u(M){let R=d();M.__bindingPointIndex=R;let w=i.createBuffer(),O=M.__size,k=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,O,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,w),w}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let R=s[M.id],w=M.uniforms,O=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let k=0,F=w.length;k<F;k++){let U=Array.isArray(w[k])?w[k]:[w[k]];for(let A=0,_=U.length;A<_;A++){let N=U[A];if(m(N,k,A,O)===!0){let G=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],$=0;for(let te=0;te<W.length;te++){let K=W[te],he=b(K);typeof K=="number"||typeof K=="boolean"?(N.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,G+$,N.__data)):K.isMatrix3?(N.__data[0]=K.elements[0],N.__data[1]=K.elements[1],N.__data[2]=K.elements[2],N.__data[3]=0,N.__data[4]=K.elements[3],N.__data[5]=K.elements[4],N.__data[6]=K.elements[5],N.__data[7]=0,N.__data[8]=K.elements[6],N.__data[9]=K.elements[7],N.__data[10]=K.elements[8],N.__data[11]=0):(K.toArray(N.__data,$),$+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,R,w,O){let k=M.value,F=R+"_"+w;if(O[F]===void 0)return typeof k=="number"||typeof k=="boolean"?O[F]=k:O[F]=k.clone(),!0;{let U=O[F];if(typeof k=="number"||typeof k=="boolean"){if(U!==k)return O[F]=k,!0}else if(U.equals(k)===!1)return U.copy(k),!0}return!1}function l(M){let R=M.uniforms,w=0,O=16;for(let F=0,U=R.length;F<U;F++){let A=Array.isArray(R[F])?R[F]:[R[F]];for(let _=0,N=A.length;_<N;_++){let G=A[_],W=Array.isArray(G.value)?G.value:[G.value];for(let $=0,te=W.length;$<te;$++){let K=W[$],he=b(K),Z=w%O,Te=Z%he.boundary,Ae=Z+Te;w+=Te,Ae!==0&&O-Ae<he.storage&&(w+=O-Ae),G.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=w,w+=he.storage}}}let k=w%O;return k>0&&(w+=O-k),M.__size=w,M.__cache={},this}function b(M){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=48,R.storage=48):M.isMatrix4?(R.boundary=64,R.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),R}function v(M){let R=M.target;R.removeEventListener("dispose",v);let w=o.indexOf(R.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:p}}var Zr=class{constructor(e={}){let{canvas:t=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let l=new Uint32Array(4),b=new Int32Array(4),v=null,p=null,M=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=fi,this.toneMappingExposure=1;let w=this,O=!1,k=0,F=0,U=null,A=-1,_=null,N=new Xt,G=new Xt,W=null,$=new gt(0),te=0,K=t.width,he=t.height,Z=1,Te=null,Ae=null,He=new Xt(0,0,K,he),tt=new Xt(0,0,K,he),ot=!1,ae=new Br,ve=!1,Oe=!1,Le=new Pt,at=new Pt,Ke=new q,$e=new Xt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function vt(){return U===null?Z:1}let z=n;function Ft(E,X){return t.getContext(E,X)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ec}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ze,!1),z===null){let X="webgl2";if(z=Ft(X,E),z===null)throw Ft(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let qe,Se,Ze,ut,je,I,S,H,pe,ee,le,Ye,Ie,Ue,st,Me,Xe,se,ye,de,We,_e,ct,B;function xe(){qe=new lv(z),qe.init(),_e=new z0(z,qe),Se=new iv(z,qe,e,_e),Ze=new O0(z,qe),Se.reverseDepthBuffer&&f&&Ze.buffers.depth.setReversed(!0),ut=new uv(z),je=new E0,I=new B0(z,qe,Ze,je,Se,_e,ut),S=new rv(w),H=new cv(w),pe=new yp(z),ct=new tv(z,pe),ee=new hv(z,pe,ut,ct),le=new pv(z,ee,pe,ut),ye=new fv(z,Se,I),Me=new sv(je),Ye=new S0(w,S,H,qe,Se,ct,Me),Ie=new X0(w,je),Ue=new A0,st=new D0(qe),se=new ev(w,S,H,Ze,le,m,c),Xe=new N0(w,le,Se),B=new q0(z,ut,Se,Ze),de=new nv(z,qe,ut),We=new dv(z,qe,ut),ut.programs=Ye.programs,w.capabilities=Se,w.extensions=qe,w.properties=je,w.renderLists=Ue,w.shadowMap=Xe,w.state=Ze,w.info=ut}xe();let ne=new Ah(w,z);this.xr=ne,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize(K,he,!1))},this.getSize=function(E){return E.set(K,he)},this.setSize=function(E,X,ie=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,he=X,t.width=Math.floor(E*Z),t.height=Math.floor(X*Z),ie===!0&&(t.style.width=E+"px",t.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(K*Z,he*Z).floor()},this.setDrawingBufferSize=function(E,X,ie){K=E,he=X,Z=ie,t.width=Math.floor(E*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(He)},this.setViewport=function(E,X,ie,y){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,X,ie,y),Ze.viewport(N.copy(He).multiplyScalar(Z).round())},this.getScissor=function(E){return E.copy(tt)},this.setScissor=function(E,X,ie,y){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,X,ie,y),Ze.scissor(G.copy(tt).multiplyScalar(Z).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){Ze.setScissorTest(ot=E)},this.setOpaqueSort=function(E){Te=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(E=!0,X=!0,ie=!0){let y=0;if(E){let C=!1;if(U!==null){let V=U.texture.format;C=V===gc||V===mc||V===pc}if(C){let V=U.texture.type,re=V===Gi||V===ks||V===Wr||V===sr||V===uc||V===fc,be=se.getClearColor(),Pe=se.getClearAlpha(),rt=be.r,Qe=be.g,Re=be.b;re?(l[0]=rt,l[1]=Qe,l[2]=Re,l[3]=Pe,z.clearBufferuiv(z.COLOR,0,l)):(b[0]=rt,b[1]=Qe,b[2]=Re,b[3]=Pe,z.clearBufferiv(z.COLOR,0,b))}else y|=z.COLOR_BUFFER_BIT}X&&(y|=z.DEPTH_BUFFER_BIT),ie&&(y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),se.dispose(),Ue.dispose(),st.dispose(),je.dispose(),S.dispose(),H.dispose(),le.dispose(),ct.dispose(),B.dispose(),Ye.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Si),ne.removeEventListener("sessionend",Ei),jn.stop()};function ue(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let E=ut.autoReset,X=Xe.enabled,ie=Xe.autoUpdate,y=Xe.needsUpdate,C=Xe.type;xe(),ut.autoReset=E,Xe.enabled=X,Xe.autoUpdate=ie,Xe.needsUpdate=y,Xe.type=C}function ze(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){let X=E.target;X.removeEventListener("dispose",ft),Et(X)}function Et(E){qt(E),je.remove(E)}function qt(E){let X=je.get(E).programs;X!==void 0&&(X.forEach(function(ie){Ye.releaseProgram(ie)}),E.isShaderMaterial&&Ye.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,ie,y,C,V){X===null&&(X=ce);let re=C.isMesh&&C.matrixWorld.determinant()<0,be=ii(E,X,ie,y,C);Ze.setMaterial(y,re);let Pe=ie.index,rt=1;if(y.wireframe===!0){if(Pe=ee.getWireframeAttribute(ie),Pe===void 0)return;rt=2}let Qe=ie.drawRange,Re=ie.attributes.position,pt=Qe.start*rt,mt=(Qe.start+Qe.count)*rt;V!==null&&(pt=Math.max(pt,V.start*rt),mt=Math.min(mt,(V.start+V.count)*rt)),Pe!==null?(pt=Math.max(pt,0),mt=Math.min(mt,Pe.count)):Re!=null&&(pt=Math.max(pt,0),mt=Math.min(mt,Re.count));let Ot=mt-pt;if(Ot<0||Ot===1/0)return;ct.setup(C,y,be,ie,Pe);let Lt,_t=de;if(Pe!==null&&(Lt=pe.get(Pe),_t=We,_t.setIndex(Lt)),C.isMesh)y.wireframe===!0?(Ze.setLineWidth(y.wireframeLinewidth*vt()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(C.isLine){let ht=y.linewidth;ht===void 0&&(ht=1),Ze.setLineWidth(ht*vt()),C.isLineSegments?_t.setMode(z.LINES):C.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else C.isPoints?_t.setMode(z.POINTS):C.isSprite&&_t.setMode(z.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)_t.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))_t.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{let ht=C._multiDrawStarts,Bt=C._multiDrawCounts,bt=C._multiDrawCount,Jt=Pe?pe.get(Pe).bytesPerElement:1,Ni=je.get(y).currentProgram.getUniforms();for(let Kt=0;Kt<bt;Kt++)Ni.setValue(z,"_gl_DrawID",Kt),_t.render(ht[Kt]/Jt,Bt[Kt])}else if(C.isInstancedMesh)_t.renderInstances(pt,Ot,C.count);else if(ie.isInstancedBufferGeometry){let ht=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Bt=Math.min(ie.instanceCount,ht);_t.renderInstances(pt,Ot,Bt)}else _t.render(pt,Ot)};function Mt(E,X,ie){E.transparent===!0&&E.side===Rn&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,Wn(E,X,ie),E.side=hi,E.needsUpdate=!0,Wn(E,X,ie),E.side=Rn):Wn(E,X,ie)}this.compile=function(E,X,ie=null){ie===null&&(ie=E),p=st.get(ie),p.init(X),R.push(p),ie.traverseVisible(function(C){C.isLight&&C.layers.test(X.layers)&&(p.pushLight(C),C.castShadow&&p.pushShadow(C))}),E!==ie&&E.traverseVisible(function(C){C.isLight&&C.layers.test(X.layers)&&(p.pushLight(C),C.castShadow&&p.pushShadow(C))}),p.setupLights();let y=new Set;return E.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;let V=C.material;if(V)if(Array.isArray(V))for(let re=0;re<V.length;re++){let be=V[re];Mt(be,ie,C),y.add(be)}else Mt(V,ie,C),y.add(V)}),R.pop(),p=null,y},this.compileAsync=function(E,X,ie=null){let y=this.compile(E,X,ie);return new Promise(C=>{function V(){if(y.forEach(function(re){je.get(re).currentProgram.isReady()&&y.delete(re)}),y.size===0){C(E);return}setTimeout(V,10)}qe.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let Zt=null;function sn(E){Zt&&Zt(E)}function Si(){jn.stop()}function Ei(){jn.start()}let jn=new Ou;jn.setAnimationLoop(sn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(E){Zt=E,ne.setAnimationLoop(E),E===null?jn.stop():jn.start()},ne.addEventListener("sessionstart",Si),ne.addEventListener("sessionend",Ei),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(X),X=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,X,U),p=st.get(E,R.length),p.init(X),R.push(p),at.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ae.setFromProjectionMatrix(at),Oe=this.localClippingEnabled,ve=Me.init(this.clippingPlanes,Oe),v=Ue.get(E,M.length),v.init(),M.push(v),ne.enabled===!0&&ne.isPresenting===!0){let V=w.xr.getDepthSensingMesh();V!==null&&en(V,X,-1/0,w.sortObjects)}en(E,X,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(Te,Ae),we=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,we&&se.addToRenderList(v,E),this.info.render.frame++,ve===!0&&Me.beginShadows();let ie=p.state.shadowsArray;Xe.render(ie,E,X),ve===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let y=v.opaque,C=v.transmissive;if(p.setupLights(),X.isArrayCamera){let V=X.cameras;if(C.length>0)for(let re=0,be=V.length;re<be;re++){let Pe=V[re];an(y,C,E,Pe)}we&&se.render(E);for(let re=0,be=V.length;re<be;re++){let Pe=V[re];_n(v,E,Pe,Pe.viewport)}}else C.length>0&&an(y,C,E,X),we&&se.render(E),_n(v,E,X);U!==null&&(I.updateMultisampleRenderTarget(U),I.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(w,E,X),ct.resetDefaultState(),A=-1,_=null,R.pop(),R.length>0?(p=R[R.length-1],ve===!0&&Me.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function en(E,X,ie,y){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)ie=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){y&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);let re=le.update(E),be=E.material;be.visible&&v.push(E,re,be,ie,$e.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let re=le.update(E),be=E.material;if(y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),$e.copy(re.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(be)){let Pe=re.groups;for(let rt=0,Qe=Pe.length;rt<Qe;rt++){let Re=Pe[rt],pt=be[Re.materialIndex];pt&&pt.visible&&v.push(E,re,pt,ie,$e.z,Re)}}else be.visible&&v.push(E,re,be,ie,$e.z,null)}}let V=E.children;for(let re=0,be=V.length;re<be;re++)en(V[re],X,ie,y)}function _n(E,X,ie,y){let C=E.opaque,V=E.transmissive,re=E.transparent;p.setupLightsView(ie),ve===!0&&Me.setGlobalState(w.clippingPlanes,ie),y&&Ze.viewport(N.copy(y)),C.length>0&&ni(C,X,ie),V.length>0&&ni(V,X,ie),re.length>0&&ni(re,X,ie),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function an(E,X,ie,y){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[y.id]===void 0&&(p.state.transmissionRenderTarget[y.id]=new yi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Xr:Gi,minFilter:Ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let V=p.state.transmissionRenderTarget[y.id],re=y.viewport||N;V.setSize(re.z,re.w);let be=w.getRenderTarget();w.setRenderTarget(V),w.getClearColor($),te=w.getClearAlpha(),te<1&&w.setClearColor(16777215,.5),w.clear(),we&&se.render(ie);let Pe=w.toneMapping;w.toneMapping=fi;let rt=y.viewport;if(y.viewport!==void 0&&(y.viewport=void 0),p.setupLightsView(y),ve===!0&&Me.setGlobalState(w.clippingPlanes,y),ni(E,ie,y),I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Re=0,pt=X.length;Re<pt;Re++){let mt=X[Re],Ot=mt.object,Lt=mt.geometry,_t=mt.material,ht=mt.group;if(_t.side===Rn&&Ot.layers.test(y.layers)){let Bt=_t.side;_t.side=dn,_t.needsUpdate=!0,Gn(Ot,ie,y,Lt,_t,ht),_t.side=Bt,_t.needsUpdate=!0,Qe=!0}}Qe===!0&&(I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V))}w.setRenderTarget(be),w.setClearColor($,te),rt!==void 0&&(y.viewport=rt),w.toneMapping=Pe}function ni(E,X,ie){let y=X.isScene===!0?X.overrideMaterial:null;for(let C=0,V=E.length;C<V;C++){let re=E[C],be=re.object,Pe=re.geometry,rt=y===null?re.material:y,Qe=re.group;be.layers.test(ie.layers)&&Gn(be,X,ie,Pe,rt,Qe)}}function Gn(E,X,ie,y,C,V){E.onBeforeRender(w,X,ie,y,C,V),E.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),C.onBeforeRender(w,X,ie,y,E,V),C.transparent===!0&&C.side===Rn&&C.forceSinglePass===!1?(C.side=dn,C.needsUpdate=!0,w.renderBufferDirect(ie,X,y,C,E,V),C.side=hi,C.needsUpdate=!0,w.renderBufferDirect(ie,X,y,C,E,V),C.side=Rn):w.renderBufferDirect(ie,X,y,C,E,V),E.onAfterRender(w,X,ie,y,C,V)}function Wn(E,X,ie){X.isScene!==!0&&(X=ce);let y=je.get(E),C=p.state.lights,V=p.state.shadowsArray,re=C.state.version,be=Ye.getParameters(E,C.state,V,X,ie),Pe=Ye.getProgramCacheKey(be),rt=y.programs;y.environment=E.isMeshStandardMaterial?X.environment:null,y.fog=X.fog,y.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||y.environment),y.envMapRotation=y.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,rt===void 0&&(E.addEventListener("dispose",ft),rt=new Map,y.programs=rt);let Qe=rt.get(Pe);if(Qe!==void 0){if(y.currentProgram===Qe&&y.lightsStateVersion===re)return Ui(E,be),Qe}else be.uniforms=Ye.getUniforms(E),E.onBeforeCompile(be,w),Qe=Ye.acquireProgram(be,Pe),rt.set(Pe,Qe),y.uniforms=be.uniforms;let Re=y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=Me.uniform),Ui(E,be),y.needsLights=Xn(E),y.lightsStateVersion=re,y.needsLights&&(Re.ambientLightColor.value=C.state.ambient,Re.lightProbe.value=C.state.probe,Re.directionalLights.value=C.state.directional,Re.directionalLightShadows.value=C.state.directionalShadow,Re.spotLights.value=C.state.spot,Re.spotLightShadows.value=C.state.spotShadow,Re.rectAreaLights.value=C.state.rectArea,Re.ltc_1.value=C.state.rectAreaLTC1,Re.ltc_2.value=C.state.rectAreaLTC2,Re.pointLights.value=C.state.point,Re.pointLightShadows.value=C.state.pointShadow,Re.hemisphereLights.value=C.state.hemi,Re.directionalShadowMap.value=C.state.directionalShadowMap,Re.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Re.spotShadowMap.value=C.state.spotShadowMap,Re.spotLightMatrix.value=C.state.spotLightMatrix,Re.spotLightMap.value=C.state.spotLightMap,Re.pointShadowMap.value=C.state.pointShadowMap,Re.pointShadowMatrix.value=C.state.pointShadowMatrix),y.currentProgram=Qe,y.uniformsList=null,Qe}function Sn(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function Ui(E,X){let ie=je.get(E);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function ii(E,X,ie,y,C){X.isScene!==!0&&(X=ce),I.resetTextureUnits();let V=X.fog,re=y.isMeshStandardMaterial?X.environment:null,be=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:xi,Pe=(y.isMeshStandardMaterial?H:S).get(y.envMap||re),rt=y.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Qe=!!ie.attributes.tangent&&(!!y.normalMap||y.anisotropy>0),Re=!!ie.morphAttributes.position,pt=!!ie.morphAttributes.normal,mt=!!ie.morphAttributes.color,Ot=fi;y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ot=w.toneMapping);let Lt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,_t=Lt!==void 0?Lt.length:0,ht=je.get(y),Bt=p.state.lights;if(ve===!0&&(Oe===!0||E!==_)){let nn=E===_&&y.id===A;Me.setState(y,E,nn)}let bt=!1;y.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Bt.state.version||ht.outputColorSpace!==be||C.isBatchedMesh&&ht.batching===!1||!C.isBatchedMesh&&ht.batching===!0||C.isBatchedMesh&&ht.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&ht.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&ht.instancing===!1||!C.isInstancedMesh&&ht.instancing===!0||C.isSkinnedMesh&&ht.skinning===!1||!C.isSkinnedMesh&&ht.skinning===!0||C.isInstancedMesh&&ht.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&ht.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&ht.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&ht.instancingMorph===!1&&C.morphTexture!==null||ht.envMap!==Pe||y.fog===!0&&ht.fog!==V||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Me.numPlanes||ht.numIntersection!==Me.numIntersection)||ht.vertexAlphas!==rt||ht.vertexTangents!==Qe||ht.morphTargets!==Re||ht.morphNormals!==pt||ht.morphColors!==mt||ht.toneMapping!==Ot||ht.morphTargetsCount!==_t)&&(bt=!0):(bt=!0,ht.__version=y.version);let Jt=ht.currentProgram;bt===!0&&(Jt=Wn(y,X,C));let Ni=!1,Kt=!1,qn=!1,kt=Jt.getUniforms(),kn=ht.uniforms;if(Ze.useProgram(Jt.program)&&(Ni=!0,Kt=!0,qn=!0),y.id!==A&&(A=y.id,Kt=!0),Ni||_!==E){Ze.buffers.depth.getReversed()?(Le.copy(E.projectionMatrix),du(Le),uu(Le),kt.setValue(z,"projectionMatrix",Le)):kt.setValue(z,"projectionMatrix",E.projectionMatrix),kt.setValue(z,"viewMatrix",E.matrixWorldInverse);let un=kt.map.cameraPosition;un!==void 0&&un.setValue(z,Ke.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&kt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(y.isMeshPhongMaterial||y.isMeshToonMaterial||y.isMeshLambertMaterial||y.isMeshBasicMaterial||y.isMeshStandardMaterial||y.isShaderMaterial)&&kt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Kt=!0,qn=!0)}if(C.isSkinnedMesh){kt.setOptional(z,C,"bindMatrix"),kt.setOptional(z,C,"bindMatrixInverse");let nn=C.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),kt.setValue(z,"boneTexture",nn.boneTexture,I))}C.isBatchedMesh&&(kt.setOptional(z,C,"batchingTexture"),kt.setValue(z,"batchingTexture",C._matricesTexture,I),kt.setOptional(z,C,"batchingIdTexture"),kt.setValue(z,"batchingIdTexture",C._indirectTexture,I),kt.setOptional(z,C,"batchingColorTexture"),C._colorsTexture!==null&&kt.setValue(z,"batchingColorTexture",C._colorsTexture,I));let cn=ie.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&ye.update(C,ie,Jt),(Kt||ht.receiveShadow!==C.receiveShadow)&&(ht.receiveShadow=C.receiveShadow,kt.setValue(z,"receiveShadow",C.receiveShadow)),y.isMeshGouraudMaterial&&y.envMap!==null&&(kn.envMap.value=Pe,kn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),y.isMeshStandardMaterial&&y.envMap===null&&X.environment!==null&&(kn.envMapIntensity.value=X.environmentIntensity),Kt&&(kt.setValue(z,"toneMappingExposure",w.toneMappingExposure),ht.needsLights&&si(kn,qn),V&&y.fog===!0&&Ie.refreshFogUniforms(kn,V),Ie.refreshMaterialUniforms(kn,y,Z,he,p.state.transmissionRenderTarget[E.id]),$r.upload(z,Sn(ht),kn,I)),y.isShaderMaterial&&y.uniformsNeedUpdate===!0&&($r.upload(z,Sn(ht),kn,I),y.uniformsNeedUpdate=!1),y.isSpriteMaterial&&kt.setValue(z,"center",C.center),kt.setValue(z,"modelViewMatrix",C.modelViewMatrix),kt.setValue(z,"normalMatrix",C.normalMatrix),kt.setValue(z,"modelMatrix",C.matrixWorld),y.isShaderMaterial||y.isRawShaderMaterial){let nn=y.uniformsGroups;for(let un=0,ms=nn.length;un<ms;un++){let ri=nn[un];B.update(ri,Jt),B.bind(ri,Jt)}}return Jt}function si(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Xn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,X,ie){je.get(E.texture).__webglTexture=X,je.get(E.depthTexture).__webglTexture=ie;let y=je.get(E);y.__hasExternalTextures=!0,y.__autoAllocateDepthBuffer=ie===void 0,y.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){let ie=je.get(E);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,ie=0){U=E,k=X,F=ie;let y=!0,C=null,V=!1,re=!1;if(E){let Pe=je.get(E);if(Pe.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(z.FRAMEBUFFER,null),y=!1;else if(Pe.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Pe.__hasExternalTextures)I.rebindTextures(E,je.get(E.texture).__webglTexture,je.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(Pe.__boundDepthTexture!==Re){if(Re!==null&&je.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let rt=E.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(re=!0);let Qe=je.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[X])?C=Qe[X][ie]:C=Qe[X],V=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?C=je.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?C=Qe[ie]:C=Qe,N.copy(E.viewport),G.copy(E.scissor),W=E.scissorTest}else N.copy(He).multiplyScalar(Z).floor(),G.copy(tt).multiplyScalar(Z).floor(),W=ot;if(Ze.bindFramebuffer(z.FRAMEBUFFER,C)&&y&&Ze.drawBuffers(E,C),Ze.viewport(N),Ze.scissor(G),Ze.setScissorTest(W),V){let Pe=je.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pe.__webglTexture,ie)}else if(re){let Pe=je.get(E.texture),rt=X||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.__webglTexture,ie||0,rt)}A=-1},this.readRenderTargetPixels=function(E,X,ie,y,C,V,re){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(be=be[re]),be){Ze.bindFramebuffer(z.FRAMEBUFFER,be);try{let Pe=E.texture,rt=Pe.format,Qe=Pe.type;if(!Se.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-y&&ie>=0&&ie<=E.height-C&&z.readPixels(X,ie,y,C,_e.convert(rt),_e.convert(Qe),V)}finally{let Pe=U!==null?je.get(U).__webglFramebuffer:null;Ze.bindFramebuffer(z.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,X,ie,y,C,V,re){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(be=be[re]),be){let Pe=E.texture,rt=Pe.format,Qe=Pe.type;if(!Se.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-y&&ie>=0&&ie<=E.height-C){Ze.bindFramebuffer(z.FRAMEBUFFER,be);let Re=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Re),z.bufferData(z.PIXEL_PACK_BUFFER,V.byteLength,z.STREAM_READ),z.readPixels(X,ie,y,C,_e.convert(rt),_e.convert(Qe),0);let pt=U!==null?je.get(U).__webglFramebuffer:null;Ze.bindFramebuffer(z.FRAMEBUFFER,pt);let mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hu(z,mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Re),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,V),z.deleteBuffer(Re),z.deleteSync(mt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,ie=0){E.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);let y=Math.pow(2,-ie),C=Math.floor(E.image.width*y),V=Math.floor(E.image.height*y),re=X!==null?X.x:0,be=X!==null?X.y:0;I.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,ie,0,0,re,be,C,V),Ze.unbindTexture()};let Zi=z.createFramebuffer(),Qn=z.createFramebuffer();this.copyTextureToTexture=function(E,X,ie=null,y=null,C=0,V=null){E.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),y=arguments[0]||null,E=arguments[1],X=arguments[2],V=arguments[3]||0,ie=null),V===null&&(C!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),V=C,C=0):V=0);let re,be,Pe,rt,Qe,Re,pt,mt,Ot,Lt=E.isCompressedTexture?E.mipmaps[V]:E.image;if(ie!==null)re=ie.max.x-ie.min.x,be=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,rt=ie.min.x,Qe=ie.min.y,Re=ie.isBox3?ie.min.z:0;else{let cn=Math.pow(2,-C);re=Math.floor(Lt.width*cn),be=Math.floor(Lt.height*cn),E.isDataArrayTexture?Pe=Lt.depth:E.isData3DTexture?Pe=Math.floor(Lt.depth*cn):Pe=1,rt=0,Qe=0,Re=0}y!==null?(pt=y.x,mt=y.y,Ot=y.z):(pt=0,mt=0,Ot=0);let _t=_e.convert(X.format),ht=_e.convert(X.type),Bt;X.isData3DTexture?(I.setTexture3D(X,0),Bt=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),Bt=z.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),Bt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let bt=z.getParameter(z.UNPACK_ROW_LENGTH),Jt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ni=z.getParameter(z.UNPACK_SKIP_PIXELS),Kt=z.getParameter(z.UNPACK_SKIP_ROWS),qn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,rt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Re);let kt=E.isDataArrayTexture||E.isData3DTexture,kn=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let cn=je.get(E),nn=je.get(X),un=je.get(cn.__renderTarget),ms=je.get(nn.__renderTarget);Ze.bindFramebuffer(z.READ_FRAMEBUFFER,un.__webglFramebuffer),Ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,ms.__webglFramebuffer);for(let ri=0;ri<Pe;ri++)kt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(E).__webglTexture,C,Re+ri),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(X).__webglTexture,V,Ot+ri)),z.blitFramebuffer(rt,Qe,re,be,pt,mt,re,be,z.DEPTH_BUFFER_BIT,z.NEAREST);Ze.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(C!==0||E.isRenderTargetTexture||je.has(E)){let cn=je.get(E),nn=je.get(X);Ze.bindFramebuffer(z.READ_FRAMEBUFFER,Zi),Ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,Qn);for(let un=0;un<Pe;un++)kt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,C,Re+un):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,C),kn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,V,Ot+un):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,V),C!==0?z.blitFramebuffer(rt,Qe,re,be,pt,mt,re,be,z.COLOR_BUFFER_BIT,z.NEAREST):kn?z.copyTexSubImage3D(Bt,V,pt,mt,Ot+un,rt,Qe,re,be):z.copyTexSubImage2D(Bt,V,pt,mt,rt,Qe,re,be);Ze.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else kn?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Bt,V,pt,mt,Ot,re,be,Pe,_t,ht,Lt.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,V,pt,mt,Ot,re,be,Pe,_t,Lt.data):z.texSubImage3D(Bt,V,pt,mt,Ot,re,be,Pe,_t,ht,Lt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,V,pt,mt,re,be,_t,ht,Lt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,V,pt,mt,Lt.width,Lt.height,_t,Lt.data):z.texSubImage2D(z.TEXTURE_2D,V,pt,mt,re,be,_t,ht,Lt);z.pixelStorei(z.UNPACK_ROW_LENGTH,bt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Jt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ni),z.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qn),V===0&&X.generateMipmaps&&z.generateMipmap(Bt),Ze.unbindTexture()},this.copyTextureToTexture3D=function(E,X,ie=null,y=null,C=0){return E.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,y=arguments[1]||null,E=arguments[2],X=arguments[3],C=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,ie,y,C)},this.initRenderTarget=function(E){je.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),Ze.unbindTexture()},this.resetState=function(){k=0,F=0,U=null,Ze.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var Gu=new mn,$c=new q,Wi=class extends Co{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new tn(e,3)),this.setAttribute("uv",new tn(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ls(t,6,1);return this.setAttribute("instanceStart",new Di(n,3,0)),this.setAttribute("instanceEnd",new Di(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ls(t,6,1);return this.setAttribute("instanceColorStart",new Di(n,3,0)),this.setAttribute("instanceColorEnd",new Di(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new So(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Gu.setFromBufferAttribute(t),this.boundingBox.union(Gu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$c.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($c)),$c.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($c));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Rt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Jn.line={uniforms:zo.merge([Ve.common,Ve.fog,Ve.line]),vertexShader:`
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
		`};var Ns=class extends ui{constructor(e){super({type:"LineMaterial",uniforms:zo.clone(Jn.line.uniforms),vertexShader:Jn.line.vertexShader,fragmentShader:Jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Rh=new Xt,Wu=new q,Xu=new q,In=new Xt,Pn=new Xt,Xi=new Xt,Ih=new q,Ph=new Pt,Ln=new Ro,qu=new q,Zc=new mn,Jc=new Pi,qi=new Xt,Yi,ur;function Yu(i,e,t){return qi.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),qi.multiplyScalar(1/qi.w),qi.x=ur/t.width,qi.y=ur/t.height,qi.applyMatrix4(i.projectionMatrixInverse),qi.multiplyScalar(1/qi.w),Math.abs(Math.max(qi.x,qi.y))}function Y0(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Ln.start.fromBufferAttribute(s,a),Ln.end.fromBufferAttribute(r,a),Ln.applyMatrix4(t);let h=new q,u=new q;Yi.distanceSqToSegment(Ln.start,Ln.end,u,h),u.distanceTo(h)<ur*.5&&e.push({point:u,pointOnLine:h,distance:Yi.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function $0(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,h=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),d=-e.near;Yi.at(1,Xi),Xi.w=1,Xi.applyMatrix4(e.matrixWorldInverse),Xi.applyMatrix4(n),Xi.multiplyScalar(1/Xi.w),Xi.x*=r.x/2,Xi.y*=r.y/2,Xi.z=0,Ih.copy(Xi),Ph.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(In.fromBufferAttribute(c,f),Pn.fromBufferAttribute(h,f),In.w=1,Pn.w=1,In.applyMatrix4(Ph),Pn.applyMatrix4(Ph),In.z>d&&Pn.z>d)continue;if(In.z>d){let R=In.z-Pn.z,w=(In.z-d)/R;In.lerp(Pn,w)}else if(Pn.z>d){let R=Pn.z-In.z,w=(Pn.z-d)/R;Pn.lerp(In,w)}In.applyMatrix4(n),Pn.applyMatrix4(n),In.multiplyScalar(1/In.w),Pn.multiplyScalar(1/Pn.w),In.x*=r.x/2,In.y*=r.y/2,Pn.x*=r.x/2,Pn.y*=r.y/2,Ln.start.copy(In),Ln.start.z=0,Ln.end.copy(Pn),Ln.end.z=0;let b=Ln.closestPointToPointParameter(Ih,!0);Ln.at(b,qu);let v=ch.lerp(In.z,Pn.z,b),p=v>=-1&&v<=1,M=Ih.distanceTo(qu)<ur*.5;if(p&&M){Ln.start.fromBufferAttribute(c,f),Ln.end.fromBufferAttribute(h,f),Ln.start.applyMatrix4(o),Ln.end.applyMatrix4(o);let R=new q,w=new q;Yi.distanceSqToSegment(Ln.start,Ln.end,w,R),t.push({point:w,pointOnLine:R,distance:Yi.origin.distanceTo(w),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var ps=class extends $t{constructor(e=new Wi,t=new Ns({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)Wu.fromBufferAttribute(t,o),Xu.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Wu.distanceTo(Xu);let r=new Ls(s,2,1);return e.setAttribute("instanceDistanceStart",new Di(r,1,0)),e.setAttribute("instanceDistanceEnd",new Di(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Yi=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;ur=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Jc.copy(a.boundingSphere).applyMatrix4(o);let h;if(n)h=ur*.5;else{let d=Math.max(s.near,Jc.distanceToPoint(Yi.origin));h=Yu(s,d,c.resolution)}if(Jc.radius+=h,Yi.intersectsSphere(Jc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Zc.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=ur*.5;else{let d=Math.max(s.near,Zc.distanceToPoint(Yi.origin));u=Yu(s,d,c.resolution)}Zc.expandByScalar(u),Yi.intersectsBox(Zc)!==!1&&(n?Y0(this,t):$0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Rh),this.material.uniforms.resolution.value.set(Rh.z,Rh.w))}};var Ku=180/Math.PI,fr=1e-4,$u=i=>i.kind==="face"&&(i.type==="c"||i.type==="k"||i.type==="t")||i.kind==="edge"&&i.type==="c"?{o:i.o,d:i.d}:null,Dh=i=>i.kind==="point"?i.p:i.kind==="face"&&i.type==="s"||i.kind==="edge"&&i.type==="c"?i.o:null,Wo=i=>i.kind==="face"&&(i.type==="c"||i.type==="s")||i.kind==="edge"&&i.type==="c"?i.r:i.kind==="point"?0:null,Zu=i=>i.kind==="face"&&i.type==="p"?{o:i.o,n:i.n}:null,Ju=i=>i.kind==="edge"&&i.type==="l"?{o:i.a,d:i.b.clone().sub(i.a).normalize()}:null;function jc(i,e){let t=i.o.clone().sub(e.o),n=new q().crossVectors(i.d,e.d),s=n.length();return s<fr?t.sub(i.d.clone().multiplyScalar(t.dot(i.d))).length():Math.abs(t.dot(n))/s}var Z0=(i,e)=>{let t=i.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},Kc=(i,e)=>Math.acos(Math.min(1,Math.abs(i.dot(e))))*Ku;function kh(i,e,t){let n=1/0,s=-1/0,r=i.pts;if(!r||!r.length){let a=(Dh(i)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<n&&(n=a),a>s&&(s=a)}return[n,s]}function ju(i,e){let t=i.length/3,n=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*n/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let d=i[3*u],f=i[3*u+1],m=i[3*u+2];for(let l=0;l<n;l+=s){let b=e[3*l]-d,v=e[3*l+1]-f,p=e[3*l+2]-m,M=b*b+v*v+p*p;M<r&&(r=M,o=u,a=l)}}let c=new q(i[3*o],i[3*o+1],i[3*o+2]),h=new q(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:h,approx:s>1}}var J0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Qc(i){if(i.kind==="part")return"Part";if(i.kind==="point")return"Point";if(i.kind==="edge")return i.type==="c"?Math.abs(i.length-2*Math.PI*i.r)<.001*i.r?"Circle":"Arc":i.type==="l"?"Line":"Edge";let e=J0[i.type]||"Face";return(i.type==="c"||i.type==="k"||i.type==="s")&&i.inner?e+" (hole)":e}function K0(i){let e=[];if(i.kind==="part")return i.volume&&e.push(["Volume",i.volume,"\xB3"]),i.area&&e.push(["Surface area",i.area,"\xB2"]),i.size&&e.push(["Size",i.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(i.kind==="point")return[["x",i.p.x,""],["y",i.p.y,""],["z",i.p.z,""]];if(i.kind==="edge"){if(i.type==="c"){let t=Math.abs(i.length-2*Math.PI*i.r)<.001*i.r;e.push(["Diameter",2*i.r],["Radius",i.r]),t||e.push(["Arc length",i.length])}else e.push(["Length",i.length]);return e}if(i.type==="c"&&e.push(["Diameter",2*i.r]),i.type==="s"&&e.push(["Diameter",2*i.r]),i.type==="k"&&e.push(["Half-angle",i.half*Ku,"\xB0"]),i.type==="t"&&e.push(["Major radius",i.R],["Minor radius",i.r]),e.push(["Area",i.area,"\xB2"]),i.type==="c"&&i.pts){let[t,n]=kh(i,i.d,i.o);e.push(["Length along axis",n-t])}return e}function j0(i,e,t,n){let s=jc(t,n),r=Wo(i),o=Wo(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[h,u]=kh(i,t.d,t.o),[d,f]=kh(e,t.d,t.o),m=Math.max(0,d-u,h-f),l=Math.max(Math.abs(f-h),Math.abs(u-d)),b=[["Centre distance",s]];return m>1e-6&&b.push(["Axial gap",m]),b.unshift(["Minimum distance",Math.hypot(a,m)]),b.push(["Maximum distance",Math.hypot(c,l)]),b}function Q0(i,e){let t=Zu(i),n=Zu(e),s=$u(i),r=$u(e),o=Ju(i),a=Ju(e),c=Dh(i),h=Dh(e);if(t&&n)return Math.abs(t.n.dot(n.n))>1-fr?[["Distance",Math.abs(n.o.clone().sub(t.o).dot(t.n))]]:[["Angle",Kc(t.n,n.n),"\xB0"],...Go(i,e)];let u=t||n,d=t?r||a:s||o,f=t?e:i;if(u&&d){let v=Math.abs(d.d.dot(u.n));if(v<fr){let p=Math.abs(d.o.clone().sub(u.o).dot(u.n)),M=Wo(f);return M?[["Minimum distance",Math.max(0,p-M)],["Centre distance",p],["Maximum distance",p+M]]:[["Distance",p]]}return v>1-fr&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-Kc(d.d,u.n),"\xB0"],...Go(i,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-fr?j0(i,e,s,r):[["Angle between axes",Kc(s.d,r.d),"\xB0"],["Axis distance",jc(s,r)],...Go(i,e)];let m=v=>v.kind==="point"?v.p:null,l=m(i),b=m(e);if(l&&(r||a)||b&&(s||o)){let v=l||b,p=l?r||a:s||o,M=l?e:i,R=Z0(v,p),w=Wo(M);return w?[["Minimum distance",Math.abs(R-w)],["Distance to axis",R],["Maximum distance",R+w]]:[["Distance",R]]}if(l&&n||b&&t){let v=l||b,p=t||n;return[["Distance",Math.abs(v.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-fr?[["Distance",jc(o,a)]]:[["Angle",Kc(o.d,a.d),"\xB0"],...Go(i,e)];if(o&&r||a&&s){let v=o||a,p=s||r;if(Math.abs(v.d.dot(p.d))>1-fr){let M=s?i:e,R=jc(v,p);return[["Minimum distance",Math.max(0,R-Wo(M))],["Distance to axis",R]]}}if(c&&h){let v=[["Centre distance",c.distanceTo(h)]],p=h.clone().sub(c);return v.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),v}return Go(i,e)}function Go(i,e){if(!i.pts||!e.pts)return[];let t=ju(i.pts,e.pts),n=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",n.x],["\u0394y",n.y],["\u0394z",n.z]]}function Uh(i){if(!i.length)return{rows:[]};if(i.length===1)return{rows:K0(i[0])};if(i.length===2){let s=Q0(i[0],i[1]),r=null,[o,a]=i;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=ju(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=i.filter(s=>s.kind==="face"),t=i.filter(s=>s.kind==="edge"),n=[];return e.length&&n.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&n.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:n}}function Qu(i,e){let t=0,n=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<i.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],i[o+a]),r[a]=Math.max(r[a],i[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,h=e[o+2]*3,u=i[a],d=i[a+1],f=i[a+2],m=i[c],l=i[c+1],b=i[c+2],v=i[h],p=i[h+1],M=i[h+2];t+=(u*(l*M-b*p)-d*(m*M-b*v)+f*(m*p-l*v))/6;let R=m-u,w=l-d,O=b-f,k=v-u,F=p-d,U=M-f;n+=Math.hypot(w*U-O*F,O*k-R*U,R*F-w*k)/2}return{volume:Math.abs(t),area:n,size:[0,1,2].map(o=>r[o]-s[o])}}var lt=q,pr=Math.PI,el=30*pr/180;function ex(i,e){let t=i.length/3,n=new Int32Array(i.buffer,i.byteOffset,i.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let h=n[3*c],u=n[3*c+1],d=n[3*c+2],f=Math.imul(Math.imul(Math.imul(h,73856093)^u,19349663)^d,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(n[3*m]===h&&n[3*m+1]===u&&n[3*m+2]===d)break}r[f]<0?r[f]=c:a++,o[c]=r[f]}return a?Uint32Array.from(e,c=>o[c]):e}function tx(i,e,t=null,n=null){let s=ex(i,e),r=s.length/3,o=i.length/3,a=new Float32Array(r*3),c=new Float32Array(r*3),h=Math.cos(35*pr/180);for(let U=0;U<r;U++){let A=s[3*U]*3,_=s[3*U+1]*3,N=s[3*U+2]*3,G=i[_]-i[A],W=i[_+1]-i[A+1],$=i[_+2]-i[A+2],te=i[N]-i[A],K=i[N+1]-i[A+1],he=i[N+2]-i[A+2],Z=W*he-$*K,Te=$*te-G*he,Ae=G*K-W*te,He=Math.hypot(Z,Te,Ae)||1;a[3*U]=Z,a[3*U+1]=Te,a[3*U+2]=Ae,c[3*U]=Z/He,c[3*U+1]=Te/He,c[3*U+2]=Ae/He}let u=new Uint32Array(o+1);for(let U=0;U<s.length;U++)u[s[U]+1]++;for(let U=0;U<o;U++)u[U+1]+=u[U];let d=u.slice(0,o),f=new Uint32Array(s.length);for(let U=0;U<s.length;U++)f[d[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,l=[0,0,0];t&&t.forEach((U,A)=>{U.v?.length&&m.fill(A,U.t0,U.t0+U.n)});let b=(U,A)=>{let _=c[3*U],N=c[3*U+1],G=c[3*U+2],W=m&&m[U]>=0?t[m[U]]:null,$=0,te=0,K=0;if(W){let he=W.v,Z=i[3*A]-he[0],Te=i[3*A+1]-he[1],Ae=i[3*A+2]-he[2];if(W.type==="p")$=he[3],te=he[4],K=he[5];else if(W.type==="s")$=Z,te=Te,K=Ae;else{let ot=Z*he[3]+Te*he[4]+Ae*he[5];$=Z-ot*he[3],te=Te-ot*he[4],K=Ae-ot*he[5];let ae=Math.hypot($,te,K);if(ae<.001)$=te=K=0;else if(W.type==="k"){let ve=Math.sign(ot)*Math.sin(Math.abs(he[6])),Oe=Math.cos(he[6])/ae;$=$*Oe-ve*he[3],te=te*Oe-ve*he[4],K=K*Oe-ve*he[5]}else if(W.type==="t"){let ve=he[6]/ae;$=Z-$*ve,te=Te-te*ve,K=Ae-K*ve}}let He=Math.hypot($,te,K),tt=He&&($*_+te*N+K*G)/He;if(Math.abs(tt)>.5){let ot=Math.sign(tt)/He;return l[0]=$*ot,l[1]=te*ot,l[2]=K*ot,l}}return l[0]=_,l[1]=N,l[2]=G,l},v=U=>{let A=U-U%3,_=s[U]*3,N=s[A+(U+1)%3]*3,G=s[A+(U+2)%3]*3,W=i[N]-i[_],$=i[N+1]-i[_+1],te=i[N+2]-i[_+2],K=i[G]-i[_],he=i[G+1]-i[_+1],Z=i[G+2]-i[_+2];return Math.atan2(Math.hypot($*Z-te*he,te*K-W*Z,W*he-$*K),W*K+$*he+te*Z)},p=new Uint32Array(s.length),M=[],R=[],w=new Float32Array(Math.max(9,o*3*1.5)|0),O=new Float32Array(w.length),k=0;for(let U=0;U<o;U++){M.length=0,R.length=0;let A=k;for(let _=u[U];_<u[U+1];_++){let N=f[_],G=N/3|0,W=0;for(;W<M.length;W++){let K=M[W];if(c[3*G]*c[3*K]+c[3*G+1]*c[3*K+1]+c[3*G+2]*c[3*K+2]>=h)break}W===M.length&&(M.push(G),R.push(0,0,0));let $=v(N),te=b(G,U);R[3*W]+=$*te[0],R[3*W+1]+=$*te[1],R[3*W+2]+=$*te[2],p[N]=A+W}if((k+M.length)*3>w.length){let _=N=>{let G=new Float32Array(N.length*2);return G.set(N),G};w=_(w),O=_(O)}for(let _=0;_<M.length;_++){let N=R[3*_],G=R[3*_+1],W=R[3*_+2],$=Math.hypot(N,G,W)||1,te=3*k++;w[te]=i[3*U],w[te+1]=i[3*U+1],w[te+2]=i[3*U+2],O[te]=N/$,O[te+1]=G/$,O[te+2]=W/$,n?.push(U)}}let F=new gn;return F.setAttribute("position",new Qt(w.slice(0,3*k),3)),F.setAttribute("normal",new Qt(O.slice(0,3*k),3)),F.setIndex(new Qt(k>65535?p:Uint16Array.from(p),1)),F.computeBoundingSphere(),F}function Xo(i){return new Wi().setPositions(i)}var ef=new Wi,qo=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],Nh="#b3122e";function tf(i){return i._g?i._g:i._g=i.meshes.map(e=>{let t=e.edges?Xo(e.edges):null,n=()=>t||(t=(()=>{let r=new gn;return r.setAttribute("position",new Qt(e.pos,3)),r.setIndex(new Qt(e.idx,1)),e.crease=new Js(r,e.res?50:30).attributes.position.array,Xo(e.crease)})()),s=e.res?[]:null;return{geom:tx(e.pos,e.idx,e.faces,s),from:s,edgesOf:n,soft:e.soft?Xo(e.soft):null}})}function tl(i){if(i._faces)return i._faces;let e=i.idx.length/3,t=new Int32Array(e);if(i.faces)return i.faces.forEach((d,f)=>t.fill(f,d.t0,d.t0+d.n)),i._faces={list:i.faces,tri:t,cad:!0};let n=i.pos,s=i.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let d=0;d<e;d++){let f=s[3*d]*3,m=s[3*d+1]*3,l=s[3*d+2]*3,b=n[m]-n[f],v=n[m+1]-n[f+1],p=n[m+2]-n[f+2],M=n[l]-n[f],R=n[l+1]-n[f+1],w=n[l+2]-n[f+2],O=v*w-p*R,k=p*M-b*w,F=b*R-v*M,U=Math.hypot(O,k,F)||1;r[3*d]=O/U,r[3*d+1]=k/U,r[3*d+2]=F/U,o[d]=U/2}let a=new Map;for(let d=0;d<e;d++)for(let f=0;f<3;f++){let m=s[3*d+f],l=s[3*d+(f+1)%3],b=m<l?m*4294967296+l:l*4294967296+m,v=a.get(b);v?v.push(d):a.set(b,[d])}t.fill(-1);let c=[],h=Math.cos(30*pr/180),u=[];for(let d=0;d<e;d++){if(t[d]>=0)continue;let f=c.length,m=[],l=!0,b=0;for(t[d]=f,u.push(d);u.length;){let p=u.pop();m.push(p),b+=o[p],r[3*p]*r[3*d]+r[3*p+1]*r[3*d+1]+r[3*p+2]*r[3*d+2]<.99995&&(l=!1);for(let M=0;M<3;M++){let R=s[3*p+M],w=s[3*p+(M+1)%3],O=R<w?R*4294967296+w:w*4294967296+R;for(let k of a.get(O))t[k]<0&&r[3*p]*r[3*k]+r[3*p+1]*r[3*k+1]+r[3*p+2]*r[3*k+2]>=h&&(t[k]=f,u.push(k))}}let v=s[3*d]*3;c.push(l?{tris:Uint32Array.from(m),type:"p",size:b,v:[n[v],n[v+1],n[v+2],r[3*d],r[3*d+1],r[3*d+2]]}:{tris:Uint32Array.from(m),type:"o",size:b,v:[]})}return i._faces={list:c,tri:t,cad:!1}}function nf(i,e){if(i.tris)for(let t of i.tris)e(t);else for(let t=i.t0;t<i.t0+i.n;t++)e(t)}var sf={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},nx=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],ix=i=>sf[i.mat]||sf[(nx.find(e=>e[0].test(i.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function Fh(i,e={}){Dt.enabled=!1;let t=new Zr({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=xi,t.localClippingEnabled=!0;let n=t.domElement;n.tabIndex=0,n.style.display="block",n.style.width=n.style.height="100%",n.style.outline="none",n.style.touchAction="none",i.insertBefore(n,i.firstChild);let s=new As,r=new Mn(30,1,.1,5e3),o=new ds(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*pr,sun:.72*pr,fill:.2*pr},h=new er(16777215,7038560,c.hemi),u=new Ps(16775923,c.sun),d=new Ps(14674175,c.fill);s.add(h,u,u.target,d,d.target),t.shadowMap.type=Hr,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let f=new ti(new lt(0,0,-1),1e9),m=new wn,l=new wn,b=new wn;s.add(m,l,b);let v={value:0},p={value:0},M={value:0},R=x=>{let L=new Cs(Object.assign({metalness:.15,roughness:.42,side:Rn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},x));return L.onBeforeCompile=P=>{Object.assign(P.uniforms,{faceK:v,faceC:p,faceHi:M}),P.vertexShader=`uniform float faceK, faceC, faceHi;
`+P.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`)},L},w={lo:{value:0},hi:{value:1},amp:{value:0}},O=new Map;function k(x){if(O.has(x))return O.get(x);let L=R({color:"#ffffff",metalness:0,roughness:.8}),P=L.onBeforeCompile;return O.set(x,L),L.customProgramCacheKey=()=>"cv-result",L.onBeforeCompile=Y=>{P(Y),Object.assign(Y.uniforms,{rLo:w.lo,rHi:w.hi,rLim:{value:x},rAmp:w.amp}),Y.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let Ee=qo.length-1,me=Ge=>{let De=new gt(Ge);return`vec3(${[De.r,De.g,De.b].map(Be=>Be.toFixed(5)).join()})`};Y.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${me(qo[0])}; ${qo.slice(1).map((Ge,De)=>`c = mix( c, ${me(Ge)}, clamp( t * ${Ee}.0 - ${De}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+Y.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${me(Nh)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},L}let F=()=>t.getPixelRatio(),U=.06,A={value:0},_={value:0},N={value:0},G=x=>{let L=new Ns(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},x));return L.onBeforeCompile=P=>{Object.assign(P.uniforms,{lineBias:A,lineK:_,lineHi:N}),P.vertexShader=`uniform float lineBias, lineK, lineHi;
`+P.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},L},W=G({transparent:!1}),$=G({transparent:!1}),te=[W,$],K=R({color:3126106}),he=R({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),Z=(x,L)=>new _i({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Zs,side:x,clippingPlanes:[f],stencilFail:L,stencilZFail:L,stencilZPass:L}),Te=Z(dn,Fo),Ae=Z(hi,Oo),He=new ki(1,1),tt=G({transparent:!1,depthWrite:!0,clippingPlanes:[]});te.push(tt);let ot=new ps(new Wi,tt);ot.renderOrder=1e7,ot.frustumCulled=!1,ot.visible=!1,s.add(ot);let ae=new wn;s.add(ae);let ve=(x,L)=>R({color:x,emissive:x,emissiveIntensity:.35,transparent:!0,opacity:L,depthWrite:!1,polygonOffsetUnits:-4}),Oe=ve(15764480,.85),Le=ve(16101441,.45),at=ve(16761963,.32),Ke=G({color:15227148,transparent:!1}),$e=G({color:16097024,transparent:!1});te.push(Ke,$e);let ce={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new lt(1,0,0),at:0,flip:!1,preset:-1},we={target:new lt,dist:100,q:new Zn,R:50,C:new lt},vt=new mn,z=new lt,Ft=[],qe=null,Se=[],Ze=null,ut=!0,je=[-1,1],I=!1,S={},H=(x,L)=>(S[x]||[]).forEach(P=>P(L)),pe=()=>{ut=!0,H("change")};function ee(){let x=getComputedStyle(i),L=(P,Y)=>x.getPropertyValue(P).trim()||Y;s.background=new gt(e.background||L("--cv-view","#dfe3e8")),W.color.set(L("--cv-edge","#2b3033")),$.color.set(L("--cv-soft-edge","#9aa3a8")),tt.color.set(L("--cv-cut","#000000")),ut=!0}ee();let le=null;function Ye(){let x=new As,L=new Ks(100,32,16),P=L.attributes.position,Y=[];for(let De=0;De<P.count;De++){let Be=.5+.5*P.getZ(De)/100;Y.push(.16+.5*Be,.17+.5*Be,.19+.52*Be)}L.setAttribute("color",new tn(Y,3)),x.add(new $t(L,new _i({vertexColors:!0,side:dn})));let Ee=(De,Be,fe,ke,Je,yt)=>{let et=new $t(new ki(De,Be),new _i({color:new gt(yt,yt,yt),side:Rn}));et.position.set(fe,ke,Je),et.lookAt(0,0,0),x.add(et)};Ee(60,40,0,40,70,6),Ee(40,30,-70,-30,20,3),Ee(40,30,75,-20,10,2.5),Ee(80,20,0,60,-60,1.2);let me=new Us(t),Ge=me.fromScene(x,.035).texture;return me.dispose(),Ge}function Ie(x){let[L,P,Y]=ix(x);return new js({color:new gt(L||x.c).convertSRGBToLinear(),metalness:P,roughness:Y,clearcoat:P?0:.25,clearcoatRoughness:.4,transparent:x.a<1,opacity:x.a,depthWrite:x.a>=1,side:Rn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Ue(x){ce.photo=!!x,x&&!le&&(le=Ye()),t.toneMapping=x?Gr:fi,t.toneMappingExposure=.85,t.outputColorSpace=x?An:xi,t.shadowMap.enabled=x,s.environment=x?le:null,u.castShadow=x,u.intensity=x?1.5:c.sun,h.intensity=x?.25:c.hemi,d.intensity=x?0:c.fill;for(let L of Se)x&&!L.pm&&(L.pm=Ie(L.p)),L.base=x?L.pm:L.sm,L.mat!==K&&(L.mat=L.base),L.mesh.material=L.mat,L.mesh.castShadow=L.mesh.receiveShadow=x&&L.p.a>=1,L.capMat.color.copy(L.capSrgb),x&&L.capMat.color.convertSRGBToLinear();s.traverse(L=>{L.material&&(L.material.needsUpdate=!0)}),E(),st()}function st(){let x=i.clientWidth||1,L=i.clientHeight||1,P=x/L,Y=new lt(0,0,1).applyQuaternion(we.q),Ee=we.dist*Math.tan(el/2),me=we.R*(1+1.3*ce.explode)*(Ei()?2:1);a=ce.ortho?o:r;let Ge=we.target.distanceTo(we.C),De=ce.ortho?Math.max(we.dist,4*me+Ge):we.dist;a.position.copy(we.target).addScaledVector(Y,De),a.quaternion.copy(we.q);let Be=De+Y.dot(new lt().subVectors(we.target,we.C));ce.ortho?Object.assign(o,{left:-Ee*P,right:Ee*P,top:Ee,bottom:-Ee,near:Math.max(.01,Be-3*me),far:Be+4*me}):Object.assign(r,{aspect:P,near:Be>3.2*me?Be-3*me:Math.max(.05,Math.min(De,Math.max(Be,0))/300),far:Be+4*me}),a.updateProjectionMatrix(),a.updateMatrixWorld();let fe=3*2*Math.tan(el/2)/L;if(A.value=ce.ortho?fe*we.dist:0,_.value=ce.ortho?0:fe,N.value=Math.min(.004*me,U),p.value=A.value/3,v.value=_.value/3,M.value=5*N.value,u.position.copy(a.position).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,0),-.4*De).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,1),.6*De),u.target.position.copy(we.target),u.target.updateMatrixWorld(),d.position.copy(a.position).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,0),.7*De).addScaledVector(new lt().setFromMatrixColumn(a.matrixWorld,1),-.3*De),d.target.position.copy(we.target),d.target.updateMatrixWorld(),ce.photo){let ke=u.shadow.camera;ke.left=ke.bottom=-1.3*me,ke.right=ke.top=1.3*me,ke.near=.1,ke.far=2*De+6*me,ke.updateProjectionMatrix()}pe()}let Me=()=>2*we.dist*Math.tan(el/2)/(i.clientHeight||1),Xe=x=>new lt().setFromMatrixColumn(a.matrixWorld,x);function se(x,L,P){let Y=Me();if(P&&!ce.ortho){let Ee=new lt().subVectors(P,a.position).dot(Xe(2))*-1;Ee>0&&(Y*=Ee/we.dist)}we.target.addScaledVector(Xe(0),-x*Y).addScaledVector(Xe(1),L*Y),st()}function ye(x,L,P,Y){if(Y){let ke=Math.min(Math.max(we.dist*x,we.R*.002),we.R*30),Je=ke/we.dist;we.target.sub(Y).multiplyScalar(Je).add(Y),we.dist=ke,st();return}let Ee=n.getBoundingClientRect(),me=(L??Ee.left+Ee.width/2)-Ee.left-Ee.width/2,Ge=(P??Ee.top+Ee.height/2)-Ee.top-Ee.height/2,De=Math.min(Math.max(we.dist*x,we.R*.01),we.R*30),Be=1-De/we.dist,fe=Me();we.target.addScaledVector(Xe(0),me*fe*Be).addScaledVector(Xe(1),-Ge*fe*Be),we.dist=De,st()}let de=[new lt(1,0,0),new lt(0,1,0),new lt(0,0,1)],We=new Zn,_e=new Zn;function ct(x,L,P){_e.copy(we.q).invert(),we.q.multiply(We.setFromAxisAngle(de[1],x)).multiply(We.setFromAxisAngle(de[0],L)).normalize(),P&&we.target.sub(P).applyQuaternion(_e.premultiply(we.q)).add(P),st()}function B(x){we.q.multiply(We.setFromAxisAngle(de[2],x)).normalize(),st()}function xe(x,L,P){we.q.setFromRotationMatrix(new Pt().makeBasis(x,L,P))}let ne={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function ue(x,L){let P=new lt(...x).normalize(),Y=new lt(...L||(Math.abs(P.z)>.99?[0,P.z>0?1:-1,0]:[0,0,1]));Math.abs(P.z)>.99&&!L&&Y.set(0,1,0);let Ee=new lt().crossVectors(Y,P).normalize();Y.crossVectors(P,Ee),xe(Ee,Y,P)}function Ne(x,L){if(Array.isArray(x))ue(x);else if(ne[x])ue(ne[x]);else return!1;return L?st():ft(),!0}function ze(){let x=new Pt().makeRotationFromQuaternion(we.q),L=(me,Ge)=>{let De=-1;for(let Be=0;Be<3;Be++)Be!==Ge&&(De<0||Math.abs(me.getComponent(Be))>Math.abs(me.getComponent(De)))&&(De=Be);return[new lt().setComponent(De,me.getComponent(De)<0?-1:1),De]},[P,Y]=L(new lt().setFromMatrixColumn(x,2),-1),[Ee]=L(new lt().setFromMatrixColumn(x,1),Y);xe(new lt().crossVectors(Ee,P),Ee,P),st()}function ft(){vt.makeEmpty();for(let fe of Se)fe.holder.visible&&vt.expandByObject(fe.holder);vt.isEmpty()&&vt.setFromObject(m),vt.isEmpty()&&vt.set(new lt(-50,-50,-50),new lt(50,50,50)),we.target.copy(vt.getCenter(new lt));let x=(i.clientWidth||1)/(i.clientHeight||1),L=new Pt().makeRotationFromQuaternion(we.q),P=new lt().setFromMatrixColumn(L,0),Y=new lt().setFromMatrixColumn(L,1),Ee=new lt().setFromMatrixColumn(L,2),me=Math.tan(el/2),Ge=1.08,De=new lt,Be=0;for(let fe=0;fe<8;fe++){De.set(fe&1?vt.max.x:vt.min.x,fe&2?vt.max.y:vt.min.y,fe&4?vt.max.z:vt.min.z).sub(we.target);let ke=Math.max(Math.abs(De.dot(Y)),Math.abs(De.dot(P))/x)*Ge;Be=Math.max(Be,ce.ortho?ke/me:ke/me+De.dot(Ee))}we.dist=Math.max(Be,.001),st()}function Et(x=!1){let L=f.normal.clone().negate(),P=new lt,Y=new lt;Math.abs(L.z)<.7?(Y.set(0,0,1),P.crossVectors(Y,L).normalize(),Y.crossVectors(L,P)):(Y.set(0,1,0),P.crossVectors(Y,L).normalize(),Y.crossVectors(L,P)),xe(P,Y,L),ce.ortho=!0,x?ft():st()}function qt(x,L,P){if(!L)return P.set(0,0,0);let Y=x.p.e;return Array.isArray(Y)?P.set(Y[0],Y[1],Y[2]).multiplyScalar(L):P.copy(x.center).sub(z).multiplyScalar(1.2*L)}function Mt(x,L){for(let fe of[m,l,b])for(;fe.children.length;)fe.remove(fe.children[0]);let P=new Map(Se.map(fe=>[fe.p.n,fe.on]));Se=[],_n=[],Ze=null,Re=[],pt=null,qn();let Y=tf(x),Ee={};Ft=[];let me=new Map;for(let fe of x.bodies||[]){let ke=fe.joint||null,Je={n:fe.n,parent:me.get(fe.parent)||null,joint:ke,q:ke?ke.home??0:0,M:new Pt,kids:[]};ke&&(Je.o=new lt(...ke.o),Je.d=new lt(...ke.d).normalize()),Ft.push(Je),me.set(fe.n,Je),Je.parent?.kids.push(Je)}x.parts.forEach((fe,ke)=>{let Je=fe.c+"|"+fe.a,yt=Ee[Je]||(Ee[Je]=R({color:fe.c,transparent:fe.a<1,opacity:fe.a,depthWrite:fe.a>=1})),et=new wn,it=new wn,nt=Y[fe.m],dt=x.meshes[fe.m].pos;if(fe.x){it.matrixAutoUpdate=!1,it.matrix.set(...fe.x);let rn=dt,Tn=fe.x;dt=new Float32Array(rn.length);for(let Bi=0;Bi<rn.length;Bi+=3){let yr=rn[Bi],_r=rn[Bi+1],no=rn[Bi+2];dt[Bi]=Tn[0]*yr+Tn[1]*_r+Tn[2]*no+Tn[3],dt[Bi+1]=Tn[4]*yr+Tn[5]*_r+Tn[6]*no+Tn[7],dt[Bi+2]=Tn[8]*yr+Tn[9]*_r+Tn[10]*no+Tn[11]}}let xt=ce.photo?Ie(fe):null,zt=xt||yt,Tt=new $t(nt.geom,zt);Tt.renderOrder=fe.a<1?2:0,Tt.castShadow=Tt.receiveShadow=ce.photo&&fe.a>=1;let Nt=new ps(ef,W),At=nt.soft?new ps(nt.soft,$):null;Nt.frustumCulled=!1,Nt.renderOrder=1,At&&(At.frustumCulled=!1,At.renderOrder=1);let fn=new $t(nt.geom,Te),pn=new $t(nt.geom,Ae),Fn=(fe.t?ke+x.parts.length:ke)*3;fn.renderOrder=Fn+1,pn.renderOrder=Fn+2;let Oi=new gt(fe.c).multiplyScalar(.92),ei=new _i({color:Oi.clone(),transparent:fe.a<1,opacity:fe.a<1?.3:1,depthWrite:fe.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Bo,stencilFail:rr,stencilZFail:rr,stencilZPass:rr,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Rn,toneMapped:!1});ce.photo&&ei.color.convertSRGBToLinear();let On=new $t(He,ei);On.renderOrder=Fn+3,On.onAfterRender=rn=>rn.clearStencil(),On.frustumCulled=!1,it.add(Tt,Nt,fn,pn),At&&it.add(At),et.add(it),m.add(et),l.add(On);let ts=new lt(1/0,1/0,1/0),mi=new lt(-1/0,-1/0,-1/0);for(let rn=0;rn<dt.length;rn+=3)ts.min(new lt(dt[rn],dt[rn+1],dt[rn+2])),mi.max(new lt(dt[rn],dt[rn+1],dt[rn+2]));Se.push({k:ke,p:fe,g:nt,holder:et,inner:it,mesh:Tt,line:Nt,soft:At,sb:fn,sf:pn,cap:On,capMat:ei,capSrgb:Oi,mat:zt,base:zt,sm:yt,pm:xt,world:dt,idx:x.meshes[fe.m].idx,src:x.meshes[fe.m],center:ts.clone().add(mi).multiplyScalar(.5),lo:ts,hi:mi,off:new lt,on:L&&P.has(fe.n)?P.get(fe.n):fe.o!==0})});for(let fe of Se)fe.body=me.get(fe.p.k)||null,fe.holder.matrixAutoUpdate=!1;let Ge=new Set(Se.map(fe=>fe.p.g+`
`+(fe.body?.n??"")));for(let fe of Se){let ke=fe.body?.parent;fe.listedWith=ke&&fe.p.g&&Ge.has(fe.p.g+`
`+ke.n)?ke:fe.body}Si(),m.updateMatrixWorld(!0);let De=new mn;for(let fe of Se)De.expandByPoint(fe.lo),De.expandByPoint(fe.hi);De.isEmpty()&&De.set(new lt(-1,-1,-1),new lt(1,1,1)),De.getCenter(z);let Be=De.getSize(new lt).length()||100;we.C.copy(z),we.R=Be/2,He.dispose(),He=new ki(Be*3,Be*3);for(let fe of Se)fe.cap.geometry=He;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[x.units]||1),qe=x,ce.result=x.results?.length?Math.min(L&&ce.result>=0?ce.result:0,x.results.length-1):-1,ce.result>=0&&Xn(ce.result),x._tris=x.parts.reduce((fe,ke)=>fe+(x.meshes[ke.m]?.idx.length||0)/3,0),L?E():(ce.axis="off",ce.preset=-1,ce.explode=0,E(),Ne("iso")),H("load",x)}let Zt=new Pt,sn=new Pt;function Si(){for(let x of Ft){if(x.M.copy(x.parent?x.parent.M:Zt.identity()),!x.joint)continue;let L=x.q-(x.joint.home??0);x.joint.type==="slide"?x.M.multiply(sn.makeTranslation(x.d.x*L,x.d.y*L,x.d.z*L)):x.M.multiply(sn.makeTranslation(x.o.x,x.o.y,x.o.z)).multiply(Zt.makeRotationAxis(x.d,L*Math.PI/180)).multiply(sn.makeTranslation(-x.o.x,-x.o.y,-x.o.z))}}let Ei=()=>Ft.some(x=>x.joint&&x.q!==(x.joint.home??0));function jn(x,L){let P=typeof x=="number"?Ft.filter(Ee=>Ee.joint)[x]:Ft.find(Ee=>Ee.n===x||Ee.joint?.n===x);if(!P?.joint)return!1;let Y=P.joint;return P.q=Math.min(Y.hi??1/0,Math.max(Y.lo??-1/0,+L||0)),Si(),E(),st(),H("pose",P),!0}let en=x=>!!x&&!!x.on!==ce.under,_n=[],an=new Map,ni=x=>en(x)&&!x.see&&!x.vg;function Gn(x){let L=an.get(x.mat);return L||(L=x.mat.clone(),Object.assign(L,{transparent:!0,opacity:.07,depthWrite:!1}),an.set(x.mat,L)),L}function Wn(x,L,P=!1){if(P){let Y=_n.pop();if(!Y)return!1;Y.vg=!1}else{let Y=rt(x,L);if(!Y)return!1;Y.it.vg=!0,_n.push(Y.it)}return E(),qn(),cn(Jt(x,L)),!0}function Sn(){if(_n.length){for(let x of _n)x.vg=!1;_n=[];for(let x of an.values())x.dispose();an.clear(),E(),qn()}}function Ui(x){return x.seeM&&x.seeFor===x.mat||(x.seeM?.dispose(),x.seeFor=x.mat,x.seeM=x.mat.clone(),Object.assign(x.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),x.seeM}let ii=x=>{let L=qe.results[ce.result];return L.limits?.[x.p.m]??L.limit??1e30},si=x=>ce.result>=0&&!!x.src.res?.[ce.result];function Xn(x){let L=qe?.results?.[x];if(ce.result=L?x:-1,L){w.lo.value=L.lo,w.hi.value=L.hi;let P=new Set;for(let Y of Se){let Ee=Y.src.res?.[x],me=Y.g;if(!Ee||P.has(me))continue;P.add(me);let Ge=me.geom.getAttribute("rv")||me.geom.setAttribute("rv",new Qt(new Float32Array(me.from.length),1)).getAttribute("rv");for(let fe=0;fe<me.from.length;fe++)Ge.array[fe]=Ee[me.from[fe]];Ge.needsUpdate=!0;let De=me.geom.getAttribute("rd")||me.geom.setAttribute("rd",new Qt(new Float32Array(3*me.from.length),3)).getAttribute("rd"),Be=Y.src.mov?.[x];for(let fe=0;fe<me.from.length;fe++)for(let ke=0;ke<3;ke++)De.array[3*fe+ke]=Be?Be[3*me.from[fe]+ke]:0;De.needsUpdate=!0}}return L?.bends||(ce.bend=!1),w.amp.value=ce.bend?L.amp||1:0,E(),ce.result}function Zi(x){return ce.bend=!!x,Xn(ce.result),ce.bend}function Qn(x,L){if(ce.result<0)return null;let P=rt(x,L);if(!P||!si(P.it)||!P.h.face||ce.axis!=="off"&&P.h.face.normal.clone().transformDirection(P.it.mesh.matrixWorld).dot(Pe.ray.direction)>0)return null;let Y=P.it.g.geom,Ee=Y.getAttribute("position"),me=Y.getAttribute("rv"),Ge=P.h.face,De=P.it.mesh.worldToLocal(P.h.point.clone()),Be=new lt,fe=[Ge.a,Ge.b,Ge.c].map(ke=>new lt().fromBufferAttribute(Ee,ke));return li.getBarycoord(De,...fe,Be)?Be.x*me.getX(Ge.a)+Be.y*me.getX(Ge.b)+Be.z*me.getX(Ge.c):null}function E(){let x=ce.axis!=="off";ce.under&&Se.every(P=>P.on)&&(ce.under=!1,H("side","empty"));for(let P of Se)qt(P,ce.explode,P.off),P.holder.matrix.makeTranslation(P.off.x,P.off.y,P.off.z),P.body&&P.holder.matrix.premultiply(P.body.M),P.holder.matrixWorldNeedsUpdate=!0,P.holder.visible=en(P),P.mesh.material=P.vg?Gn(P):P.see?Ui(P):si(P)?k(ii(P)):P.mat,P.line.visible=ce.edges&&!ce.photo&&P.p.a>=1&&!P.see&&!P.vg&&!(ce.bend&&si(P)),P.line.visible&&P.line.geometry===ef&&(P.line.geometry=P.g.edgesOf()),P.soft&&(P.soft.visible=P.line.visible&&ce.tangent),P.sb.visible=P.sf.visible=x,P.cap.visible=x&&ni(P);(Re.some(P=>!en(Se[P.k]))||pt&&!en(Se[pt.k]))&&(Re=Re.filter(P=>en(Se[P.k])),pt&&!en(Se[pt.k])&&(pt=null),qn(),H("selection",Re));let L=new Map(Se.map(P=>[P.p.n,en(P)]));for(let P of b.children)P.visible=L.has(P.userData.n)?L.get(P.userData.n):!ce.under;if(!x)f.normal.set(0,0,-1),f.constant=1e9,ot.visible=!1;else{m.updateMatrixWorld(!0);let P=new mn().setFromObject(m),Y=ce.normal,Ee=1/0,me=-1/0;for(let ke=0;ke<8;ke++){let Je=Y.x*(ke&1?P.max.x:P.min.x)+Y.y*(ke&2?P.max.y:P.min.y)+Y.z*(ke&4?P.max.z:P.min.z);Ee=Math.min(Ee,Je),me=Math.max(me,Je)}je=[Ee-.5,me+.5];let Ge=Math.min(Math.max(ce.at,je[0]),je[1]),De=ce.flip?-1:1;f.normal.copy(Y).multiplyScalar(De),f.constant=-De*Ge;let Be=Y.clone().multiplyScalar(Ge),fe=Be.clone().add(f.normal);for(let ke of Se)ke.cap.position.copy(Be),ke.cap.lookAt(fe);cancelAnimationFrame(X),X=requestAnimationFrame(()=>V(Ge))}pe()}let X=0,ie=new Float32Array(0),y=new Pt,C=new lt;function V(x){let L=ce.normal,P=L.x,Y=L.y,Ee=L.z,me=new Float32Array(65536),Ge=0,De=(ke,Je,yt,et,it,nt)=>{let dt=et/(et-it);me[Ge++]=ke[Je]+(ke[yt]-ke[Je])*dt+nt.x,me[Ge++]=ke[Je+1]+(ke[yt+1]-ke[Je+1])*dt+nt.y,me[Ge++]=ke[Je+2]+(ke[yt+2]-ke[Je+2])*dt+nt.z},Be=new Pt,fe=new lt;for(let ke of Se){if(!en(ke))continue;let Je=ke.holder.matrix;Be.copy(Je).invert(),fe.copy(L).transformDirection(Be);let yt=fe.x,et=fe.y,it=fe.z,nt=new lt().setFromMatrixPosition(Je),dt=Ge,xt=ke.world,zt=ke.idx,Tt={x:0,y:0,z:0},Nt=x-L.dot(nt);for(let At=0;At<zt.length;At+=3){let fn=zt[At]*3,pn=zt[At+1]*3,Fn=zt[At+2]*3,Oi=xt[fn]*yt+xt[fn+1]*et+xt[fn+2]*it-Nt,ei=xt[pn]*yt+xt[pn+1]*et+xt[pn+2]*it-Nt,On=xt[Fn]*yt+xt[Fn+1]*et+xt[Fn+2]*it-Nt,ts=Oi>0,mi=ei>0,rn=On>0;if(!(ts===mi&&mi===rn)){if(Ge+9>me.length){let Tn=new Float32Array(me.length*2);Tn.set(me),me=Tn}ts!==mi&&De(xt,fn,pn,Oi,ei,Tt),mi!==rn&&De(xt,pn,Fn,ei,On,Tt),rn!==ts&&De(xt,Fn,fn,On,Oi,Tt)}}if(!Je.equals(y))for(let At=dt;At<Ge;At+=3)C.set(me[At],me[At+1],me[At+2]).applyMatrix4(Je),me[At]=C.x,me[At+1]=C.y,me[At+2]=C.z}ot.geometry.dispose(),ot.geometry=Xo(me.slice(0,Ge)),ot.visible=ce.axis!=="off"&&Ge>0,ie=me.subarray(0,Ge),ut=!0}function re(x){if(!x||x.axis==="off"){ce.axis="off",ce.preset=-1,E();return}x.normal?(ce.normal.set(...x.normal).normalize(),ce.axis="n"):(ce.axis=x.axis,ce.normal.copy(de["xyz".indexOf(x.axis)])),ce.at=x.at??0,ce.preset=x.preset??-1,ce.flip=x.flip??ce.normal.z>.9,E(),x.face!==!1&&Et(!0)}function be(x){let L=qe?.views?.[x];if(!L)return!1;let P=qe.out===-1?-1:1;if(L.normal)re({normal:L.normal,at:L.at||0,flip:L.flip,preset:x});else if(L.k==="c")re({normal:[0,0,1],at:L.z,flip:P>=0,preset:x});else{let Y=(L.deg??90)*pr/180;re({normal:[Math.sin(Y),-Math.cos(Y),0],at:0,flip:P<=0,preset:x})}return!0}let Pe=new tr;function rt(x,L,P=!1){let Y=n.getBoundingClientRect();Pe.setFromCamera({x:(x-Y.left)/Y.width*2-1,y:-(L-Y.top)/Y.height*2+1},a);let Ee=Se.filter(Be=>ni(Be)||P&&Be.vg),me=Pe.intersectObjects(Ee.map(Be=>Be.mesh),!1).filter(Be=>f.distanceToPoint(Be.point)>=-1e-6),Ge=Be=>Ee.find(fe=>fe.mesh===Be.object),De=me.find(Be=>Ge(Be).p.a>=1)||me[0];return De?{h:De,it:Ge(De)}:null}function Qe(x){typeof x=="string"&&(x=Se.find(L=>L.p.n===x)||null),typeof x=="number"&&(x=Se[x]||null),kt(x?[{k:x.k,kind:"part"}]:[])}let Re=[],pt=null,mt=[],Ot=(x,L)=>x&&L&&x.k===L.k&&x.kind===L.kind&&x.i===L.i&&(x.kind!=="point"||x.p.every((P,Y)=>Math.abs(P-L.p[Y])<1e-6)),Lt=x=>{if(x._segs)return x._segs;let L=x.edges||x.crease||new Float32Array(0),P=x.soft||new Float32Array(0),Y=new Float32Array(L.length+P.length);return Y.set(L),Y.set(P,L.length),x._segs=Y},_t=(x,L)=>{let P=x.edgeInfo;if(!P)return-1;let Y=0,Ee=P.length-1;for(;Y<Ee;){let me=Y+Ee+1>>1;P[me].t0<=L?Y=me:Ee=me-1}return Y},ht=new Pt,Bt=new lt,bt=new lt;function Jt(x,L){let P=rt(x,L);if(!P)return null;let Y=P.it,Ee=Y.src,me=n.getBoundingClientRect(),Ge=x-me.left,De=L-me.top,Be=P.h.face&&P.h.face.normal.clone().transformDirection(Y.mesh.matrixWorld).dot(Pe.ray.direction)>0;if(ce.axis!=="off"&&Be)return{k:Y.k,kind:"part",cut:!0};let fe=Lt(Ee),ke=Y.mesh.matrixWorld,Je=P.h.distance+.01*we.R;ht.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(ke);let yt=(Tt,Nt)=>(Bt.set(fe[Tt],fe[Tt+1],fe[Tt+2]).applyMatrix4(ht),Nt[0]=(Bt.x+1)/2*me.width,Nt[1]=(1-Bt.y)/2*me.height,Bt.z<=1),et=Tt=>(bt.set(fe[Tt],fe[Tt+1],fe[Tt+2]).applyMatrix4(ke),bt.distanceTo(Pe.ray.origin)<=Je&&f.distanceToPoint(bt)>=-1e-6),it={d:5,s:-1,end:null},nt=[0,0],dt=[0,0],xt=ce.tangent?fe.length:(Ee.edges||Ee.crease||fe).length;if(Ee.edgeInfo){for(let Tt of Ee.edgeInfo)for(let Nt of[Tt.t0*6,(Tt.t0+Tt.n)*6-3]){if(Nt>=xt||!yt(Nt,nt))continue;let At=Math.hypot(nt[0]-Ge,nt[1]-De);At<7&&(!it.end||At<it.dEnd)&&et(Nt)&&(bt.set(fe[Nt],fe[Nt+1],fe[Nt+2]).applyMatrix4(ke),it.end=bt.toArray().map(fn=>+fn.toFixed(5)),it.dEnd=At)}if(it.end)return{k:Y.k,kind:"point",p:it.end};for(let Tt=0;Tt<xt;Tt+=6){if(!yt(Tt,nt)||!yt(Tt+3,dt))continue;let Nt=dt[0]-nt[0],At=dt[1]-nt[1],fn=Nt*Nt+At*At,pn=fn?Math.max(0,Math.min(1,((Ge-nt[0])*Nt+(De-nt[1])*At)/fn)):0,Fn=Math.hypot(nt[0]+pn*Nt-Ge,nt[1]+pn*At-De);Fn<it.d&&(et(Tt)||et(Tt+3))&&(it={d:Fn,s:Tt/6})}if(it.s>=0)return{k:Y.k,kind:"edge",i:_t(Ee,it.s)}}let zt=tl(Ee);return{k:Y.k,kind:"face",i:zt.tri[P.h.faceIndex]}}function Ni(x){let L=Se[x.k];if(!L)return null;let P=L.src,Y=L.mesh.matrixWorld,Ee=L.p.n,me=(et,it=0)=>new lt(et[it],et[it+1],et[it+2]).applyMatrix4(Y),Ge=(et,it)=>new lt(et[it],et[it+1],et[it+2]).transformDirection(Y),De=(et,it)=>{let nt=new Float32Array(it.length*3);return it.forEach((dt,xt)=>{Bt.set(et[3*dt],et[3*dt+1],et[3*dt+2]).applyMatrix4(Y),nt[3*xt]=Bt.x,nt[3*xt+1]=Bt.y,nt[3*xt+2]=Bt.z}),nt};if(x.kind==="point")return{kind:"point",name:Ee,p:new lt(...x.p)};if(x.kind==="part"){let et=P.pos,it=new Float32Array(et.length);for(let nt=0;nt<et.length;nt+=3)Bt.set(et[nt],et[nt+1],et[nt+2]).applyMatrix4(Y),it[nt]=Bt.x,it[nt+1]=Bt.y,it[nt+2]=Bt.z;return{kind:"part",name:Ee,...Qu(it,P.idx),pts:it}}if(x.kind==="face"){let et=tl(P).list[x.i];if(!et)return null;let it=new Set;nf(et,xt=>{it.add(P.idx[3*xt]),it.add(P.idx[3*xt+1]),it.add(P.idx[3*xt+2])});let nt=et.v,dt={kind:"face",name:Ee,type:et.type,area:et.size,pts:De(P.pos,[...it])};return et.type==="p"?Object.assign(dt,{o:me(nt),n:Ge(nt,3)}):et.type==="c"?Object.assign(dt,{o:me(nt),d:Ge(nt,3),r:nt[6],inner:!!nt[7]}):et.type==="k"?Object.assign(dt,{o:me(nt),d:Ge(nt,3),half:nt[6],inner:!!nt[7]}):et.type==="s"?Object.assign(dt,{o:me(nt),r:nt[3],inner:!!nt[4]}):et.type==="t"&&Object.assign(dt,{o:me(nt),d:Ge(nt,3),R:nt[6],r:nt[7]}),dt}let Be=P.edgeInfo?.[x.i];if(!Be)return null;let fe=Lt(P),ke=[];for(let et=Be.t0;et<Be.t0+Be.n;et++)ke.push(2*et,2*et+1);let Je=Be.v,yt={kind:"edge",name:Ee,type:Be.type,length:Be.size,pts:De(fe,ke)};return Be.type==="l"?Object.assign(yt,{a:me(Je),b:me(Je,3)}):Be.type==="c"&&Object.assign(yt,{o:me(Je),d:Ge(Je,3),r:Je[6]}),yt}function Kt(x,L){let P=Se[x.k];if(!en(P)||P.vg)return null;if(x.kind==="part"){let Y=new $t(P.g.geom,L?Le:Oe);return Y.renderOrder=5,[P,Y]}if(x.kind==="face"){let Y=tl(P.src).list[x.i];if(!Y)return null;let Ee=P.g.geom,me=Ee.index.array,Ge=Y.tris?Y.tris.length:Y.n,De=new Uint32Array(Ge*3),Be=0;nf(Y,Je=>{De[Be++]=me[3*Je],De[Be++]=me[3*Je+1],De[Be++]=me[3*Je+2]});let fe=new gn;fe.setAttribute("position",Ee.attributes.position),fe.setAttribute("normal",Ee.attributes.normal),fe.setIndex(new Qt(De,1));let ke=new $t(fe,L?Le:Oe);return ke.renderOrder=5,ke.userData.own=!0,[P,ke]}if(x.kind==="edge"){let Y=P.src.edgeInfo?.[x.i];if(!Y)return null;let Ee=new ps(Xo(Lt(P.src).slice(Y.t0*6,(Y.t0+Y.n)*6)),L?$e:Ke);return Ee.renderOrder=6,Ee.frustumCulled=!1,Ee.userData.own=!0,[P,Ee]}return null}function qn(){for(let L of mt)if(L.parent?.remove(L),L.userData.own){let P=L.geometry;P.index&&(P.deleteAttribute("position"),P.deleteAttribute("normal")),P.dispose()}mt.length=0;let x=new Set(Re.filter(L=>L.kind!=="part").map(L=>L.k));for(let L of Re)L.kind==="part"&&x.delete(L.k);for(let L of x){let P=Se[L];if(en(P)&&!P.vg&&!si(P)){let Y=new $t(P.g.geom,at);Y.renderOrder=4,P.inner.add(Y),mt.push(Y)}}for(let[L,P]of[...Re.map(Y=>[Y,!1]),...pt&&!(pt.kind==="face"&&si(Se[pt.k]))&&!Re.some(Y=>Ot(Y,pt))?[[pt,!0]]:[]]){let Y=Kt(L,P);Y&&(Y[0].inner.add(Y[1]),mt.push(Y[1]))}Ze=Re.length===1&&Re[0].kind==="part"?Se[Re[0].k]:null,ut=!0}function kt(x){Re=x.filter(P=>Se[P.k]),qn(),H("selection",Re);let L=Re.length?Se[Re[Re.length-1].k]:null;H("select",L?{name:L.p.n,group:L.p.g,index:L.k}:null)}function kn(x){if(!x)return;let L=Re.findIndex(P=>Ot(P,x));kt(L>=0?Re.filter((P,Y)=>Y!==L):[...Re,x])}function cn(x){Ot(x,pt)||!x&&!pt||(pt=x,qn(),H("hover",x))}let nn=x=>{let L=n.getBoundingClientRect(),P=x.clone().project(a);return[(P.x+1)/2*L.width,(1-P.y)/2*L.height]};function un(x,L,P){let Y=n.getBoundingClientRect(),Ee=x-Y.left,me=L-Y.top,Ge=rt(x,L),De=null,Be=!1,fe=!1;if(ce.axis!=="off"&&Ge){let ke=Pe.ray.intersectPlane(f,new lt);ke&&ke.distanceTo(Pe.ray.origin)<Ge.h.distance-1e-6&&Ge.h.face.normal.clone().transformDirection(Ge.h.object.matrixWorld).dot(Pe.ray.direction)>0&&(De=ke,Be=!0)}if(!De&&Ge&&(De=Ge.h.point.clone()),!De)return null;if(!P){let ke=10,Je=null,yt=12*Me(),et=dt=>{let[xt,zt]=nn(dt),Tt=Math.hypot(xt-Ee,zt-me);Tt<ke&&(ke=Tt,Je=dt)};if(Ge&&!Be){let dt=Ge.h.object.geometry.attributes.position,xt=Ge.h.face;for(let zt of[xt.a,xt.b,xt.c])et(new lt().fromBufferAttribute(dt,zt).applyMatrix4(Ge.h.object.matrixWorld))}let it=ot.visible&&ie.length?ie:null,nt=(dt,xt)=>dt.set(it[3*xt],it[3*xt+1],it[3*xt+2]);if(it)for(let dt=0;dt<it.length/3;dt++){let xt=nt(new lt,dt);xt.distanceTo(De)<yt&&et(xt)}if(!Je&&it){let dt=yt,xt=new lt,zt=new lt,Tt=new lt,Nt=new lt;for(let At=0;At+1<it.length/3;At+=2){nt(xt,At),nt(zt,At+1),Nt.subVectors(zt,xt);let fn=Math.max(0,Math.min(1,Nt.lengthSq()?Tt.subVectors(De,xt).dot(Nt)/Nt.lengthSq():0));Tt.copy(xt).addScaledVector(Nt,fn);let pn=Tt.distanceTo(De);pn<dt&&(dt=pn,Je=Tt.clone())}}Je&&(De=Je.clone(),fe=!0)}return{p:De,part:Ge?Ge.it.p.n:"",onCut:Be,snapped:fe}}function ms(x){for(;b.children.length;)b.remove(b.children[0]);for(let Je of Se)Je.mat=Je.base,Je.mesh.material=Je.base;if(!x)return ut=!0,null;let L=Je=>Je.h||JSON.stringify([Je.m,Je.x,Je.c]),P=Je=>{let yt={};return Je.map(et=>{let it=et.g+"/"+et.n;return yt[it]=(yt[it]||0)+1,[it+"#"+yt[it],et]})},Y=P(qe.parts),Ee=P(x.parts),me=new Map(Y.map(([Je,yt])=>[yt,Je])),Ge=new Map(Ee),De=new Map(Y),Be=0,fe=0;for(let Je of Se){let yt=Ge.get(me.get(Je.p));(!yt||L(yt)!==L(Je.p)||!Je.p.h&&x.meshes[yt.m]?.pos.length!==qe.meshes[Je.p.m].pos.length)&&(Je.mat=K,Je.mesh.material=K,Be++)}let ke=tf(x);for(let[Je,yt]of Ee){let et=De.get(Je);if(et&&L(et)===L(yt)&&(yt.h||x.meshes[yt.m].pos.length===qe.meshes[et.m].pos.length))continue;fe++;let it=new wn,nt=new wn;yt.x&&(nt.matrixAutoUpdate=!1,nt.matrix.set(...yt.x));let dt=new $t(ke[yt.m].geom,he);dt.renderOrder=3,nt.add(dt),it.add(nt),it.userData.n=yt.n,b.add(it)}return E(),{added:Be,removed:fe}}let ri=(x,L)=>{let P=n.getBoundingClientRect(),Y=Math.max(28,.08*Math.min(P.width,P.height));return x-P.left<Y||P.right-x<Y||L-P.top<Y||P.bottom-L<Y},Zo=(x,L)=>{let P=n.getBoundingClientRect();return Math.atan2(L-P.top-P.height/2,x-P.left-P.width/2)},Os=x=>Math.atan2(Math.sin(x),Math.cos(x)),ln=(x,L)=>{let P=Yt()?null:rt(x,L);return P?P.h.point.clone():null},Un=null,En=null,mr=!1,Ji=null,gs=null;function Jo(x,L){let P=n.getBoundingClientRect(),Y=Math.abs(L.x-x.x),Ee=Math.abs(L.y-x.y);if(Y<6||Ee<6)return;let me=(x.x+L.x)/2,Ge=(x.y+L.y)/2,De=ln(me,Ge);se(P.left+P.width/2-me,P.top+P.height/2-Ge,De),ye(Math.max(Y/P.width,Ee/P.height),P.left+P.width/2,P.top+P.height/2,De&&De.clone())}let on=new Map,Yn=null,Bs=0,Fi=0,vs=0,Nn=0,gr=null,vr=0,Yt=()=>(qe?._tris||0)>(e.hoverLimit??1e7);function Ko(x,L){gr=[x,L],!(vr||e.hover===!1)&&(vr=requestAnimationFrame(()=>{vr=0,!(!gr||on.size||Yt())&&cn(Jt(...gr))}))}let jo=e.rim!==!1;n.addEventListener("contextmenu",x=>x.preventDefault()),n.addEventListener("pointerdown",x=>{x.preventDefault(),n.focus({preventScroll:!0});try{n.setPointerCapture(x.pointerId)}catch{}if(on.set(x.pointerId,{x:x.clientX,y:x.clientY}),Bs=0,Nn=x.button,on.size===1&&mr&&x.button===0){Yn="box",Ji={x:x.clientX,y:x.clientY},gs=Object.assign(document.createElement("div"),{className:"cv-zbox"}),i.append(gs);return}if(on.size===1&&(Yn=x.button===1||x.shiftKey||x.button===2&&(x.ctrlKey||x.metaKey)?"pan":x.altKey||jo&&ri(x.clientX,x.clientY)?"roll":"orbit"),on.size===1)Yn!=="roll"&&(Un=ln(x.clientX,x.clientY));else{Yn="pinch";let L=[...on.values()];Fi=Math.hypot(L[0].x-L[1].x,L[0].y-L[1].y),vs=Math.atan2(L[1].y-L[0].y,L[1].x-L[0].x)}i.classList.toggle("cv-rolling",Yn==="roll")}),n.addEventListener("mousedown",x=>{x.button===1&&x.preventDefault()});let cl=(x,L)=>{oi={x,y:L}},oi=null,pi=null,xr=null,Qo=0;window.addEventListener("keydown",Ki),window.addEventListener("keyup",Ki),window.addEventListener("blur",Sn);function Ki(x){x.key==="Alt"&&(oi&&x.preventDefault(),x.type==="keyup"&&Sn())}n.addEventListener("pointermove",x=>{cl(x.clientX,x.clientY),_n.length&&!on.size&&(x.altKey?Qo||(Qo=requestAnimationFrame(()=>{Qo=0,oi&&_n.length&&!rt(oi.x,oi.y,!0)&&Sn()})):Sn());let L=on.get(x.pointerId);if(!L){on.size||(jo&&i.classList.toggle("cv-rim",ri(x.clientX,x.clientY)),x.pointerType==="mouse"&&Ko(x.clientX,x.clientY));return}let P=x.clientX-L.x,Y=x.clientY-L.y,Ee=Zo(L.x,L.y);if(L.x=x.clientX,L.y=x.clientY,Bs+=Math.abs(P)+Math.abs(Y),Yn==="box"){let me=i.getBoundingClientRect();Object.assign(gs.style,{left:Math.min(Ji.x,L.x)-me.left+"px",top:Math.min(Ji.y,L.y)-me.top+"px",width:Math.abs(L.x-Ji.x)+"px",height:Math.abs(L.y-Ji.y)+"px"})}else if(Yn==="orbit")ct(-P*.0075,-Y*.0075,Un);else if(Yn==="roll")B(Os(Zo(L.x,L.y)-Ee));else if(Yn==="pan")se(P,Y,Un);else if(Yn==="pinch"&&on.size>=2){let me=[...on.values()],Ge=Math.hypot(me[0].x-me[1].x,me[0].y-me[1].y),De=Math.atan2(me[1].y-me[0].y,me[1].x-me[0].x);B(Os(De-vs)),vs=De,se(P/2,Y/2),Fi>0&&Ge>0&&ye(Fi/Ge,(me[0].x+me[1].x)/2,(me[0].y+me[1].y)/2),Fi=Ge}}),n.addEventListener("pointerleave",()=>{on.size||i.classList.remove("cv-rim"),gr=null,oi=null,Sn(),cn(null)});let Qr=x=>{if(!on.has(x.pointerId))return;if(Yn==="box"){let P=on.get(x.pointerId);on.delete(x.pointerId);try{n.releasePointerCapture(x.pointerId)}catch{}gs?.remove(),gs=null,Yn=null,to.zoomBox(!1),x.type==="pointerup"&&Jo(Ji,P);return}let L=on.size===1&&Bs<6&&x.type==="pointerup";on.delete(x.pointerId);try{n.releasePointerCapture(x.pointerId)}catch{}Yn=on.size===1?"orbit":null,Un=null,i.classList.remove("cv-rolling"),L&&Nn===1?pi&&x.timeStamp-pi.t<450&&Math.hypot(x.clientX-pi.x,x.clientY-pi.y)<8?(pi=null,ft()):pi={x:x.clientX,y:x.clientY,t:x.timeStamp}:pi=null,L&&Nn===2?H("menu",{x:x.clientX,y:x.clientY}):L&&Nn===0&&H("tap",{x:x.clientX,y:x.clientY,shift:x.shiftKey,ctrl:x.ctrlKey||x.metaKey})};n.addEventListener("pointerup",Qr),n.addEventListener("pointercancel",Qr),n.addEventListener("lostpointercapture",Qr),n.addEventListener("wheel",x=>{if(x.altKey&&!x.ctrlKey&&!x.metaKey){x.preventDefault();let P=x.deltaY||x.deltaX;if(!P)return;let Y=xr;if(!Y||x.timeStamp-Y.t>150||Math.sign(P)!==Y.s)xr={t:x.timeStamp,s:Math.sign(P),sum:0,last:x.timeStamp};else{if(Y.t=x.timeStamp,Y.sum+=Math.abs(P)*(x.deltaMode===1?16:1),Y.sum<60||x.timeStamp-Y.last<90)return;Y.sum=0,Y.last=x.timeStamp}Wn(x.clientX,x.clientY,P>0);return}if(e.wheel==="ctrl"&&!x.ctrlKey&&!x.metaKey&&!document.fullscreenElement?.contains(i))return;x.preventDefault();let L=x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?120:1);(!En||Math.hypot(x.clientX-En.x,x.clientY-En.y)>3||x.timeStamp-En.t>400)&&(En={x:x.clientX,y:x.clientY,p:ln(x.clientX,x.clientY)}),En.t=x.timeStamp,ye(Math.exp(Math.max(-150,Math.min(150,L))*(x.ctrlKey?.012:.0016)),x.clientX,x.clientY,En.p)},{passive:!1}),n.addEventListener("dblclick",()=>{ce.axis!=="off"&&(ce.flip=!ce.flip,E(),Et())});let ji=new Map([[W,1.1],[$,1],[tt,1.8],[Ke,3],[$e,2.5]]),eo=()=>{let x=i.clientWidth,L=i.clientHeight;if(!x||!L)return;t.setSize(x,L,!1);let P=t.getDrawingBufferSize(new Rt);for(let Y of te)Y.resolution.copy(P),Y.linewidth=(ji.get(Y)||1)*F();st()},Qi=new ResizeObserver(eo);Qi.observe(i),function x(){I||(requestAnimationFrame(x),ut&&(ut=!1,t.render(s,a),H("frame")))}(),eo();let es=x=>+x.toFixed(4);function ea(){return{q:we.q.toArray().map(es),t:we.target.toArray().map(es),d:es(we.dist),o:ce.ortho?1:0,e:ce.edges?1:0,te:ce.tangent?1:0,ph:ce.photo?1:0,r:qe?.results?.length?ce.result:void 0,x:es(ce.explode),s:ce.axis==="off"?null:{n:ce.normal.toArray().map(es),at:es(ce.at),f:ce.flip?1:0,p:ce.preset},hide:Se.filter(x=>!x.on).map(x=>x.k),see:Se.filter(x=>x.see).map(x=>x.k),pose:Ei()?Object.fromEntries(Ft.filter(x=>x.joint).map(x=>[x.n,es(x.q)])):void 0}}function ta(x){if(x){if(x.q&&we.q.fromArray(x.q).normalize(),x.t&&we.target.fromArray(x.t),x.d&&(we.dist=x.d),x.o!==void 0&&(ce.ortho=!!x.o),x.e!==void 0&&(ce.edges=!!x.e),x.te!==void 0&&(ce.tangent=!!x.te),x.x!==void 0&&(ce.explode=x.x),x.hide){let L=new Set(x.hide);for(let P of Se)P.on=!L.has(P.k)}if(x.see){let L=new Set(x.see);for(let P of Se)P.see=L.has(P.k)}for(let L of Ft)L.joint&&(L.q=x.pose?.[L.n]??L.joint.home??0);Si(),x.r!==void 0&&x.r!==ce.result&&Xn(x.r),x.s?(ce.normal.fromArray(x.s.n),ce.axis="n",ce.at=x.s.at,ce.flip=!!x.s.f,ce.preset=x.s.p??-1):x.s===null&&(ce.axis="off"),x.ph!==void 0&&!!x.ph!==ce.photo&&Ue(!!x.ph),E(),st()}}let to={THREE:Lh,renderer:t,scene:s,canvas:n,host:i,get camera(){return a},get model(){return qe},get items(){return Se},state:ce,cam:we,clip:f,cutLines:ot,get cutRange(){return je},edgeMat:W,load(x,L={}){Mt(x,!!L.keepView)},view:Ne,fit:ft,snap:ze,turn:ct,roll:B,pan:se,zoom:ye,faceCut:Et,section:re,preset:be,place:st,setExplode(x){ce.explode=+x||0,E(),st()},setEdges(x){ce.edges=!!x,E()},setTangent(x){ce.tangent=!!x,E()},setPhoto:Ue,setOrtho(x){ce.ortho=!!x,st()},setCut(x){ce.at=x,ce.preset=-1,E()},flipCut(){ce.flip=!ce.flip,E()},show(x,L=!0){let P=new Set([].concat(x));for(let Y of Se)(P.has(Y.p.n)||P.has(Y.k))&&(Y.on=L);E()},showAll(){for(let x of Se)x.on=!0;E()},setSeeThrough(x,L){for(let P of[].concat(x))Se[P]&&(Se[P].see=!!L);E()},clearSeeThrough(){for(let x of Se)x.see=!1;E()},get zoomBoxArmed(){return mr},emit:H,get hovered(){return pt},get bodies(){return Ft},get joints(){return Ft.filter(x=>x.joint).map(x=>({n:x.joint.n||x.n,body:x.n,q:x.q,lo:x.joint.lo??-180,hi:x.joint.hi??180,home:x.joint.home??0,type:x.joint.type||"turn"}))},setJoint:jn,resetPose(){for(let x of Ft)x.joint&&(x.q=x.joint.home??0);Si(),E(),st(),H("pose",null)},zoomBox(x=!0){mr=!!x,i.classList.toggle("cv-boxing",mr)},only(x){let L=new Set([].concat(x));for(let P of Se)P.on=L.has(P.p.n)||L.has(P.k);E()},refresh:E,shown:en,get under(){return ce.under},setUnder(x){return x&&Se.every(L=>L.on)?!1:(!!x!==ce.under&&(Sn(),ce.under=!!x,E(),H("side",ce.under?"under":"up")),!0)},ghostStep(x){return oi?Wn(oi.x,oi.y,x):!1},clearGhosts:Sn,get ghosts(){return _n.map(x=>x.k)},setResult:Xn,setBend:Zi,valueAt:Qn,limitOf:ii,resultOn:si,select:Qe,hitAt:rt,pointAt:un,pickAt:Jt,toScreen:nn,perPixel:Me,compare:ms,getState:ea,setState:ta,theme:ee,get picked(){return Ze},get selection(){return Re},setSelection:kt,toggle:kn,hover:cn,entity:Ni,marks:mt,facesOf:tl,clearSelection(){kt([])},on(x,L){return(S[x]||(S[x]=[])).push(L),()=>{S[x]=S[x].filter(P=>P!==L)}},redraw(){ut=!0},renderNow(){t.render(s,a)},dispose(){I=!0,window.removeEventListener("keydown",Ki),window.removeEventListener("keyup",Ki),window.removeEventListener("blur",Sn),Qi.disconnect(),t.dispose(),n.remove()}};return to}async function Yo(i,e={}){let t=i.THREE,{renderer:n,scene:s}=i,r=e.style||"light",o=n.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=i.host.clientWidth||800,h=i.host.clientHeight||600,u=e.scale||2,d=Math.round((e.width||c)*u),f=Math.round((e.height||h)*u),m=Math.min(1,a/d,a/f,Math.sqrt(4e7/(d*f)));if(m<1){if(e.ortho)throw new Error(`${d} x ${f} px is more than this browser renders (${a} px a side)`);d=Math.floor(d*m),f=Math.floor(f*m),u*=m}let l=e.ink??Math.max(1,.9*u),b=Math.cos((e.crease??28)*Math.PI/180),v=e.background??"#ffffff",p=v==="transparent",M=i.camera,R={l:M.left,r:M.right,t:M.top,b:M.bottom,a:M.aspect};if(e.ortho){let se=t.Vector3,ye=e.ortho,de=new se(...ye.center),We=new se(...ye.look).normalize(),_e=new se(...ye.up).normalize(),ct=d/2/ye.pxPerUnit,B=f/2/ye.pxPerUnit,xe=new t.Box3;for(let ze of i.items)ze.holder.visible&&xe.expandByObject(ze.holder);let ne=xe.isEmpty()?1e3:xe.getSize(new se).length()+de.distanceTo(xe.getCenter(new se)),ue=2*ne+10;M=new t.OrthographicCamera(-ct,ct,B,-B,.1,2*ue+2*ne),M.position.copy(de).addScaledVector(We,-ue),M.up.copy(_e),M.lookAt(de),M.updateProjectionMatrix(),M.updateMatrixWorld();let Ne=s.children.find(ze=>ze.isDirectionalLight);Ne&&(Ne.position.copy(M.position).addScaledVector(new se().setFromMatrixColumn(M.matrixWorld,0),-.4*ue).addScaledVector(new se().setFromMatrixColumn(M.matrixWorld,1),.6*ue),Ne.target.position.copy(de),Ne.target.updateMatrixWorld())}else{if(M.isOrthographicCamera){let se=(M.top-M.bottom)/2;M.left=-se*d/f,M.right=se*d/f}else M.aspect=d/f;M.updateProjectionMatrix()}let w=i.items,O=[],k=se=>{se&&se.visible&&(se.visible=!1,O.push(se))};for(let se of w)k(se.line),k(se.soft);for(let se of i.marks||[])k(se);k(i.cutLines);let F=s.background,U=n.toneMapping,A=n.outputColorSpace,_=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0}),N=(se,ye,de)=>{let We=w.map(xe=>xe.mesh.material),_e=w.map(xe=>xe.cap.material),ct=w.map(xe=>xe.mesh.visible);w.forEach((xe,ne)=>{let ue=se(xe,ne);ue?xe.mesh.material=ue:xe.mesh.visible=!1,xe.cap.material=ye(xe,ne)}),s.background=new t.Color(de),n.toneMapping=t.NoToneMapping,n.setRenderTarget(_),n.clear(),n.render(s,M);let B=new Uint8Array(d*f*4);return n.readRenderTargetPixels(_,0,0,d,f,B),n.setRenderTarget(null),w.forEach((xe,ne)=>{xe.mesh.material=We[ne],xe.cap.material=_e[ne],xe.mesh.visible=ct[ne]}),B},G={clippingPlanes:[i.clip],side:t.DoubleSide},W=(se,ye)=>{let de=se.capMat.clone();return de.color=new t.Color(ye),de.transparent=!1,de.opacity=1,de.toneMapped=!1,de},$=[],te=se=>($.push(se),se),K={},Z=performance.now(),Te=se=>{let ye=performance.now();K[se]=Math.round(ye-Z),Z=ye},Ae=N((se,ye)=>se.p.a<1?null:te(new t.MeshBasicMaterial({color:ye+1,toneMapped:!1,...G})),(se,ye)=>te(W(se,8388608|ye+1)),0),He=i.clip.normal.clone().transformDirection(M.matrixWorldInverse),tt=new t.Color(He.x*.5+.5,He.y*.5+.5,He.z*.5+.5),ot=N(se=>se.p.a<1?null:te(new t.MeshNormalMaterial(G)),se=>te(W(se,tt)),0);_.dispose();let ae=null;try{let se=new t.WebGLRenderTarget(d,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),ye=B=>{let xe=B.capMat,ne=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ue of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])ne[ue]=xe[ue];return te(ne)},de=w.map(B=>B.mesh.material),We=w.map(B=>B.cap.material),_e=w.map(B=>B.mesh.visible);w.forEach(B=>{B.p.a<1||B.see?B.mesh.visible=!1:B.mesh.material=te(new t.MeshDepthMaterial(G)),B.cap.material=ye(B)}),s.background=new t.Color(0),n.setRenderTarget(se),n.clear(),n.render(s,M);let ct=new Float32Array(d*f*4);n.readRenderTargetPixels(se,0,0,d,f,ct),n.setRenderTarget(null),w.forEach((B,xe)=>{B.mesh.material=de[xe],B.cap.material=We[xe],B.mesh.visible=_e[xe]}),se.dispose(),ae=ct}catch{ae=null}Te("id, normal and depth passes");let ve=document.createElement("canvas");ve.width=d,ve.height=f;let Oe=ve.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":v),n.toneMapping=U,r==="lines")Oe.fillStyle=p?"#ffffff":v,Oe.fillRect(0,0,d,f);else{let se=w.map(_e=>_e.mesh.material),ye=w.map(_e=>_e.cap.material);r==="light"&&w.forEach(_e=>{let ct=new t.Color(_e.p.c).lerp(new t.Color(1,1,1),.72);_e.mesh.material=te(new t.MeshStandardMaterial({color:ct,roughness:.9,metalness:0,transparent:_e.p.a<1||!!_e.see,opacity:_e.see?.15:_e.p.a,depthWrite:_e.p.a>=1&&!_e.see,...G,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),_e.cap.material=te(W(_e,"#ffffff"))});let de=n.getPixelRatio(),We=n.getSize(new t.Vector2);n.setPixelRatio(1),n.setSize(d,f,!1),n.render(s,M),Oe.drawImage(n.domElement,0,0),n.setPixelRatio(de),n.setSize(We.x,We.y,!1),w.forEach((_e,ct)=>{_e.mesh.material=se[ct],_e.cap.material=ye[ct]})}for(let se of $)se.dispose();s.background=F,n.toneMapping=U,n.outputColorSpace=A;for(let se of O)se.visible=!0;e.ortho?i.place():(Object.assign(M,{left:R.l,right:R.r,top:R.t,bottom:R.b}),R.a&&(M.aspect=R.a),M.updateProjectionMatrix()),i.redraw(),Te("shading");let Le=Oe.getImageData(0,0,d,f),at=Le.data,Ke=d*f,$e=new Int32Array(Ke),ce=new Float32Array(Ke),we=new Float32Array(Ke),vt=new Float32Array(Ke);for(let se=0;se<f;se++)for(let ye=0;ye<d;ye++){let de=((f-1-se)*d+ye)*4,We=se*d+ye;$e[We]=Ae[de]<<16|Ae[de+1]<<8|Ae[de+2],ce[We]=ot[de]/127.5-1,we[We]=ot[de+1]/127.5-1,vt[We]=ot[de+2]/127.5-1}sx($e,d,f);let z=new Uint8Array(Ke),Ft=(se,ye)=>$e[se]!==$e[ye]||$e[se]&&ce[se]*ce[ye]+we[se]*we[ye]+vt[se]*vt[ye]<b,qe=null,Se=0;if(ae){qe=new Float32Array(Ke);let se=M.near,ye=M.far,de=M.isOrthographicCamera;for(let We=0;We<f;We++)for(let _e=0;_e<d;_e++){let ct=1-ae[((f-1-We)*d+_e)*4];qe[We*d+_e]=de?se+ct*(ye-se):se*ye/(ye-ct*(ye-se))}Se=(e.stepPx??1)*(de?(M.top-M.bottom)/f:2*Math.tan(M.fov*Math.PI/360)/f)}let Ze=(se,ye,de,We)=>{if(!qe||!$e[se]||!$e[ye]||!$e[de]||!$e[We])return;let _e=M.isOrthographicCamera?Se:Se*qe[ye],ct=qe[ye]-qe[se],B=qe[de]-qe[ye],xe=qe[We]-qe[de];Math.abs(B)>_e&&Math.abs(B-ct)>_e&&Math.abs(B-xe)>_e&&(z[B>0?ye:de]=1)};for(let se=0;se<f;se++)for(let ye=0;ye<d;ye++){let de=se*d+ye;ye+1<d&&Ft(de,de+1)&&(z[de]=1),se+1<f&&Ft(de,de+d)&&(z[de]=1),ye>0&&ye+2<d&&Ze(de-1,de,de+1,de+2),se>0&&se+2<f&&Ze(de-d,de,de+d,de+2*d)}let ut=ox(z,d,f,l),je=e.hatch??r!=="shaded",I=Math.max(5,7*u),S=Math.max(.6,.45*u),H=rx(e.inkColor||"#1a1a1a"),pe=r==="shaded"?.6:1;for(let se=0;se<Ke;se++){let ye=se*4,de=ut[se]/255*pe,We=$e[se];if(je&&We&8388608){let _e=We&65535,ct=se%d,B=se/d|0,xe=(_e%2?ct+B:ct-B+1e6)+_e*2.3*u,ne=Math.abs((xe%I+I)%I-I/2);de=Math.max(de,Math.min(1,Math.max(0,S-(I/2-ne)+.5))*.55)}if(de>0)for(let _e=0;_e<3;_e++)at[ye+_e]=at[ye+_e]*(1-de)+H[_e]*de;p&&(at[ye+3]=We||ut[se]?255:0)}Oe.putImageData(Le,0,0),Te("ink");let ee=M.isOrthographicCamera,le=ee?f/(M.top-M.bottom):null;M.updateMatrixWorld();let Ye=se=>new t.Vector3().setFromMatrixColumn(M.matrixWorld,se).normalize(),Ie=Ye(2).negate(),Ue=M.position.clone(),st=e.ortho?new t.Vector3(...e.ortho.center):i.cam?.target||Ue;Ue.addScaledVector(Ie,st.clone().sub(Ue).dot(Ie));let Me={right:Ye(0).toArray(),up:Ye(1).toArray(),look:Ie.toArray(),centre:Ue.toArray()};(e.scaleBar??!0)&&ee&&ax(Oe,d,f,le,u,i.model?.units||"mm"),e.label&&(Oe.font=`${Math.round(12*u)}px system-ui, sans-serif`,Oe.fillStyle="#333",Oe.fillText(e.label,14*u,22*u));let Xe=await new Promise(se=>ve.toBlob(se,"image/png"));return Te("png"),{blob:Xe,width:d,height:f,pxPerUnit:le,frame:Me,canvas:ve,ids:e.ids?$e:void 0,timing:K}}function sx(i,e,t){for(let n=0;n<2;n++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=i[a],h=i[a-1],u=i[a+1],d=i[a-e],f=i[a+e];if(!((h===c)+(u===c)+(d===c)+(f===c)>1)){for(let m of[h,u,d,f])if(m!==c&&(h===m)+(u===m)+(d===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)i[s[r]]=s[r+1]}}function rx(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function ox(i,e,t,n){let s=Math.max(0,Math.ceil(n/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<i.length;a++)r[a]=i[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let h=-1e9,u=c*e;for(let d=0;d<e;d++)i[u+d]?h=d:d-h<=s&&(a[u+d]=1);h=1e9;for(let d=e-1;d>=0;d--)i[u+d]?(h=d,a[u+d]=1):h-d<=s&&(a[u+d]=1)}for(let c=0;c<e;c++){let h=-1e9;for(let u=0;u<t;u++){let d=u*e+c;a[d]&&(h=u),u-h<=s&&(r[d]=255)}h=1e9;for(let u=t-1;u>=0;u--){let d=u*e+c;a[d]&&(h=u),h-u<=s&&(r[d]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let h=a*e+c;if(r[h]){o[h]=255;continue}let u=r[h-1]+r[h+1]+r[h-e]+r[h+e]+(r[h-e-1]+r[h-e+1]+r[h+e-1]+r[h+e+1])/2;o[h]=Math.min(255,u/4)}return o}function ax(i,e,t,n,s,r){let o=e*.18/n,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,h=c*n,u=16*s,d=t-16*s,f=Math.max(1,1.5*s);i.fillStyle="#1a1a1a",i.fillRect(u,d-f,h,f);for(let m of[0,.5,1])i.fillRect(u+m*h-(m===1?f:0),d-(m===.5?4:7)*s,f,(m===.5?4:7)*s);i.font=`${Math.round(11*s)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(`${+c.toPrecision(3)} ${r}`,u,d-9*s)}var $o=new TextDecoder;async function cx(i){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function nl(i,e){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i))return i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength);if(typeof Blob<"u"&&i instanceof Blob)return i.arrayBuffer();let t=await fetch(i,{cache:"no-cache"});if(!t.ok)throw new Error(`${i}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let n=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:h,value:u}=await r.read();if(h)break;s.push(u),o+=u.length,e(o,n)}let a=new Uint8Array(o),c=0;for(let h of s)a.set(h,c),c+=h.length;return a.buffer}async function il(i,e=""){let t=new Uint8Array(i);t[0]===31&&t[1]===139&&(i=await cx(i),t=new Uint8Array(i));let n=$o.decode(t.subarray(0,5));if(n.startsWith("CVZ1"))return{kind:"model",model:lx(i)};if(af(i)||/^solid/i.test(n)&&/\.stl$/i.test(e))return{kind:"model",model:of(i,e)};let s=$o.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse($o.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:hx(r)}}if(/^solid/i.test(n))return{kind:"model",model:of(i,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function lx(i){let e=new DataView(i),t=e.getUint32(4,!0),n=JSON.parse($o.decode(new Uint8Array(i,8,t))),s=8+t+(4-t%4)%4,r=(c,h)=>c?new h(i,s+c[0],c[1]/h.BYTES_PER_ELEMENT):null,o=(c,h)=>{let u=new Float32Array(c.length),d=[0,1,2].map(f=>(h[f+3]-h[f])/65535);for(let f=0;f<c.length;f+=3)for(let m=0;m<3;m++)u[f+m]=h[m]+c[f+m]*d[m];return u},a=n.meshes.map(c=>{let h=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:h instanceof Uint32Array?h.slice():Uint32Array.from(h),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?rf(c.f):null,edgeInfo:c.g?rf(c.g):null}});return(n.results||[]).forEach((c,h)=>{var u,d;for(let[f,[m,l,b,v]]of Object.entries(c.f||{}))((u=a[f]).res||(u.res=[]))[h]=Float32Array.from(r([m,l],Uint16Array),p=>b+p/65535*(v-b));for(let[f,[m,l,b]]of Object.entries(c.d||{}))((d=a[f]).mov||(d.mov=[]))[h]=Float32Array.from(r([m,l],Int16Array),v=>v/32767*b)}),Oh(n,a)}function rf(i){let e=0;return i.map(([t,n,s,...r])=>{let o={t0:e,n:t,type:n,size:s,v:r};return e+=t,o})}function hx(i){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=i.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),n=i.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return Oh({...i,parts:n},t)}function Oh(i,e){return{title:i.title||"",units:i.units||"mm",note:i.note||"",time:i.time||"",v:i.v,views:i.views||[],meta:i.meta||{},out:i.out,bodies:i.bodies||[],results:(i.results||[]).map(({f:t,d:n,...s})=>({...s,bends:!!n})),meshes:e,parts:i.parts.map((t,n)=>({n:t.n||`part ${n+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??n,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function af(i){return i.byteLength<84?!1:84+new DataView(i).getUint32(80,!0)*50===i.byteLength}function of(i,e){let t;if(af(i)){let a=new DataView(i),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let h=0;h<c;h++)for(let u=0;u<9;u++)t[h*9+u]=a.getFloat32(84+h*50+12+u*4,!0)}else{let a=[...$o.decode(i).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let n=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],h=n.get(c);h===void 0&&(h=s.length/3,n.set(c,h),s.push(t[a],t[a+1],t[a+2])),r[a/3]=h}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return Oh({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var dx="rgba(255,255,255,0.82)";function Bh(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)e=Math.min(e,r),t=Math.min(t,o),n=Math.max(n,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(n)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function cf(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}function lf(i,e,t=0,n=0){i.beginPath(),e.forEach(([s,r],o)=>o?i.lineTo(s-t,r-n):i.moveTo(s-t,r-n)),i.closePath()}function zh(i,e,t){let[n,s,r,o]=Bh(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");lf(c,e,n,s),c.clip();for(let h of i)c.drawImage(h,-n,-s);if(t){let h=c.getImageData(0,0,a.width,a.height),u=h.data;for(let d=0;d<u.length;d+=4)u[d]>244&&u[d+1]>244&&u[d+2]>244&&(u[d+3]=0);c.putImageData(h,0,0)}return{c:a,bx:n,by:s}}function sl(i,e,t){let{c:n,bx:s,by:r}=zh([i.canvas],e.poly,t);i.save(),lf(i,e.poly),t?(i.fillStyle=dx,i.fill()):(i.globalCompositeOperation="destination-out",i.fill()),i.restore(),i.drawImage(n,s+e.dx,r+e.dy)}async function df(i){if(i){let e=ux(i);if(await e.ping())return e}return Vh()}function ux(i){i=i.replace(/\/$/,"");let e=async s=>{let r=await fetch(i+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(i+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},n=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:i,where:"the sketches folder on this computer",async ping(){try{return(await fetch(i+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await n(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var fx="cadview-sketches",hf=null;function px(){return hf||(hf=new Promise((i,e)=>{let t=indexedDB.open(fx,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)})),hf}async function $i(i,e,t){let n=await px();return new Promise((s,r)=>{let o=n.transaction(i,e),a;Promise.resolve(t(...[].concat(i).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Kr=i=>new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)});function Vh(){let i=(t,n,s)=>`${t.view}/${n}.${s}`,e=async t=>{let n=await $i("files","readonly",s=>Kr(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(n.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,n){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await $i(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(n,s+"/picture")}),{set:"browser",view:s}},async sheet(t,n){let s=await $i("pics","readonly",o=>Kr(o.get(n)));if(!s)throw new Error("no picture "+n+" in this browser");let r=s.req;return{set:"browser",view:n,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(n),views:[]}},async underlay(t){return $i("files","readonly",n=>Kr(n.get(t.view+"/picture")))},async file(t,n,s){let r=await $i("files","readonly",o=>Kr(o.get(i(t,n,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,n,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await $i(["files","pics"],"readwrite",(c,h)=>{if(c.put(a,i(t,n,s)),s==="png"){let u=h.get(t.view);u.onsuccess=()=>{let d=u.result;d&&(d.ink||(d.ink={}),d.ink[n]=/ink=1/.test(o),d.edited||(d.edited={}),d.edited[n]=/edited=1/.test(o),d.t=Date.now(),h.put(d))}}})},async del(t,n){await $i("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(i(t,n,r))})},async gallery(){let t=await $i("pics","readonly",s=>Kr(s.getAll())),n=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;n.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>mx(this,s.id,r)})}return n},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let n=await $i("pics","readonly",r=>Kr(r.getAll())),s=0;for(let r of n){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),h=await t.importShot({...r.req,taken:r.taken},c),u=await t.sheet(h.set,h.view);for(let d of o){let f=await this.file(a,d,"under");f&&await t.save(u,d,"under",f),await t.save(u,d,"png",await this.file(a,d,"png"),`?ink=1&edited=${r.edited?.[d]?1:0}`);let m=await this.file(a,d,"json");m&&await t.save(u,d,"json",m)}s++}await $i(["pics","files"],"readwrite",(c,h)=>{c.delete(r.id),h.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function mx(i,e,t){let n={view:e},[s,r,o]=await Promise.all([i.underlay(n),i.file(n,t,"under"),i.file(n,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),h=c.getContext("2d");return h.drawImage(a,0,0),o&&h.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var rl={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},uf=[.3,.6,1.2],ff=5,pf=.45,gx=1200,vx="http://www.w3.org/2000/svg",xx={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},mf={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},St=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s==="html"?n.innerHTML=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(Boolean)),n},Dn=(i,e,t={})=>St("button",{type:"button","data-tip":e,"aria-label":i?null:e.split(/[.:(]/)[0],text:i,...t}),Fs=(i,e,t={})=>Dn("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${mf[i]}</svg>`,...t}),yx=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Error("picture did not load")),n.src=i}),Hh=(i,e)=>[(i[0]+e[0])/2,(i[1]+e[1])/2,(i[2]+e[2])/2],ol=i=>new Promise(e=>i.toBlob(e,"image/png"));function gf(i,e){let t=e.say||(()=>{}),n=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,h=null,u=!1,d=!1,f=!1,m=[],l=y=>{let C=URL.createObjectURL(y);return m.push(C),C},b=async y=>y?yx(l(y)):null,v=Object.keys(rl).map(y=>Dn("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[y],{class:"cv-sk-ink","data-ink":y,onclick:()=>Gn(y)})),p=[0,1,2].map(y=>Dn("",["Fine (1)","Medium (2)","Bold (3)"][y],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][y]}px"></i>`,onclick:()=>{s.size=y,an()}})),M={erase:Fs("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,Wn(!1)}}),lasso:Dn("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${mf.lasso}</svg><span>Lasso</span>`,onclick:()=>Wn(!s.select)}),undo:Fs("undo","Undo (Cmd+Z)",{onclick:()=>H()}),redo:Fs("redo","Redo (Shift+Cmd+Z)",{onclick:()=>pe()}),zout:Fs("zout","Zoom out (\u2212)",{onclick:()=>ce(1/1.5)}),zpct:St("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:Fs("zin","Zoom in (+)",{onclick:()=>ce(1.5)}),fit:Fs("fit","Fit (0, or a middle click)",{onclick:()=>{Ke(),Oe=!1}}),fade:Fs("fade","Fade the picture under the ink (F)",{onclick:()=>{_.classList.toggle("cv-sk-faded"),M.fade.setAttribute("aria-pressed",String(_.classList.contains("cv-sk-faded")))}}),prev:Dn("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Ne(-1)}),which:St("span",{class:"cv-sk-which"}),next:Dn("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Ne(1)}),add:Dn("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>ze()}),del:Fs("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>ft()}),list:Dn("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>Mt()}),copy:Dn("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>sn()}),down:Dn("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>Si()}),send:Dn("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>en(Z,M.send)}),help:Dn("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>en(Te,M.help)}),done:Dn("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Qn()})},R=St("span",{class:"cv-sk-status",role:"status"}),w=St("span",{class:"cv-sk-where"}),O=St("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),k=St("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Et(r.set,k.value)}),F=(...y)=>St("div",{class:"cv-sk-grp"},...y),U=St("div",{class:"cv-sk-bar"},F(...v),F(M.erase,M.lasso),F(...p),F(M.undo,M.redo),F(M.zout,M.zpct,M.zin,M.fit,M.fade),F(k,M.prev,M.which,M.next,M.add,M.del),St("div",{class:"cv-sk-gap"}),w,O,M.list,M.copy,M.down,M.send,M.help,R,M.done),A=St("img",{alt:"",draggable:"false"}),_=St("div",{class:"cv-sk-stage"},A),N=St("div",{class:"cv-sk-cursor"}),G=St("div",{class:"cv-sk-board"},_,N),W=St("div",{class:"cv-sk-hint"}),$=St("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),te=St("select",{"aria-label":"Who gets it"}),K=St("span",{class:"cv-sk-msg"}),he=Dn("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>jn()}),Z=St("div",{class:"cv-sk-panel",hidden:!0},St("b",{text:"Send to agent"}),St("label",{},St("span",{text:"To"}),te),$,St("div",{class:"cv-sk-row"},K,Dn("Cancel","Close this",{onclick:()=>en(Z,M.send,!1)}),he)),Te=St("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Ae=St("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),He=[...i.classList].filter(y=>y==="cv-dark"||y==="cv-light").join(" "),tt=St("div",{class:`cv cv-sk ${He}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,G,W,Z,Te,Ae),ot=()=>{let y=document.fullscreenElement||document.body;tt.parentNode!==y&&y.append(tt)};ot(),e.tips?.(tt),document.addEventListener("fullscreenchange",ot);function ae(){let y=U.getBoundingClientRect(),C=y.width&&document.elementFromPoint(y.left+Math.min(40,y.width/2),y.top+y.height/2);return C&&!tt.contains(C)&&(console.error("cadview sketch: toolbar covered by",C),tt.parentNode.append(tt),tt.style.zIndex="2147483647"),!C||tt.contains(C)}let ve=()=>G.getBoundingClientRect(),Oe=!1;function Le(){_.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),M.zpct.textContent=Math.round(a.s*100)+"%",ni()}let at=()=>{let y=ve();return Math.min((y.width-24)/r.width_px,(y.height-40)/r.height_px)};function Ke(){if(!r)return;let y=ve(),C=at();a={s:C,x:(y.width-r.width_px*C)/2,y:(y.height-28-r.height_px*C)/2},Le()}function $e(y,C,V){Oe=!0;let re=Math.min(4,Math.max(at()*.5,a.s*V)),be=re/a.s;a={s:re,x:y-(y-a.x)*be,y:C-(C-a.y)*be},Le()}let ce=y=>{let C=ve();$e(C.width/2,C.height/2,y)},we=y=>{let C=ve();return[y.clientX-C.left,y.clientY-C.top]},vt=y=>{let[C,V]=we(y);return[(C-a.x)/a.s,(V-a.y)/a.s]};function z(y,C){y.globalCompositeOperation=C.erase?"destination-out":"source-over",y.strokeStyle=y.fillStyle=rl[C.ink]||rl.black,y.lineCap=y.lineJoin="round"}function Ft(y,C,V){let re=V===1?C[0]:Hh(C[V-2],C[V-1]),be=C[V-1],Pe=Hh(C[V-1],C[V]);y.lineWidth=Math.max(.5,be[2]),y.beginPath(),y.moveTo(re[0],re[1]),y.quadraticCurveTo(be[0],be[1],Pe[0],Pe[1]),y.stroke()}function qe(y,C){let V=C.length;if(V===1){y.beginPath(),y.arc(C[0][0],C[0][1],Math.max(.5,C[0][2]/2),0,7),y.fill();return}let re=Hh(C[V-2],C[V-1]),be=C[V-1];y.lineWidth=Math.max(.5,be[2]),y.beginPath(),y.moveTo(re[0],re[1]),y.lineTo(be[0],be[1]),y.stroke()}let Se=(y,C,V)=>{y.save(),z(y,C),V(),y.restore()};function Ze(y,C){if(C.move)return sl(y,C,!1);Se(y,C,()=>{for(let V=1;V<C.pts.length;V++)Ft(y,C.pts,V);qe(y,C.pts)})}function ut(y){let C=y.ctx;C.clearRect(0,0,y.canvas.width,y.canvas.height),y.base&&C.drawImage(y.base,0,0),y.strokes.forEach(V=>Ze(C,V)),(y.uc||y.uEdited||y.strokes.some(V=>V.move))&&Me(y)}function je(y){let C=uf[s.size]*(r.px_per_mm||4)*(h&&h.erase?ff:1);return y.pointerType!=="pen"?C*.7:C*(.2+.8*Math.pow(y.pressure||0,.8))}function I(y){let[C,V]=vt(y),re=je(y),be=h.pts,Pe=h.sm;h.raw=[C,V,Pe?Pe[2]:re],Pe?(Pe[0]+=(C-Pe[0])*pf,Pe[1]+=(V-Pe[1])*pf,Pe[2]+=(re-Pe[2])*.5):h.sm=[C,V,re];let rt=h.sm.map(Re=>Math.round(Re*10)/10),Qe=be[be.length-1];Qe&&Math.hypot(rt[0]-Qe[0],rt[1]-Qe[1])<.6||(be.push(rt),be.length>1&&Se(o.ctx,h,()=>Ft(o.ctx,be,be.length-1)))}function S(){if(!h)return;let y={ink:h.ink,erase:h.erase,pts:h.pts},C=h.raw;if(h=null,!y.pts.length)return;let V=y.pts[y.pts.length-1];C&&Math.hypot(C[0]-V[0],C[1]-V[1])>=.6&&(y.pts.push(C.map(re=>Math.round(re*10)/10)),Se(o.ctx,y,()=>Ft(o.ctx,y.pts,y.pts.length-1))),Se(o.ctx,y,()=>qe(o.ctx,y.pts)),o.strokes.push(y),o.redo=[],de()}function H(){if(!o?.strokes.length)return;Ue();let y=o.strokes.pop();o.uDirty||(o.uDirty=!!y.move),o.redo.push(y),ut(o),de()}function pe(){if(!o?.redo.length)return;Ue();let y=o.redo.pop();o.uDirty||(o.uDirty=!!y.move),o.strokes.push(y),ut(o),de()}let ee={poly:null,lasso:null,grab:null,float:null},le=document.createElementNS(vx,"svg");le.setAttribute("class","cv-sk-sel"),le.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let Ye=y=>y?y.map(C=>C.join(",")).join(" "):"";function Ie(){let[y,C,V]=le.children;C.setAttribute("points",Ye(ee.poly)),V.setAttribute("points",Ye(ee.lasso)),y.setAttribute("points",Ye(ee.grab?.poly)),_n()}function Ue(){ee.poly=ee.lasso=ee.grab=null,ee.float?.remove(),ee.float=null,Ie()}async function st(y){return y.uc||(y.uc=St("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),y.uBase||(y.uBase=A)),y.uc}async function Me(y){let C=y.strokes.filter(be=>be.move);if(!C.length&&!y.uEdited){y.uc&&(y.uc.remove(),y.uc=null),y===o&&B();return}let V=await st(y),re=V.getContext("2d");re.globalCompositeOperation="source-over",re.clearRect(0,0,V.width,V.height),re.drawImage(y.uBase,0,0),C.forEach(be=>sl(re,be,!0)),y===o&&B()}function Xe(y){let[C,V]=vt(y);if(ee.poly&&cf(ee.poly,C,V)){let re=zh([o.uc||A,o.canvas],ee.poly,!0);ee.float=re.c,ee.float.className="cv-sk-float",Object.assign(ee.float.style,{left:re.bx+"px",top:re.by+"px"}),ee.grab={x:C,y:V,poly:ee.poly,bx:re.bx,by:re.by,dx:0,dy:0},B(),Ie();return}ee.poly=null,ee.lasso=[[Math.round(C),Math.round(V)]],Ie()}function se(y){let[C,V]=vt(y);if(ee.grab){let re=ee.grab;re.dx=Math.round(C-re.x),re.dy=Math.round(V-re.y),Object.assign(ee.float.style,{left:re.bx+re.dx+"px",top:re.by+re.dy+"px"})}else if(ee.lasso){let re=ee.lasso[ee.lasso.length-1];Math.hypot(C-re[0],V-re[1])>2/a.s&&ee.lasso.push([Math.round(C),Math.round(V)]),Ie()}}async function ye(){if(ee.grab){let y=ee.grab;if(ee.grab=null,ee.float?.remove(),ee.float=null,y.dx||y.dy){let C={move:!0,poly:y.poly,dx:y.dx,dy:y.dy};o.strokes.push(C),o.redo=[],o.uDirty=!0,sl(o.ctx,C,!1),await Me(o),ee.poly=y.poly.map(([V,re])=>[V+y.dx,re+y.dy]),de()}Ie()}else if(ee.lasso){let y=ee.lasso;ee.lasso=null;let[,,C,V]=Bh(y);ee.poly=y.length>3&&C*a.s>8&&V*a.s>8?y:null,Ie()}}function de(){o&&(o.dirty=!0,_e("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>We(o),gx),an())}async function We(y){if(clearTimeout(y.timer),!(!y.dirty||y.deleted)){y.dirty=!1,_e("saving");try{y.uDirty&&y.uc&&await n.save(r,y.n,"under",await ol(y.uc)),y.uDirty=!1;let C=y.history.length+y.strokes.length>0||y.base?1:0;await n.save(r,y.n,"png",await ol(y.canvas),`?ink=${C}&edited=${y.uc?1:0}`),await n.save(r,y.n,"json",new Blob([JSON.stringify({strokes:y.history.concat(y.strokes),resumed_from_png:!!y.base})],{type:"application/json"})),r.sheets.includes(y.n)||r.sheets.push(y.n),e.onSaved?.({set:r.set,view:r.view,n:y.n}),_e(y.dirty?"unsaved":n.kind==="browser"?"saved in this browser":"saved"),ue()}catch(C){y.dirty=!0,_e("not saved, retrying: "+C.message,!0),clearTimeout(y.timer),y.timer=setTimeout(()=>We(y),4e3)}}}function _e(y,C){R.textContent=y,R.classList.toggle("cv-sk-err",!!C)}async function ct(y){let C=St("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),V={n:y,canvas:C,ctx:C.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(y)){try{V.base=await b(await n.file(r,y,"png"))}catch{}try{V.history=JSON.parse(await(await n.file(r,y,"json"))?.text()||"{}").strokes||[]}catch{}if(V.history.some(re=>re.move)){V.uEdited=!0;try{V.uBase=await b(await n.file(r,y,"under"))||void 0}catch{}}}return ut(V),V}function B(){for(let y of[..._.children])y!==A&&y.remove();A.style.visibility=o.uc?"hidden":"visible",o.uc&&_.append(o.uc),le.setAttribute("width",r.width_px),le.setAttribute("height",r.height_px),le.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),_.append(o.canvas,le),ee.float&&_.append(ee.float)}function xe(y){o=y,Ue(),B(),y.T?(a={...y.T},Le()):Ke(),ue(),an()}let ne=()=>[...new Set([...r.sheets,o.n])].sort((y,C)=>y-C);function ue(){if(!o)return;let y=ne(),C=y.indexOf(o.n);M.which.textContent=`sheet ${C+1}/${y.length}`,M.prev.disabled=C<=0,M.next.disabled=C>=y.length-1}async function Ne(y){let C=ne(),V=C[C.indexOf(o.n)+y];if(V===void 0)return;await We(o);let re=o.T,be=await ct(V);be.T=re,xe(be)}async function ze(){o.dirty=!0,await We(o);let y=await ct(Math.max(0,...r.sheets,o.n)+1);y.T=o.T,xe(y),y.dirty=!0,await We(y)}async function ft(){let y=o;if(!confirm(`Delete sheet ${ne().indexOf(y.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(y.timer),y.dirty=!1,y.deleted=!0,Ue();try{await n.del(r,y.n)}catch(re){_e("not deleted: "+re.message,!0);return}r.sheets=r.sheets.filter(re=>re!==y.n);let C=r.sheets.filter(re=>re<y.n).pop()??r.sheets[0]??1,V=await ct(C);V.T=y.T,xe(V),_e("deleted (kept in deleted/)")}async function Et(y,C,V,re){o?.dirty&&await We(o),_e("loading"),r=await n.sheet(y,C),A.src=l(V||await n.underlay(r)),await A.decode().catch(()=>{}),A.width=r.width_px,A.height=r.height_px,_.style.width=r.width_px+"px",_.style.height=r.height_px+"px",k.hidden=!(r.views?.length>1),k.textContent="";for(let be of r.views||[])k.append(St("option",{value:be,text:be,selected:be===r.view}));w.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),w.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${n.where}`,O.hidden=n.kind!=="browser",o=null,Oe=!1,xe(await ct(re??Math.max(1,...r.sheets))),_e(n.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(ae)}let qt=!1;async function Mt(y=Ae.hidden){if(Ae.hidden=!y,M.list.setAttribute("aria-expanded",String(y)),M.list.setAttribute("aria-pressed",String(y)),!!y){Ae.textContent="Loading\u2026";try{let C=await n.gallery(),V=(e.model||"").toLowerCase(),re=Qe=>!V||[Qe.model,Qe.version_name].some(Re=>Re&&Re.toLowerCase()===V),be=qt?C:C.filter(re);Ae.textContent="";let Pe=St("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([Qe,Re])=>Dn(Qe,Re?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(qt===Re),onclick:()=>{qt=Re,Mt(!0)}})));Ae.append(St("div",{class:"cv-sk-lhead"},St("b",{text:"Sketches"}),V?Pe:null,St("span",{class:"cv-sk-lnote",text:`${be.length} kept${n.kind==="browser"?" in this browser":""}`}),Dn("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>Mt(!1)}))),be.length||Ae.append(St("p",{text:qt||!V?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let rt=new Map;for(let Qe of be){let Re=(qt?(Qe.model||Qe.set)+" \xB7 ":"")+(Qe.version?"v"+Qe.version+(Qe.version_name?" \xB7 "+Qe.version_name:""):Qe.version_name||"no version");rt.has(Re)||rt.set(Re,[]),rt.get(Re).push(Qe)}for(let[Qe,Re]of rt){let pt=St("div",{class:"cv-sk-cards"});Ae.append(St("h4",{text:Qe}),pt);for(let mt of Re.slice(0,60)){let Ot=St("img",{alt:""}),Lt=new Date(mt.t*1e3);pt.append(St("button",{type:"button",class:"cv-sk-card","data-tip":`${mt.view}, sheet ${mt.n} \xB7 ${Lt.toLocaleString()}${mt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&mt.set===r.set&&mt.view===r.view&&mt.n===o?.n),onclick:async()=>{Mt(!1),await Et(mt.set,mt.view,null,mt.n)}},Ot,St("span",{text:Lt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Lt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(mt.n>1?` \xB7 sheet ${mt.n}`:"")}))),mt.img().then(_t=>{Ot.src=l(_t)}).catch(()=>{})}}}catch(C){Ae.textContent="Could not list the sketches: "+C.message}}}function Zt(){let y=St("canvas",{width:r.width_px,height:r.height_px}),C=y.getContext("2d");return C.drawImage(o.uc||A,0,0),C.drawImage(o.canvas,0,0),y}async function sn(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":ol(Zt())})]),_e("copied: paste it anywhere")}catch(y){_e("not copied ("+y.message+"): use Download",!0)}}async function Si(){let y=St("a",{href:l(await ol(Zt())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(y),y.click(),y.remove()}async function Ei(){let y=await n.agents().catch(()=>[]);te.textContent="";for(let V of y)te.append(St("option",{value:V.id,text:V.name}));let C=localStorage.getItem("cadview.agent");C&&y.some(V=>V.id===C)&&(te.value=C),he.disabled=!y.length,y.length||(K.textContent=n.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function jn(){let y=te.value;localStorage.setItem("cadview.agent",y),he.disabled=!0,K.textContent="Saving the sheet\u2026";try{o.dirty=!0,await We(o),await new Promise(V=>setTimeout(V,1800));let C=await n.send({agent:y,set:r.set,view:r.view,n:o.n,note:$.value});$.value="",K.textContent=`Sent to ${C.to}.`,_e(`sent to ${C.to}`),setTimeout(()=>en(Z,M.send,!1),1500)}catch(C){K.textContent="Not sent: "+C.message}he.disabled=!1}function en(y,C,V=y.hidden){for(let[re,be]of[[Z,M.send],[Te,M.help]])re.hidden=re!==y||!V,be.setAttribute("aria-expanded",String(!re.hidden));V&&y===Z&&(K.textContent="",Ei(),$.focus())}function _n(){let y=s.select?ee.grab?"lasso3":ee.lasso?"looping":ee.poly?"lasso2":"lasso1":"draw";W.textContent=xx[y],W.classList.toggle("cv-sk-hl",y!=="draw")}function an(){v.forEach(y=>y.setAttribute("aria-pressed",String(!s.erase&&!s.select&&y.dataset.ink===s.ink))),p.forEach((y,C)=>y.setAttribute("aria-pressed",String(C===s.size))),M.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),M.lasso.setAttribute("aria-pressed",String(s.select)),G.classList.toggle("cv-sk-selecting",s.select),o&&(M.undo.disabled=!o.strokes.length,M.redo.disabled=!o.redo.length),_n(),ni()}function ni(){if(!r)return;let y=Math.max(4,uf[s.size]*(r.px_per_mm||4)*(s.erase?ff:1)*a.s);N.style.width=N.style.height=y+"px",N.style.borderColor=s.erase?"rgba(0,0,0,.6)":rl[s.ink]}let Gn=y=>{s.ink=y,s.erase=s.select=!1,Ue(),an()},Wn=y=>{s.select=y,y||Ue(),an()};G.addEventListener("pointerdown",y=>{if(!(!o||c||h)){y.preventDefault();try{G.setPointerCapture(y.pointerId)}catch{}if(d||y.button===1||y.button===2||y.pointerType==="touch"){let[C,V]=we(y);c={x:C,y:V,tx:a.x,ty:a.y,s:a.s,zoom:y.button===1&&!d,moved:0},G.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&y.button===0?(u=!0,Xe(y)):(y.button===0||y.button===5)&&(h={ink:s.ink,erase:s.erase||y.button===5||(y.buttons&32)!==0,pts:[],sm:null},I(y))}}),G.addEventListener("pointermove",y=>{let[C,V]=we(y);if(N.style.display="block",N.style.left=C+"px",N.style.top=V+"px",c){c.moved=Math.max(c.moved,Math.hypot(C-c.x,V-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},$e(c.x,c.y,Math.exp((c.y-V)/150))):(Oe=!0,a.x=c.tx+C-c.x,a.y=c.ty+V-c.y,Le());return}if(u)return se(y);if(!h)return;let re=y.getCoalescedEvents?y.getCoalescedEvents():[];(re.length?re:[y]).forEach(I)});let Sn=()=>{c&&(c.zoom&&c.moved<4&&(Ke(),Oe=!1),c=null,G.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,ye()),S()};G.addEventListener("pointerup",Sn),G.addEventListener("pointercancel",Sn),G.addEventListener("pointerleave",()=>{h||(N.style.display="none")}),G.addEventListener("contextmenu",y=>y.preventDefault()),G.addEventListener("wheel",y=>{y.preventDefault();let[C,V]=we(y);$e(C,V,Math.exp(-y.deltaY*(y.ctrlKey?.01:.0015)))},{passive:!1});let Ui=new ResizeObserver(()=>{tt.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!Oe&&Ke()});Ui.observe(G),Ui.observe(U);let ii=y=>y.target.closest?.("input, textarea, select, [contenteditable]");function si(y){if(ii(y))return;y.stopPropagation();let C=y.metaKey||y.ctrlKey,V=y.key.toLowerCase();if(V===" "){d=!0,G.classList.add("cv-sk-pan"),y.preventDefault();return}if(C&&V==="z"){y.preventDefault(),y.shiftKey?pe():H();return}if(C&&V==="y"){y.preventDefault(),pe();return}if(C&&V==="s"){y.preventDefault(),o&&(o.dirty=!0,We(o));return}if(C)return;let re={r:()=>Gn("red"),u:()=>Gn("blue"),g:()=>Gn("green"),k:()=>Gn("black"),e:()=>M.erase.click(),b:()=>{s.erase=!1,Wn(!1)},l:()=>Wn(!s.select),1:()=>{s.size=0,an()},2:()=>{s.size=1,an()},3:()=>{s.size=2,an()},0:Ke,"=":()=>ce(1.5),"+":()=>ce(1.5),"-":()=>ce(1/1.5),f:()=>M.fade.click(),"[":()=>Ne(-1),"]":()=>Ne(1),escape:()=>{Ae.hidden?!Z.hidden||!Te.hidden?en(Z,M.send,!1):ee.poly||ee.lasso?Ue():Qn():Mt(!1)}};re[V]&&(y.preventDefault(),re[V]())}let Xn=y=>{!ii(y)&&y.key===" "&&(d=!1,G.classList.remove("cv-sk-pan"))},Zi=y=>{o?.dirty&&y.preventDefault()};window.addEventListener("keydown",si,!0),window.addEventListener("keyup",Xn,!0),window.addEventListener("beforeunload",Zi);async function Qn(){if(!f){if(o?.dirty&&(_e("saving"),await We(o),o.dirty)){_e("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,Ui.disconnect(),window.removeEventListener("keydown",si,!0),window.removeEventListener("keyup",Xn,!0),window.removeEventListener("beforeunload",Zi),document.removeEventListener("fullscreenchange",ot),tt.remove(),setTimeout(()=>m.forEach(y=>URL.revokeObjectURL(y)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}an(),_e("loading");async function E(){n=await df(e.api||""),n.kind==="server"&&X(n);let y=e.set,C=e.view;e.shot&&({set:y,view:C}=await n.importShot(e.shot.req,e.shot.blob)),await Et(y,C,e.shot?.blob)}async function X(y){try{let C=await Vh().syncTo(y);C&&t(`${C} sketch${C>1?"es":""} kept in this browser went to the sketches folder`)}catch(C){console.warn("cadview sketch: browser sketches not moved yet",C)}}let ie=E().catch(y=>{_e("could not open the picture: "+y.message,!0),t?.("Sketch: "+y.message),console.error(y)});return{close:Qn,ready:ie,checkOnTop:ae,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:n?.kind}},toImg:(y,C)=>{let V=ve();return[(y-V.left-a.x)/a.s,(C-V.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,We(o))}}var _x=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],bx=64,Mx=260;function vf(i,e,{onHome:t}={}){let n=i.THREE,s=(w,O,k)=>{let F=document.createElement(w);return O&&(F.className=O),k&&(F.textContent=k),F},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[w,O,k,F]of _x){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",w));for(let A=0;A<3;A++)for(let _=0;_<3;_++){let N=[0,1,2].map(W=>O[W]+(_-1)*k[W]+(1-A)*F[W]),G=s("i","cv-cube-cell"+(_===1&&A===1?" mid":_!==1&&A!==1?" corner":" edge"));G.dataset.dir=N.join(","),G.dataset.tip=_===1&&A===1?`${w} view`:_!==1&&A!==1?"Look from this corner":"Look from between these two faces",U.append(G)}o.append(U),a.push({f:U,n:new n.Vector3(...O),u:new n.Vector3(...k),w:new n.Vector3(...F)})}let c=(w,O,k)=>{let F=s("button","cv-cube-btn "+w);return F.type="button",F.dataset.tip=O,F.setAttribute("aria-label",O.split(":")[0]),F.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${k}</svg>`,F},h=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),d=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,h,u,d),e.append(r);let f=new n.Quaternion,m=new n.Vector3,l=w=>(m.copy(w).applyQuaternion(f),[m.x,-m.y,m.z]);function b(){f.copy(i.cam.q).invert();let w=bx/2;for(let{f:O,n:k,u:F,w:U}of a){let A=l(F),_=l(U).map(G=>-G),N=l(k);O.style.transform=`matrix3d(${A[0]},${A[1]},${A[2]},0,${_[0]},${_[1]},${_[2]},0,${N[0]},${N[1]},${N[2]},0,${N[0]*w},${N[1]*w},${N[2]*w},1)`,O.classList.toggle("back",N[2]<.02)}}let v=0;function p(w,O){let k=i.cam.q.clone(),F=i.cam.target.clone(),U=i.cam.dist;i.view(w);let A=i.cam.q.clone(),_=i.cam.target.clone(),N=i.cam.dist,G=performance.now(),W=++v;i.cam.q.copy(k),i.cam.target.copy(F),i.cam.dist=U,i.place(),function $(te){if(W!==v)return;let K=Math.min(1,(te-G)/Mx),he=K<.5?2*K*K:1-(-2*K+2)**2/2;i.cam.q.slerpQuaternions(k,A,he),i.cam.target.lerpVectors(F,_,he),i.cam.dist=U+(N-U)*he,i.place(),K<1?requestAnimationFrame($):O?.()}(G)}let M=null;r.addEventListener("pointerdown",w=>{w.target.closest(".cv-cube-btn")||(w.preventDefault(),w.stopPropagation(),r.setPointerCapture(w.pointerId),M={x:w.clientX,y:w.clientY,moved:0,cell:w.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",w=>{if(!M)return;let O=w.clientX-M.x,k=w.clientY-M.y;M.x=w.clientX,M.y=w.clientY,M.moved+=Math.abs(O)+Math.abs(k),M.moved>3&&(v++,i.turn(-O*.012,-k*.012))});let R=()=>{M&&M.moved<=3&&M.cell&&p(M.cell.dataset.dir.split(",").map(Number)),M=null};return r.addEventListener("pointerup",R),r.addEventListener("pointercancel",()=>{M=null}),r.addEventListener("pointerover",w=>{let O=w.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(k=>k.classList.remove("hot")),O)for(let k of r.querySelectorAll(`[data-dir="${O.dataset.dir}"]`))k.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(w=>w.classList.remove("hot"))),h.onclick=()=>t?t():p([1,-1,1]),u.onclick=()=>{v++,i.roll(Math.PI/2)},d.onclick=()=>{v++,i.roll(-Math.PI/2)},i.on("frame",b),b(),{el:r,go:p,draw:b}}var jr="cadview.views.",wx=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,xf=i=>(i.p.g||"")+"/"+(i.label||i.p.n);function yf(i){let e="",t=[],n=()=>{try{let u=JSON.parse(localStorage.getItem(jr+e)||"[]");return Array.isArray(u)?u.filter(d=>d&&d.n&&d.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(jr+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=i.getState(),d=b=>b.map(v=>xf(i.items[v])),{hide:f,see:m,...l}=u;return{...l,hide:d(f),see:d(m)}}function o(u){let d=new Map(i.items.map(m=>[xf(m),m.k])),f=m=>(m||[]).map(l=>d.get(l)).filter(l=>l!==void 0);i.setState({...u,x:u.x||0,s:u.s||null,hide:f(u.hide),see:f(u.see)})}function a(){let u=[],d=i.items.filter(l=>wx.test((l.p.g||"").replace(/[_/]/g," ")+" "+l.p.n.replace(/_/g," "))),f={x:0,s:null,see:[],hide:[],pose:i.getState().pose},m=(l,b)=>()=>{i.setState({...f,...l}),i.view("iso"),b?.()};return d.length&&d.length<i.items.length&&u.push({n:"Covers off",go:m({hide:d.map(l=>l.k)})}),u.push({n:"Cut in half",go:m({},()=>{i.section({axis:"y"}),i.view("iso")})}),i.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{i.setExplode(.6),i.fit()})}),u}function c(u,d=132,f=88){let m=i.getState();try{return u(),h(d,f,!0)}finally{i.setState(m),i.renderNow()}}function h(u=132,d=88,f=!1){i.renderNow();let m=i.canvas,l=document.createElement("canvas");l.width=u*2,l.height=d*2;let b=l.getContext("2d");b.fillStyle=getComputedStyle(i.host).backgroundColor,b.fillRect(0,0,l.width,l.height);let[v,p,M,R]=[0,0,m.width,m.height];if(f){let O=document.createElement("canvas"),k=O.width=160,F=O.height=Math.max(1,Math.round(160*m.height/m.width)),U=O.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,k,F);let A=U.getImageData(0,0,k,F).data,_=k,N=F,G=-1,W=-1;for(let $=0;$<F;$++)for(let te=0;te<k;te++){let K=4*($*k+te);Math.abs(A[K]-A[0])+Math.abs(A[K+1]-A[1])+Math.abs(A[K+2]-A[2])+Math.abs(A[K+3]-A[3])>24&&(_=Math.min(_,te),G=Math.max(G,te),N=Math.min(N,$),W=Math.max(W,$))}if(G>=_){let $=m.width/k;[v,p,M,R]=[(_-2)*$,(N-2)*$,(G-_+5)*$,(W-N+5)*$]}}let w=f?Math.min(l.width/M,l.height/R):Math.max(l.width/M,l.height/R);return b.imageSmoothingQuality="high",b.drawImage(m,v,p,M,R,(l.width-M*w)/2,(l.height-R*w)/2,M*w,R*w),l.toDataURL("image/jpeg",.8)}return{open(u,d){if(u!==e){try{let f=localStorage.getItem(jr+d);f&&u!==d&&!localStorage.getItem(jr+u)&&(localStorage.setItem(jr+u,f),localStorage.removeItem(jr+d))}catch{}e=u,t=n()}},get list(){return t},suggested:a,picture:c,apply:o,add(u){let d={n:u,s:r(),img:h(),at:Date.now()};return t.push(d),s()?d:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(d=>d.n==="View "+u);)u++;return"View "+u},remove(u){let d=t.indexOf(u);return d<0?()=>{}:(t.splice(d,1),s(),()=>{t.splice(d,0,u),s()})}}}var Sx=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),j=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(s=>s!=null&&s!==!1)),n},Ut=(i,e,t={})=>j("button",{type:"button","data-tip":e||null,"aria-label":t.label||(i&&i.trim()?null:e?e.split(":")[0]:null),text:i,...t}),yn=(i,e)=>i&&i.setAttribute("aria-pressed",e?"true":"false"),Hn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};Hn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';Hn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Hn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Hn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';Hn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';Hn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Hn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';Hn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';Hn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';Hn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';Hn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';Hn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';var Kn=(i,e,t={})=>{let n=Ut("",e,{class:"cv-ib",...t});return n.innerHTML=Hn[i],n},Ex=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],Tx=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],Ax="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",Cx=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],_f={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},Rx=15e5;function Gh(i,e={}){let t=e.ui||"full",n=t!=="none";i.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=j("div",{class:"cv-view"}),r=j("div",{class:"cv-msg hb-loading",role:"status"},j("span",{class:"cv-spin","aria-hidden":"true"}),j("span",{text:"Loading\u2026"})),o=j("div",{class:"cv-rimband","aria-hidden":"true"}),a=g=>{let T=document.createElementNS("http://www.w3.org/2000/svg","svg");return T.setAttribute("class",g),T.setAttribute("aria-hidden","true"),T},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let h=a("cv-mline"),u=j("div",{class:"cv-mlabel",hidden:!0}),d=j("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=j("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=j("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,h,u,d,m,f);let l=Fh(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:n&&e.hover!==!1}),b=null,v="",p=null,M=null,R=null,w=!1,O=!1,k=0,F=e.title||"",U=[],A=new Map,_={},N,G,W,$,te,K,he,Z,Te,Ae,He,tt=null,ot=null,ae=j("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),ve=j("div",{class:"cv-corner"});if(t==="full"){N=j("h1",{text:F||" "}),G=j("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),$=Ut("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>Nt()}),W=j("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},$),he=Ut("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=Kn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),_.parts.append(j("span",{text:"Parts"})),Z=j("div",{class:"cv-stamp",role:"status",hidden:!0}),tt=j("div",{class:"cv-res",hidden:!0});let g=j("div",{class:"cv-head",role:"banner"},j("div",{class:"cv-chip"},_.parts,N,G,W,he),Z,tt);s.append(g),ot=g,Ae=j("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),He=j("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),_.showAll=Ut("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=Ut("Expand","Open every level of the tree (click again to close them)"),_.treeType=Ut("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>gs("type")}),_.treeKin=Ut("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>gs("kin")});let T=j("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=j("b",{text:"Parts"}),_.undoVis=Kn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>pi(!1)}),_.redoVis=Kn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>pi(!0)}),Te=j("aside",{class:"cv-side","aria-label":"Parts"},j("div",{class:"cv-sidehead"},_.treeTitle,T,_.undoVis,_.redoVis,_.expand,_.showAll),He,Ae),_.modeBox=T,i.append(j("main",{class:"cv-main"},Te,s))}else i.append(s);if(n){s.append(ae,ve);let g=()=>{s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",ve.offsetWidth+"px"),t==="full"&&(s.classList.toggle("cv-stack",s.clientWidth<ae.offsetWidth+380),s.style.setProperty("--cv-strip",ae.offsetWidth+"px"),i.style.setProperty("--cv-top",ae.offsetTop+ae.offsetHeight+8+"px"),ot&&i.style.setProperty("--cv-head",ot.offsetTop+ot.offsetHeight+8+"px")),je()},T=new ResizeObserver(g);T.observe(s),T.observe(ve),T.observe(ae),ot&&T.observe(ot)}let Oe=null;t==="full"&&(Oe=vf(l,s),_.flip=Kn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>gr()}),_.under=j("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let Le=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),at=0,Ke=null,$e=null;function ce(g,T,D,J,Q=i){if(!g)return;$e=Q._tip,$e.textContent="",$e.append(j("span",{text:g})),T&&$e.append(j("kbd",{text:T})),$e.hidden=!1;let oe=Q.getBoundingClientRect(),Ce=$e.offsetWidth,ge=$e.offsetHeight;$e.style.left=Math.max(4,Math.min(D-oe.left+12,oe.width-Ce-4))+"px",$e.style.top=(J-oe.top+20+ge>oe.height?J-oe.top-ge-10:J-oe.top+20)+"px"}let we=()=>{clearTimeout(at),$e&&($e.hidden=!0),Ke=null};function vt(g){g._tip=j("div",{class:"cv-tip",role:"tooltip",hidden:!0}),g.append(g._tip),g.addEventListener("pointerover",T=>{let D=T.target.closest?.("[data-tip]");!D||D===Ke||!g.contains(D)||(we(),Le&&(Ke=D,at=setTimeout(()=>{Ke===D&&ce(D.dataset.tip,D.dataset.key,T.clientX,T.clientY,g)},450)))}),g.addEventListener("pointerout",T=>{Ke&&!Ke.contains(T.relatedTarget)&&we()}),g.addEventListener("pointerdown",we,!0)}vt(i),$e=i._tip;let z=null;l.canvas.addEventListener("pointermove",g=>{g.buttons||!Le||!n||g.pointerType!=="mouse"||(z=[g.clientX,g.clientY],clearTimeout(at),Ke||($e.hidden=!0),at=setTimeout(()=>{let T=l.pickAt(...z);T&&!Ke&&ce(Ft(T),"",...z)},650))}),l.canvas.addEventListener("pointerleave",()=>{Ke||we()});function Ft(g){let T=l.entity(g);if(!T)return"";let D=l.items[g.k],Q=T.kind==="face"&&(T.type==="c"||T.type==="s")||T.kind==="edge"&&T.type==="c"?` \u2300${bt(2*T.r)}`:T.kind==="edge"?` ${bt(T.length)} ${Jt()}`:"",oe=l.selection.some(Fe=>Fe.k===g.k&&Fe.kind===g.kind&&Fe.i===g.i),Ce=z&&l.valueAt(...z),ge=l.model.results?.[l.state.result];return Ce!=null&&ge?`${sn(Ce)} ${ge.u} ${ge.q}${ge.limit!==void 0?`, ${Math.round(100*Ce/l.limitOf(D))} % of ${ge.limits?"its limit":ge.limitName||"the limit"}`:""} \xB7 ${D.label||D.p.n}`:`${D.label||D.p.n} \xB7 ${g.cut?"cut face":Qc(T)}${Q} \xB7 ${oe?"click to deselect":"click to select"}`}let qe=null,Se=null,Ze=!1,ut=()=>{qe&&(qe.pop.hidden=!0,yn(qe.b,!1),qe=null,ae.classList.remove("cv-open")),Ze=!1};function je(){if(!qe)return;let{pop:g,b:T}=qe,D=g.style,J=8;ae.classList.add("cv-open"),D.left=D.top=D.maxHeight="",D.maxWidth=s.clientWidth-2*J+"px";let Q=s.getBoundingClientRect(),oe=g.parentNode.getBoundingClientRect(),Ce=g.offsetHeight,ge=Q.bottom-J-(T.getBoundingClientRect().bottom+5),Fe=Math.min(Ce,Math.max(ge,Math.min(220,Q.height-2*J)));D.maxHeight=Fe+"px",D.left=Math.max(Q.left+J,Math.min(oe.left,Q.right-J-g.offsetWidth))-oe.left+"px",D.top=Math.min(T.getBoundingClientRect().bottom+5,Q.bottom-J-Fe)-oe.top+"px"}let I=()=>{Se?.remove(),Se=null};function S(g,T,D,J,Q="",oe=null){let Ce=Kn(T,null,{class:"cv-ib cv-mb",label:g,"aria-haspopup":"true","aria-pressed":"false"}),ge=j("div",{class:"cv-pop "+Q,hidden:!0,role:Q?"dialog":"menu","aria-label":g}),Fe=j("div",{class:"cv-menu"},Ce,ge),Vt=()=>j("div",{class:"cv-poph"},j("b",{text:g}),D?j("kbd",{text:D}):null);ge.append(Vt()),J(ge,Vt);let Ht=0,xs=ns=>{qe?.pop!==ge&&(ut(),we(),oe?.(),ge.hidden=!1,yn(Ce,!0),qe={pop:ge,b:Ce},ji(),je()),Ze=Ze||ns};return Ce.onclick=()=>{clearTimeout(Ht),qe?.pop===ge&&Ze?ut():xs(!0)},ge.addEventListener("pointerdown",()=>{qe?.pop===ge&&(Ze=!0)}),Fe.addEventListener("pointerenter",ns=>{clearTimeout(Ht),ns.pointerType==="mouse"&&!ns.buttons&&!Ze&&(Ht=setTimeout(()=>{Ze||xs(!1)},qe?60:140))}),Fe.addEventListener("pointerleave",()=>{clearTimeout(Ht),Ht=setTimeout(()=>{qe?.pop===ge&&!Ze&&ut()},280)}),Fe}let H=(g,T,D,J={})=>j("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:D,...J},j("span",{text:g}),T?j("kbd",{text:T}):null),pe=(g,T,D)=>{let J=H(g,T,D,{role:"menuitemcheckbox","aria-checked":"false"});return J.prepend(j("i",{class:"ck","aria-hidden":"true"})),J},ee=null,le="type",Ye,Ie,Ue,st,Me,Xe,se,ye,de,We,_e,ct,B,xe,ne,ue,Ne,ze,ft,Et=yf(l);t==="full"?(ae.append(ne=S("View","cube","Shift+V",g=>{ft=j("div",{class:"cv-saved"}),g.append(ft,j("i",{text:"Look from"}),j("div",{class:"cv-from"},...Cx.map(([T,D,J])=>Ut(T,null,{"data-tip":T+" view","data-key":J,onclick:()=>{ut(),l.section(null),l.view(D)}})))),g.append(j("hr"),H("Fit everything","F",()=>{ut(),l.fit()}),H("Look at the selected face","N",()=>{ut(),ms()}),H("Zoom to a box","W",()=>{ut(),l.zoomBox(!0)}),H("Square up","Shift+N",()=>{ut(),l.snap()}),j("hr"),We=pe("Parallel projection","O",()=>l.setOrtho(!l.state.ortho)))},"",()=>ii())),ae.append(B=S("Section","cut","Shift+X",g=>{Ye=j("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let T of["off","x","y","z"])Ye.append(Ut(T==="off"?"Off":T.toUpperCase(),T==="off"?"No section":`Section across ${T.toUpperCase()}; press again to flip which side stays`,{"data-key":T==="off"?"Alt+0":"Alt+"+T.toUpperCase(),"data-ax":T,"aria-pressed":"false",onclick:()=>ei(T)}));Ie=j("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[T,D]=l.cutRange;l.setCut(T+(D-T)*+Ie.value)},ondblclick:()=>l.setCut(0)}),Ue=j("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>l.setCut(+Ue.value||0)}),ct=H("Through the selected face","",()=>{ut(),Zo()}),st=j("div",{class:"cv-presets"}),g.append(Ye,j("label",{class:"cv-sl"},Ie,Ue),j("div",{class:"cv-row"},Ut("Flip","Keep the other side",{onclick:()=>{l.flipCut(),l.faceCut()}}),Ut("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>l.faceCut()})),ct,st)})),ae.append(xe=S("Display","look","",g=>{se=pe("Edges","E",()=>l.setEdges(!l.state.edges)),ye=pe("Tangent edges","",()=>l.setTangent(!l.state.tangent)),ye.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",de=pe("Photo rendering","G",()=>l.setPhoto(!l.state.photo)),Me=j("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>l.setExplode(+Me.value)}),Xe=j("output",{text:"0%"}),_e=pe("Show changes","C",()=>pn()),_e.hidden=!0,g.append(se,ye,de,_e,j("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",Me,Xe))})),_.measure=Kn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>nn()}),_.shot=Kn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>_t()}),_.pose=S("Pose","joint","",g=>{ee=g},"cv-posepop",()=>Ji()),_.pose.hidden=!0,_.sketch=Kn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>Lt()}),ae.append(_.pose,j("span",{class:"cv-sep"}),_.measure,_.sketch,_.shot)):t==="min"&&(_.fit=Kn("fit","Back to the starting view",{onclick:()=>{l.section(null),ke(e.view||"iso")}}),_.sec=Kn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>l.state.axis==="off"?l.model?.views?.length?l.preset(0):l.section({axis:"x"}):(l.section(null),ke(e.view||"iso"))}),_.shot=Kn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>_t()}),ae.append(_.fit,_.sec,_.shot));let qt=()=>getComputedStyle(i).colorScheme==="dark";if(n){let g=()=>{Le=!Le,yn(_.tips,Le),ji();try{localStorage.setItem("cadview.tips",Le?"1":"0")}catch{}we()},T=J=>{i.classList.toggle("cv-dark",J==="dark"),i.classList.toggle("cv-light",J==="light"),_.theme&&(_.theme.innerHTML=Hn[qt()?"sun":"moon"]),l.theme(),ji()},D=()=>{let J=qt()?"light":"dark";try{localStorage.setItem("cadview.theme",J)}catch{}T(J)};if(t==="full"?(ue=S("More","more","",J=>{J.append(Ne=pe("Dark","",D),ze=pe("Hover tips","",g),j("hr"),H("Mouse and keyboard shortcuts","?",()=>{ut(),Qn()}))}),ve.append(j("span",{class:"cv-sep"}),ue)):(_.tips=Kn("tip","Hover tips on / off",{"aria-pressed":String(Le),onclick:g}),_.keys=Kn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>Qn()}),_.theme=Kn("moon","Light / dark",{onclick:D}),ve.append(_.theme,_.tips,_.keys)),t==="full"&&document.fullscreenEnabled){let J=()=>!!document.fullscreenElement?.contains(i);_.full=Kn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(J()?document.exitFullscreen():i.requestFullscreen()).catch(Q=>ln("Full screen was refused: "+Q.message))}),document.addEventListener("fullscreenchange",()=>yn(_.full,J())),_.full.append(j("span",{text:"Full screen"})),ve.append(_.full)}t==="full"&&ae.append(ve);try{let J=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>T(J||""))}catch{requestAnimationFrame(()=>T(""))}}document.addEventListener("pointerdown",g=>{qe&&!qe.pop.parentNode.contains(g.target)&&ut(),Se&&!Se.contains(g.target)&&I()},!0);let Mt=j("div",{class:"cv-scale",hidden:!0}),Zt=j("div",{class:"cv-pins",hidden:!0});t==="full"&&s.append(Mt,Zt);let sn=g=>(Math.abs(g)>=100?Math.round(g):+g.toPrecision(3)).toString(),Si={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function Ei(){if(!tt)return;let g=l.model?.results||[],T=l.state.result,D=g[T];if(tt.hidden=!g.length,Mt.hidden=Zt.hidden=!D,i.classList.toggle("cv-hasres",!!D),!g.length||(tt.textContent="",tt.append(j("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...g.map((Fe,Vt)=>Ut(Fe.n,Fe.load||null,{"aria-pressed":String(Vt===T),"data-s":Fe.status,onclick:()=>jn(Vt)})),Ut("No colours","The parts in their own colours",{"aria-pressed":String(!D),onclick:()=>jn(-1)}))),Zt.textContent="",!D))return;let J=[D.tested?"Tested":"Simulated, not tested",D.shape,D.mesh,D.date].filter(Boolean).join(" \xB7 ");tt.append(j("div",{class:"cv-verdict",role:"status"},j("b",{class:"cv-stat","data-s":D.status,text:Si[D.status]||D.status}),j("p",{text:D.verdict}),j("small",{text:J}),D.bends&&j("label",{class:"cv-bend"},j("input",{type:"checkbox",checked:l.state.bend,onchange:Fe=>{l.setBend(Fe.target.checked),Ei()}}),`Show the bending, ${sn(D.amp||1)} times larger than it is`)));let Q=D.limit!==void 0,oe=Fe=>Math.max(0,Math.min(100,(Fe-D.lo)/(D.hi-D.lo)*100)),Ce=(D.hi-D.lo)/5,ge=[...new Set(Object.values(D.limits||{}))].filter(Fe=>Fe!==D.limit);Mt.textContent="",Mt.append(...[j("b",{text:`${D.q}, ${D.u}`}),j("div",{class:"cv-ramp"},j("i",{style:`background: linear-gradient(90deg, ${qo.join(", ")})`}),Q&&j("i",{class:"over",style:`background: ${Nh}`})),j("div",{class:"cv-ticks"},...[0,1,2,3,4].map(Fe=>j("span",{style:`left: ${oe(D.lo+Fe*Ce)}%`,text:sn(D.lo+Fe*Ce)})),j("span",{style:"left: 100%",text:sn(D.hi)})),Q&&j("small",{text:`Red: past ${sn(D.limit)}${D.limitName?`, ${D.limitName}`:""}${ge.length?` (other metals at their own: ${ge.map(sn).join(", ")})`:""}.${D.reads?" "+D.reads:""}`}),!Q&&D.reads&&j("small",{text:D.reads})].filter(Boolean));for(let Fe of D.pins||[])Zt.append(j("div",{class:"cv-pin"},j("i"),j("span",{text:Fe.t})));_n(),ni()}let jn=g=>{l.setResult(g),Ei()},en=g=>{let T=l.items.find(J=>l.resultOn(J)),D=new l.THREE.Vector3(...g.at);return T?D.applyMatrix4(T.holder.matrix):D};function _n(){let g=l.model?.results?.[l.state.result];if(!g||Zt.hidden)return;let T=s.clientWidth,D=s.clientHeight,J=[];(g.pins||[]).forEach((Q,oe)=>{let Ce=Zt.children[oe],ge=l.toScreen(en(Q));if(!Ce||!ge)return;let[Fe,Vt]=ge,Ht=Fe<0||Vt<0||Fe>T||Vt>D;if(Ce.hidden=Ht,Ht)return;let xs=Ce.lastChild,ns=xs.offsetWidth,io=xs.offsetHeight,na=Fe>T/2?Fe+46+ns<T-8:Fe-46-ns<8,so=Math.max(8,Math.min(D-io-8,Vt-46-io/2));for(;J.some($h=>$h.right===na&&Math.abs($h.y-so)<io+6);)so+=io+6;J.push({right:na,y:so});let dl=na?Fe+46:Fe-46-ns,qh=na?dl:dl+ns,Yh=so+io/2;Ce.firstChild.style.cssText=`left:${Fe}px;top:${Vt}px;width:${Math.hypot(qh-Fe,Yh-Vt)}px;transform:rotate(${Math.atan2(Yh-Vt,qh-Fe)}rad)`,xs.style.cssText=`left:${dl}px;top:${so}px`})}let an=0;function ni(){clearTimeout(an),an=setTimeout(()=>{let g=l.model?.results?.[l.state.result];if(!g||Zt.hidden)return;let T=l.canvas.getBoundingClientRect();(g.pins||[]).forEach((D,J)=>{let Q=en(D),oe=l.toScreen(Q),Ce=l.hitAt(oe[0]+T.left,oe[1]+T.top);Zt.children[J]?.classList.toggle("back",!!Ce&&Ce.h.point.distanceTo(l.camera.position)<Q.distanceTo(l.camera.position)-.03*l.cam.R)})},180)}l.on("change",()=>{_n(),ni()});let Gn=new Map,Wn=null,Sn="",Ui=()=>{let g=b&&p?b.base:v;return(g?new URL(g,location.href).pathname+"#":"")+(b&&p?p.id||p.title:F)};function ii(){if(!ft||!l.model)return;ft.textContent="",Et.open(Ui(),F);let g=getComputedStyle(s).backgroundColor;(Wn!==l.model||Sn!==g)&&(Wn=l.model,Sn=g,Gn=new Map);let T=ge=>()=>{ut(),l.under&&l.setUnder(!1),ge(),Nn()},D=(ge,Fe,Vt,Ht)=>j("div",{class:"cv-sv"},j("button",{type:"button",class:"cv-svb","aria-label":ge,onclick:T(Vt)},Fe?j("img",{src:Fe,alt:""}):j("em",{text:"3-D"}),j("span",{text:ge})),Ht&&Ut("\u2715","Remove this view",{label:"Remove "+ge,class:"cv-svx",onclick:Ht})),J=j("div",{class:"cv-svgrid"});for(let ge of Et.suggested())!Gn.has(ge.n)&&!l.under&&si(()=>Gn.set(ge.n,Et.picture(ge.go))),J.append(D(ge.n,Gn.get(ge.n),ge.go));for(let ge of Et.list)J.append(D(ge.n,ge.img,()=>Et.apply(ge.s),()=>{let Fe=Et.remove(ge);ii(),je(),ln(`Removed \u201C${ge.n}\u201D`,["Undo",()=>{Fe(),ii(),je()}])}));let Q=j("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:Et.nextName()}),oe=Ut("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{Q.hidden?(Q.hidden=!1,oe.textContent="Save",Q.focus(),Q.select(),je()):Ce()}}),Ce=()=>{let ge=Et.add(Q.value.trim()||Et.nextName());ii(),je(),ln(ge?`Saved \u201C${ge.n}\u201D in this browser`:"This browser has no room or does not allow saving")};Q.onkeydown=ge=>{ge.stopPropagation(),ge.key==="Enter"?Ce():ge.key==="Escape"&&(ii(),je())},ft.append(J,j("div",{class:"cv-row cv-svrow"},Q,oe))}function si(g){let T=Yt.busy,D=Qi;Yt.busy=Qi=!0;try{g()}finally{Yt.busy=T,Qi=D}}let Xn=j("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},j("div",{class:"cv-khead"},j("b",{text:"Mouse and keys"}),Ut("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Qn(!1)})),j("div",{class:"cv-common"},Zi(Tx)),j("div",{class:"cv-allkeys"},j("p",{text:Ax}),...Ex.map(([g,T])=>j("section",{},j("h3",{text:g}),Zi(T)))),j("p",{class:"cv-kfoot"},"Same as Onshape, except ",j("i",{class:"cv-own",text:"*"})," (this viewer only). ",j("button",{type:"button",class:"cv-link",onclick:g=>{let T=Xn.classList.toggle("cv-all");g.target.textContent=T?"Fewer keys":"All keys"}},"All keys")));function Zi(g){return j("div",{class:"cv-kgrid"},...g.filter(([T])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(T)).flatMap(([T,D,J])=>[j("kbd",{text:T}),j("span",{},D,J?null:j("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(Xn);function Qn(g=Xn.hidden){Xn.hidden=!g,yn(_.keys,g)}let E=j("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),X=(g,T,D)=>j("div",{class:"cv-seg",role:"radiogroup","aria-label":g},...T.map(([J,Q])=>Ut(Q,`${g}: ${Q}`,{"data-v":J,"aria-pressed":J===D?"true":"false",onclick:oe=>{for(let Ce of oe.target.parentNode.children)yn(Ce,Ce===oe.target)}}))),ie=X("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),y=X("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),C=X("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),V=j("input",{type:"checkbox",checked:!0}),re=Ut("Download PNG","Save the picture"),be=Ut("Copy","Copy the picture to the clipboard"),Pe=j("div",{class:"cv-note"}),rt=Ut("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>Lt()});E.append(j("div",{class:"cv-khead"},j("b",{text:"Snapshot"}),Ut("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>_t(!1)})),j("div",{class:"cv-row"},j("span",{text:"Style"}),ie),j("div",{class:"cv-row"},j("span",{text:"Size"}),y),j("div",{class:"cv-row"},j("span",{text:"Background"}),C),j("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},V,j("span",{text:"Parallel projection, with a scale bar"})),j("div",{class:"cv-row"},re,be,rt),Pe),s.append(E);let Qe=g=>[...g.children].find(T=>T.getAttribute("aria-pressed")==="true")?.dataset.v;async function Re(){let g=l.state.ortho;V.checked&&!g&&l.setOrtho(!0),Pe.textContent="Rendering\u2026";try{let T=await Yo(l,{style:Qe(ie),scale:+Qe(y),background:Qe(C)});return Pe.textContent=`${T.width} \xD7 ${T.height} px`+(T.pxPerUnit?` \xB7 ${T.pxPerUnit.toFixed(2)} px per ${Jt()}`:""),T}finally{!g&&V.checked&&l.setOrtho(!1)}}let pt=()=>`${(F||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;re.onclick=async()=>{let g=await Re(),T=j("a",{href:URL.createObjectURL(g.blob),download:pt()});document.body.append(T),T.click(),T.remove(),setTimeout(()=>URL.revokeObjectURL(T.href),5e3)},be.onclick=async()=>{try{let g=await Re();await navigator.clipboard.write([new ClipboardItem({"image/png":g.blob})]),Pe.textContent+=" \xB7 copied"}catch(g){Pe.textContent="Copy is not allowed here: use Download. ("+g.message+")"}};async function mt(){let g=await Re(),T=g.frame,D=(oe,Ce)=>oe[0]*Ce[0]+oe[1]*Ce[1]+oe[2]*Ce[2],J=(p?.versions||[]).find(oe=>oe.v===M?.v)?.name||"";return{req:{source:"cadview",name:[F||"model",M?.v?"v"+M.v:""].filter(Boolean).join(" "),view:"cadview",width_px:g.width,height_px:g.height,to_scale:!!g.pxPerUnit,px_per_mm:g.pxPerUnit||null,right:T.right,up:T.up,look:T.look,center_uv_mm:[D(T.centre,T.right),D(T.centre,T.up)],plane_point_mm:T.centre,units:Jt(),model:F||"",version:M?.v??null,version_name:J,hidden:l.items.filter(oe=>!l.shown(oe)).map(oe=>oe.p.n),section:l.state.axis&&l.state.axis!=="off"?l.state.axis:null},blob:g.blob}}let Ot=null;async function Lt(g,T){if(Ot||!e.sketchpad)return;let D=null;if(!g){if(!l.model)return;ln("Taking the picture for the sketch\u2026");try{D=await mt()}catch(J){ln("Could not take the picture: "+J.message);return}_t(!1)}i.classList.add("cv-sketching"),ut?.(),we(),Ot=gf(i,{api:e.sketchpad===!0?"":e.sketchpad,shot:D,set:g,view:T,model:F,say:ln,tips:vt,onClose:()=>{Ot=null,hl.sketch=null,i.classList.remove("cv-sketching")}}),hl.sketch=Ot}function _t(g=E.hidden){E.hidden=!g,yn(_.shot,g),Pe.textContent=""}let ht=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Bt(){let g=l.cam.q.clone().invert(),T=[[1,0,0],[0,1,0],[0,0,1]].map((D,J)=>({v:new l.THREE.Vector3(...D).applyQuaternion(g),k:J})).sort((D,J)=>D.v.z-J.v.z);c.innerHTML=T.map(({v:D,k:J})=>`<line x1="0" y1="0" x2="${(26*D.x).toFixed(1)}" y2="${(-26*D.y).toFixed(1)}" stroke="${ht[J][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*D.x).toFixed(1)}" y="${(-34*D.y+3.5).toFixed(1)}" fill="${ht[J][1]}">${ht[J][0]}</text>`).join("")}let bt=g=>(Math.abs(g)<5e-7?0:g).toFixed(Math.abs(g)>=1e3?1:2),Jt=()=>l.model?.units||"mm",Ni=(g,T)=>T==="\xB0"?"\xB0":T==="\xB2"?" "+Jt()+"\xB2":T==="\xB3"?" "+Jt()+"\xB3":T===""?/^(x|y|z|Δ)/.test(g)?" "+Jt():"":" "+Jt(),Kt=null,qn=([g,T,D])=>j("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(g)?" key":"")},j("span",{text:g}),j("b",{text:typeof T=="number"?bt(T)+Ni(g,D):T+(D===""?" "+Jt():"")}));function kt(){let g=[],T=l.selection;if(Kt=null,O){if(g.push(j("div",{class:"cv-mh"},j("b",{text:"Point to point"}),Ut("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>nn(!1)}))),U.length||g.push(j("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((D,J)=>g.push(j("p",{class:"cv-ent"},j("b",{text:`P${J+1} `}),`${bt(D.p.x)}, ${bt(D.p.y)}, ${bt(D.p.z)}`,j("span",{text:(D.onCut?" \xB7 on the cut":"")+(D.part?" \xB7 "+D.part:"")})))),U.length===2){let[D,J]=U.map(oe=>oe.p),Q=J.clone().sub(D);Kt=[D,J];for(let oe of[["Distance",Q.length()],["\u0394x",Q.x,""],["\u0394y",Q.y,""],["\u0394z",Q.z,""]])g.push(qn(oe))}}else if(T.length){let D=T.map(Q=>l.entity(Q)),J=Uh(D.filter(Boolean));if(Kt=J.line||null,g.push(j("div",{class:"cv-mh"},j("b",{text:T.length===1&&D[0]?Qc(D[0])+(T[0].kind==="part"?": "+(l.items[T[0].k].label||""):""):`${T.length} selected`}),Ut("Copy","Copy these values",{class:"cv-copy",onclick:kn}),Ut("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>l.clearSelection()}))),!(T.length===1&&T[0].kind==="part")){let Q=j("ul",{class:"cv-sel"});T.forEach((oe,Ce)=>{let ge=l.items[oe.k],Fe=D[Ce];!Fe||!ge||Q.append(j("li",{onpointerenter:()=>l.hover(oe),onpointerleave:()=>l.hover(null)},j("span",{text:Qc(Fe)}),j("span",{class:"pn",text:ge.label||ge.p.n}),Ut("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>l.toggle(oe)})))}),g.push(Q)}for(let Q of J.rows)g.push(qn(Q));J.rows.length||g.push(j("p",{class:"cv-hint",text:"Nothing to measure between these."})),T.length===1&&T[0].kind!=="part"&&g.push(j("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}d.textContent="",d.append(...g),d.hidden=!g.length||t==="none",cn()}function kn(){let g=[...d.querySelectorAll(".cv-mr")].map(T=>T.children[0].textContent+"	"+T.children[1].textContent).join(`
`);navigator.clipboard?.writeText(g).catch(()=>{})}function cn(){let g=s.clientWidth,T=s.clientHeight,D="",J=O?U.map(Q=>Q.p):l.selection.filter(Q=>Q.kind==="point").map(Q=>new l.THREE.Vector3(...Q.p));if(Kt){let[Q,oe]=Kt.map(Ce=>l.toScreen(Ce));D+=`<line x1="${Q[0]}" y1="${Q[1]}" x2="${oe[0]}" y2="${oe[1]}"/>`,u.textContent=bt(Kt[0].distanceTo(Kt[1]))+" "+Jt(),u.style.left=(Q[0]+oe[0])/2+"px",u.style.top=(Q[1]+oe[1])/2+"px"}u.hidden=!Kt;for(let Q of J){let[oe,Ce]=l.toScreen(Q);D+=`<circle cx="${oe}" cy="${Ce}" r="4.5"/>`}h.setAttribute("viewBox",`0 0 ${g||1} ${T||1}`),h.innerHTML=D}function nn(g=!O){O=g,yn(_.measure,O),s.classList.toggle("cv-measuring",O),U.length=0,O&&l.clearSelection(),kt()}l.on("frame",()=>{Bt(),(Kt||U.length||l.selection.some(g=>g.kind==="point"))&&cn()}),l.on("selection",()=>{kt(),xr(),ji(),ll({event:"selection",selection:l.selection})}),l.on("tap",g=>{if(I(),O){let D=l.pointAt(g.x,g.y,g.shift);if(!D)return;U.length>=2&&(U.length=0),U.push(D),kt();return}if(t==="none")return;let T=l.pickAt(g.x,g.y);if(!T){l.clearSelection();return}l.toggle(T),Qo(l.items[T.k])}),l.on("select",g=>{g&&(e.onSelect?.(g),ll({event:"select",part:g}))}),l.on("menu",g=>{if(I(),t==="none")return;let T=l.pickAt(g.x,g.y),D=T&&l.items[T.k],J=T&&l.entity(T),Q=s.getBoundingClientRect(),oe=l.selection,Ce=new Set(oe.map(Fe=>Fe.k));D&&Ce.add(D.k);let ge=[];if(D){let Fe=Ce.size>1?`${Ce.size} parts`:D.label||D.p.n;ge.push(H(`${l.under?"Show":"Hide"} ${Fe}${l.under?" again":""}`,"Y",()=>{for(let Vt of Ce)l.items[Vt].on=l.under;Nn(),I()})),ge.push(H(`Isolate ${Fe}`,"Shift+I",()=>{I(),l.setSeeThrough(l.items.filter(Vt=>l.shown(Vt)&&!Ce.has(Vt.k)).map(Vt=>Vt.k),!0)})),ge.push(H(`Make ${Fe} see-through`,"Shift+T",()=>{I(),l.setSeeThrough([...Ce],!0)})),l.under||ge.push(H(`Show only ${Fe}`,"",()=>{for(let Vt of l.items)Vt.on=Ce.has(Vt.k);Nn(),I(),l.fit()})),ge.push(H("Select the whole part","",()=>{l.setSelection([{k:D.k,kind:"part"}]),I()})),J&&J.kind==="face"&&J.type==="p"&&ge.push(H("Section through this face","",()=>{I(),ri(J)})),J&&(J.n||J.d)&&ge.push(H("Look at this face","N",()=>{I(),un(J)}))}l.items.some(Fe=>Fe.see)&&ge.push(H("Leave isolate / see-through","Esc",()=>{l.clearSeeThrough(),I()})),ge.push(H("Show all parts","Shift+Y",()=>{Ki(),I()})),oe.length&&ge.push(H("Clear the selection","Space",()=>{l.clearSelection(),I()})),l.state.axis!=="off"&&ge.push(H("No section","Alt+0",()=>{ei("off"),I()})),Se=j("div",{class:"cv-pop cv-ctx",role:"menu"},...ge),Se.style.maxHeight=Q.height-10+"px",s.append(Se),Se.style.left=Math.max(4,Math.min(g.x-Q.left,Q.width-Se.offsetWidth-6))+"px",Se.style.top=Math.max(4,Math.min(g.y-Q.top,Q.height-Se.offsetHeight-6))+"px"});function un(g,T=!1){let D=g.n||g.d||g.a&&g.b&&g.b.clone().sub(g.a).normalize();if(!D)return!1;let J=T?-1:1;return l.view([J*D.x,J*D.y,J*D.z],!0),!0}function ms(){let g=l.selection[l.selection.length-1]||l.hovered,T=g&&l.entity(g),D=g&&JSON.stringify(g),J=JSON.stringify(l.getState().q),Q=!!On&&On.key===D&&On.q===J&&!On.flip;if(!T||!un(T,Q))return On=null,ln("Select or point at a flat face, a cylinder or a straight edge, then press N");On={key:D,q:JSON.stringify(l.getState().q),flip:Q}}function ri(g){l.section({normal:g.n.toArray(),at:g.n.dot(g.o),flip:!0})}function Zo(){let g=l.selection.map(T=>l.entity(T)).find(T=>T&&T.kind==="face"&&T.type==="p");g?ri(g):ln("Select a flat face first")}let Os=0;function ln(g,T){m.textContent=g,T&&m.append(Ut(T[0],null,{onclick:()=>{m.hidden=!0,T[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(Os),Os=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},T?6e3:2600)}let Un=[],En=null;function mr(g){return le!=="kin"||!l.bodies.length?(g.p.g||"").split("/").filter(Boolean):[(l.items[g.k].listedWith||l.bodies[0]).n]}function Ji(){if(!ee)return;ee.textContent="";let g=j("div",{class:"cv-mh"},j("b",{text:"Pose"}),Ut("Home","Every joint back to the pose in the file",{onclick:()=>{l.resetPose(),Ji()}}));ee.append(g);for(let T of l.joints){let D=T.type==="slide"?Jt():"\xB0",J=T.type==="slide"?.5:1,Q=j("input",{type:"number",step:J,value:+T.q.toFixed(1),"aria-label":T.n+" "+D,class:"cv-num"}),oe=j("input",{type:"range",min:T.lo,max:T.hi,step:J,value:T.q,"aria-label":T.n});oe.oninput=()=>{l.setJoint(T.body,+oe.value),Q.value=+(+oe.value).toFixed(1)},Q.onchange=()=>{l.setJoint(T.body,+Q.value),oe.value=Q.value},ee.append(j("label",{class:"cv-sl cv-joint","data-tip":`${T.body}: ${T.lo} to ${T.hi}${D}`},j("span",{text:T.n}),oe,Q,j("span",{class:"cv-u",text:D})))}}function gs(g){le=g,yn(_.treeType,g==="type"),yn(_.treeKin,g==="kin"),l.model&&Jo(l.model)}function Jo(g){if(_.modeBox){let oe=!!l.bodies.length;_.modeBox.hidden=!oe,_.treeTitle.hidden=oe,!oe&&le==="kin"&&(le="type",yn(_.treeType,!0),yn(_.treeKin,!1))}_.pose&&(_.pose.hidden=!l.joints.length);for(let oe of l.items)oe.row=null,oe.visBtn=null;let T={},D={};for(let oe of l.items)T[oe.p.g+"/"+oe.p.n]=(T[oe.p.g+"/"+oe.p.n]||0)+1;for(let oe of l.items){let Ce=oe.p.g+"/"+oe.p.n;D[Ce]=(D[Ce]||0)+1,oe.label=T[Ce]>1?`${oe.p.n} <${D[Ce]}>`:oe.p.n}if(!Ae)return;if(En={name:g.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Un=[En],le==="kin")for(let oe of l.bodies){if(!l.items.some(ge=>(ge.listedWith||l.bodies[0])===oe))continue;let Ce={name:oe.n,kids:new Map,leaves:[],open:!1,up:En,depth:1};En.kids.set(oe.n,Ce),Un.push(Ce)}for(let oe of l.items){let Ce=En;for(let ge of mr(oe)){if(!Ce.kids.has(ge)){let Fe={name:ge,kids:new Map,leaves:[],open:!1,up:Ce,depth:Ce.depth+1};Ce.kids.set(ge,Fe),Un.push(Fe)}Ce=Ce.kids.get(ge)}Ce.leaves.push(oe),oe.node=Ce}let J=oe=>oe.all=oe.leaves.concat(...[...oe.kids.values()].map(J));if(J(En),l.items.length<=60)for(let oe of Un)oe.open=!0;Ae.textContent="";let Q=j("ul",{role:"group"});Ae.append(Q),on(En,Q),He.hidden=l.items.length<15,He.value="",_.expand.hidden=Un.length<2,_.expand.textContent=Un.slice(1).every(oe=>oe.open)?"Collapse":"Expand",xr()}function on(g,T){let D=Ut(g.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+g.name,"aria-expanded":String(g.open)}),J=Ut("","Show or hide "+g.name,{class:"vis"}),Q=j("span",{class:"nm grp",text:g.name,"data-tip":"Click: select all of it. Double-click: open or close"}),oe=Ut("only","Show only "+g.name,{class:"only"}),Ce=j("div",{class:"row",role:"treeitem"},D,J,Q,j("span",{class:"ct",text:g.all.length}),oe),ge=j("ul",{role:"group",hidden:!g.open});T.append(j("li",{},Ce,ge)),Object.assign(g,{row:Ce,vis:J,tw:D,ul:ge,drawn:!1}),g.fill=()=>{if(!g.drawn){g.drawn=!0;for(let Fe of g.kids.values())on(Fe,ge);for(let Fe of g.leaves)Yn(Fe,ge);vs(),xr()}},g.open&&g.fill(),D.onclick=()=>Fi(g,!g.open),J.onclick=()=>{let Fe=!g.all.every(l.shown);for(let Vt of g.all)Vt.on=Fe!==l.under;Nn()},Q.onclick=()=>l.setSelection(g.all.filter(l.shown).map(Fe=>({k:Fe.k,kind:"part"}))),Q.ondblclick=()=>Fi(g,!g.open),oe.onclick=()=>{for(let Fe of l.items)Fe.on=!1;for(let Fe of g.all)Fe.on=!0;Nn(),l.fit()}}function Yn(g,T){let D=Ut("","Show or hide this part",{class:"vis"}),J=j("span",{class:"sw"});J.style.background=g.p.c;let Q=j("span",{class:"nm",text:g.label}),oe=Ut("only","Show only this part",{class:"only"}),Ce=j("div",{class:"row",role:"treeitem"},j("span",{class:"tw leaf","aria-hidden":"true"}),D,J,Q,oe);T.append(j("li",{},Ce)),g.row=Ce,g.visBtn=D,D.onclick=()=>{g.on=!g.on,Nn()},Q.onclick=ge=>{let Fe={k:g.k,kind:"part"};ge.shiftKey||ge.metaKey||ge.ctrlKey?l.toggle(Fe):l.setSelection([Fe])},oe.onclick=()=>{for(let ge of l.items)ge.on=!1;g.on=!0,Nn(),l.fit()},Ce.onpointerenter=()=>{l.shown(g)&&l.hover({k:g.k,kind:"part"})},Ce.onpointerleave=()=>l.hover(null),Bs(D,l.shown(g))}let Bs=(g,T,D)=>{g&&(g.innerHTML=T||D?Hn.eye:Hn.shut,g.classList.toggle("off",!T),g.classList.toggle("some",!!D&&!T),g.setAttribute("aria-pressed",String(!!T)))};function Fi(g,T){g.open=T,T&&g.fill(),g.ul.hidden=!T,g.tw.textContent=T?"\u25BE":"\u25B8",g.tw.setAttribute("aria-expanded",String(T))}function vs(){for(let g of l.items)Bs(g.visBtn,l.shown(g));for(let g of Un)if(g.vis){let T=g.all.filter(l.shown).length;Bs(g.vis,T===g.all.length,T>0)}}function Nn(){l.refresh(),vs()}function gr(){l.setUnder(!l.under)||ln("Nothing is hidden, so there is nothing upside down")}function vr(){if(!_.flip)return;let g=l.under?l.items.filter(T=>!T.on).length:0;yn(_.flip,l.under),i.classList.toggle("cv-isunder",l.under),_.under.hidden=!l.under,_.under.textContent=`Upside down: ${g} hidden ${g===1?"part":"parts"}. Y shows the selected one again.`}l.on("side",g=>{m.hidden=!0,vr(),vs(),g==="empty"&&ln("Nothing is hidden any more: back the right way up")});let Yt={undo:[],redo:[],last:"",busy:!1},Ko=()=>{let g="";for(let T of l.items)g+=T.on?T.see?"S":"1":T.see?"s":"0";return g};function jo(){if(Yt.busy||!l.items.length)return;let g=Ko();g!==Yt.last&&(Yt.last.length===g.length&&(Yt.undo.push(Yt.last),Yt.undo.length>200&&Yt.undo.shift(),Yt.redo=[]),Yt.last=g,oi())}function cl(){Yt.undo=[],Yt.redo=[],Yt.last=Ko(),oi()}function oi(){_.undoVis&&(_.undoVis.disabled=!Yt.undo.length,_.redoVis.disabled=!Yt.redo.length)}function pi(g){let T=g?Yt.redo:Yt.undo,D=g?Yt.undo:Yt.redo;if(!T.length)return ln(g?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");D.push(Yt.last);let J=T.pop();Yt.busy=!0,l.items.forEach((Q,oe)=>{Q.on=J[oe]==="1"||J[oe]==="S",Q.see=J[oe]==="S"||J[oe]==="s"}),l.refresh(),vs(),Yt.busy=!1,Yt.last=J,oi()}function xr(){let g=new Set(l.selection.map(T=>T.k));for(let T of l.items)T.row?.classList.toggle("sel",g.has(T.k))}function Qo(g){if(!g?.node||!Ae)return;let T=[];for(let D=g.node;D;D=D.up)T.unshift(D);for(let D of T)D.open||Fi(D,!0);g.row?.scrollIntoView({block:"nearest"})}let Ki=()=>{l.showAll(),Nn()};function Qr(g){g=g.trim().toLowerCase();for(let T of Un)T.match=!1;for(let T of l.items)if(T.hit=!g||T.label.toLowerCase().includes(g)||(T.p.g||"").toLowerCase().includes(g),T.hit&&g){let D=[];for(let J=T.node;J;J=J.up)D.unshift(J);for(let J of D)J.match=!0,J.open||Fi(J,!0)}for(let T of l.items)T.row&&(T.row.parentNode.hidden=!T.hit);for(let T of Un)T.row&&T!==En&&(T.row.parentNode.hidden=!!g&&!T.match)}function ji(){let g=l.state;yn(_.sec,g.axis!=="off");let T=(D,J)=>D&&D.setAttribute("aria-checked",String(!!J));if(T(We,g.ortho),T(se,g.edges),T(ye,g.tangent),ye&&(ye.disabled=!g.edges),T(de,g.photo),T(_e,w),Ne&&(T(Ne,qt()),T(ze,Le)),Me&&(Me.value=g.explode,Xe.textContent=Math.round(g.explode*100)+"%"),Ye)for(let D of Ye.children){let J=D.dataset.ax,Q=J===g.axis||J==="off"&&g.axis==="off";yn(D,Q),J!=="off"&&(D.textContent=(Q&&g.flip?"\u2212":"")+J.toUpperCase())}if(st)for(let D of st.children)D.classList.toggle("on",+D.dataset.i===g.preset);if(Ie){let D=g.axis!=="off",[J,Q]=l.cutRange;Ie.disabled=Ue.disabled=!D,D?(Ie.value=(g.at-J)/(Q-J),document.activeElement!==Ue&&(Ue.value=+g.at.toFixed(3))):Ue.value=""}ct&&(ct.disabled=!l.selection.some(D=>D.kind==="face"&&l.entity(D)?.type==="p")),B?.firstChild.classList.toggle("on",g.axis!=="off"),xe?.firstChild.classList.toggle("on",g.photo||g.explode>0||w||!g.edges)}l.on("change",()=>{ji(),es(),jo(),vr()});let eo=0,Qi=!1;function es(){!e.hash||Qi||(clearTimeout(eo),eo=setTimeout(()=>{let g=l.getState(),T=new URLSearchParams(location.hash.slice(1));T.set("view",btoa(JSON.stringify(g)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+T.toString())}catch{}},400))}function ea(){try{let g=new URLSearchParams(location.hash.slice(1)).get("view");return g?JSON.parse(atob(g)):null}catch{return null}}let ta=()=>new URLSearchParams(location.hash.slice(1)).get("m"),to=g=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=g,r.firstChild.hidden=!0},x=(g="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=g},L=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof Ee<"u"&&(Ee.hidden=!0)},P=(g,T)=>new URL(g,T||location.href).href,Y=g=>(g/1048576).toFixed(g<10485760?1:0)+" MB",Ee=j("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},j("i"));s.append(Ee);function me(g="Loading\u2026",T=null){if(!l.model)return x(g);Ee.hidden=!1,Ee.dataset.tip=g,Ee.classList.toggle("cv-indet",T===null),Ee.firstChild.style.width=T===null?"":Math.max(3,T*100).toFixed(1)+"%"}let Ge=(g,T)=>{(g>2e6||l.model)&&me(T?`Loading ${Y(g)} of ${Y(T)}\u2026`:`Loading ${Y(g)}\u2026`,T?g/T:null)},De=8e6;async function Be(g){let T=A.get(g);T||(T={p:nl(g,Ge).then(Q=>il(Q,g))},T.p.catch(()=>A.delete(g))),A.delete(g),A.set(g,T);let D=(await T.p).model;T.m=D,T.tris=D._tris||0;let J=0;for(let[Q,oe]of[...A.entries()].reverse())J+=oe.tris||0,J>De&&oe.m&&oe.m!==D&&oe.m!==M&&A.delete(Q);return D}function fe(g,T,D){M=g;let J=!l.model;l.load(g,{keepView:T}),F=e.title||(b&&p?p.title:"")||g.title||F,N&&(N.textContent=F),t!=="full"&&F&&s.setAttribute("aria-label",F+" (3-D view)"),Jo(g),Je(g),cl(),Ei();let Q=g.results?.[0]?.look;if(J){let Ce=e.hash?ea():null;Ce?(Qi=!0,l.setState(Ce),Qi=!1,Nn()):e.view?ke(e.view):Q&&l.view(Q)}let oe=g._tris||0;Z&&(Z.textContent=[g.v?"v"+g.v:"",g.time,g.note,g.parts.length+(g.parts.length===1?" body":" bodies"),oe>=1e5?(oe/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),N.dataset.tip=Z.textContent,Z.hidden=!0),oe>Rx&&t==="full"?(m.textContent="",m.append(j("b",{text:"Large model"}),`: ${(oe/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${oe>1e7?" Highlighting under the pointer is off at this size.":""} `,Ut("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(Os),Os=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),w&&fn(),ji(),kt(),L(),ll({event:"load",title:F,parts:g.parts.length,src:D})}function ke(g){/^section-?[xyz]$/.test(g)?l.section({axis:g.slice(-1)}):/^preset-?\d+$/.test(g)?l.preset(+g.replace(/\D/g,"")-1):l.view(g)}function Je(g){st&&(st.textContent="",g.views?.length&&st.append(j("i",{text:"From the file"})),(g.views||[]).forEach((T,D)=>st.append(H(T.n||"Section "+(D+1),D<9?String(D+1):"",()=>{ut(),l.preset(D)},{"data-i":D}))))}async function yt(g){if(typeof g!="string"||!(e.maxMB>0))return;let T=0;try{T=+(await fetch(g,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!T||T<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(D=>r.lastChild.append(Ut(`Load the 3-D model (${Y(T)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:D}))),r.classList.remove("cv-gate"))}async function et(g,T=!1){let D=++k;try{if(await yt(g),D!==k)return;me();let J=typeof g=="string"?g:g&&g.name||"",Q=await il(await nl(g,Ge),J);if(D!==k)return;Q.kind==="index"?(b={...Q.index,base:typeof g=="string"?P(g):location.href},nt(),await dt(ta()||e.model||b.models[0].id)):(b=null,p=null,v=typeof g=="string"?P(g):"",G&&(G.hidden=!0,N.hidden=!1),W&&(W.hidden=!0,he.hidden=!0),fe(Q.model,T,J))}catch(J){D===k&&it("This model could not be loaded: "+J.message),console.error(J)}}function it(g){l.model?(Ee.hidden=!0,ln(g)):to(g)}function nt(){if(G){G.textContent="",G.hidden=b.models.length<2;for(let g of b.models)G.append(Ut(g.title||g.id,"Open "+(g.title||g.id),{"data-id":g.id,"aria-pressed":"false",onclick:()=>dt(g.id)}))}}async function dt(g,T){let D=b.models.find(ge=>ge.id===g)||b.models[0],J=!!p&&p.id===D.id,Q=D.versions||[{v:1,file:D.file}],oe=Q.find(ge=>ge.v===T)||Q[Q.length-1],Ce=++k;me(`Loading v${oe.v}${oe.name?" \xB7 "+oe.name:""}\u2026`);try{let ge=await Be(P(oe.file,b.base));if(Ce!==k)return;let Fe=J?l.selection.map(Ht=>({...Ht,n:l.items[Ht.k]?.p.n})):[];p=D,ge.v=ge.v??oe.v,ge.note=ge.note||oe.note||"",ge.time=ge.time||oe.time||"";let Vt=l.model&&!J?l.cam.R:0;if(fe(ge,!!M||!!e.hash&&!!ea()),Vt&&(l.cam.R>2*Vt||l.cam.R<Vt/2)&&(l.section(null),l.view(ge.results?.[0]?.look||"iso")),Fe.length&&l.setSelection(Fe.filter(Ht=>l.items[Ht.k]?.p.n===Ht.n).map(({n:Ht,...xs})=>xs)),$&&xt(Q,oe.v),G)for(let Ht of G.children)yn(Ht,Ht.dataset.id===D.id);if(G&&N){N.hidden=!G.hidden&&F===(D.title||D.id);for(let Ht of G.children)Ht.dataset.tip=Ht.dataset.id===D.id?N.dataset.tip:"Open "+Ht.textContent}if(e.hash&&b.models.length>1&&ta()!==D.id){let Ht=new URLSearchParams(location.hash.slice(1));Ht.set("m",D.id),Ht.delete("view"),location.hash=Ht.toString()}}catch(ge){Ce===k&&it("This model could not be loaded: "+ge.message)}}function xt(g,T){let D=g.find(Q=>Q.v===T),J=g.length>1&&T===g[g.length-1].v;$.textContent=`v${T}${D?.name?" \xB7 "+D.name:""}${J?" (newest)":""} \u25BE`,$.dataset.tip=(D?.note?D.note+" \xB7 ":"")+(D?.time?D.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",W.hidden=g.length<2,he.hidden=g.length<2,_e&&(_e.hidden=g.length<2),zt.hidden||Tt()}let zt=j("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function Tt(){if(p?.versions){if(p.id==="live"&&Fn)try{let g=await fetch(P("versions",P(Fn)),{cache:"no-store"});g.ok&&(p.versions=await g.json())}catch{}zt.textContent="";for(let g of[...p.versions].reverse()){let T=j("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(g.v===M?.v),"data-tip":[g.note,g.time].filter(Boolean).join(" \xB7 "),onclick:()=>{Nt(!1),g.v!==M?.v&&dt(p.id,g.v)}},g.thumb?j("img",{src:P(g.thumb,b.base),alt:"",loading:"lazy",decoding:"async"}):j("i",{class:"cv-vnone",text:"v"+g.v}),j("b",{text:`v${g.v}`}),j("span",{text:g.name||""}));zt.append(T)}}}function Nt(g=zt.hidden){zt.hidden=!g,$?.setAttribute("aria-expanded",String(g)),yn($,g),g&&Tt().then(()=>zt.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let At=g=>{if(!p?.versions)return;let T=p.versions,D=T.findIndex(J=>J.v===M.v)+g;D>=0&&D<T.length&&dt(p.id,T[D].v)};async function fn(){if(!w){l.compare(null);return}let g=R;if(p?.versions){let D=p.versions,J=D.findIndex(Q=>Q.v===M.v);g=J>0?await Be(P(D[J-1].file,b.base)):null}let T=l.compare(g);Z&&T&&(Z.innerHTML=Sx(Z.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${T.added} new or changed (green)</span>, <span class="del">${T.removed} as they were (red)</span>`),Z&&(Z.hidden=!T)}let pn=()=>{!he||he.hidden||(w=!w,yn(he,w),fn(),ji())},Fn=null;function Oi(g){Fn=g;let T=new EventSource(g),D=0;return T.addEventListener("model",async J=>{let Q=JSON.parse(J.data);D++;let oe=null;try{let Fe=await fetch(P("versions",P(g)),{cache:"no-store"});Fe.ok&&(oe=await Fe.json())}catch{}if(Array.isArray(oe)&&oe.length&&t==="full")return A.delete(P(Q.file,P(g))),b={models:[{id:"live",title:e.title||"",versions:oe}],base:P(g)},f.hidden=!0,dt("live",Q.v);let Ce=await Be(P(Q.file));R=M,Ce.v=Q.v,Ce.time=Q.time,Ce.note=Q.note||Ce.note;let ge=l.selection.map(Fe=>({...Fe,n:l.items[Fe.k]?.p.n}));fe(Ce,!!l.model),l.setSelection(ge.filter(Fe=>l.items[Fe.k]?.p.n===Fe.n).map(({n:Fe,...Vt})=>Vt)),he&&D>1&&(he.hidden=!1,_e&&(_e.hidden=!1)),f.hidden=!0}),T.addEventListener("log",J=>{let Q=JSON.parse(J.data);Q.level==="error"&&(f.textContent=Q.text,f.hidden=!1,L())}),T.onerror=()=>{Z&&!Z.textContent.includes("(server stopped?)")&&(Z.textContent+=" (server stopped?)",Z.hidden=!1)},T}if(t==="full"){he.onclick=pn,s.append(zt),zt.addEventListener("wheel",D=>{Math.abs(D.deltaY)>Math.abs(D.deltaX)&&zt.scrollWidth>zt.clientWidth&&(zt.scrollLeft+=D.deltaY,D.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",D=>{!zt.hidden&&!zt.contains(D.target)&&!$.contains(D.target)&&Nt(!1)},!0),_.showAll.onclick=Ki,_.expand.onclick=()=>{let D=!Un.slice(1).every(J=>J.open);for(let J of Un)J!==En&&Fi(J,D);_.expand.textContent=D?"Collapse":"Expand"},He.oninput=()=>Qr(He.value);let g=(D,J)=>{if(Te.classList.toggle("closed",!D),yn(_.parts,D),_.parts.setAttribute("aria-expanded",String(D)),J)try{localStorage.setItem("cadview.parts",D?"1":"0")}catch{}};_.parts.onclick=()=>g(Te.classList.contains("closed"),!0);let T=!1;try{T=localStorage.getItem("cadview.parts")==="1"}catch{}g(T&&i.clientWidth>760)}function ei(g){if(g==="off")return l.section(null);g===l.state.axis?(l.flipCut(),l.faceCut()):l.section({axis:g})}let On=null;function ts(g){if(t==="none"||Ot||/^(INPUT|TEXTAREA|SELECT)$/.test(g.target.tagName)||!i.contains(document.activeElement)&&document.activeElement!==document.body||g.key===" "&&g.target.tagName==="BUTTON")return;let T=g.key.length===1?g.key.toLowerCase():g.key,D=g.shiftKey,J=g.code,Q=g.ctrlKey||g.metaKey,oe={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key],Ce;if(Q){if(T==="z"||T==="y")return g.preventDefault(),pi(T==="y"||D);if(!oe)return;if(D){let ge=s.clientHeight*.1;Ce=()=>l.pan(-oe[0]*ge,-oe[1]*ge)}else{let ge=5*Math.PI/180;Ce=()=>l.turn(oe[0]*ge,oe[1]*ge)}}else if(g.altKey)Ce={KeyX:()=>ei("x"),KeyY:()=>ei("y"),KeyZ:()=>ei("z"),KeyG:()=>l.ghostStep(),Digit0:()=>ei("off")}[J];else if(D&&_f[J])Ce=()=>{l.section(null),l.view(_f[J])};else if(oe){let ge=(D?90:15)*Math.PI/180;Ce=()=>l.turn(oe[0]*ge,oe[1]*ge)}else D?Ce={z:()=>l.zoom(.8),n:()=>l.snap(),y:Ki,t:Tn,i:Bi,s:()=>Lt(),x:()=>yr(B),v:()=>yr(ne),"?":()=>Qn(),"{":()=>At(-1),"}":()=>At(1)}[T]:/^[1-9]$/.test(T)&&l.model?.views?.[+T-1]?Ce=()=>l.preset(+T-1):Ce={f:()=>l.fit(),n:ms,z:()=>l.zoom(1.25),w:()=>{l.zoomBox(!0),ln("Drag a box to zoom to (Esc to cancel)")},y:rn,s:()=>no(),"[":()=>t==="full"&&nn()," ":()=>{l.clearSelection(),O&&(U.length=0,kt())},o:()=>l.setOrtho(!l.state.ortho),e:()=>l.setEdges(!l.state.edges),g:()=>l.setPhoto(!l.state.photo),c:()=>pn(),r:()=>_t(),Enter:()=>{E.hidden||Lt()},PageUp:()=>At(-1),PageDown:()=>At(1),Escape:()=>{zt.hidden?l.zoomBoxArmed?l.zoomBox(!1):Se?I():qe?ut():Xn.hidden?E.hidden?O&&U.length?(U.length=0,kt()):O?nn(!1):l.items.some(ge=>ge.see)?l.clearSeeThrough():l.clearSelection():_t(!1):Qn(!1):Nt(!1)},",":()=>l.roll(15*Math.PI/180),".":()=>l.roll(-15*Math.PI/180),"+":()=>l.zoom(.85),"=":()=>l.zoom(.85),"-":()=>l.zoom(1/.85),"?":()=>Qn()}[T];Ce&&(g.preventDefault(),Ce())}let mi=()=>new Set(l.selection.map(g=>g.k));function rn(){let g=mi();if(!g.size)return ln("Select a part, face or edge first, then press Y");for(let T of g)l.items[T].on=l.under;Nn()}function Tn(){let g=mi();if(!g.size)return ln("Select a part, face or edge first, then press Shift+T");let T=![...g].every(D=>l.items[D].see);l.setSeeThrough([...g],T),l.clearSelection()}function Bi(){if(l.items.some(T=>T.see))return l.clearSeeThrough();let g=mi();if(!g.size)return ln("Select a part, face or edge first, then press Shift+I");l.setSeeThrough(l.items.filter(T=>l.shown(T)&&!g.has(T.k)).map(T=>T.k),!0)}function yr(g){if(!g)return;let T=g.firstChild;T.getAttribute("aria-pressed")!=="true"&&T.click()}let _r=null;s.addEventListener("pointermove",g=>{_r={x:g.clientX,y:g.clientY}});function no(){let g=s.getBoundingClientRect();l.emit("menu",_r||{x:g.left+g.width/2,y:g.top+g.height/2})}window.addEventListener("keydown",ts);let Wh=()=>l.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Wh),new MutationObserver(Wh).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",g=>{g.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",g=>{g.preventDefault(),s.classList.remove("cv-drop");let T=g.dataTransfer.files[0];T&&et(T)});function ll(g){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(g))},"*")}catch{}}let Xh=()=>Uh(l.selection.map(g=>l.entity(g)).filter(Boolean));window.addEventListener("message",async g=>{if(g.source!==window.parent||!g.data||!g.data.cadview)return;let T=g.data.cadview,D=Q=>g.source.postMessage({cadview:{id:T.id,result:Q}},g.origin==="null"?"*":g.origin),J={view:Q=>ke(Q),section:Q=>l.section(Q),explode:Q=>l.setExplode(Q),edges:Q=>l.setEdges(Q),tangent:Q=>l.setTangent(Q),photo:Q=>l.setPhoto(Q),ortho:Q=>l.setOrtho(Q),only:Q=>{l.only(Q),Nn()},showAll:Ki,select:Q=>l.select(Q),getState:()=>l.getState(),setState:Q=>l.setState(Q),selection:()=>l.selection,measure:()=>Xh().rows,snapshot:async Q=>{let oe=await Yo(l,Q||{});return{width:oe.width,height:oe.height,pxPerUnit:oe.pxPerUnit,png:await oe.blob.arrayBuffer(),ids:oe.ids&&oe.ids.buffer}}};if(J[T.do])try{D(await J[T.do](T.arg))}catch(Q){D({error:Q.message})}}),l.theme();let hl={viewer:l,cube:Oe,undoVis:pi,open:et,live:Oi,snapshot:g=>Yo(l,g),show:dt,toggleShot:_t,applyView:ke,measure:Xh,sketchMode:Lt,sketch:null};if(e.src?et(e.src).then(()=>{e.live&&Oi(e.live)}):e.live?Oi(e.live):e.sketch||to(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[g,T]=e.sketch.split("/");g&&T&&Lt(g,T)}return hl}function Mf(){if(document.getElementById("cv-style"))return;let i=document.createElement("style");i.id="cv-style",i.textContent=Zh,document.head.append(i)}var wf="http://127.0.0.1:8779",al=i=>i!=null&&i!=="0"&&i!=="false";function Sf(i){return{src:i("src"),ui:i("ui")||void 0,view:i("view")||void 0,title:i("title")||void 0,model:i("model")||void 0,live:i("live")||void 0,edges:i("edges")===null?void 0:al(i("edges")),tangent:al(i("tangent")),wheel:i("wheel")||void 0,maxMB:i("max-mb")===null?void 0:+i("max-mb"),hover:i("hover")===null?void 0:al(i("hover")),mode:i("mode")||void 0,sketchpad:/^(1|on|true)$/.test(i("sketchpad")||"")?wf:i("sketchpad")||void 0,sketch:i("sketch")||void 0}}function Ef(i,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),n=i.sketchpad&&i.sketchpad!=="0",s=i.mode==="public"||i.sketchpad==="0"?"public":i.mode==="internal"||n||t?"internal":"public",r=s!=="internal"?void 0:n?i.sketchpad:i.sketch&&t?location.origin:wf;return{...i,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Mf(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let i=Sf(e=>this.getAttribute(e));i.src&&(i.src=new URL(i.src,document.baseURI).href),this.app=Gh(this,{...Ef(i,!1),ui:i.ui||"min",wheel:i.wheel||"ctrl",maxMB:i.maxMB??15})}});var bf=()=>{let i=document.getElementById("cadview");if(!i||i.app)return;Mf();let e=new URLSearchParams(location.search),t=Sf(s=>e.get(s));!t.src&&i.dataset.src&&(t.src=i.dataset.src);let n=!0;try{n=window.top!==window}catch{}i.app=Gh(i,{...Ef(t,!0),hash:!n||al(e.get("hash"))}),window.cadview=i.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bf):bf());export{nl as bytesOf,Fh as createViewer,Gh as mountApp,il as parse,Yo as snapshot};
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

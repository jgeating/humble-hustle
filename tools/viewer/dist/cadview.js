var Km=Object.defineProperty;var Qm=(n,e)=>{for(var t in e)Km(n,t,{get:e[t],enumerable:!0})};var Ou=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
.cv-chip.cv-natural { position: absolute; width: max-content; max-width: none; } .cv-natural .cv-tabs { flex-wrap: nowrap; }
.cv-chip.cv-rows { flex-wrap: wrap; height: auto; row-gap: 2px; } .cv-rows .cv-tabs { order: 9; flex: 1 0 100%; }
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
.cv-verfly { position: absolute; left: 10px; right: 10px; top: max(var(--cv-top, 0px), var(--cv-under, 0px)); z-index: 8; border-radius: 10px; display: flex; gap: 8px; overflow-x: auto; padding: 10px 12px 12px;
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
.cv-side { position: absolute; left: 10px; top: var(--cv-under, 56px); z-index: 5; width: min(310px, calc(100% - 20px)); max-height: calc(100% - var(--cv-under, 56px) - 86px); box-sizing: border-box; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 6px 22px rgb(0 0 0 / .14); display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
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
/* long names wrap to a second line: similar screws differ at the end of the name */
.cv-tree .nm { flex: 1; min-width: 0; margin: 3px; line-height: 1.3; max-height: 2.6em; overflow: hidden; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; cursor: pointer; }
.cv-nohit { padding: 8px 14px 14px; color: var(--cv-muted); }
.cv-tree .nm.grp { font-weight: 600; }
.cv-tree .row:has(.vis.off) .nm { color: var(--cv-muted); }
.cv-tree .sw { width: 10px; height: 10px; border-radius: 2px; flex: none; border: 1px solid var(--cv-line); margin-right: 2px; }
.cv-tree .ct { color: var(--cv-muted); font-size: 11px; flex: none; padding: 0 3px; }
.cv-tree .only { flex: none; padding: 3px 6px; font-size: 11px; color: var(--cv-muted); visibility: hidden; border: 1px solid var(--cv-line); background: var(--cv-panel); }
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
.cv-full .cv-stack .cv-tools, .cv-full .cv-stack.cv-view .cv-tools { top: calc(var(--cv-under, 56px) - 2px); }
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
.cv-tools.cv-open { z-index: 8; }   /* an open menu lies over the view cube, the measurements and the messages */
.cv-menu { position: relative; }
.cv-pop { position: absolute; left: 0; top: calc(100% + 5px); z-index: 6; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 5px;
  box-shadow: 0 8px 28px rgb(0 0 0 / .18); min-width: 236px; display: grid; gap: 1px; box-sizing: border-box; overflow: auto; }
.cv-foot { display: none; position: sticky; bottom: -5px; z-index: 1; height: 40px; margin: -40px -5px 0; padding-bottom: 6px; box-sizing: border-box; align-items: end; justify-content: center; pointer-events: none; color: var(--cv-muted); font-size: 11.5px; font-weight: 600; background: linear-gradient(transparent, var(--cv-panel) 55%); }
.cv-below { scroll-padding-bottom: 36px; } .cv-below > .cv-foot { display: flex; }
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
.cv .cv-ib.cv-fullbtn, .cv .cv-ib.cv-named { width: auto; display: inline-flex; align-items: center; gap: 6px; padding: 0 7px; }
.cv .cv-fullbtn svg, .cv .cv-named svg { width: 16px; height: 16px; flex: none; }
.cv-tight .cv-fullbtn span, .cv-tight .cv-named span { display: none; }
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

/* notes on the model (notes.js): numbered pins, the card beside one, the list in the Notes menu */
.cv-view.cv-noting canvas { cursor: crosshair; }
.cv-notes { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 2; }
.cv .cv-notepin { position: absolute; left: 0; top: 0; min-width: 24px; height: 24px; box-sizing: border-box; padding: 0 5px; display: grid; place-items: center; pointer-events: auto; font: 650 12px/1 var(--cv-f); color: #fff; background: #d0453a; border: 2px solid #fff; border-radius: 12px; box-shadow: 0 1px 5px rgb(0 0 0 / .4); }
.cv .cv-notepin:hover, .cv .cv-notepin.on { background: #a82f25; border-color: #fff; outline: 2px solid #d0453a; } .cv .cv-notepin.back { opacity: .35; } .cv .cv-notepin.done { background: #6b7672; }
.cv .cv-notepin.fresh::after, .cv-notes .fresh::after { content: ''; position: absolute; right: -5px; top: -5px; width: 9px; height: 9px; border-radius: 50%; background: #2f7de1; border: 2px solid #fff; }
.cv-notecard { position: absolute; z-index: 6; width: 290px; max-width: calc(100% - 16px); max-height: calc(100% - 16px); overflow: auto; box-sizing: border-box; padding: 10px 12px 12px; display: grid; gap: 7px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; box-shadow: 0 8px 28px rgb(0 0 0 / .22); }
.cv-notecard p { margin: 0; font-size: 13.5px; line-height: 1.4; white-space: pre-wrap; overflow-wrap: anywhere; } .cv-notecard small, .cv-notelist small { color: var(--cv-muted); font-size: 11.5px; line-height: 1.35; }
.cv-notecard textarea { font: 13.5px/1.4 var(--cv-f); color: var(--cv-ink); background: var(--cv-bg); border: 1px solid var(--cv-line); border-radius: 7px; padding: 7px 9px; resize: vertical; min-height: 62px; } .cv-notecard .cv-find { margin: 0; }
.cv-notecard .cv-row { display: flex; flex-wrap: wrap; gap: 6px; } .cv-reply { border-left: 3px solid var(--cv-accent); padding-left: 9px; } .cv-reply.mine { border-color: var(--cv-line); }
.cv-notespop { width: 330px; } .cv-notelist { display: grid; gap: 6px; padding: 2px 6px 6px; } .cv-notelist .cv-none1 { margin: 2px 2px 4px; color: var(--cv-muted); line-height: 1.4; }
.cv-noterows { display: grid; gap: 2px; max-height: 46vh; overflow: auto; } .cv-noterows:empty { display: none; }
.cv .cv-noterow { display: flex; gap: 9px; align-items: flex-start; text-align: left; white-space: normal; background: none; border-color: transparent; padding: 7px 6px; } .cv .cv-noterow:hover { background: var(--cv-soft); }
.cv-noterow i { flex: none; min-width: 20px; height: 20px; box-sizing: border-box; padding: 0 4px !important; display: grid !important; place-items: center; font: 650 11px/1 var(--cv-f) !important; color: #fff !important; background: #d0453a; border-radius: 10px; } .cv-noterow i.done { background: #6b7672; }
.cv-noterow span { min-width: 0; display: grid; gap: 2px; } .cv-noterow b { font-weight: 500; font-size: 13px; line-height: 1.35; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; } .cv-noterow.fresh small { color: var(--cv-accent); font-weight: 600; }
.cv .cv-mb { position: relative; } .cv-mb sup { position: absolute; right: 0; top: 0; min-width: 13px; height: 13px; box-sizing: border-box; padding: 0 3px; font: 700 9px/13px var(--cv-f); text-align: center; color: #fff; background: #d0453a; border-radius: 7px; } .cv-mb sup.fresh { background: #2f7de1; }

/* motions: the play bar, bottom middle; what else sits there moves up */
.cv-play { position: absolute; left: 50%; transform: translateX(-50%); bottom: 10px; z-index: 4; display: flex; align-items: center; gap: 6px; max-width: calc(100% - 170px); box-sizing: border-box; padding: 4px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 12px; box-shadow: 0 2px 10px rgb(0 0 0 / .1); }
.cv .cv-playbtn { display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 14px 0 12px; font-size: 13.5px; font-weight: 620; white-space: nowrap; border-radius: 9px; background: var(--cv-accent); border-color: var(--cv-accent); color: var(--cv-accent-ink); flex: 0 0 auto; }
.cv .cv-playbtn[aria-pressed="true"] { background: var(--cv-accent); color: var(--cv-accent-ink); } .cv-playbtn:hover { filter: brightness(1.08); }
.cv-playbtn i { width: 0; height: 0; border: solid transparent; border-width: 6px 0 6px 10px; border-left-color: currentColor; } .cv-playbtn.on i { width: 4px; height: 12px; border: solid currentColor; border-width: 0 3px; box-sizing: content-box; }
.cv-play input[type="range"] { flex: 1 1 150px; width: 150px; min-width: 60px; accent-color: var(--cv-accent); margin: 0 4px; }
.cv-play select { font: inherit; max-width: 170px; height: 30px; color: var(--cv-ink); background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 7px; }
.cv .cv-rate { min-width: 46px; height: 30px; font-variant-numeric: tabular-nums; } .cv .cv-play .cv-ib { background: none; border-color: transparent; box-shadow: none; } .cv .cv-play .cv-ib:disabled { opacity: .35; }
.cv-hasplay .cv-scale, .cv-hasplay .cv-underbar { bottom: 64px; } .cv-hasplay .cv-banner:not(.brief) { bottom: 64px; } .cv-hasplay.cv-hasres .cv-banner:not(.brief), .cv-hasplay.cv-hasres .cv-underbar { bottom: 182px; }
.cv-min .cv-play { left: 64px; transform: none; padding: 3px; max-width: calc(100% - 74px); } .cv-min .cv-playbtn { height: 30px; font-size: 12.5px; }
@media (max-width: 760px) { .cv-hasplay .cv-measure { bottom: 64px; } .cv-play { max-width: calc(100% - 100px); } .cv-play input[type="range"] { width: 70px; } }
.cv-play .cv-ib { flex: none; } @media (max-width: 480px) { .cv .cv-rate { display: none; } }
/* the models of an index: the one on screen stands out */
.cv .cv-chip .cv-tabs button { font-weight: 560; } .cv .cv-chip .cv-tabs button[aria-pressed="true"] { background: var(--cv-accent); color: var(--cv-accent-ink); }

/* Explain (MODULES.md): the menu of modules and preset views, a module's panel, the caption of a preset */
.cv-explain { display: grid; gap: 2px; } .cv-pop.cv-expop { width: 372px; } .cv-explain > .cv-hint { padding: 0 8px 6px; }
.cv-exmods { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; padding: 3px 6px 6px; }
.cv .cv-exmod { display: grid; justify-items: center; gap: 6px; padding: 10px 6px 9px; font-weight: 600; border-radius: 8px; } .cv-exmod svg { width: 22px; height: 22px; color: var(--cv-accent); } .cv .cv-exmod[aria-pressed="true"] svg { color: inherit; }
.cv .cv-explain .cv-svb { white-space: normal; align-content: start; height: 100%; } .cv .cv-explain .cv-svb[aria-pressed="true"] { background: var(--cv-soft); border-color: var(--cv-accent); color: var(--cv-ink); box-shadow: inset 0 0 0 1px var(--cv-accent); }
.cv-explain .cv-svb span { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; } .cv-explain .cv-svb img:not([src]) { visibility: hidden; }
.cv-pop .cv-exrow { padding: 4px 6px 5px; }
.cvm-panel { position: absolute; right: 10px; top: var(--cv-top, 56px); max-height: calc(100% - var(--cv-top, 56px) - 10px); z-index: 5; width: 300px; box-sizing: border-box; display: flex; flex-direction: column; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 12px; box-shadow: 0 2px 14px rgb(0 0 0 / .12); overflow: hidden; }
.cvm-head { display: flex; align-items: center; gap: 4px; padding: 9px 8px 7px 14px; } .cvm-head b { flex: 1; font-size: 15px; font-weight: 650; } .cvm-fold::before { content: '\u2013'; }
.cvm-body { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 0 14px 12px; display: grid; gap: 9px; align-content: start; } .cvm-body p { margin: 0; } .cvm-body h4 { margin: 7px 0 -3px; font-size: 12px; font-weight: 600; color: var(--cv-muted); }
.cvm-say { font-size: 14.5px; line-height: 1.4; min-height: 2.8em; } .cvm-wait { color: var(--cv-muted); } .cvm-warn { color: var(--cv-warn); font-weight: 560; margin: 0; }
.cvm-foot { padding: 8px 14px 10px; border-top: 1px solid var(--cv-line); color: var(--cv-muted); font-size: 11.5px; } .cvm-foot:empty { display: none; } .cvm-foot summary { cursor: pointer; } .cvm-foot ul { margin: 6px 0 0; padding-left: 16px; display: grid; gap: 3px; } .cvm-foot p { margin: 0 0 5px; }
.cvm-row { display: flex; justify-content: space-between; gap: 10px; } .cvm-check { display: flex; align-items: center; gap: 7px; cursor: pointer; } .cvm-check input, .cvm-body input[type=range] { accent-color: var(--cv-accent); margin: 0; }
.cvm-list { display: grid; gap: 2px; } .cv .cvm-list button { text-align: left; background: none; border-color: transparent; padding: 7px 8px; white-space: normal; line-height: 1.25; } .cv .cvm-list button:hover { background: var(--cv-soft); }
.cvm-chips { display: flex; flex-wrap: wrap; gap: 4px; } .cv .cvm-chips button { padding: 6px 8px; font-size: 12px; font-weight: 450; }
.cv .cvm-list button[aria-pressed="true"], .cv .cvm-chips button[aria-pressed="true"] { background: color-mix(in srgb, var(--cv-accent) 16%, transparent); color: var(--cv-accent); border-color: transparent; font-weight: 600; }
.cvm-folded .cvm-body, .cvm-folded .cvm-foot { display: none; } .cvm-folded .cvm-fold::before { content: '+'; }
/* what sits on the right moves in beside the panel, what sits at the foot above the caption */
.cv { --cv-modw: 0px; --cv-modh: 0px; --cv-caph: 0px; } .cv-hasmod .cv-cube { right: calc(14px + var(--cv-modw)); } .cv .cv-flip, .cv-hasmod .cv-measure { right: calc(10px + var(--cv-modw)); }
.cv-cap { position: absolute; left: calc((100% - var(--cv-modw)) / 2); transform: translateX(-50%); bottom: calc(10px + var(--cv-modh)); z-index: 4; width: max-content; max-width: min(720px, calc(100% - var(--cv-modw) - 116px)); box-sizing: border-box; display: flex; align-items: center; gap: 8px; padding: 8px 8px; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 12px; box-shadow: 0 4px 18px rgb(0 0 0 / .14); }
.cv-captext { min-width: 0; flex: 1; padding: 0 4px; } .cv-captext p { margin: 0 0 2px; display: flex; gap: 10px; align-items: baseline; } .cv-captext b { font-size: 13px; font-weight: 640; } .cv-captext small { color: var(--cv-muted); font-size: 11.5px; white-space: nowrap; } .cv-capsay { font-size: 15px; line-height: 1.4; display: block; }
.cv .cv-cap .cv-ib { flex: none; background: none; box-shadow: none; } .cv .cv-cap .cv-ib:hover { background: var(--cv-soft); } .cv-cap .cv-x { align-self: start; }
.cv-hascap .cv-play, .cv-hascap .cv-scale, .cv-hascap .cv-underbar, .cv-hascap .cv-banner:not(.brief) { bottom: calc(12px + var(--cv-modh) + var(--cv-caph)); }
.cv-hasmod .cv-play, .cv-hasmod .cv-scale, .cv-hasmod .cv-underbar, .cv-hasmod .cv-banner { left: calc((100% - var(--cv-modw)) / 2); max-width: calc(100% - var(--cv-modw) - 40px); }
.cv-modsheet .cvm-panel { left: 8px; right: 8px; bottom: 8px; top: auto; width: auto; max-height: 40%; } .cv-modsheet:not(.cv-hascap) .cv-play { bottom: calc(12px + var(--cv-modh)); } .cv-modsheet .cv-flip, .cv-modsheet .cv-measure, .cv-modsheet .cv-triad { bottom: calc(10px + var(--cv-modh)); }
@media (max-width: 760px) { .cv-cap { max-width: calc(100% - 16px); width: calc(100% - 16px); gap: 2px; padding: 8px 4px; } .cv-capsay { font-size: 14px; } .cv-hascap .cv-flip, .cv-hascap .cv-triad { bottom: calc(14px + var(--cv-modh) + var(--cv-caph)); } .cv-pop.cv-expop { width: min(372px, calc(100vw - 16px)); } }
.cv-author textarea { font: 11.5px/1.45 ui-monospace, Menlo, monospace; color: var(--cv-ink); background: var(--cv-bg); border: 1px solid var(--cv-line); border-radius: 7px; padding: 7px 9px; resize: vertical; } .cv-author { width: min(420px, calc(100% - 20px)); box-sizing: border-box; } .cv-author .cv-find { margin: 0; }
`;var hu={};Qm(hu,{ACESFilmicToneMapping:()=>Co,AdditiveBlending:()=>Ua,AlwaysStencilFunc:()=>Er,BackSide:()=>yn,Box3:()=>fn,BufferAttribute:()=>tn,BufferGeometry:()=>dn,CatmullRomCurve3:()=>So,Color:()=>bt,ColorManagement:()=>Nt,ConeGeometry:()=>Aa,CylinderGeometry:()=>Eo,DataTexture:()=>yo,DecrementWrapStencilOp:()=>Wa,DirectionalLight:()=>Ks,DoubleSide:()=>Dn,EdgesGeometry:()=>Ar,Float32BufferAttribute:()=>qt,FloatType:()=>wi,FrontSide:()=>_i,Group:()=>xn,HemisphereLight:()=>Ir,IncrementWrapStencilOp:()=>Ga,InstancedMesh:()=>ba,KeepStencilOp:()=>Li,Line:()=>wo,LineBasicMaterial:()=>bo,LineMaterial:()=>sr,LineSegments:()=>wa,LineSegments2:()=>gs,LineSegmentsGeometry:()=>es,LinearSRGBColorSpace:()=>Di,Matrix4:()=>wt,Mesh:()=>$t,MeshBasicMaterial:()=>Ni,MeshDepthMaterial:()=>To,MeshNormalMaterial:()=>ka,MeshPhysicalMaterial:()=>Rr,MeshStandardMaterial:()=>Zs,NoToneMapping:()=>bi,NormalBlending:()=>Rs,NotEqualStencilFunc:()=>Io,OrthographicCamera:()=>Is,PCFSoftShadowMap:()=>Ao,PMREMGenerator:()=>ir,PerspectiveCamera:()=>Pn,Plane:()=>di,PlaneGeometry:()=>Qi,Points:()=>Ma,PointsMaterial:()=>Mo,Quaternion:()=>si,Raycaster:()=>Pr,ReplaceStencilOp:()=>nr,SRGBColorSpace:()=>zn,Scene:()=>Ys,ShaderMaterial:()=>ri,SphereGeometry:()=>Cr,Triangle:()=>yi,TubeGeometry:()=>Ca,Vector2:()=>ut,Vector3:()=>J,Vector4:()=>Xt,WebGLRenderTarget:()=>Ui,WebGLRenderer:()=>Uo});var bc="171";var yf=0,wh=1,_f=2;var Mh=1,Ao=2,hs=3,_i=0,yn=1,Dn=2,Ps=0,Rs=1,Ua=2,Sh=3,Eh=4,bf=5,$s=100,wf=101,Mf=102,Sf=103,Ef=104,Tf=200,Af=201,Cf=202,Rf=203,Gl=204,Wl=205,kf=206,If=207,Pf=208,Lf=209,Df=210,Uf=211,Nf=212,Ff=213,Of=214,wc=0,Mc=1,Sc=2,Mr=3,Ec=4,Tc=5,Ac=6,Cc=7,Th=0,Bf=1,zf=2,bi=0,Hf=1,Vf=2,Gf=3,Co=4,Wf=5,Xf=6,qf=7;var Ah=300,Lr=301,Dr=302,Rc=303,kc=304,Na=306,Xl=1e3,qs=1001,ql=1002,hi=1003,$f=1004;var Fa=1005;var Zi=1006,Ic=1007;var er=1008;var us=1009,Ch=1010,Rh=1011,Ro=1012,Pc=1013,tr=1014,wi=1015,ko=1016,Lc=1017,Dc=1018,Ur=1020,kh=35902,Ih=1021,Ph=1022,Bi=1023,Lh=1024,Dh=1025,wr=1026,Sr=1027,Uc=1028,Nc=1029,Uh=1030,Fc=1031;var Oc=1033,Oa=33776,Ba=33777,za=33778,Ha=33779,Bc=35840,zc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,$c=37809,Yc=37810,Zc=37811,jc=37812,Jc=37813,Kc=37814,Qc=37815,ed=37816,td=37817,nd=37818,id=37819,sd=37820,rd=37821,Va=36492,od=36494,ad=36495,Nh=36283,ld=36284,cd=36285,dd=36286;var da=2300,$l=2301,Vl=2302,ph=2400,mh=2401,gh=2402;var Yf=3200,Zf=3201;var hd=0,jf=1,Ls="",zn="srgb",Di="srgb-linear",ha="linear",jt="srgb";var Li=7680,nr=7681;var Ga=34055,Wa=34056;var Io=517;var Er=519,Jf=512,Kf=513,Qf=514,Fh=515,ep=516,tp=517,np=518,ip=519,Yl=35044;var Oh="300 es",ds=2e3,ua=2001,ks=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bu=1234567,po=Math.PI/180,go=180/Math.PI;function As(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Bh(n,e){return(n%e+e)%e}function tg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ng(n,e,t){return n!==e?(t-n)/(e-n):0}function aa(n,e,t){return(1-t)*n+t*e}function ig(n,e,t,i){return aa(n,e,1-Math.exp(-t*i))}function sg(n,e=1){return e-Math.abs(Bh(n,e*2)-e)}function rg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ag(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lg(n,e){return n+Math.random()*(e-n)}function cg(n){return n*(.5-Math.random())}function dg(n){n!==void 0&&(Bu=n);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hg(n){return n*po}function ug(n){return n*go}function fg(n){return(n&n-1)===0&&n!==0}function pg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+i)/2),c=o((e+i)/2),u=r((e-i)/2),p=o((e-i)/2),m=r((i-e)/2),d=o((i-e)/2);switch(s){case"XYX":n.set(a*c,l*u,l*p,a*h);break;case"YZY":n.set(l*p,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*p,a*c,a*h);break;case"XZX":n.set(a*c,l*d,l*m,a*h);break;case"YXY":n.set(l*m,a*c,l*d,a*h);break;case"ZYZ":n.set(l*d,l*m,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zh={DEG2RAD:po,RAD2DEG:go,generateUUID:As,clamp:It,euclideanModulo:Bh,mapLinear:tg,inverseLerp:ng,lerp:aa,damp:ig,pingpong:sg,smoothstep:rg,smootherstep:og,randInt:ag,randFloat:lg,randFloatSpread:cg,seededRandom:dg,degToRad:hg,radToDeg:ug,isPowerOfTwo:fg,ceilPowerOfTwo:pg,floorPowerOfTwo:mg,setQuaternionFromProperEuler:gg,normalize:Zt,denormalize:Yi},ut=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],p=i[2],m=i[5],d=i[8],y=s[0],g=s[3],f=s[6],w=s[1],S=s[4],b=s[7],F=s[2],L=s[5],N=s[8];return r[0]=o*y+a*w+l*F,r[3]=o*g+a*S+l*L,r[6]=o*f+a*b+l*N,r[1]=h*y+c*w+u*F,r[4]=h*g+c*S+u*L,r[7]=h*f+c*b+u*N,r[2]=p*y+m*w+d*F,r[5]=p*g+m*S+d*L,r[8]=p*f+m*b+d*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=c*o-a*h,p=a*l-c*r,m=h*r-o*l,d=t*u+i*p+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return e[0]=u*y,e[1]=(s*h-c*i)*y,e[2]=(a*i-s*o)*y,e[3]=p*y,e[4]=(c*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(i*l-h*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vd.makeScale(e,t)),this}rotate(e){return this.premultiply(Vd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vd=new Tt;function Hh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sp(){let n=fa("canvas");return n.style.display="block",n}var zu={};function Nr(n){n in zu||(zu[n]=!0,console.warn(n))}function rp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function op(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ap(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Hu=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let n={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=mo(s.r),s.g=mo(s.g),s.b=mo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?ha:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Di]:{primaries:e,whitePoint:i,transfer:ha,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var Nt=vg();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,Zl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{eo===void 0&&(eo=fa("canvas")),eo.width=e.width,eo.height=e.height;let i=eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=eo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cs(t[i]/255)*255):t[i]=Cs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xg=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gd(s[o].image)):r.push(Gd(s[o]))}else r=Gd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yg=0,ui=class n extends ks{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qs,s=qs,r=Zi,o=er,a=Bi,l=us,h=n.DEFAULT_ANISOTROPY,c=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=As(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Ah;ui.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],u=l[8],p=l[1],m=l[5],d=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(c-p)<.01&&Math.abs(u-y)<.01&&Math.abs(d-g)<.01){if(Math.abs(c+p)<.1&&Math.abs(u+y)<.1&&Math.abs(d+g)<.1&&Math.abs(h+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,b=(m+1)/2,F=(f+1)/2,L=(c+p)/4,N=(u+y)/4,U=(d+g)/4;return S>b&&S>F?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=L/i,r=N/i):b>F?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=L/s,r=U/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=N/r,s=U/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-d)*(g-d)+(u-y)*(u-y)+(p-c)*(p-c));return Math.abs(w)<.001&&(w=1),this.x=(g-d)/w,this.y=(u-y)/w,this.z=(p-c)/w,this.w=Math.acos((h+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends ks{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ui(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ma=class extends ui{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends ui{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hi,this.minFilter=hi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],p=r[o+0],m=r[o+1],d=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=d,e[t+3]=y;return}if(u!==y||l!==p||h!==m||c!==d){let g=1-a,f=l*p+h*m+c*d+u*y,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let F=Math.sqrt(S),L=Math.atan2(F,f*w);g=Math.sin(g*L)/F,a=Math.sin(a*L)/F}let b=a*w;if(l=l*g+p*b,h=h*g+m*b,c=c*g+d*b,u=u*g+y*b,g===1-a){let F=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=F,h*=F,c*=F,u*=F}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],p=r[o+1],m=r[o+2],d=r[o+3];return e[t]=a*d+c*u+l*m-h*p,e[t+1]=l*d+c*p+h*u-a*m,e[t+2]=h*d+c*m+a*p-l*u,e[t+3]=c*d-a*u-l*p-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),p=l(i/2),m=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*c*u+h*m*d,this._y=h*m*u-p*c*d,this._z=h*c*d+p*m*u,this._w=h*c*u-p*m*d;break;case"YXZ":this._x=p*c*u+h*m*d,this._y=h*m*u-p*c*d,this._z=h*c*d-p*m*u,this._w=h*c*u+p*m*d;break;case"ZXY":this._x=p*c*u-h*m*d,this._y=h*m*u+p*c*d,this._z=h*c*d+p*m*u,this._w=h*c*u-p*m*d;break;case"ZYX":this._x=p*c*u-h*m*d,this._y=h*m*u+p*c*d,this._z=h*c*d-p*m*u,this._w=h*c*u+p*m*d;break;case"YZX":this._x=p*c*u+h*m*d,this._y=h*m*u+p*c*d,this._z=h*c*d-p*m*u,this._w=h*c*u-p*m*d;break;case"XZY":this._x=p*c*u-h*m*d,this._y=h*m*u-p*c*d,this._z=h*c*d+p*m*u,this._w=h*c*u+p*m*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],u=t[10],p=i+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(c-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-t)*c)/h,p=Math.sin(t*c)/h;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wd.copy(this).projectOnVector(e),this.sub(Wd)}reflect(e){return this.sub(Wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wd=new J,Gu=new si,fn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),ml.subVectors(this.max,ea),to.subVectors(e.a,ea),no.subVectors(e.b,ea),io.subVectors(e.c,ea),zs.subVectors(no,to),Hs.subVectors(io,no),xr.subVectors(to,io);let t=[0,-zs.z,zs.y,0,-Hs.z,Hs.y,0,-xr.z,xr.y,zs.z,0,-zs.x,Hs.z,0,-Hs.x,xr.z,0,-xr.x,-zs.y,zs.x,0,-Hs.y,Hs.x,0,-xr.y,xr.x,0];return!Xd(t,to,no,io,ml)||(t=[1,0,0,0,1,0,0,0,1],!Xd(t,to,no,io,ml))?!1:(gl.crossVectors(zs,Hs),t=[gl.x,gl.y,gl.z],Xd(t,to,no,io,ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ws=[new J,new J,new J,new J,new J,new J,new J,new J],Xi=new J,pl=new fn,to=new J,no=new J,io=new J,zs=new J,Hs=new J,xr=new J,ea=new J,ml=new J,gl=new J,yr=new J;function Xd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){yr.fromArray(n,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),l=e.dot(yr),h=t.dot(yr),c=i.dot(yr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var _g=new fn,ta=new J,qd=new J,fi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_g.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);let t=ta.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(qd)),this.expandByPoint(ta.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ms=new J,$d=new J,vl=new J,Vs=new J,Yd=new J,xl=new J,Zd=new J,Tr=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$d.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub($d);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=Vs.dot(this.direction),l=-Vs.dot(vl),h=Vs.lengthSq(),c=Math.abs(1-o*o),u,p,m,d;if(c>0)if(u=o*l-a,p=o*a-l,d=r*c,u>=0)if(p>=-d)if(p<=d){let y=1/c;u*=y,p*=y,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+h}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+h):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+h):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+h);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($d).addScaledVector(vl,p),m}intersectSphere(e,t){Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(i=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(i=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),c>=0?(r=(e.min.y-p.y)*c,o=(e.max.y-p.y)*c):(r=(e.max.y-p.y)*c,o=(e.min.y-p.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,s,r){Yd.subVectors(t,e),xl.subVectors(i,e),Zd.crossVectors(Yd,xl);let o=this.direction.dot(Zd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vs.subVectors(this.origin,e);let l=a*this.direction.dot(xl.crossVectors(Vs,xl));if(l<0)return null;let h=a*this.direction.dot(Yd.cross(Vs));if(h<0||l+h>o)return null;let c=-a*Vs.dot(Zd);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class n{constructor(e,t,i,s,r,o,a,l,h,c,u,p,m,d,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,u,p,m,d,y,g)}set(e,t,i,s,r,o,a,l,h,c,u,p,m,d,y,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=p,f[3]=m,f[7]=d,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/so.setFromMatrixColumn(e,0).length(),r=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*c,m=o*u,d=a*c,y=a*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=m+d*h,t[5]=p-y*h,t[9]=-a*l,t[2]=y-p*h,t[6]=d+m*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*c,m=l*u,d=h*c,y=h*u;t[0]=p+y*a,t[4]=d*a-m,t[8]=o*h,t[1]=o*u,t[5]=o*c,t[9]=-a,t[2]=m*a-d,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*c,m=l*u,d=h*c,y=h*u;t[0]=p-y*a,t[4]=-o*u,t[8]=d+m*a,t[1]=m+d*a,t[5]=o*c,t[9]=y-p*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*c,m=o*u,d=a*c,y=a*u;t[0]=l*c,t[4]=d*h-m,t[8]=p*h+y,t[1]=l*u,t[5]=y*h+p,t[9]=m*h-d,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*h,d=a*l,y=a*h;t[0]=l*c,t[4]=y-p*u,t[8]=d*u+m,t[1]=u,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=m*u+d,t[10]=p-y*u}else if(e.order==="XZY"){let p=o*l,m=o*h,d=a*l,y=a*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=p*u+y,t[5]=o*c,t[9]=m*u-d,t[2]=d*u-m,t[6]=a*c,t[10]=y*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,wg)}lookAt(e,t,i){let s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Gs.crossVectors(i,vi),Gs.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Gs.crossVectors(i,vi)),Gs.normalize(),yl.crossVectors(vi,Gs),s[0]=Gs.x,s[4]=yl.x,s[8]=vi.x,s[1]=Gs.y,s[5]=yl.y,s[9]=vi.y,s[2]=Gs.z,s[6]=yl.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],p=i[9],m=i[13],d=i[2],y=i[6],g=i[10],f=i[14],w=i[3],S=i[7],b=i[11],F=i[15],L=s[0],N=s[4],U=s[8],T=s[12],_=s[1],B=s[5],W=s[9],X=s[13],G=s[2],ae=s[6],q=s[10],ne=s[14],Z=s[3],de=s[7],ye=s[11],ce=s[15];return r[0]=o*L+a*_+l*G+h*Z,r[4]=o*N+a*B+l*ae+h*de,r[8]=o*U+a*W+l*q+h*ye,r[12]=o*T+a*X+l*ne+h*ce,r[1]=c*L+u*_+p*G+m*Z,r[5]=c*N+u*B+p*ae+m*de,r[9]=c*U+u*W+p*q+m*ye,r[13]=c*T+u*X+p*ne+m*ce,r[2]=d*L+y*_+g*G+f*Z,r[6]=d*N+y*B+g*ae+f*de,r[10]=d*U+y*W+g*q+f*ye,r[14]=d*T+y*X+g*ne+f*ce,r[3]=w*L+S*_+b*G+F*Z,r[7]=w*N+S*B+b*ae+F*de,r[11]=w*U+S*W+b*q+F*ye,r[15]=w*T+S*X+b*ne+F*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],u=e[6],p=e[10],m=e[14],d=e[3],y=e[7],g=e[11],f=e[15];return d*(+r*l*u-s*h*u-r*a*p+i*h*p+s*a*m-i*l*m)+y*(+t*l*m-t*h*p+r*o*p-s*o*m+s*h*c-r*l*c)+g*(+t*h*u-t*a*m-r*o*u+i*o*m+r*a*c-i*h*c)+f*(-s*a*c-t*l*u+t*a*p+s*o*u-i*o*p+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=e[9],p=e[10],m=e[11],d=e[12],y=e[13],g=e[14],f=e[15],w=u*g*h-y*p*h+y*l*m-a*g*m-u*l*f+a*p*f,S=d*p*h-c*g*h-d*l*m+o*g*m+c*l*f-o*p*f,b=c*y*h-d*u*h+d*a*m-o*y*m-c*a*f+o*u*f,F=d*u*l-c*y*l-d*a*p+o*y*p+c*a*g-o*u*g,L=t*w+i*S+s*b+r*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=w*N,e[1]=(y*p*r-u*g*r-y*s*m+i*g*m+u*s*f-i*p*f)*N,e[2]=(a*g*r-y*l*r+y*s*h-i*g*h-a*s*f+i*l*f)*N,e[3]=(u*l*r-a*p*r-u*s*h+i*p*h+a*s*m-i*l*m)*N,e[4]=S*N,e[5]=(c*g*r-d*p*r+d*s*m-t*g*m-c*s*f+t*p*f)*N,e[6]=(d*l*r-o*g*r-d*s*h+t*g*h+o*s*f-t*l*f)*N,e[7]=(o*p*r-c*l*r+c*s*h-t*p*h-o*s*m+t*l*m)*N,e[8]=b*N,e[9]=(d*u*r-c*y*r-d*i*m+t*y*m+c*i*f-t*u*f)*N,e[10]=(o*y*r-d*a*r+d*i*h-t*y*h-o*i*f+t*a*f)*N,e[11]=(c*a*r-o*u*r-c*i*h+t*u*h+o*i*m-t*a*m)*N,e[12]=F*N,e[13]=(c*y*s-d*u*s+d*i*p-t*y*p-c*i*g+t*u*g)*N,e[14]=(d*a*s-o*y*s-d*i*l+t*y*l+o*i*g-t*a*g)*N,e[15]=(o*u*s-c*a*s+c*i*l-t*u*l-o*i*p+t*a*p)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,u=a+a,p=r*h,m=r*c,d=r*u,y=o*c,g=o*u,f=a*u,w=l*h,S=l*c,b=l*u,F=i.x,L=i.y,N=i.z;return s[0]=(1-(y+f))*F,s[1]=(m+b)*F,s[2]=(d-S)*F,s[3]=0,s[4]=(m-b)*L,s[5]=(1-(p+f))*L,s[6]=(g+w)*L,s[7]=0,s[8]=(d+S)*N,s[9]=(g-w)*N,s[10]=(1-(p+y))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=so.set(s[0],s[1],s[2]).length(),o=so.set(s[4],s[5],s[6]).length(),a=so.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qi.copy(this);let h=1/r,c=1/o,u=1/a;return qi.elements[0]*=h,qi.elements[1]*=h,qi.elements[2]*=h,qi.elements[4]*=c,qi.elements[5]*=c,qi.elements[6]*=c,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,t.setFromRotationMatrix(qi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ds){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),m,d;if(a===ds)m=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===ua)m=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ds){let l=this.elements,h=1/(t-e),c=1/(i-s),u=1/(o-r),p=(t+e)*h,m=(i+s)*c,d,y;if(a===ds)d=(o+r)*u,y=-2*u;else if(a===ua)d=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},so=new J,qi=new wt,bg=new J(0,0,0),wg=new J(1,1,1),Gs=new J,yl=new J,vi=new J,Wu=new wt,Xu=new si,ji=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-It(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,qu=new J,ro=new si,Ss=new wt,_l=new J,na=new J,Sg=new J,Eg=new si,$u=new J(1,0,0),Yu=new J(0,1,0),Zu=new J(0,0,1),ju={type:"added"},Tg={type:"removed"},oo={type:"childadded",child:null},jd={type:"childremoved",child:null},Ln=class n extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new ji,i=new si,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Tt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_l.copy(e):_l.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(na,_l,this.up):Ss.lookAt(_l,na,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),ro.setFromRotationMatrix(Ss),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tg),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),u=o(e.shapes),p=o(e.skeletons),m=o(e.animations),d=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ln.DEFAULT_UP=new J(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new J,Es=new J,Jd=new J,Ts=new J,ao=new J,lo=new J,Ju=new J,Kd=new J,Qd=new J,eh=new J,th=new Xt,nh=new Xt,ih=new Xt,yi=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$i.subVectors(e,t),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$i.subVectors(s,t),Es.subVectors(i,t),Jd.subVectors(e,t);let o=$i.dot($i),a=$i.dot(Es),l=$i.dot(Jd),h=Es.dot(Es),c=Es.dot(Jd),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(h*l-a*c)*p,d=(o*c-a*l)*p;return r.set(1-m-d,d,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,i,s){return $i.subVectors(i,t),Es.subVectors(e,t),$i.cross(Es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),$i.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ao.subVectors(s,i),lo.subVectors(r,i),Kd.subVectors(e,i);let l=ao.dot(Kd),h=lo.dot(Kd);if(l<=0&&h<=0)return t.copy(i);Qd.subVectors(e,s);let c=ao.dot(Qd),u=lo.dot(Qd);if(c>=0&&u<=c)return t.copy(s);let p=l*u-c*h;if(p<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(ao,o);eh.subVectors(e,r);let m=ao.dot(eh),d=lo.dot(eh);if(d>=0&&m<=d)return t.copy(r);let y=m*h-l*d;if(y<=0&&h>=0&&d<=0)return a=h/(h-d),t.copy(i).addScaledVector(lo,a);let g=c*d-m*u;if(g<=0&&u-c>=0&&m-d>=0)return Ju.subVectors(r,s),a=(u-c)/(u-c+(m-d)),t.copy(s).addScaledVector(Ju,a);let f=1/(g+y+p);return o=y*f,a=p*f,t.copy(i).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},bl={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var bt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=Bh(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=sh(o,r,e+1/3),this.g=sh(o,r,e),this.b=sh(o,r,e-1/3)}return Nt.toWorkingColorSpace(this,s),this}setStyle(e,t=zn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let i=lp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return Nt.fromWorkingColorSpace(Kn.copy(this),e),Math.round(It(Kn.r*255,0,255))*65536+Math.round(It(Kn.g*255,0,255))*256+Math.round(It(Kn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.fromWorkingColorSpace(Kn.copy(this),t);let i=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Nt.workingColorSpace){return Nt.fromWorkingColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=zn){Nt.fromWorkingColorSpace(Kn.copy(this),e);let t=Kn.r,i=Kn.g,s=Kn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(bl);let i=aa(Ws.h,bl.h,t),s=aa(Ws.s,bl.s,t),r=aa(Ws.l,bl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new bt;bt.NAMES=lp;var Ag=0,Ji=class extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=As(),this.name="",this.type="Material",this.blending=Rs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Wl,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Er,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wl&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Er&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ni=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vn=new J,wl=new ut,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yl,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yl&&(e.usage=this.usage),e}};var ga=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var va=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qt=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cg=0,Pi=new wt,rh=new Ln,co=new J,xi=new fn,ia=new fn,In=new J,dn=class n extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?va:ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(xi.min,ia.min),xi.expandByPoint(In),In.addVectors(xi.max,ia.max),xi.expandByPoint(In)):(xi.expandByPoint(ia.min),xi.expandByPoint(ia.max))}xi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)In.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(In));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)In.fromBufferAttribute(a,h),l&&(co.fromBufferAttribute(e,h),In.add(co)),s=Math.max(s,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new J,l[U]=new J;let h=new J,c=new J,u=new J,p=new ut,m=new ut,d=new ut,y=new J,g=new J;function f(U,T,_){h.fromBufferAttribute(i,U),c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,_),p.fromBufferAttribute(r,U),m.fromBufferAttribute(r,T),d.fromBufferAttribute(r,_),c.sub(h),u.sub(h),m.sub(p),d.sub(p);let B=1/(m.x*d.y-d.x*m.y);isFinite(B)&&(y.copy(c).multiplyScalar(d.y).addScaledVector(u,-m.y).multiplyScalar(B),g.copy(u).multiplyScalar(m.x).addScaledVector(c,-d.x).multiplyScalar(B),a[U].add(y),a[T].add(y),a[_].add(y),l[U].add(g),l[T].add(g),l[_].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,T=w.length;U<T;++U){let _=w[U],B=_.start,W=_.count;for(let X=B,G=B+W;X<G;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let S=new J,b=new J,F=new J,L=new J;function N(U){F.fromBufferAttribute(s,U),L.copy(F);let T=a[U];S.copy(T),S.sub(F.multiplyScalar(F.dot(T))).normalize(),b.crossVectors(L,T);let B=b.dot(l[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,B)}for(let U=0,T=w.length;U<T;++U){let _=w[U],B=_.start,W=_.count;for(let X=B,G=B+W;X<G;X+=3)N(e.getX(X+0)),N(e.getX(X+1)),N(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,h=new J,c=new J,u=new J;if(e)for(let p=0,m=e.count;p<m;p+=3){let d=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,g),a.add(c),l.add(c),h.add(c),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,u=a.normalized,p=new h.constructor(l.length*c),m=0,d=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*c;for(let f=0;f<c;f++)p[d++]=h[m++]}return new tn(p,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let p=h[c],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){let m=h[u];c.push(m.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let p=0,m=u.length;p<m;p++)c.push(u[p].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ku=new wt,_r=new Tr,Ml=new fi,Qu=new J,Sl=new J,El=new J,Tl=new J,oh=new J,Al=new J,ef=new J,Cl=new J,$t=class extends Ln{constructor(e=new dn,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(oh.fromBufferAttribute(u,e),o?Al.addScaledVector(oh,c):Al.addScaledVector(oh.sub(t),c))}t.add(Al)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),_r.copy(e.ray).recast(e.near),!(Ml.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Ml,Qu)===null||_r.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),_r.copy(e.ray).applyMatrix4(Ku),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,y=p.length;d<y;d++){let g=p[d],f=o[g.materialIndex],w=Math.max(g.start,m.start),S=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let b=w,F=S;b<F;b+=3){let L=a.getX(b),N=a.getX(b+1),U=a.getX(b+2);s=Rl(this,f,e,i,h,c,u,L,N,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let g=d,f=y;g<f;g+=3){let w=a.getX(g),S=a.getX(g+1),b=a.getX(g+2);s=Rl(this,o,e,i,h,c,u,w,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,y=p.length;d<y;d++){let g=p[d],f=o[g.materialIndex],w=Math.max(g.start,m.start),S=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=w,F=S;b<F;b+=3){let L=b,N=b+1,U=b+2;s=Rl(this,f,e,i,h,c,u,L,N,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=d,f=y;g<f;g+=3){let w=g,S=g+1,b=g+2;s=Rl(this,o,e,i,h,c,u,w,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Rg(n,e,t,i,s,r,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===_i,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Cl);return h<t.near||h>t.far?null:{distance:h,point:Cl.clone(),object:n}}function Rl(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,Sl),n.getVertexPosition(l,El),n.getVertexPosition(h,Tl);let c=Rg(n,e,t,i,Sl,El,Tl,ef);if(c){let u=new J;yi.getBarycoord(ef,Sl,El,Tl,u),s&&(c.uv=yi.getInterpolatedAttribute(s,a,l,h,u,new ut)),r&&(c.uv1=yi.getInterpolatedAttribute(r,a,l,h,u,new ut)),o&&(c.normal=yi.getInterpolatedAttribute(o,a,l,h,u,new J),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new J,materialIndex:0};yi.getNormal(Sl,El,Tl,p.normal),c.face=p,c.barycoord=u}return c}var xo=class n extends dn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],p=0,m=0;d("z","y","x",-1,-1,i,t,e,o,r,0),d("z","y","x",1,-1,i,t,-e,o,r,1),d("x","z","y",1,1,e,i,t,s,o,2),d("x","z","y",1,-1,e,i,-t,s,o,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(u,2));function d(y,g,f,w,S,b,F,L,N,U,T){let _=b/N,B=F/U,W=b/2,X=F/2,G=L/2,ae=N+1,q=U+1,ne=0,Z=0,de=new J;for(let ye=0;ye<q;ye++){let ce=ye*B-X;for(let ge=0;ge<ae;ge++){let Ee=ge*_-W;de[y]=Ee*w,de[g]=ce*S,de[f]=G,h.push(de.x,de.y,de.z),de[y]=0,de[g]=0,de[f]=L>0?1:-1,c.push(de.x,de.y,de.z),u.push(ge/N),u.push(1-ye/U),ne+=1}}for(let ye=0;ye<U;ye++)for(let ce=0;ce<N;ce++){let ge=p+ce+ae*ye,Ee=p+ce+ae*(ye+1),K=p+(ce+1)+ae*(ye+1),ve=p+(ce+1)+ae*ye;l.push(ge,Ee,ve),l.push(Ee,K,ve),Z+=6}a.addGroup(m,Z,T),m+=Z,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let s in i)e[s]=i[s]}return e}function kg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Xa={clone:Fr,merge:Qn},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xa=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ds}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xs=new J,tf=new ut,nf=new ut,Pn=class extends xa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ho=-90,uo=1,Kl=class extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(ho,uo,e,t);s.layers=this.layers,this.add(s);let r=new Pn(ho,uo,e,t);r.layers=this.layers,this.add(r);let o=new Pn(ho,uo,e,t);o.layers=this.layers,this.add(o);let a=new Pn(ho,uo,e,t);a.layers=this.layers,this.add(a);let l=new Pn(ho,uo,e,t);l.layers=this.layers,this.add(l);let h=new Pn(ho,uo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===ds)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(u,p,m),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},ya=class extends ui{constructor(e,t,i,s,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xo(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ps});r.uniforms.tEquirect.value=t;let o=new $t(s,r),a=t.minFilter;return t.minFilter===er&&(t.minFilter=Zi),new Kl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var Ys=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ec=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yl,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ii=new J,Ki=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var yo=class extends ui{constructor(e=null,t=1,i=1,s,r,o,a,l,h=hi,c=hi,u,p){super(null,o,a,l,h,c,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _a=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fo=new wt,sf=new wt,kl=[],rf=new fn,Lg=new wt,sa=new $t,ra=new fi,ba=class extends $t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fo),rf.copy(e.boundingBox).applyMatrix4(fo),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fo),ra.copy(e.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(i),e.ray.intersectsSphere(ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),sf.multiplyMatrices(i,fo),sa.matrixWorld=sf,sa.raycast(e,kl);for(let o=0,a=kl.length;o<a;o++){let l=kl[o];l.instanceId=r,l.object=this,t.push(l)}kl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,Uc,wi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ah=new J,Dg=new J,Ug=new Tt,di=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ah.subVectors(i,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ah),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new fi,Il=new J,_o=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ds){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],p=s[7],m=s[8],d=s[9],y=s[10],g=s[11],f=s[12],w=s[13],S=s[14],b=s[15];if(i[0].setComponents(l-r,p-h,g-m,b-f).normalize(),i[1].setComponents(l+r,p+h,g+m,b+f).normalize(),i[2].setComponents(l+o,p+c,g+d,b+w).normalize(),i[3].setComponents(l-o,p-c,g-d,b-w).normalize(),i[4].setComponents(l-a,p-u,g-y,b-S).normalize(),t===ds)i[5].setComponents(l+a,p+u,g+y,b+S).normalize();else if(t===ua)i[5].setComponents(a,u,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){return br.center.set(0,0,0),br.radius=.7071067811865476,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Il.x=s.normal.x>0?e.max.x:e.min.x,Il.y=s.normal.y>0?e.max.y:e.min.y,Il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bo=class extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new J,nc=new J,of=new wt,oa=new Tr,Pl=new fi,lh=new J,af=new J,wo=class extends Ln{constructor(e=new dn,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)tc.fromBufferAttribute(t,s-1),nc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;of.copy(s).invert(),oa.copy(e.ray).applyMatrix4(of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,p=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let y=m,g=d-1;y<g;y+=h){let f=c.getX(y),w=c.getX(y+1),S=Ll(this,e,oa,l,f,w);S&&t.push(S)}if(this.isLineLoop){let y=c.getX(d-1),g=c.getX(m),f=Ll(this,e,oa,l,y,g);f&&t.push(f)}}else{let m=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let y=m,g=d-1;y<g;y+=h){let f=Ll(this,e,oa,l,y,y+1);f&&t.push(f)}if(this.isLineLoop){let y=Ll(this,e,oa,l,d-1,m);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ll(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(tc.fromBufferAttribute(o,s),nc.fromBufferAttribute(o,r),t.distanceSqToSegment(tc,nc,lh,af)>i)return;lh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(lh);if(!(l<e.near||l>e.far))return{distance:l,point:af.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var lf=new J,cf=new J,wa=class extends wo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)lf.fromBufferAttribute(t,s),cf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+lf.distanceTo(cf);e.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mo=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new wt,vh=new Tr,Dl=new fi,Ul=new J,Ma=class extends Ln{constructor(e=new dn,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;df.copy(s).invert(),vh.copy(e.ray).applyMatrix4(df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let d=p,y=m;d<y;d++){let g=h.getX(d);Ul.fromBufferAttribute(u,g),hf(Ul,g,l,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let d=p,y=m;d<y;d++)Ul.fromBufferAttribute(u,d),hf(Ul,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hf(n,e,t,i,s,r,o){let a=vh.distanceSqToPoint(n);if(a<t){let l=new J;vh.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Sa=class extends ui{constructor(e,t,i,s,r,o,a,l,h,c=wr){if(c!==wr&&c!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===wr&&(i=tr),i===void 0&&c===Sr&&(i=Ur),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:hi,this.minFilter=l!==void 0?l:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],p=i[s+1]-c,m=(o-c)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ut:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new J,s=[],r=[],o=[],a=new J,l=new wt;for(let m=0;m<=e;m++){let d=m/e;s[m]=this.getTangentAt(d,new J)}r[0]=new J,o[0]=new J;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),p<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(It(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,d))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(It(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],m*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ea=class extends Fi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ut){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=h-this.aY;l=p*c-m*u+this.aX,h=p*u+m*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends Ea{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let p=(o-r)/h-(a-r)/(h+c)+(a-o)/c,m=(a-o)/c-(l-o)/(c+u)+(l-a)/u;p*=c,m*=c,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Nl=new J,ch=new Gh,dh=new Gh,hh=new Gh,So=class extends Fi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new J){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Nl.subVectors(s[0],s[1]).add(s[0]),h=Nl);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Nl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(h.distanceToSquared(u),m),y=Math.pow(u.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(c),m);y<1e-4&&(y=1),d<1e-4&&(d=y),g<1e-4&&(g=y),ch.initNonuniformCatmullRom(h.x,u.x,p.x,c.x,d,y,g),dh.initNonuniformCatmullRom(h.y,u.y,p.y,c.y,d,y,g),hh.initNonuniformCatmullRom(h.z,u.z,p.z,c.z,d,y,g)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(h.x,u.x,p.x,c.x,this.tension),dh.initCatmullRom(h.y,u.y,p.y,c.y,this.tension),hh.initCatmullRom(h.z,u.z,p.z,c.z,this.tension));return i.set(ch.calc(l),dh.calc(l),hh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Ng(n,e){let t=1-n;return t*t*e}function Fg(n,e){return 2*(1-n)*n*e}function Og(n,e){return n*n*e}function la(n,e,t,i){return Ng(n,e)+Fg(n,t)+Og(n,i)}function Bg(n,e){let t=1-n;return t*t*t*e}function zg(n,e){let t=1-n;return 3*t*t*n*e}function Hg(n,e){return 3*(1-n)*n*n*e}function Vg(n,e){return n*n*n*e}function ca(n,e,t,i,s){return Bg(n,e)+zg(n,t)+Hg(n,i)+Vg(n,s)}var sc=class extends Fi{constructor(e=new ut,t=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ut){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Fi{constructor(e=new J,t=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y),ca(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends Fi{constructor(e=new ut,t=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ut){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ut){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Fi{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Fi{constructor(e=new ut,t=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ut){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Fi{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y),la(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ut){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(uf(a,l.x,h.x,c.x,u.x),uf(a,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ut().fromArray(s))}return this}},Gg=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:So,CubicBezierCurve:sc,CubicBezierCurve3:rc,EllipseCurve:Ea,LineCurve:oc,LineCurve3:ac,QuadraticBezierCurve:lc,QuadraticBezierCurve3:Ta,SplineCurve:cc});var Eo=class n extends dn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],p=[],m=[],d=0,y=[],g=i/2,f=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(m,2));function w(){let b=new J,F=new J,L=0,N=(t-e)/i;for(let U=0;U<=r;U++){let T=[],_=U/r,B=_*(t-e)+e;for(let W=0;W<=s;W++){let X=W/s,G=X*l+a,ae=Math.sin(G),q=Math.cos(G);F.x=B*ae,F.y=-_*i+g,F.z=B*q,u.push(F.x,F.y,F.z),b.set(ae,N,q).normalize(),p.push(b.x,b.y,b.z),m.push(X,1-_),T.push(d++)}y.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let _=y[T][U],B=y[T+1][U],W=y[T+1][U+1],X=y[T][U+1];(e>0||T!==0)&&(c.push(_,B,X),L+=3),(t>0||T!==r-1)&&(c.push(B,W,X),L+=3)}h.addGroup(f,L,0),f+=L}function S(b){let F=d,L=new ut,N=new J,U=0,T=b===!0?e:t,_=b===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,g*_,0),p.push(0,_,0),m.push(.5,.5),d++;let B=d;for(let W=0;W<=s;W++){let G=W/s*l+a,ae=Math.cos(G),q=Math.sin(G);N.x=T*q,N.y=g*_,N.z=T*ae,u.push(N.x,N.y,N.z),p.push(0,_,0),L.x=ae*.5+.5,L.y=q*.5*_+.5,m.push(L.x,L.y),d++}for(let W=0;W<s;W++){let X=F+W,G=B+W;b===!0?c.push(G,G+1,X):c.push(G+1,G,X),U+=3}h.addGroup(f,U,b===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class n extends Eo{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fl=new J,Ol=new J,uh=new J,Bl=new yi,Ar=class extends dn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(po*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),p={},m=[];for(let d=0;d<l;d+=3){o?(h[0]=o.getX(d),h[1]=o.getX(d+1),h[2]=o.getX(d+2)):(h[0]=d,h[1]=d+1,h[2]=d+2);let{a:y,b:g,c:f}=Bl;if(y.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),f.fromBufferAttribute(a,h[2]),Bl.getNormal(uh),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){let S=(w+1)%3,b=u[w],F=u[S],L=Bl[c[w]],N=Bl[c[S]],U=`${b}_${F}`,T=`${F}_${b}`;T in p&&p[T]?(uh.dot(p[T].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(N.x,N.y,N.z)),p[T]=null):U in p||(p[U]={index0:h[w],index1:h[S],normal:uh.clone()})}}for(let d in p)if(p[d]){let{index0:y,index1:g}=p[d];Fl.fromBufferAttribute(a,y),Ol.fromBufferAttribute(a,g),m.push(Fl.x,Fl.y,Fl.z),m.push(Ol.x,Ol.y,Ol.z)}this.setAttribute("position",new qt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Qi=class n extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=e/a,p=t/l,m=[],d=[],y=[],g=[];for(let f=0;f<c;f++){let w=f*p-o;for(let S=0;S<h;S++){let b=S*u-r;d.push(b,-w,0),y.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){let S=w+h*f,b=w+h*(f+1),F=w+1+h*(f+1),L=w+1+h*f;m.push(S,b,L),m.push(b,F,L)}this.setIndex(m),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class n extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new J,p=new J,m=[],d=[],y=[],g=[];for(let f=0;f<=i;f++){let w=[],S=f/i,b=0;f===0&&o===0?b=.5/t:f===i&&l===Math.PI&&(b=-.5/t);for(let F=0;F<=t;F++){let L=F/t;u.x=-e*Math.cos(s+L*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+L*r)*Math.sin(o+S*a),d.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),g.push(L+b,1-S),w.push(h++)}c.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){let S=c[f][w+1],b=c[f][w],F=c[f+1][w],L=c[f+1][w+1];(f!==0||o>0)&&m.push(S,b,L),(f!==i-1||l<Math.PI)&&m.push(b,F,L)}this.setIndex(m),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ca=class n extends dn{constructor(e=new Ta(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,l=new J,h=new ut,c=new J,u=[],p=[],m=[],d=[];y(),this.setIndex(d),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(m,2));function y(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),w(),f()}function g(S){c=e.getPointAt(S/t,c);let b=o.normals[S],F=o.binormals[S];for(let L=0;L<=s;L++){let N=L/s*Math.PI*2,U=Math.sin(N),T=-Math.cos(N);l.x=T*b.x+U*F.x,l.y=T*b.y+U*F.y,l.z=T*b.z+U*F.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let b=1;b<=s;b++){let F=(s+1)*(S-1)+(b-1),L=(s+1)*S+(b-1),N=(s+1)*S+b,U=(s+1)*(S-1)+b;d.push(F,L,U),d.push(L,N,U)}}function w(){for(let S=0;S<=t;S++)for(let b=0;b<=s;b++)h.x=S/t,h.y=b/s,m.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Gg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ra=class extends dn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new J,r=new J;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,c=l.length;h<c;++h){let u=l[h],p=u.start,m=u.count;for(let d=p,y=p+m;d<y;d+=3)for(let g=0;g<3;g++){let f=a.getX(d+g),w=a.getX(d+(g+1)%3);s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,w),ff(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let h=0;h<3;h++){let c=3*a+h,u=3*a+(h+1)%3;s.fromBufferAttribute(o,c),r.fromBufferAttribute(o,u),ff(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new qt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ff(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Zs=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hd,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rr=class extends Zs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends Ji{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hd,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var To=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var kr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends kr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=e,a=2*t-i;break;case gh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:o=e,l=2*i-t;break;case gh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,d=(i-t)/(s-t),y=d*d,g=y*d,f=-p*g+2*p*y-p*d,w=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*d+1,S=(-1-m)*g+(1.5+m)*y+.5*d,b=m*g-m*y;for(let F=0;F!==a;++F)r[F]=f*o[c+F]+w*o[h+F]+S*o[l+F]+b*o[u+F];return r}},uc=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),u=1-c;for(let p=0;p!==a;++p)r[p]=o[h+p]*u+o[l+p]*c;return r}},fc=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zl(t,this.TimeBufferType),this.values=zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zl(e.times,Array),values:zl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case da:t=this.InterpolantFactoryMethodDiscrete;break;case $l:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Wg(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let u=a*i,p=u-i,m=u+i;for(let d=0;d!==i;++d){let y=t[u+d];if(y!==t[p+d]||y!==t[m+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=$l;var js=class extends Oi{constructor(e,t,i){super(e,t,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=da;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Oi{};pc.prototype.ValueTypeName="color";var mc=class extends Oi{};mc.prototype.ValueTypeName="number";var gc=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)si.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ia=class extends Oi{InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Oi{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=da;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Oi{};vc.prototype.ValueTypeName="vector";var xc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,p=h.length;u<p;u+=2){let m=h[u],d=h[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return d}return null}}},cp=new xc,yc=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=class extends Ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ir=class extends Pa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fh=new wt,pf=new J,mf=new J,xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mf),t.updateMatrixWorld(),fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Is=class extends xa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends xh{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var La=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _c=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Wh="\\[\\]\\.:\\/",Xg=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",qg="[^"+Wh.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",Xh),Yg=/(WCOD+)?/.source.replace("WCOD",qg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),Jg=new RegExp("^"+$g+Yg+Zg+jg+"$"),Kg=["material","materials","bones","map"],_h=class{constructor(e,t,i){let s=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=Jg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=_h;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zb=new Float32Array(1);var Qs=class extends ec{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var gf=new wt,Pr=class{constructor(e,t,i=0,s=1/0){this.ray=new Tr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,t=!0,i=[]){return bh(e,this,i,t),i.sort(vf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,i,t);return i.sort(vf),i}};function vf(n,e){return n.distance-e.distance}function bh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var xf=new J,Hl=new J,Da=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){xf.subVectors(e,this.start),Hl.subVectors(this.end,this.start);let i=Hl.dot(Hl),r=Hl.dot(xf)/i;return t&&(r=It(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function qh(n,e,t,i){let s=Qg(i);switch(t){case Ih:return n*e;case Lh:return n*e;case Dh:return n*e*2;case Uc:return n*e/s.components*s.byteLength;case Nc:return n*e/s.components*s.byteLength;case Uh:return n*e*2/s.components*s.byteLength;case Fc:return n*e*2/s.components*s.byteLength;case Ph:return n*e*3/s.components*s.byteLength;case Bi:return n*e*4/s.components*s.byteLength;case Oc:return n*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case za:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Vc:return Math.max(n,16)*Math.max(e,8)/4;case Bc:case Hc:return Math.max(n,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ed:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Va:case od:case ad:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nh:case ld:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cd:case dd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qg(n){switch(n){case us:case Ch:return{byteLength:1,components:1};case Ro:case Rh:case ko:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case tr:case Pc:case wi:return{byteLength:4,components:1};case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);function Lp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ev(n){let e=new WeakMap;function t(a,l){let h=a.array,c=a.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,h,c),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){let c=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,c);else{u.sort((m,d)=>m.start-d.start);let p=0;for(let m=1;m<u.length;m++){let d=u[p],y=u[m];y.start<=d.start+d.count+1?d.count=Math.max(d.count,y.start+y.count-d.start):(++p,u[p]=y)}u.length=p+1;for(let m=0,d=u.length;m<d;m++){let y=u[m];n.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nv=`#ifdef USE_ALPHAHASH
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
#endif`,iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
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
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pv=`#ifdef USE_IRIDESCENCE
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
#endif`,mv=`#ifdef USE_BUMPMAP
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sv=`#define PI 3.141592653589793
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
} // validated`,Ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tv=`vec3 transformedNormal = objectNormal;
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
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vv=`#ifdef USE_GRADIENTMAP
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
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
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
#endif`,Qv=`struct PhysicalMaterial {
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
}`,ex=`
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bx=`float getShadowMask() {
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
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,A0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:tv,alphahash_pars_fragment:nv,alphamap_fragment:iv,alphamap_pars_fragment:sv,alphatest_fragment:rv,alphatest_pars_fragment:ov,aomap_fragment:av,aomap_pars_fragment:lv,batching_pars_vertex:cv,batching_vertex:dv,begin_vertex:hv,beginnormal_vertex:uv,bsdfs:fv,iridescence_fragment:pv,bumpmap_pars_fragment:mv,clipping_planes_fragment:gv,clipping_planes_pars_fragment:vv,clipping_planes_pars_vertex:xv,clipping_planes_vertex:yv,color_fragment:_v,color_pars_fragment:bv,color_pars_vertex:wv,color_vertex:Mv,common:Sv,cube_uv_reflection_fragment:Ev,defaultnormal_vertex:Tv,displacementmap_pars_vertex:Av,displacementmap_vertex:Cv,emissivemap_fragment:Rv,emissivemap_pars_fragment:kv,colorspace_fragment:Iv,colorspace_pars_fragment:Pv,envmap_fragment:Lv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Uv,envmap_pars_vertex:Nv,envmap_physical_pars_fragment:$v,envmap_vertex:Fv,fog_vertex:Ov,fog_pars_vertex:Bv,fog_fragment:zv,fog_pars_fragment:Hv,gradientmap_pars_fragment:Vv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:Xv,lights_pars_begin:qv,lights_toon_fragment:Yv,lights_toon_pars_fragment:Zv,lights_phong_fragment:jv,lights_phong_pars_fragment:Jv,lights_physical_fragment:Kv,lights_physical_pars_fragment:Qv,lights_fragment_begin:ex,lights_fragment_maps:tx,lights_fragment_end:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ox,map_fragment:ax,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:dx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:vx,normal_fragment_begin:xx,normal_fragment_maps:yx,normal_pars_fragment:_x,normal_pars_vertex:bx,normal_vertex:wx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Cx,packing:Rx,premultiplied_alpha_fragment:kx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Bx,skinbase_vertex:zx,skinning_pars_vertex:Hx,skinning_vertex:Vx,skinnormal_vertex:Gx,specularmap_fragment:Wx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:$x,transmission_fragment:Yx,transmission_pars_fragment:Zx,uv_pars_fragment:jx,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:Qx,background_vert:e0,background_frag:t0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:r0,depth_vert:o0,depth_frag:a0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:d0,equirect_frag:h0,linedashed_vert:u0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:v0,meshmatcap_vert:x0,meshmatcap_frag:y0,meshnormal_vert:_0,meshnormal_frag:b0,meshphong_vert:w0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:E0,meshtoon_vert:T0,meshtoon_frag:A0,points_vert:C0,points_frag:R0,shadow_vert:k0,shadow_frag:I0,sprite_vert:P0,sprite_frag:L0},Ye={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},oi={basic:{uniforms:Qn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Qn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new bt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Qn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Qn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Qn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new bt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Qn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Qn([Ye.points,Ye.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Qn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Qn([Ye.common,Ye.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Qn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Qn([Ye.sprite,Ye.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Qn([Ye.common,Ye.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Qn([Ye.lights,Ye.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};oi.physical={uniforms:Qn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var ud={r:0,b:0,g:0},Or=new ji,D0=new wt;function U0(n,e,t,i,s,r,o){let a=new bt(0),l=r===!0?0:1,h,c,u=null,p=0,m=null;function d(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?t:e).get(b)),b}function y(S){let b=!1,F=d(S);F===null?f(a,l):F&&F.isColor&&(f(F,1),b=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,b){let F=d(b);F&&(F.isCubeTexture||F.mapping===Na)?(c===void 0&&(c=new $t(new xo(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Fr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Or.copy(b.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),c.material.uniforms.envMap.value=F,c.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(Or)),c.material.toneMapped=Nt.getTransfer(F.colorSpace)!==jt,(u!==F||p!==F.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=F,p=F.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):F&&F.isTexture&&(h===void 0&&(h=new $t(new Qi(2,2),new ri({name:"BackgroundMaterial",uniforms:Fr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=F,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(F.colorSpace)!==jt,F.matrixAutoUpdate===!0&&F.updateMatrix(),h.material.uniforms.uvTransform.value.copy(F.matrix),(u!==F||p!==F.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=F,p=F.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function f(S,b){S.getRGB(ud,Vh(n)),i.buffers.color.setClear(ud.r,ud.g,ud.b,b,o)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),l=b,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:y,addToRenderList:g,dispose:w}}function N0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(_,B,W,X,G){let ae=!1,q=u(X,W,B);r!==q&&(r=q,h(r.object)),ae=m(_,X,W,G),ae&&d(_,X,W,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,b(_,B,W,X),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function h(_){return n.bindVertexArray(_)}function c(_){return n.deleteVertexArray(_)}function u(_,B,W){let X=W.wireframe===!0,G=i[_.id];G===void 0&&(G={},i[_.id]=G);let ae=G[B.id];ae===void 0&&(ae={},G[B.id]=ae);let q=ae[X];return q===void 0&&(q=p(l()),ae[X]=q),q}function p(_){let B=[],W=[],X=[];for(let G=0;G<t;G++)B[G]=0,W[G]=0,X[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:X,object:_,attributes:{},index:null}}function m(_,B,W,X){let G=r.attributes,ae=B.attributes,q=0,ne=W.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let ye=G[Z],ce=ae[Z];if(ce===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),ye===void 0||ye.attribute!==ce||ce&&ye.data!==ce.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function d(_,B,W,X){let G={},ae=B.attributes,q=0,ne=W.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let ye=ae[Z];ye===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(ye=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(ye=_.instanceColor));let ce={};ce.attribute=ye,ye&&ye.data&&(ce.data=ye.data),G[Z]=ce,q++}r.attributes=G,r.attributesNum=q,r.index=X}function y(){let _=r.newAttributes;for(let B=0,W=_.length;B<W;B++)_[B]=0}function g(_){f(_,0)}function f(_,B){let W=r.newAttributes,X=r.enabledAttributes,G=r.attributeDivisors;W[_]=1,X[_]===0&&(n.enableVertexAttribArray(_),X[_]=1),G[_]!==B&&(n.vertexAttribDivisor(_,B),G[_]=B)}function w(){let _=r.newAttributes,B=r.enabledAttributes;for(let W=0,X=B.length;W<X;W++)B[W]!==_[W]&&(n.disableVertexAttribArray(W),B[W]=0)}function S(_,B,W,X,G,ae,q){q===!0?n.vertexAttribIPointer(_,B,W,G,ae):n.vertexAttribPointer(_,B,W,X,G,ae)}function b(_,B,W,X){y();let G=X.attributes,ae=W.getAttributes(),q=B.defaultAttributeValues;for(let ne in ae){let Z=ae[ne];if(Z.location>=0){let de=G[ne];if(de===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(de=_.instanceColor)),de!==void 0){let ye=de.normalized,ce=de.itemSize,ge=e.get(de);if(ge===void 0)continue;let Ee=ge.buffer,K=ge.type,ve=ge.bytesPerElement,Le=K===n.INT||K===n.UNSIGNED_INT||de.gpuType===Pc;if(de.isInterleavedBufferAttribute){let _e=de.data,De=_e.stride,Fe=de.offset;if(_e.isInstancedInterleavedBuffer){for(let et=0;et<Z.locationSize;et++)f(Z.location+et,_e.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let et=0;et<Z.locationSize;et++)g(Z.location+et);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let et=0;et<Z.locationSize;et++)S(Z.location+et,ce/Z.locationSize,K,ye,De*ve,(Fe+ce/Z.locationSize*et)*ve,Le)}else{if(de.isInstancedBufferAttribute){for(let _e=0;_e<Z.locationSize;_e++)f(Z.location+_e,de.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let _e=0;_e<Z.locationSize;_e++)g(Z.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let _e=0;_e<Z.locationSize;_e++)S(Z.location+_e,ce/Z.locationSize,K,ye,ce*ve,ce/Z.locationSize*_e*ve,Le)}}else if(q!==void 0){let ye=q[ne];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(Z.location,ye);break;case 3:n.vertexAttrib3fv(Z.location,ye);break;case 4:n.vertexAttrib4fv(Z.location,ye);break;default:n.vertexAttrib1fv(Z.location,ye)}}}}w()}function F(){U();for(let _ in i){let B=i[_];for(let W in B){let X=B[W];for(let G in X)c(X[G].object),delete X[G];delete B[W]}delete i[_]}}function L(_){if(i[_.id]===void 0)return;let B=i[_.id];for(let W in B){let X=B[W];for(let G in X)c(X[G].object),delete X[G];delete B[W]}delete i[_.id]}function N(_){for(let B in i){let W=i[B];if(W[_.id]===void 0)continue;let X=W[_.id];for(let G in X)c(X[G].object),delete X[G];delete W[_.id]}}function U(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function F0(n,e,t){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),t.update(c,i,1)}function o(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),t.update(c,i,u))}function a(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let m=0;for(let d=0;d<u;d++)m+=c[d];t.update(m,i,1)}function l(h,c,u,p){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)o(h[d],c[d],p[d]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,p,0,u);let d=0;for(let y=0;y<u;y++)d+=c[y]*p[y];t.update(d,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Bi&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let U=N===ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==us&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==wi&&!U)}function l(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),F=d>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:F,maxSamples:L}}function B0(n){let e=this,t=null,i=0,s=!1,r=!1,o=new di,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||i!==0||s;return s=p,i=u.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=c(u,p,0)},this.setState=function(u,p,m){let d=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||d===null||d.length===0||r&&!g)r?c(null):h();else{let w=r?0:i,S=w*4,b=f.clippingState||null;l.value=b,b=c(d,p,S,m);for(let F=0;F!==S;++F)b[F]=t[F];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,p,m,d){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,d!==!0||g===null){let f=m+y*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,b=m;S!==y;++S,b+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function z0(n){let e=new WeakMap;function t(o,a){return a===Rc?o.mapping=Lr:a===kc&&(o.mapping=Dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rc||a===kc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Ql(l.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Lo=4,dp=[.125,.215,.35,.446,.526,.582],Hr=20,$h=new Is,hp=new bt,Yh=null,Zh=0,jh=0,Jh=!1,zr=(1+Math.sqrt(5))/2,Po=1/zr,up=[new J(-zr,Po,0),new J(zr,Po,0),new J(-Po,0,zr),new J(Po,0,zr),new J(0,zr,-Po),new J(0,zr,Po),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yh,Zh,jh),this._renderer.xr.enabled=Jh,e.scissorTest=!1,fd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:ko,format:Bi,colorSpace:Di,depthBuffer:!1},s=fp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H0(r)),this._blurMaterial=V0(r,e,t)}return s}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,$h)}_sceneToCubeUV(e,t,i,s){let a=new Pn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,p=c.toneMapping;c.getClearColor(hp),c.toneMapping=bi,c.autoClear=!1;let m=new Ni({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),d=new $t(new xo,m),y=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,y=!0):(m.color.copy(hp),y=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,l[f],0),a.lookAt(h[f],0,0)):w===1?(a.up.set(0,0,l[f]),a.lookAt(0,h[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,h[f]));let S=this._cubeSize;fd(s,w*S,f>2?S:0,S,S),c.setRenderTarget(s),y&&c.render(d,a),c.render(e,a)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=p,c.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Lr||e.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;fd(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,$h)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=up[(s-r-1)%up.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new $t(this._lodPlanes[s],h),p=h.uniforms,m=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Hr-1),y=r/d,g=isFinite(r)?1+Math.floor(c*y):Hr;g>Hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hr}`);let f=[],w=0;for(let N=0;N<Hr;++N){let U=N/y,T=Math.exp(-U*U/2);f.push(T),N===0?w+=T:N<g&&(w+=2*T)}for(let N=0;N<f.length;N++)f[N]=f[N]/w;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=d,p.mipInt.value=S-i;let b=this._sizeLods[s],F=3*b*(s>S-Lo?s-S+Lo:0),L=4*(this._cubeSize-b);fd(t,F,L,3*b,2*b),l.setRenderTarget(t),l.render(u,$h)}};function H0(n){let e=[],t=[],i=[],s=n,r=n-Lo+1+dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Lo?l=dp[o-n+Lo-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,p=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,d=6,y=3,g=2,f=1,w=new Float32Array(y*d*m),S=new Float32Array(g*d*m),b=new Float32Array(f*d*m);for(let L=0;L<m;L++){let N=L%3*2/3-1,U=L>2?0:-1,T=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];w.set(T,y*d*L),S.set(p,g*d*L);let _=[L,L,L,L,L,L];b.set(_,f*d*L)}let F=new dn;F.setAttribute("position",new tn(w,y)),F.setAttribute("uv",new tn(S,g)),F.setAttribute("faceIndex",new tn(b,f)),e.push(F),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fp(n,e,t){let i=new Ui(n,e,t);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function V0(n,e,t){let i=new Float32Array(Hr),s=new J(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function pp(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function mp(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function G0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Rc||l===kc,c=l===Lr||l===Dr;if(h||c){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ir(n)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return h&&m&&m.height>0||c&&m&&s(m)?(t===null&&(t=new ir(n)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function W0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function X0(n,e,t,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let d in p.attributes)e.remove(p.attributes[d]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let m in p)e.update(p[m],n.ARRAY_BUFFER)}function h(u){let p=[],m=u.index,d=u.attributes.position,y=0;if(m!==null){let w=m.array;y=m.version;for(let S=0,b=w.length;S<b;S+=3){let F=w[S+0],L=w[S+1],N=w[S+2];p.push(F,L,L,N,N,F)}}else if(d!==void 0){let w=d.array;y=d.version;for(let S=0,b=w.length/3-1;S<b;S+=3){let F=S+0,L=S+1,N=S+2;p.push(F,L,L,N,N,F)}}else return;let g=new(Hh(p)?va:ga)(p,1);g.version=y;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function c(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function q0(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function h(p,m,d){d!==0&&(n.drawElementsInstanced(i,m,r,p*o,d),t.update(m,i,d))}function c(p,m,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,d);let g=0;for(let f=0;f<d;f++)g+=m[f];t.update(g,i,1)}function u(p,m,d,y){if(d===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)h(p[f]/o,m[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,y,0,d);let f=0;for(let w=0;w<d;w++)f+=m[w]*y[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function $0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Y0(n,e,t){let i=new WeakMap,s=new Xt;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,p=i.get(a);if(p===void 0||p.count!==u){let T=function(){N.dispose(),i.delete(a),a.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;m===!0&&(S=1),d===!0&&(S=2),y===!0&&(S=3);let b=a.attributes.position.count*S,F=1;b>e.maxTextureSize&&(F=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let L=new Float32Array(b*F*4*u),N=new ma(L,b,F,u);N.type=wi,N.needsUpdate=!0;let U=S*4;for(let _=0;_<u;_++){let B=g[_],W=f[_],X=w[_],G=b*F*4*_;for(let ae=0;ae<B.count;ae++){let q=ae*U;m===!0&&(s.fromBufferAttribute(B,ae),L[G+q+0]=s.x,L[G+q+1]=s.y,L[G+q+2]=s.z,L[G+q+3]=0),d===!0&&(s.fromBufferAttribute(W,ae),L[G+q+4]=s.x,L[G+q+5]=s.y,L[G+q+6]=s.z,L[G+q+7]=0),y===!0&&(s.fromBufferAttribute(X,ae),L[G+q+8]=s.x,L[G+q+9]=s.y,L[G+q+10]=s.z,L[G+q+11]=X.itemSize===4?s.w:1)}}p={count:u,texture:N,size:new ut(b,F)},i.set(a,p),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<h.length;y++)m+=h[y];let d=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Z0(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=e.get(l,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Dp=new ui,gp=new Sa(1,1),Up=new ma,Np=new Jl,Fp=new ya,vp=[],xp=[],yp=new Float32Array(16),_p=new Float32Array(9),bp=new Float32Array(4);function No(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function An(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function md(n,e){let t=xp[e];t===void 0&&(t=new Int32Array(e),xp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function j0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function J0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2fv(this.addr,e),An(t,e)}}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;n.uniform3fv(this.addr,e),An(t,e)}}function Q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4fv(this.addr,e),An(t,e)}}function ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),An(t,i)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;_p.set(i),n.uniformMatrix3fv(this.addr,!1,_p),An(t,i)}}function ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;yp.set(i),n.uniformMatrix4fv(this.addr,!1,yp),An(t,i)}}function iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2iv(this.addr,e),An(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3iv(this.addr,e),An(t,e)}}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4iv(this.addr,e),An(t,e)}}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2uiv(this.addr,e),An(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3uiv(this.addr,e),An(t,e)}}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4uiv(this.addr,e),An(t,e)}}function hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gp.compareFunction=Fh,r=gp):r=Dp,t.setTexture2D(e||r,s)}function uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Np,s)}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Fp,s)}function py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Up,s)}function my(n){switch(n){case 5126:return j0;case 35664:return J0;case 35665:return K0;case 35666:return Q0;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(n,e){n.uniform1fv(this.addr,e)}function vy(n,e){let t=No(e,this.size,2);n.uniform2fv(this.addr,t)}function xy(n,e){let t=No(e,this.size,3);n.uniform3fv(this.addr,t)}function yy(n,e){let t=No(e,this.size,4);n.uniform4fv(this.addr,t)}function _y(n,e){let t=No(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function by(n,e){let t=No(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wy(n,e){let t=No(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function My(n,e){n.uniform1iv(this.addr,e)}function Sy(n,e){n.uniform2iv(this.addr,e)}function Ey(n,e){n.uniform3iv(this.addr,e)}function Ty(n,e){n.uniform4iv(this.addr,e)}function Ay(n,e){n.uniform1uiv(this.addr,e)}function Cy(n,e){n.uniform2uiv(this.addr,e)}function Ry(n,e){n.uniform3uiv(this.addr,e)}function ky(n,e){n.uniform4uiv(this.addr,e)}function Iy(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Dp,r[o])}function Py(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Np,r[o])}function Ly(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Fp,r[o])}function Dy(n,e,t){let i=this.cache,s=e.length,r=md(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Up,r[o])}function Uy(n){switch(n){case 5126:return gy;case 35664:return vy;case 35665:return xy;case 35666:return yy;case 35674:return _y;case 35675:return by;case 35676:return wy;case 5124:case 35670:return My;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Cy;case 36295:return Ry;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}var Qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=my(t.type)}},eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uy(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function wp(n,e){n.seq.push(e),n.map[e.id]=e}function Ny(n,e,t){let i=n.name,s=i.length;for(Kh.lastIndex=0;;){let r=Kh.exec(i),o=Kh.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){wp(t,h===void 0?new Qh(a,n,e):new eu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new tu(a),wp(t,u)),t=u}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ny(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Mp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Fy=37297,Oy=0;function By(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Sp=new Tt;function zy(n){Nt._getMatrix(Sp,Nt.workingColorSpace,n);let e=`mat3( ${Sp.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case ha:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ep(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+By(n.getShaderSource(e),o)}else return s}function Hy(n,e){let t=zy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vy(n,e){let t;switch(e){case Hf:t="Linear";break;case Vf:t="Reinhard";break;case Gf:t="Cineon";break;case Co:t="ACESFilmic";break;case Xf:t="AgX";break;case qf:t="Neutral";break;case Wf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pd=new J;function Gy(){Nt.getLuminanceCoefficients(pd);let n=pd.x.toFixed(4),e=pd.y.toFixed(4),t=pd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function Xy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qa(n){return n!==""}function Tp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ap(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace($y,Zy)}var Yy=new Map;function Zy(n,e){let t=Pt[e];if(t===void 0){let i=Yy.get(e);if(i!==void 0)t=Pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nu(t)}var jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(n){return n.replace(jy,Jy)}function Jy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ky(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ao?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hs&&(e="SHADOWMAP_TYPE_VSM"),e}function Qy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Dr:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Dr:e="ENVMAP_MODE_REFRACTION";break}return e}function t_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Th:e="ENVMAP_BLENDING_MULTIPLY";break;case Bf:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function n_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function i_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ky(t),h=Qy(t),c=e_(t),u=t_(t),p=n_(t),m=Wy(t),d=Xy(r),y=s.createProgram(),g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qa).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qa).join(`
`),f.length>0&&(f+=`
`)):(g=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),f=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==bi?Vy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,Hy("linearToOutputTexel",t.outputColorSpace),Gy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),o=nu(o),o=Tp(o,t),o=Ap(o,t),a=nu(a),a=Tp(a,t),a=Ap(a,t),o=Cp(o),a=Cp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+g+o,b=w+f+a,F=Mp(s,s.VERTEX_SHADER,S),L=Mp(s,s.FRAGMENT_SHADER,b);s.attachShader(y,F),s.attachShader(y,L),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(B){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(y).trim(),X=s.getShaderInfoLog(F).trim(),G=s.getShaderInfoLog(L).trim(),ae=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ae=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,F,L);else{let ne=Ep(s,F,"vertex"),Z=Ep(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+W+`
`+ne+`
`+Z)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||G==="")&&(q=!1);q&&(B.diagnostics={runnable:ae,programLog:W,vertexShader:{log:X,prefix:g},fragmentShader:{log:G,prefix:f}})}s.deleteShader(F),s.deleteShader(L),U=new Do(s,y),T=qy(s,y)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Fy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=L,this}var s_=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new su(e),t.set(e,i)),i}},su=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function r_(n,e,t,i,s,r,o){let a=new vo,l=new iu,h=new Set,c=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return h.add(T),T===0?"uv":`uv${T}`}function g(T,_,B,W,X){let G=W.fog,ae=X.geometry,q=T.isMeshStandardMaterial?W.environment:null,ne=(T.isMeshStandardMaterial?t:e).get(T.envMap||q),Z=ne&&ne.mapping===Na?ne.image.height:null,de=d[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let ye=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ce=ye!==void 0?ye.length:0,ge=0;ae.morphAttributes.position!==void 0&&(ge=1),ae.morphAttributes.normal!==void 0&&(ge=2),ae.morphAttributes.color!==void 0&&(ge=3);let Ee,K,ve,Le;if(de){let Mt=oi[de];Ee=Mt.vertexShader,K=Mt.fragmentShader}else Ee=T.vertexShader,K=T.fragmentShader,l.update(T),ve=l.getVertexShaderID(T),Le=l.getFragmentShaderID(T);let _e=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),Fe=X.isInstancedMesh===!0,et=X.isBatchedMesh===!0,at=!!T.map,rt=!!T.matcap,Dt=!!ne,$=!!T.aoMap,Vt=!!T.lightMap,gt=!!T.bumpMap,O=!!T.normalMap,te=!!T.displacementMap,Ne=!!T.emissiveMap,ke=!!T.metalnessMap,C=!!T.roughnessMap,E=T.anisotropy>0,H=T.clearcoat>0,me=T.dispersion>0,oe=T.iridescence>0,pe=T.sheen>0,Ke=T.transmission>0,ze=E&&!!T.anisotropyMap,Oe=H&&!!T.clearcoatMap,_t=H&&!!T.clearcoatNormalMap,Be=H&&!!T.clearcoatRoughnessMap,je=oe&&!!T.iridescenceMap,lt=oe&&!!T.iridescenceThicknessMap,he=pe&&!!T.sheenColorMap,be=pe&&!!T.sheenRoughnessMap,Ie=!!T.specularMap,Ge=!!T.specularColorMap,qe=!!T.specularIntensityMap,Y=Ke&&!!T.transmissionMap,Re=Ke&&!!T.thicknessMap,ee=!!T.gradientMap,Se=!!T.alphaMap,Pe=T.alphaTest>0,Xe=!!T.alphaHash,ft=!!T.extensions,Ft=bi;T.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let Gt={shaderID:de,shaderType:T.type,shaderName:T.name,vertexShader:Ee,fragmentShader:K,defines:T.defines,customVertexShaderID:ve,customFragmentShaderID:Le,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:et,batchingColor:et&&X._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&X.instanceColor!==null,instancingMorph:Fe&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Di,alphaToCoverage:!!T.alphaToCoverage,map:at,matcap:rt,envMap:Dt,envMapMode:Dt&&ne.mapping,envMapCubeUVHeight:Z,aoMap:$,lightMap:Vt,bumpMap:gt,normalMap:O,displacementMap:p&&te,emissiveMap:Ne,normalMapObjectSpace:O&&T.normalMapType===jf,normalMapTangentSpace:O&&T.normalMapType===hd,metalnessMap:ke,roughnessMap:C,anisotropy:E,anisotropyMap:ze,clearcoat:H,clearcoatMap:Oe,clearcoatNormalMap:_t,clearcoatRoughnessMap:Be,dispersion:me,iridescence:oe,iridescenceMap:je,iridescenceThicknessMap:lt,sheen:pe,sheenColorMap:he,sheenRoughnessMap:be,specularMap:Ie,specularColorMap:Ge,specularIntensityMap:qe,transmission:Ke,transmissionMap:Y,thicknessMap:Re,gradientMap:ee,opaque:T.transparent===!1&&T.blending===Rs&&T.alphaToCoverage===!1,alphaMap:Se,alphaTest:Pe,alphaHash:Xe,combine:T.combine,mapUv:at&&y(T.map.channel),aoMapUv:$&&y(T.aoMap.channel),lightMapUv:Vt&&y(T.lightMap.channel),bumpMapUv:gt&&y(T.bumpMap.channel),normalMapUv:O&&y(T.normalMap.channel),displacementMapUv:te&&y(T.displacementMap.channel),emissiveMapUv:Ne&&y(T.emissiveMap.channel),metalnessMapUv:ke&&y(T.metalnessMap.channel),roughnessMapUv:C&&y(T.roughnessMap.channel),anisotropyMapUv:ze&&y(T.anisotropyMap.channel),clearcoatMapUv:Oe&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:_t&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:be&&y(T.sheenRoughnessMap.channel),specularMapUv:Ie&&y(T.specularMap.channel),specularColorMapUv:Ge&&y(T.specularColorMap.channel),specularIntensityMapUv:qe&&y(T.specularIntensityMap.channel),transmissionMapUv:Y&&y(T.transmissionMap.channel),thicknessMapUv:Re&&y(T.thicknessMap.channel),alphaMapUv:Se&&y(T.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(O||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ae.attributes.uv&&(at||Se),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:X.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:at&&T.map.isVideoTexture===!0&&Nt.getTransfer(T.map.colorSpace)===jt,decodeVideoTextureEmissive:Ne&&T.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(T.emissiveMap.colorSpace)===jt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Dn,flipSided:T.side===yn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ft&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&T.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Gt.vertexUv1s=h.has(1),Gt.vertexUv2s=h.has(2),Gt.vertexUv3s=h.has(3),h.clear(),Gt}function f(T){let _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(let B in T.defines)_.push(B),_.push(T.defines[B]);return T.isRawShaderMaterial===!1&&(w(_,T),S(_,T),_.push(n.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function w(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function S(T,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),T.push(a.mask)}function b(T){let _=d[T.type],B;if(_){let W=oi[_];B=Xa.clone(W.uniforms)}else B=T.uniforms;return B}function F(T,_){let B;for(let W=0,X=c.length;W<X;W++){let G=c[W];if(G.cacheKey===_){B=G,++B.usedTimes;break}}return B===void 0&&(B=new i_(n,_,T,r),c.push(B)),B}function L(T){if(--T.usedTimes===0){let _=c.indexOf(T);c[_]=c[c.length-1],c.pop(),T.destroy()}}function N(T){l.remove(T)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:F,releaseProgram:L,releaseShaderCache:N,programs:c,dispose:U}}function o_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function a_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function kp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ip(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,p,m,d,y,g){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:d,renderOrder:u.renderOrder,z:y,group:g},n[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=d,f.renderOrder=u.renderOrder,f.z=y,f.group=g),e++,f}function a(u,p,m,d,y,g){let f=o(u,p,m,d,y,g);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(u,p,m,d,y,g){let f=o(u,p,m,d,y,g);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function h(u,p){t.length>1&&t.sort(u||a_),i.length>1&&i.sort(p||kp),s.length>1&&s.sort(p||kp)}function c(){for(let u=e,p=n.length;u<p;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function l_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ip,n.set(i,[o])):s>=r.length?(o=new Ip,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function c_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new bt};break;case"SpotLight":t={position:new J,direction:new J,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function d_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var h_=0;function u_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function f_(n){let e=new c_,t=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new J);let s=new J,r=new wt,o=new wt;function a(h){let c=0,u=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,d=0,y=0,g=0,f=0,w=0,S=0,b=0,F=0,L=0,N=0;h.sort(u_);for(let T=0,_=h.length;T<_;T++){let B=h[T],W=B.color,X=B.intensity,G=B.distance,ae=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)c+=W.r*X,u+=W.g*X,p+=W.b*X;else if(B.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(B.sh.coefficients[q],X);N++}else if(B.isDirectionalLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ne=B.shadow,Z=t.get(B);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=B.shadow.matrix,w++}i.directional[m]=q,m++}else if(B.isSpotLight){let q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(W).multiplyScalar(X),q.distance=G,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,i.spot[y]=q;let ne=B.shadow;if(B.map&&(i.spotLightMap[F]=B.map,F++,ne.updateMatrices(B),B.castShadow&&L++),i.spotLightMatrix[y]=ne.matrix,B.castShadow){let Z=t.get(B);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=ae,b++}y++}else if(B.isRectAreaLight){let q=e.get(B);q.color.copy(W).multiplyScalar(X),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),i.rectArea[g]=q,g++}else if(B.isPointLight){let q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){let ne=B.shadow,Z=t.get(B);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,Z.shadowCameraNear=ne.camera.near,Z.shadowCameraFar=ne.camera.far,i.pointShadow[d]=Z,i.pointShadowMap[d]=ae,i.pointShadowMatrix[d]=B.shadow.matrix,S++}i.point[d]=q,d++}else if(B.isHemisphereLight){let q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(X),q.groundColor.copy(B.groundColor).multiplyScalar(X),i.hemi[f]=q,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ye.LTC_FLOAT_1,i.rectAreaLTC2=Ye.LTC_FLOAT_2):(i.rectAreaLTC1=Ye.LTC_HALF_1,i.rectAreaLTC2=Ye.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=p;let U=i.hash;(U.directionalLength!==m||U.pointLength!==d||U.spotLength!==y||U.rectAreaLength!==g||U.hemiLength!==f||U.numDirectionalShadows!==w||U.numPointShadows!==S||U.numSpotShadows!==b||U.numSpotMaps!==F||U.numLightProbes!==N)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=g,i.point.length=d,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=b+F-L,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=N,U.directionalLength=m,U.pointLength=d,U.spotLength=y,U.rectAreaLength=g,U.hemiLength=f,U.numDirectionalShadows=w,U.numPointShadows=S,U.numSpotShadows=b,U.numSpotMaps=F,U.numLightProbes=N,i.version=h_++)}function l(h,c){let u=0,p=0,m=0,d=0,y=0,g=c.matrixWorldInverse;for(let f=0,w=h.length;f<w;f++){let S=h[f];if(S.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(S.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let b=i.rectArea[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),d++}else if(S.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function Pp(n){let e=new f_(n),t=[],i=[];function s(c){h.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function o(c){i.push(c)}function a(){e.setup(t)}function l(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function p_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pp(n),e.set(s,[a])):r>=o.length?(a=new Pp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;function v_(n,e,t){let i=new _o,s=new ut,r=new ut,o=new Xt,a=new To({depthPacking:Zf}),l=new dc,h={},c=t.maxTextureSize,u={[_i]:yn,[yn]:_i,[Dn]:Dn},p=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let d=new dn;d.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $t(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let f=this.type;this.render=function(L,N,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let T=n.getRenderTarget(),_=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Ps),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=f!==hs&&this.type===hs,G=f===hs&&this.type!==hs;for(let ae=0,q=L.length;ae<q;ae++){let ne=L[ae],Z=ne.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let de=Z.getFrameExtents();if(s.multiply(de),r.copy(Z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/de.x),s.x=r.x*de.x,Z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/de.y),s.y=r.y*de.y,Z.mapSize.y=r.y)),Z.map===null||X===!0||G===!0){let ce=this.type!==hs?{minFilter:hi,magFilter:hi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ui(s.x,s.y,ce),Z.map.texture.name=ne.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let ye=Z.getViewportCount();for(let ce=0;ce<ye;ce++){let ge=Z.getViewport(ce);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),W.viewport(o),Z.updateMatrices(ne,ce),i=Z.getFrustum(),b(N,U,Z.camera,ne,this.type)}Z.isPointLightShadow!==!0&&this.type===hs&&w(Z,U),Z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(T,_,B)};function w(L,N){let U=e.update(y);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ui(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(N,null,U,p,y,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(N,null,U,m,y,null)}function S(L,N,U,T){let _=null,B=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)_=B;else if(_=U.isPointLight===!0?l:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let W=_.uuid,X=N.uuid,G=h[W];G===void 0&&(G={},h[W]=G);let ae=G[X];ae===void 0&&(ae=_.clone(),G[X]=ae,N.addEventListener("dispose",F)),_=ae}if(_.visible=N.visible,_.wireframe=N.wireframe,T===hs?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:u[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=n.properties.get(_);W.light=U}return _}function b(L,N,U,T,_){if(L.visible===!1)return;if(L.layers.test(N.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===hs)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);let X=e.update(L),G=L.material;if(Array.isArray(G)){let ae=X.groups;for(let q=0,ne=ae.length;q<ne;q++){let Z=ae[q],de=G[Z.materialIndex];if(de&&de.visible){let ye=S(L,de,T,_);L.onBeforeShadow(n,L,N,U,X,ye,Z),n.renderBufferDirect(U,null,X,ye,L,Z),L.onAfterShadow(n,L,N,U,X,ye,Z)}}}else if(G.visible){let ae=S(L,G,T,_);L.onBeforeShadow(n,L,N,U,X,ae,null),n.renderBufferDirect(U,null,X,ae,L,null),L.onAfterShadow(n,L,N,U,X,ae,null)}}let W=L.children;for(let X=0,G=W.length;X<G;X++)b(W[X],N,U,T,_)}function F(L){L.target.removeEventListener("dispose",F);for(let U in h){let T=h[U],_=L.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}var x_={[wc]:Mc,[Sc]:Ac,[Ec]:Cc,[Mr]:Tc,[Mc]:wc,[Ac]:Sc,[Cc]:Ec,[Tc]:Mr};function y_(n,e){function t(){let Y=!1,Re=new Xt,ee=null,Se=new Xt(0,0,0,0);return{setMask:function(Pe){ee!==Pe&&!Y&&(n.colorMask(Pe,Pe,Pe,Pe),ee=Pe)},setLocked:function(Pe){Y=Pe},setClear:function(Pe,Xe,ft,Ft,Gt){Gt===!0&&(Pe*=Ft,Xe*=Ft,ft*=Ft),Re.set(Pe,Xe,ft,Ft),Se.equals(Re)===!1&&(n.clearColor(Pe,Xe,ft,Ft),Se.copy(Re))},reset:function(){Y=!1,ee=null,Se.set(-1,0,0,0)}}}function i(){let Y=!1,Re=!1,ee=null,Se=null,Pe=null;return{setReversed:function(Xe){if(Re!==Xe){let ft=e.get("EXT_clip_control");Re?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);let Ft=Pe;Pe=null,this.setClear(Ft)}Re=Xe},getReversed:function(){return Re},setTest:function(Xe){Xe?_e(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(Xe){ee!==Xe&&!Y&&(n.depthMask(Xe),ee=Xe)},setFunc:function(Xe){if(Re&&(Xe=x_[Xe]),Se!==Xe){switch(Xe){case wc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Ec:n.depthFunc(n.EQUAL);break;case Tc:n.depthFunc(n.GEQUAL);break;case Ac:n.depthFunc(n.GREATER);break;case Cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Xe}},setLocked:function(Xe){Y=Xe},setClear:function(Xe){Pe!==Xe&&(Re&&(Xe=1-Xe),n.clearDepth(Xe),Pe=Xe)},reset:function(){Y=!1,ee=null,Se=null,Pe=null,Re=!1}}}function s(){let Y=!1,Re=null,ee=null,Se=null,Pe=null,Xe=null,ft=null,Ft=null,Gt=null;return{setTest:function(Mt){Y||(Mt?_e(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Mt){Re!==Mt&&!Y&&(n.stencilMask(Mt),Re=Mt)},setFunc:function(Mt,on,Yt){(ee!==Mt||Se!==on||Pe!==Yt)&&(n.stencilFunc(Mt,on,Yt),ee=Mt,Se=on,Pe=Yt)},setOp:function(Mt,on,Yt){(Xe!==Mt||ft!==on||Ft!==Yt)&&(n.stencilOp(Mt,on,Yt),Xe=Mt,ft=on,Ft=Yt)},setLocked:function(Mt){Y=Mt},setClear:function(Mt){Gt!==Mt&&(n.clearStencil(Mt),Gt=Mt)},reset:function(){Y=!1,Re=null,ee=null,Se=null,Pe=null,Xe=null,ft=null,Ft=null,Gt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},p=new WeakMap,m=[],d=null,y=!1,g=null,f=null,w=null,S=null,b=null,F=null,L=null,N=new bt(0,0,0),U=0,T=!1,_=null,B=null,W=null,X=null,G=null,ae=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ne=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=ne>=2);let de=null,ye={},ce=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Ee=new Xt().fromArray(ce),K=new Xt().fromArray(ge);function ve(Y,Re,ee,Se){let Pe=new Uint8Array(4),Xe=n.createTexture();n.bindTexture(Y,Xe),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<ee;ft++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(Re+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Xe}let Le={};Le[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(Mr),gt(!1),O(wh),_e(n.CULL_FACE),$(Ps);function _e(Y){c[Y]!==!0&&(n.enable(Y),c[Y]=!0)}function De(Y){c[Y]!==!1&&(n.disable(Y),c[Y]=!1)}function Fe(Y,Re){return u[Y]!==Re?(n.bindFramebuffer(Y,Re),u[Y]=Re,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Re),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function et(Y,Re){let ee=m,Se=!1;if(Y){ee=p.get(Re),ee===void 0&&(ee=[],p.set(Re,ee));let Pe=Y.textures;if(ee.length!==Pe.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let Xe=0,ft=Pe.length;Xe<ft;Xe++)ee[Xe]=n.COLOR_ATTACHMENT0+Xe;ee.length=Pe.length,Se=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ee)}function at(Y){return d!==Y?(n.useProgram(Y),d=Y,!0):!1}let rt={[$s]:n.FUNC_ADD,[wf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};rt[Sf]=n.MIN,rt[Ef]=n.MAX;let Dt={[Tf]:n.ZERO,[Af]:n.ONE,[Cf]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[Df]:n.SRC_ALPHA_SATURATE,[Pf]:n.DST_COLOR,[kf]:n.DST_ALPHA,[Rf]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[Lf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Uf]:n.CONSTANT_COLOR,[Nf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function $(Y,Re,ee,Se,Pe,Xe,ft,Ft,Gt,Mt){if(Y===Ps){y===!0&&(De(n.BLEND),y=!1);return}if(y===!1&&(_e(n.BLEND),y=!0),Y!==bf){if(Y!==g||Mt!==T){if((f!==$s||b!==$s)&&(n.blendEquation(n.FUNC_ADD),f=$s,b=$s),Mt)switch(Y){case Rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ua:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ua:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}w=null,S=null,F=null,L=null,N.set(0,0,0),U=0,g=Y,T=Mt}return}Pe=Pe||Re,Xe=Xe||ee,ft=ft||Se,(Re!==f||Pe!==b)&&(n.blendEquationSeparate(rt[Re],rt[Pe]),f=Re,b=Pe),(ee!==w||Se!==S||Xe!==F||ft!==L)&&(n.blendFuncSeparate(Dt[ee],Dt[Se],Dt[Xe],Dt[ft]),w=ee,S=Se,F=Xe,L=ft),(Ft.equals(N)===!1||Gt!==U)&&(n.blendColor(Ft.r,Ft.g,Ft.b,Gt),N.copy(Ft),U=Gt),g=Y,T=!1}function Vt(Y,Re){Y.side===Dn?De(n.CULL_FACE):_e(n.CULL_FACE);let ee=Y.side===yn;Re&&(ee=!ee),gt(ee),Y.blending===Rs&&Y.transparent===!1?$(Ps):$(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Se=Y.stencilWrite;a.setTest(Se),Se&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ne(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(Y){_!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),_=Y)}function O(Y){Y!==yf?(_e(n.CULL_FACE),Y!==B&&(Y===wh?n.cullFace(n.BACK):Y===_f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),B=Y}function te(Y){Y!==W&&(q&&n.lineWidth(Y),W=Y)}function Ne(Y,Re,ee){Y?(_e(n.POLYGON_OFFSET_FILL),(X!==Re||G!==ee)&&(n.polygonOffset(Re,ee),X=Re,G=ee)):De(n.POLYGON_OFFSET_FILL)}function ke(Y){Y?_e(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function C(Y){Y===void 0&&(Y=n.TEXTURE0+ae-1),de!==Y&&(n.activeTexture(Y),de=Y)}function E(Y,Re,ee){ee===void 0&&(de===null?ee=n.TEXTURE0+ae-1:ee=de);let Se=ye[ee];Se===void 0&&(Se={type:void 0,texture:void 0},ye[ee]=Se),(Se.type!==Y||Se.texture!==Re)&&(de!==ee&&(n.activeTexture(ee),de=ee),n.bindTexture(Y,Re||Le[Y]),Se.type=Y,Se.texture=Re)}function H(){let Y=ye[de];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function me(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function oe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ze(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Be(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function je(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(Y){Ee.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),Ee.copy(Y))}function be(Y){K.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),K.copy(Y))}function Ie(Y,Re){let ee=h.get(Re);ee===void 0&&(ee=new WeakMap,h.set(Re,ee));let Se=ee.get(Y);Se===void 0&&(Se=n.getUniformBlockIndex(Re,Y.name),ee.set(Y,Se))}function Ge(Y,Re){let Se=h.get(Re).get(Y);l.get(Re)!==Se&&(n.uniformBlockBinding(Re,Se,Y.__bindingPointIndex),l.set(Re,Se))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},de=null,ye={},u={},p=new WeakMap,m=[],d=null,y=!1,g=null,f=null,w=null,S=null,b=null,F=null,L=null,N=new bt(0,0,0),U=0,T=!1,_=null,B=null,W=null,X=null,G=null,Ee.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:De,bindFramebuffer:Fe,drawBuffers:et,useProgram:at,setBlending:$,setMaterial:Vt,setFlipSided:gt,setCullFace:O,setLineWidth:te,setPolygonOffset:Ne,setScissorTest:ke,activeTexture:C,bindTexture:E,unbindTexture:H,compressedTexImage2D:me,compressedTexImage3D:oe,texImage2D:je,texImage3D:lt,updateUBOMapping:Ie,uniformBlockBinding:Ge,texStorage2D:_t,texStorage3D:Be,texSubImage2D:pe,texSubImage3D:Ke,compressedTexSubImage2D:ze,compressedTexSubImage3D:Oe,scissor:he,viewport:be,reset:qe}}function __(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ut,c=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,E){return m?new OffscreenCanvas(C,E):fa("canvas")}function y(C,E,H){let me=1,oe=ke(C);if((oe.width>H||oe.height>H)&&(me=H/Math.max(oe.width,oe.height)),me<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(me*oe.width),Ke=Math.floor(me*oe.height);u===void 0&&(u=d(pe,Ke));let ze=E?d(pe,Ke):u;return ze.width=pe,ze.height=Ke,ze.getContext("2d").drawImage(C,0,0,pe,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+pe+"x"+Ke+")."),ze}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,E,H,me,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe=E;if(E===n.RED&&(H===n.FLOAT&&(pe=n.R32F),H===n.HALF_FLOAT&&(pe=n.R16F),H===n.UNSIGNED_BYTE&&(pe=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.R8UI),H===n.UNSIGNED_SHORT&&(pe=n.R16UI),H===n.UNSIGNED_INT&&(pe=n.R32UI),H===n.BYTE&&(pe=n.R8I),H===n.SHORT&&(pe=n.R16I),H===n.INT&&(pe=n.R32I)),E===n.RG&&(H===n.FLOAT&&(pe=n.RG32F),H===n.HALF_FLOAT&&(pe=n.RG16F),H===n.UNSIGNED_BYTE&&(pe=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.RG8UI),H===n.UNSIGNED_SHORT&&(pe=n.RG16UI),H===n.UNSIGNED_INT&&(pe=n.RG32UI),H===n.BYTE&&(pe=n.RG8I),H===n.SHORT&&(pe=n.RG16I),H===n.INT&&(pe=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),H===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),H===n.UNSIGNED_INT&&(pe=n.RGB32UI),H===n.BYTE&&(pe=n.RGB8I),H===n.SHORT&&(pe=n.RGB16I),H===n.INT&&(pe=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),H===n.UNSIGNED_INT&&(pe=n.RGBA32UI),H===n.BYTE&&(pe=n.RGBA8I),H===n.SHORT&&(pe=n.RGBA16I),H===n.INT&&(pe=n.RGBA32I)),E===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),E===n.RGBA){let Ke=oe?ha:Nt.getTransfer(me);H===n.FLOAT&&(pe=n.RGBA32F),H===n.HALF_FLOAT&&(pe=n.RGBA16F),H===n.UNSIGNED_BYTE&&(pe=Ke===jt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function b(C,E){let H;return C?E===null||E===tr||E===Ur?H=n.DEPTH24_STENCIL8:E===wi?H=n.DEPTH32F_STENCIL8:E===Ro&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===tr||E===Ur?H=n.DEPTH_COMPONENT24:E===wi?H=n.DEPTH_COMPONENT32F:E===Ro&&(H=n.DEPTH_COMPONENT16),H}function F(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==hi&&C.minFilter!==Zi?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function L(C){let E=C.target;E.removeEventListener("dispose",L),U(E),E.isVideoTexture&&c.delete(E)}function N(C){let E=C.target;E.removeEventListener("dispose",N),_(E)}function U(C){let E=i.get(C);if(E.__webglInit===void 0)return;let H=C.source,me=p.get(H);if(me){let oe=me[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(C),Object.keys(me).length===0&&p.delete(H)}i.remove(C)}function T(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let H=C.source,me=p.get(H);delete me[E.__cacheKey],o.memory.textures--}function _(C){let E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(E.__webglFramebuffer[me]))for(let oe=0;oe<E.__webglFramebuffer[me].length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[me][oe]);else n.deleteFramebuffer(E.__webglFramebuffer[me]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[me])}else{if(Array.isArray(E.__webglFramebuffer))for(let me=0;me<E.__webglFramebuffer.length;me++)n.deleteFramebuffer(E.__webglFramebuffer[me]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let me=0;me<E.__webglColorRenderbuffer.length;me++)E.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[me]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=C.textures;for(let me=0,oe=H.length;me<oe;me++){let pe=i.get(H[me]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(H[me])}i.remove(C)}let B=0;function W(){B=0}function X(){let C=B;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function G(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ae(C,E){let H=i.get(C);if(C.isVideoTexture&&te(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let me=C.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,C,E);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function q(C,E){let H=i.get(C);if(C.version>0&&H.__version!==C.version){K(H,C,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function ne(C,E){let H=i.get(C);if(C.version>0&&H.__version!==C.version){K(H,C,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function Z(C,E){let H=i.get(C);if(C.version>0&&H.__version!==C.version){ve(H,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let de={[Xl]:n.REPEAT,[qs]:n.CLAMP_TO_EDGE,[ql]:n.MIRRORED_REPEAT},ye={[hi]:n.NEAREST,[$f]:n.NEAREST_MIPMAP_NEAREST,[Fa]:n.NEAREST_MIPMAP_LINEAR,[Zi]:n.LINEAR,[Ic]:n.LINEAR_MIPMAP_NEAREST,[er]:n.LINEAR_MIPMAP_LINEAR},ce={[Jf]:n.NEVER,[ip]:n.ALWAYS,[Kf]:n.LESS,[Fh]:n.LEQUAL,[Qf]:n.EQUAL,[np]:n.GEQUAL,[ep]:n.GREATER,[tp]:n.NOTEQUAL};function ge(C,E){if(E.type===wi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Zi||E.magFilter===Ic||E.magFilter===Fa||E.magFilter===er||E.minFilter===Zi||E.minFilter===Ic||E.minFilter===Fa||E.minFilter===er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,de[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,de[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,de[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ye[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ye[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hi||E.minFilter!==Fa&&E.minFilter!==er||E.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ee(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L));let me=E.source,oe=p.get(me);oe===void 0&&(oe={},p.set(me,oe));let pe=G(E);if(pe!==C.__cacheKey){oe[pe]===void 0&&(oe[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),oe[pe].usedTimes++;let Ke=oe[C.__cacheKey];Ke!==void 0&&(oe[C.__cacheKey].usedTimes--,Ke.usedTimes===0&&T(E)),C.__cacheKey=pe,C.__webglTexture=oe[pe].texture}return H}function K(C,E,H){let me=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=n.TEXTURE_3D);let oe=Ee(C,E),pe=E.source;t.bindTexture(me,C.__webglTexture,n.TEXTURE0+H);let Ke=i.get(pe);if(pe.version!==Ke.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);let ze=Nt.getPrimaries(Nt.workingColorSpace),Oe=E.colorSpace===Ls?null:Nt.getPrimaries(E.colorSpace),_t=E.colorSpace===Ls||ze===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Be=y(E.image,!1,s.maxTextureSize);Be=Ne(E,Be);let je=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),he=S(E.internalFormat,je,lt,E.colorSpace,E.isVideoTexture);ge(me,E);let be,Ie=E.mipmaps,Ge=E.isVideoTexture!==!0,qe=Ke.__version===void 0||oe===!0,Y=pe.dataReady,Re=F(E,Be);if(E.isDepthTexture)he=b(E.format===Sr,E.type),qe&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,he,Be.width,Be.height):t.texImage2D(n.TEXTURE_2D,0,he,Be.width,Be.height,0,je,lt,null));else if(E.isDataTexture)if(Ie.length>0){Ge&&qe&&t.texStorage2D(n.TEXTURE_2D,Re,he,Ie[0].width,Ie[0].height);for(let ee=0,Se=Ie.length;ee<Se;ee++)be=Ie[ee],Ge?Y&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,be.width,be.height,je,lt,be.data):t.texImage2D(n.TEXTURE_2D,ee,he,be.width,be.height,0,je,lt,be.data);E.generateMipmaps=!1}else Ge?(qe&&t.texStorage2D(n.TEXTURE_2D,Re,he,Be.width,Be.height),Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Be.width,Be.height,je,lt,Be.data)):t.texImage2D(n.TEXTURE_2D,0,he,Be.width,Be.height,0,je,lt,Be.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ge&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,he,Ie[0].width,Ie[0].height,Be.depth);for(let ee=0,Se=Ie.length;ee<Se;ee++)if(be=Ie[ee],E.format!==Bi)if(je!==null)if(Ge){if(Y)if(E.layerUpdates.size>0){let Pe=qh(be.width,be.height,E.format,E.type);for(let Xe of E.layerUpdates){let ft=be.data.subarray(Xe*Pe/be.data.BYTES_PER_ELEMENT,(Xe+1)*Pe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Xe,be.width,be.height,1,je,ft)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,be.width,be.height,Be.depth,je,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,he,be.width,be.height,Be.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,be.width,be.height,Be.depth,je,lt,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,he,be.width,be.height,Be.depth,0,je,lt,be.data)}else{Ge&&qe&&t.texStorage2D(n.TEXTURE_2D,Re,he,Ie[0].width,Ie[0].height);for(let ee=0,Se=Ie.length;ee<Se;ee++)be=Ie[ee],E.format!==Bi?je!==null?Ge?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,be.width,be.height,je,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,he,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?Y&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,be.width,be.height,je,lt,be.data):t.texImage2D(n.TEXTURE_2D,ee,he,be.width,be.height,0,je,lt,be.data)}else if(E.isDataArrayTexture)if(Ge){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,he,Be.width,Be.height,Be.depth),Y)if(E.layerUpdates.size>0){let ee=qh(Be.width,Be.height,E.format,E.type);for(let Se of E.layerUpdates){let Pe=Be.data.subarray(Se*ee/Be.data.BYTES_PER_ELEMENT,(Se+1)*ee/Be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,Be.width,Be.height,1,je,lt,Pe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Be.width,Be.height,Be.depth,je,lt,Be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,Be.width,Be.height,Be.depth,0,je,lt,Be.data);else if(E.isData3DTexture)Ge?(qe&&t.texStorage3D(n.TEXTURE_3D,Re,he,Be.width,Be.height,Be.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Be.width,Be.height,Be.depth,je,lt,Be.data)):t.texImage3D(n.TEXTURE_3D,0,he,Be.width,Be.height,Be.depth,0,je,lt,Be.data);else if(E.isFramebufferTexture){if(qe)if(Ge)t.texStorage2D(n.TEXTURE_2D,Re,he,Be.width,Be.height);else{let ee=Be.width,Se=Be.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,he,ee,Se,0,je,lt,null),ee>>=1,Se>>=1}}else if(Ie.length>0){if(Ge&&qe){let ee=ke(Ie[0]);t.texStorage2D(n.TEXTURE_2D,Re,he,ee.width,ee.height)}for(let ee=0,Se=Ie.length;ee<Se;ee++)be=Ie[ee],Ge?Y&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,je,lt,be):t.texImage2D(n.TEXTURE_2D,ee,he,je,lt,be);E.generateMipmaps=!1}else if(Ge){if(qe){let ee=ke(Be);t.texStorage2D(n.TEXTURE_2D,Re,he,ee.width,ee.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,je,lt,Be)}else t.texImage2D(n.TEXTURE_2D,0,he,je,lt,Be);g(E)&&f(me),Ke.__version=pe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ve(C,E,H){if(E.image.length!==6)return;let me=Ee(C,E),oe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let pe=i.get(oe);if(oe.version!==pe.__version||me===!0){t.activeTexture(n.TEXTURE0+H);let Ke=Nt.getPrimaries(Nt.workingColorSpace),ze=E.colorSpace===Ls?null:Nt.getPrimaries(E.colorSpace),Oe=E.colorSpace===Ls||Ke===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,Be=E.image[0]&&E.image[0].isDataTexture,je=[];for(let Se=0;Se<6;Se++)!_t&&!Be?je[Se]=y(E.image[Se],!0,s.maxCubemapSize):je[Se]=Be?E.image[Se].image:E.image[Se],je[Se]=Ne(E,je[Se]);let lt=je[0],he=r.convert(E.format,E.colorSpace),be=r.convert(E.type),Ie=S(E.internalFormat,he,be,E.colorSpace),Ge=E.isVideoTexture!==!0,qe=pe.__version===void 0||me===!0,Y=oe.dataReady,Re=F(E,lt);ge(n.TEXTURE_CUBE_MAP,E);let ee;if(_t){Ge&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ie,lt.width,lt.height);for(let Se=0;Se<6;Se++){ee=je[Se].mipmaps;for(let Pe=0;Pe<ee.length;Pe++){let Xe=ee[Pe];E.format!==Bi?he!==null?Ge?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe,0,0,Xe.width,Xe.height,he,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe,Ie,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe,0,0,Xe.width,Xe.height,he,be,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe,Ie,Xe.width,Xe.height,0,he,be,Xe.data)}}}else{if(ee=E.mipmaps,Ge&&qe){ee.length>0&&Re++;let Se=ke(je[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ie,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Be){Ge?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,je[Se].width,je[Se].height,he,be,je[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ie,je[Se].width,je[Se].height,0,he,be,je[Se].data);for(let Pe=0;Pe<ee.length;Pe++){let ft=ee[Pe].image[Se].image;Ge?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe+1,0,0,ft.width,ft.height,he,be,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe+1,Ie,ft.width,ft.height,0,he,be,ft.data)}}else{Ge?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,he,be,je[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ie,he,be,je[Se]);for(let Pe=0;Pe<ee.length;Pe++){let Xe=ee[Pe];Ge?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe+1,0,0,he,be,Xe.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe+1,Ie,he,be,Xe.image[Se])}}}g(E)&&f(n.TEXTURE_CUBE_MAP),pe.__version=oe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Le(C,E,H,me,oe,pe){let Ke=r.convert(H.format,H.colorSpace),ze=r.convert(H.type),Oe=S(H.internalFormat,Ke,ze,H.colorSpace),_t=i.get(E),Be=i.get(H);if(Be.__renderTarget=E,!_t.__hasExternalTextures){let je=Math.max(1,E.width>>pe),lt=Math.max(1,E.height>>pe);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,pe,Oe,je,lt,E.depth,0,Ke,ze,null):t.texImage2D(oe,pe,Oe,je,lt,0,Ke,ze,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),O(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,oe,Be.__webglTexture,0,gt(E)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,oe,Be.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(C,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let me=E.depthTexture,oe=me&&me.isDepthTexture?me.type:null,pe=b(E.stencilBuffer,oe),Ke=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=gt(E);O(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,pe,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,pe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ke,n.RENDERBUFFER,C)}else{let me=E.textures;for(let oe=0;oe<me.length;oe++){let pe=me[oe],Ke=r.convert(pe.format,pe.colorSpace),ze=r.convert(pe.type),Oe=S(pe.internalFormat,Ke,ze,pe.colorSpace),_t=gt(E);H&&O(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,Oe,E.width,E.height):O(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,Oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=i.get(E.depthTexture);me.__renderTarget=E,(!me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ae(E.depthTexture,0);let oe=me.__webglTexture,pe=gt(E);if(E.depthTexture.format===wr)O(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(E.depthTexture.format===Sr)O(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Fe(C){let E=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let me=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),me){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,me.removeEventListener("dispose",oe)};me.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=me}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");De(E.__webglFramebuffer,C)}else if(H){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]===void 0)E.__webglDepthbuffer[me]=n.createRenderbuffer(),_e(E.__webglDepthbuffer[me],C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),_e(E.__webglDepthbuffer,C,!1);else{let me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(C,E,H){let me=i.get(C);E!==void 0&&Le(me.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Fe(C)}function at(C){let E=C.texture,H=i.get(C),me=i.get(E);C.addEventListener("dispose",N);let oe=C.textures,pe=C.isWebGLCubeRenderTarget===!0,Ke=oe.length>1;if(Ke||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=E.version,o.memory.textures++),pe){H.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[ze]=[];for(let Oe=0;Oe<E.mipmaps.length;Oe++)H.__webglFramebuffer[ze][Oe]=n.createFramebuffer()}else H.__webglFramebuffer[ze]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ze=0;ze<E.mipmaps.length;ze++)H.__webglFramebuffer[ze]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ke)for(let ze=0,Oe=oe.length;ze<Oe;ze++){let _t=i.get(oe[ze]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&O(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ze=0;ze<oe.length;ze++){let Oe=oe[ze];H.__webglColorRenderbuffer[ze]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ze]);let _t=r.convert(Oe.format,Oe.colorSpace),Be=r.convert(Oe.type),je=S(Oe.internalFormat,_t,Be,Oe.colorSpace,C.isXRRenderTarget===!0),lt=gt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,je,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,H.__webglColorRenderbuffer[ze])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),ge(n.TEXTURE_CUBE_MAP,E);for(let ze=0;ze<6;ze++)if(E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)Le(H.__webglFramebuffer[ze][Oe],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Oe);else Le(H.__webglFramebuffer[ze],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);g(E)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let ze=0,Oe=oe.length;ze<Oe;ze++){let _t=oe[ze],Be=i.get(_t);t.bindTexture(n.TEXTURE_2D,Be.__webglTexture),ge(n.TEXTURE_2D,_t),Le(H.__webglFramebuffer,C,_t,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,0),g(_t)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ze=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ze=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ze,me.__webglTexture),ge(ze,E),E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)Le(H.__webglFramebuffer[Oe],C,E,n.COLOR_ATTACHMENT0,ze,Oe);else Le(H.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,ze,0);g(E)&&f(ze),t.unbindTexture()}C.depthBuffer&&Fe(C)}function rt(C){let E=C.textures;for(let H=0,me=E.length;H<me;H++){let oe=E[H];if(g(oe)){let pe=w(C),Ke=i.get(oe).__webglTexture;t.bindTexture(pe,Ke),f(pe),t.unbindTexture()}}}let Dt=[],$=[];function Vt(C){if(C.samples>0){if(O(C)===!1){let E=C.textures,H=C.width,me=C.height,oe=n.COLOR_BUFFER_BIT,pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ke=i.get(C),ze=E.length>1;if(ze)for(let Oe=0;Oe<E.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Oe=0;Oe<E.length;Oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ze){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ke.__webglColorRenderbuffer[Oe]);let _t=i.get(E[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_t,0)}n.blitFramebuffer(0,0,H,me,0,0,H,me,oe,n.NEAREST),l===!0&&(Dt.length=0,$.length=0,Dt.push(n.COLOR_ATTACHMENT0+Oe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Dt.push(pe),$.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ze)for(let Oe=0;Oe<E.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ke.__webglColorRenderbuffer[Oe]);let _t=i.get(E[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,_t,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(C){return Math.min(s.maxSamples,C.samples)}function O(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function te(C){let E=o.render.frame;c.get(C)!==E&&(c.set(C,E),C.update())}function Ne(C,E){let H=C.colorSpace,me=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Di&&H!==Ls&&(Nt.getTransfer(H)===jt?(me!==Bi||oe!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=ae,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=Z,this.rebindTextures=et,this.setupRenderTarget=at,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=O}function b_(n,e){function t(i,s=Ls){let r,o=Nt.getTransfer(s);if(i===us)return n.UNSIGNED_BYTE;if(i===Lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return n.BYTE;if(i===Rh)return n.SHORT;if(i===Ro)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===ko)return n.HALF_FLOAT;if(i===Ih)return n.ALPHA;if(i===Ph)return n.RGB;if(i===Bi)return n.RGBA;if(i===Lh)return n.LUMINANCE;if(i===Dh)return n.LUMINANCE_ALPHA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===Uc)return n.RED;if(i===Nc)return n.RED_INTEGER;if(i===Uh)return n.RG;if(i===Fc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===Oa||i===Ba||i===za||i===Ha)if(o===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===zc||i===Hc||i===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Wc)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===$c||i===Yc||i===Zc||i===jc||i===Jc||i===Kc||i===Qc||i===ed||i===td||i===nd||i===id||i===sd||i===rd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$c)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ed)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===td)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nd)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===id)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sd)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rd)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===od||i===ad)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===od)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nh||i===ld||i===cd||i===dd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ld)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var w_={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),f=this._getHandJoint(h,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=c.position.distanceTo(u.position),m=.02,d=.005;h.inputState.pinching&&p>m+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=m-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ui,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ri({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends ks{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,p=null,m=null,d=null,y=new ru,g=t.getContextAttributes(),f=null,w=null,S=[],b=[],F=new ut,L=null,N=new Pn;N.viewport=new Xt;let U=new Pn;U.viewport=new Xt;let T=[N,U],_=new _c,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ve=S[K];return ve===void 0&&(ve=new $a,S[K]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(K){let ve=S[K];return ve===void 0&&(ve=new $a,S[K]=ve),ve.getGripSpace()},this.getHand=function(K){let ve=S[K];return ve===void 0&&(ve=new $a,S[K]=ve),ve.getHandSpace()};function X(K){let ve=b.indexOf(K.inputSource);if(ve===-1)return;let Le=S[ve];Le!==void 0&&(Le.update(K.inputSource,K.frame,h||o),Le.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ae);for(let K=0;K<S.length;K++){let ve=b[K];ve!==null&&(b[K]=null,S[K].disconnect(ve))}B=null,W=null,y.reset(),e.setRenderTarget(f),m=null,p=null,u=null,s=null,w=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ae),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){let ve={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Ui(m.framebufferWidth,m.framebufferHeight,{format:Bi,type:us,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ve=null,Le=null,_e=null;g.depth&&(_e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=g.stencil?Sr:wr,Le=g.stencil?Ur:tr);let De={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(De),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new Ui(p.textureWidth,p.textureHeight,{format:Bi,type:us,depthTexture:new Sa(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ae(K){for(let ve=0;ve<K.removed.length;ve++){let Le=K.removed[ve],_e=b.indexOf(Le);_e>=0&&(b[_e]=null,S[_e].disconnect(Le))}for(let ve=0;ve<K.added.length;ve++){let Le=K.added[ve],_e=b.indexOf(Le);if(_e===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=b.length){b.push(Le),_e=Fe;break}else if(b[Fe]===null){b[Fe]=Le,_e=Fe;break}if(_e===-1)break}let De=S[_e];De&&De.connect(Le)}}let q=new J,ne=new J;function Z(K,ve,Le){q.setFromMatrixPosition(ve.matrixWorld),ne.setFromMatrixPosition(Le.matrixWorld);let _e=q.distanceTo(ne),De=ve.projectionMatrix.elements,Fe=Le.projectionMatrix.elements,et=De[14]/(De[10]-1),at=De[14]/(De[10]+1),rt=(De[9]+1)/De[5],Dt=(De[9]-1)/De[5],$=(De[8]-1)/De[0],Vt=(Fe[8]+1)/Fe[0],gt=et*$,O=et*Vt,te=_e/(-$+Vt),Ne=te*-$;if(ve.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ne),K.translateZ(te),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),De[10]===-1)K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let ke=et+te,C=at+te,E=gt-Ne,H=O+(_e-Ne),me=rt*at/C*ke,oe=Dt*at/C*ke;K.projectionMatrix.makePerspective(E,H,me,oe,ke,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function de(K,ve){ve===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ve.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ve=K.near,Le=K.far;y.texture!==null&&(y.depthNear>0&&(ve=y.depthNear),y.depthFar>0&&(Le=y.depthFar)),_.near=U.near=N.near=ve,_.far=U.far=N.far=Le,(B!==_.near||W!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),B=_.near,W=_.far),N.layers.mask=K.layers.mask|2,U.layers.mask=K.layers.mask|4,_.layers.mask=N.layers.mask|U.layers.mask;let _e=K.parent,De=_.cameras;de(_,_e);for(let Fe=0;Fe<De.length;Fe++)de(De[Fe],_e);De.length===2?Z(_,N,U):_.projectionMatrix.copy(N.projectionMatrix),ye(K,_,_e)};function ye(K,ve,Le){Le===null?K.matrix.copy(ve.matrixWorld):(K.matrix.copy(Le.matrixWorld),K.matrix.invert(),K.matrix.multiply(ve.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=go*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let ce=null;function ge(K,ve){if(c=ve.getViewerPose(h||o),d=ve,c!==null){let Le=c.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let _e=!1;Le.length!==_.cameras.length&&(_.cameras.length=0,_e=!0);for(let Fe=0;Fe<Le.length;Fe++){let et=Le[Fe],at=null;if(m!==null)at=m.getViewport(et);else{let Dt=u.getViewSubImage(p,et);at=Dt.viewport,Fe===0&&(e.setRenderTargetTextures(w,Dt.colorTexture,p.ignoreDepthValues?void 0:Dt.depthStencilTexture),e.setRenderTarget(w))}let rt=T[Fe];rt===void 0&&(rt=new Pn,rt.layers.enable(Fe),rt.viewport=new Xt,T[Fe]=rt),rt.matrix.fromArray(et.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(et.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(at.x,at.y,at.width,at.height),Fe===0&&(_.matrix.copy(rt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),_e===!0&&_.cameras.push(rt)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){let Fe=u.getDepthInformation(Le[0]);Fe&&Fe.isValid&&Fe.texture&&y.init(e,Fe,s.renderState)}}for(let Le=0;Le<S.length;Le++){let _e=b[Le],De=S[Le];_e!==null&&De!==void 0&&De.update(_e,ve,h||o)}ce&&ce(K,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),d=null}let Ee=new Lp;Ee.setAnimationLoop(ge),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}},Br=new ji,E_=new wt;function T_(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Vh(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,S,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),c(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,b)):f.isMeshMatcapMaterial?(r(g,f),d(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,w,S):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===yn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===yn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,b=w.envMapRotation;S&&(g.envMap.value=S,Br.copy(b),Br.x*=-1,Br.y*=-1,Br.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),g.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Br)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,w,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===yn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let b=S.program;i.uniformBlockBinding(w,b)}function h(w,S){let b=s[w.id];b===void 0&&(d(w),b=c(w),s[w.id]=b,w.addEventListener("dispose",g));let F=S.program;i.updateUBOMapping(w,F);let L=e.render.frame;r[w.id]!==L&&(p(w),r[w.id]=L)}function c(w){let S=u();w.__bindingPointIndex=S;let b=n.createBuffer(),F=w.__size,L=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,F,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let S=s[w.id],b=w.uniforms,F=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let L=0,N=b.length;L<N;L++){let U=Array.isArray(b[L])?b[L]:[b[L]];for(let T=0,_=U.length;T<_;T++){let B=U[T];if(m(B,L,T,F)===!0){let W=B.__offset,X=Array.isArray(B.value)?B.value:[B.value],G=0;for(let ae=0;ae<X.length;ae++){let q=X[ae],ne=y(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,W+G,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,G),G+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,S,b,F){let L=w.value,N=S+"_"+b;if(F[N]===void 0)return typeof L=="number"||typeof L=="boolean"?F[N]=L:F[N]=L.clone(),!0;{let U=F[N];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return F[N]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function d(w){let S=w.uniforms,b=0,F=16;for(let N=0,U=S.length;N<U;N++){let T=Array.isArray(S[N])?S[N]:[S[N]];for(let _=0,B=T.length;_<B;_++){let W=T[_],X=Array.isArray(W.value)?W.value:[W.value];for(let G=0,ae=X.length;G<ae;G++){let q=X[G],ne=y(q),Z=b%F,de=Z%ne.boundary,ye=Z+de;b+=de,ye!==0&&F-ye<ne.storage&&(b+=F-ye),W.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=ne.storage}}}let L=b%F;return L>0&&(b+=F-L),w.__size=b,w.__cache={},this}function y(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:h,dispose:f}}var Uo=class{constructor(e={}){let{canvas:t=sp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let d=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=bi,this.toneMappingExposure=1;let b=this,F=!1,L=0,N=0,U=null,T=-1,_=null,B=new Xt,W=new Xt,X=null,G=new bt(0),ae=0,q=t.width,ne=t.height,Z=1,de=null,ye=null,ce=new Xt(0,0,q,ne),ge=new Xt(0,0,q,ne),Ee=!1,K=new _o,ve=!1,Le=!1,_e=new wt,De=new wt,Fe=new J,et=new Xt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Dt(){return U===null?Z:1}let $=i;function Vt(I,se){return t.getContext(I,se)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bc}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),$===null){let se="webgl2";if($=Vt(se,I),$===null)throw Vt(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let gt,O,te,Ne,ke,C,E,H,me,oe,pe,Ke,ze,Oe,_t,Be,je,lt,he,be,Ie,Ge,qe,Y;function Re(){gt=new W0($),gt.init(),Ge=new b_($,gt),O=new O0($,gt,e,Ge),te=new y_($,gt),O.reverseDepthBuffer&&p&&te.buffers.depth.setReversed(!0),Ne=new $0($),ke=new o_,C=new __($,gt,te,ke,O,Ge,Ne),E=new z0(b),H=new G0(b),me=new ev($),qe=new N0($,me),oe=new X0($,me,Ne,qe),pe=new Z0($,oe,me,Ne),he=new Y0($,O,C),Be=new B0(ke),Ke=new r_(b,E,H,gt,O,qe,Be),ze=new T_(b,ke),Oe=new l_,_t=new p_(gt),lt=new U0(b,E,H,te,pe,m,l),je=new v_(b,pe,O),Y=new A_($,Ne,O,te),be=new F0($,gt,Ne),Ie=new q0($,gt,Ne),Ne.programs=Ke.programs,b.capabilities=O,b.extensions=gt,b.properties=ke,b.renderLists=Oe,b.shadowMap=je,b.state=te,b.info=Ne}Re();let ee=new ou(b,$);this.xr=ee,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let I=gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(I){I!==void 0&&(Z=I,this.setSize(q,ne,!1))},this.getSize=function(I){return I.set(q,ne)},this.setSize=function(I,se,fe=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=I,ne=se,t.width=Math.floor(I*Z),t.height=Math.floor(se*Z),fe===!0&&(t.style.width=I+"px",t.style.height=se+"px"),this.setViewport(0,0,I,se)},this.getDrawingBufferSize=function(I){return I.set(q*Z,ne*Z).floor()},this.setDrawingBufferSize=function(I,se,fe){q=I,ne=se,Z=fe,t.width=Math.floor(I*fe),t.height=Math.floor(se*fe),this.setViewport(0,0,I,se)},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(ce)},this.setViewport=function(I,se,fe,M){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,se,fe,M),te.viewport(B.copy(ce).multiplyScalar(Z).round())},this.getScissor=function(I){return I.copy(ge)},this.setScissor=function(I,se,fe,M){I.isVector4?ge.set(I.x,I.y,I.z,I.w):ge.set(I,se,fe,M),te.scissor(W.copy(ge).multiplyScalar(Z).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(I){te.setScissorTest(Ee=I)},this.setOpaqueSort=function(I){de=I},this.setTransparentSort=function(I){ye=I},this.getClearColor=function(I){return I.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(I=!0,se=!0,fe=!0){let M=0;if(I){let P=!1;if(U!==null){let Q=U.texture.format;P=Q===Oc||Q===Fc||Q===Nc}if(P){let Q=U.texture.type,le=Q===us||Q===tr||Q===Ro||Q===Ur||Q===Lc||Q===Dc,Me=lt.getClearColor(),We=lt.getClearAlpha(),dt=Me.r,ot=Me.g,tt=Me.b;le?(d[0]=dt,d[1]=ot,d[2]=tt,d[3]=We,$.clearBufferuiv($.COLOR,0,d)):(y[0]=dt,y[1]=ot,y[2]=tt,y[3]=We,$.clearBufferiv($.COLOR,0,y))}else M|=$.COLOR_BUFFER_BIT}se&&(M|=$.DEPTH_BUFFER_BIT),fe&&(M|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(M)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),lt.dispose(),Oe.dispose(),_t.dispose(),ke.dispose(),E.dispose(),H.dispose(),pe.dispose(),qe.dispose(),Y.dispose(),Ke.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",ys),ee.removeEventListener("sessionend",Ei),$n.stop()};function Se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let I=Ne.autoReset,se=je.enabled,fe=je.autoUpdate,M=je.needsUpdate,P=je.type;Re(),Ne.autoReset=I,je.enabled=se,je.autoUpdate=fe,je.needsUpdate=M,je.type=P}function Xe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ft(I){let se=I.target;se.removeEventListener("dispose",ft),Ft(se)}function Ft(I){Gt(I),ke.remove(I)}function Gt(I){let se=ke.get(I).programs;se!==void 0&&(se.forEach(function(fe){Ke.releaseProgram(fe)}),I.isShaderMaterial&&Ke.releaseShaderCache(I))}this.renderBufferDirect=function(I,se,fe,M,P,Q){se===null&&(se=at);let le=P.isMesh&&P.matrixWorld.determinant()<0,Me=ti(I,se,fe,M,P);te.setMaterial(M,le);let We=fe.index,dt=1;if(M.wireframe===!0){if(We=oe.getWireframeAttribute(fe),We===void 0)return;dt=2}let ot=fe.drawRange,tt=fe.attributes.position,kt=ot.start*dt,mt=(ot.start+ot.count)*dt;Q!==null&&(kt=Math.max(kt,Q.start*dt),mt=Math.min(mt,(Q.start+Q.count)*dt)),We!==null?(kt=Math.max(kt,0),mt=Math.min(mt,We.count)):tt!=null&&(kt=Math.max(kt,0),mt=Math.min(mt,tt.count));let Ot=mt-kt;if(Ot<0||Ot===1/0)return;qe.setup(P,M,Me,fe,We);let Wt,Lt=be;if(We!==null&&(Wt=me.get(We),Lt=Ie,Lt.setIndex(Wt)),P.isMesh)M.wireframe===!0?(te.setLineWidth(M.wireframeLinewidth*Dt()),Lt.setMode($.LINES)):Lt.setMode($.TRIANGLES);else if(P.isLine){let ht=M.linewidth;ht===void 0&&(ht=1),te.setLineWidth(ht*Dt()),P.isLineSegments?Lt.setMode($.LINES):P.isLineLoop?Lt.setMode($.LINE_LOOP):Lt.setMode($.LINE_STRIP)}else P.isPoints?Lt.setMode($.POINTS):P.isSprite&&Lt.setMode($.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)Lt.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let ht=P._multiDrawStarts,cn=P._multiDrawCounts,Ct=P._multiDrawCount,Sn=We?me.get(We).bytesPerElement:1,Un=ke.get(M).currentProgram.getUniforms();for(let Cn=0;Cn<Ct;Cn++)Un.setValue($,"_gl_DrawID",Cn),Lt.render(ht[Cn]/Sn,cn[Cn])}else if(P.isInstancedMesh)Lt.renderInstances(kt,Ot,P.count);else if(fe.isInstancedBufferGeometry){let ht=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,cn=Math.min(fe.instanceCount,ht);Lt.renderInstances(kt,Ot,cn)}else Lt.render(kt,Ot)};function Mt(I,se,fe){I.transparent===!0&&I.side===Dn&&I.forceSinglePass===!1?(I.side=yn,I.needsUpdate=!0,Mn(I,se,fe),I.side=_i,I.needsUpdate=!0,Mn(I,se,fe),I.side=Dn):Mn(I,se,fe)}this.compile=function(I,se,fe=null){fe===null&&(fe=I),f=_t.get(fe),f.init(se),S.push(f),fe.traverseVisible(function(P){P.isLight&&P.layers.test(se.layers)&&(f.pushLight(P),P.castShadow&&f.pushShadow(P))}),I!==fe&&I.traverseVisible(function(P){P.isLight&&P.layers.test(se.layers)&&(f.pushLight(P),P.castShadow&&f.pushShadow(P))}),f.setupLights();let M=new Set;return I.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let Q=P.material;if(Q)if(Array.isArray(Q))for(let le=0;le<Q.length;le++){let Me=Q[le];Mt(Me,fe,P),M.add(Me)}else Mt(Q,fe,P),M.add(Q)}),S.pop(),f=null,M},this.compileAsync=function(I,se,fe=null){let M=this.compile(I,se,fe);return new Promise(P=>{function Q(){if(M.forEach(function(le){ke.get(le).currentProgram.isReady()&&M.delete(le)}),M.size===0){P(I);return}setTimeout(Q,10)}gt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let on=null;function Yt(I){on&&on(I)}function ys(){$n.stop()}function Ei(){$n.start()}let $n=new Lp;$n.setAnimationLoop(Yt),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(I){on=I,ee.setAnimationLoop(I),I===null?$n.stop():$n.start()},ee.addEventListener("sessionstart",ys),ee.addEventListener("sessionend",Ei),this.render=function(I,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(se),se=ee.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,se,U),f=_t.get(I,S.length),f.init(se),S.push(f),De.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),K.setFromProjectionMatrix(De),Le=this.localClippingEnabled,ve=Be.init(this.clippingPlanes,Le),g=Oe.get(I,w.length),g.init(),w.push(g),ee.enabled===!0&&ee.isPresenting===!0){let Q=b.xr.getDepthSensingMesh();Q!==null&&en(Q,se,-1/0,b.sortObjects)}en(I,se,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(de,ye),rt=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,rt&&lt.addToRenderList(g,I),this.info.render.frame++,ve===!0&&Be.beginShadows();let fe=f.state.shadowsArray;je.render(fe,I,se),ve===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset();let M=g.opaque,P=g.transmissive;if(f.setupLights(),se.isArrayCamera){let Q=se.cameras;if(P.length>0)for(let le=0,Me=Q.length;le<Me;le++){let We=Q[le];wn(M,P,I,We)}rt&&lt.render(I);for(let le=0,Me=Q.length;le<Me;le++){let We=Q[le];hn(g,I,We,We.viewport)}}else P.length>0&&wn(M,P,I,se),rt&&lt.render(I),hn(g,I,se);U!==null&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(b,I,se),qe.resetDefaultState(),T=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],ve===!0&&Be.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function en(I,se,fe,M){if(I.visible===!1)return;if(I.layers.test(se.layers)){if(I.isGroup)fe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(se);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||K.intersectsSprite(I)){M&&et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(De);let le=pe.update(I),Me=I.material;Me.visible&&g.push(I,le,Me,fe,et.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||K.intersectsObject(I))){let le=pe.update(I),Me=I.material;if(M&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),et.copy(I.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),et.copy(le.boundingSphere.center)),et.applyMatrix4(I.matrixWorld).applyMatrix4(De)),Array.isArray(Me)){let We=le.groups;for(let dt=0,ot=We.length;dt<ot;dt++){let tt=We[dt],kt=Me[tt.materialIndex];kt&&kt.visible&&g.push(I,le,kt,fe,et.z,tt)}}else Me.visible&&g.push(I,le,Me,fe,et.z,null)}}let Q=I.children;for(let le=0,Me=Q.length;le<Me;le++)en(Q[le],se,fe,M)}function hn(I,se,fe,M){let P=I.opaque,Q=I.transmissive,le=I.transparent;f.setupLightsView(fe),ve===!0&&Be.setGlobalState(b.clippingPlanes,fe),M&&te.viewport(B.copy(M)),P.length>0&&ai(P,se,fe),Q.length>0&&ai(Q,se,fe),le.length>0&&ai(le,se,fe),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function wn(I,se,fe,M){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[M.id]===void 0&&(f.state.transmissionRenderTarget[M.id]=new Ui(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?ko:us,minFilter:er,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let Q=f.state.transmissionRenderTarget[M.id],le=M.viewport||B;Q.setSize(le.z,le.w);let Me=b.getRenderTarget();b.setRenderTarget(Q),b.getClearColor(G),ae=b.getClearAlpha(),ae<1&&b.setClearColor(16777215,.5),b.clear(),rt&&lt.render(fe);let We=b.toneMapping;b.toneMapping=bi;let dt=M.viewport;if(M.viewport!==void 0&&(M.viewport=void 0),f.setupLightsView(M),ve===!0&&Be.setGlobalState(b.clippingPlanes,M),ai(I,fe,M),C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let tt=0,kt=se.length;tt<kt;tt++){let mt=se[tt],Ot=mt.object,Wt=mt.geometry,Lt=mt.material,ht=mt.group;if(Lt.side===Dn&&Ot.layers.test(M.layers)){let cn=Lt.side;Lt.side=yn,Lt.needsUpdate=!0,Yn(Ot,fe,M,Wt,Lt,ht),Lt.side=cn,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q))}b.setRenderTarget(Me),b.setClearColor(G,ae),dt!==void 0&&(M.viewport=dt),b.toneMapping=We}function ai(I,se,fe){let M=se.isScene===!0?se.overrideMaterial:null;for(let P=0,Q=I.length;P<Q;P++){let le=I[P],Me=le.object,We=le.geometry,dt=M===null?le.material:M,ot=le.group;Me.layers.test(fe.layers)&&Yn(Me,se,fe,We,dt,ot)}}function Yn(I,se,fe,M,P,Q){I.onBeforeRender(b,se,fe,M,P,Q),I.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),P.onBeforeRender(b,se,fe,M,I,Q),P.transparent===!0&&P.side===Dn&&P.forceSinglePass===!1?(P.side=yn,P.needsUpdate=!0,b.renderBufferDirect(fe,se,M,P,I,Q),P.side=_i,P.needsUpdate=!0,b.renderBufferDirect(fe,se,M,P,I,Q),P.side=Dn):b.renderBufferDirect(fe,se,M,P,I,Q),I.onAfterRender(b,se,fe,M,P,Q)}function Mn(I,se,fe){se.isScene!==!0&&(se=at);let M=ke.get(I),P=f.state.lights,Q=f.state.shadowsArray,le=P.state.version,Me=Ke.getParameters(I,P.state,Q,se,fe),We=Ke.getProgramCacheKey(Me),dt=M.programs;M.environment=I.isMeshStandardMaterial?se.environment:null,M.fog=se.fog,M.envMap=(I.isMeshStandardMaterial?H:E).get(I.envMap||M.environment),M.envMapRotation=M.environment!==null&&I.envMap===null?se.environmentRotation:I.envMapRotation,dt===void 0&&(I.addEventListener("dispose",ft),dt=new Map,M.programs=dt);let ot=dt.get(We);if(ot!==void 0){if(M.currentProgram===ot&&M.lightsStateVersion===le)return ei(I,Me),ot}else Me.uniforms=Ke.getUniforms(I),I.onBeforeCompile(Me,b),ot=Ke.acquireProgram(Me,We),dt.set(We,ot),M.uniforms=Me.uniforms;let tt=M.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=Be.uniform),ei(I,Me),M.needsLights=zi(I),M.lightsStateVersion=le,M.needsLights&&(tt.ambientLightColor.value=P.state.ambient,tt.lightProbe.value=P.state.probe,tt.directionalLights.value=P.state.directional,tt.directionalLightShadows.value=P.state.directionalShadow,tt.spotLights.value=P.state.spot,tt.spotLightShadows.value=P.state.spotShadow,tt.rectAreaLights.value=P.state.rectArea,tt.ltc_1.value=P.state.rectAreaLTC1,tt.ltc_2.value=P.state.rectAreaLTC2,tt.pointLights.value=P.state.point,tt.pointLightShadows.value=P.state.pointShadow,tt.hemisphereLights.value=P.state.hemi,tt.directionalShadowMap.value=P.state.directionalShadowMap,tt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,tt.spotShadowMap.value=P.state.spotShadowMap,tt.spotLightMatrix.value=P.state.spotLightMatrix,tt.spotLightMap.value=P.state.spotLightMap,tt.pointShadowMap.value=P.state.pointShadowMap,tt.pointShadowMatrix.value=P.state.pointShadowMatrix),M.currentProgram=ot,M.uniformsList=null,ot}function ts(I){if(I.uniformsList===null){let se=I.currentProgram.getUniforms();I.uniformsList=Do.seqWithValue(se.seq,I.uniforms)}return I.uniformsList}function ei(I,se){let fe=ke.get(I);fe.outputColorSpace=se.outputColorSpace,fe.batching=se.batching,fe.batchingColor=se.batchingColor,fe.instancing=se.instancing,fe.instancingColor=se.instancingColor,fe.instancingMorph=se.instancingMorph,fe.skinning=se.skinning,fe.morphTargets=se.morphTargets,fe.morphNormals=se.morphNormals,fe.morphColors=se.morphColors,fe.morphTargetsCount=se.morphTargetsCount,fe.numClippingPlanes=se.numClippingPlanes,fe.numIntersection=se.numClipIntersection,fe.vertexAlphas=se.vertexAlphas,fe.vertexTangents=se.vertexTangents,fe.toneMapping=se.toneMapping}function ti(I,se,fe,M,P){se.isScene!==!0&&(se=at),C.resetTextureUnits();let Q=se.fog,le=M.isMeshStandardMaterial?se.environment:null,Me=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Di,We=(M.isMeshStandardMaterial?H:E).get(M.envMap||le),dt=M.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ot=!!fe.attributes.tangent&&(!!M.normalMap||M.anisotropy>0),tt=!!fe.morphAttributes.position,kt=!!fe.morphAttributes.normal,mt=!!fe.morphAttributes.color,Ot=bi;M.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ot=b.toneMapping);let Wt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Lt=Wt!==void 0?Wt.length:0,ht=ke.get(M),cn=f.state.lights;if(ve===!0&&(Le===!0||I!==_)){let pn=I===_&&M.id===T;Be.setState(M,I,pn)}let Ct=!1;M.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==cn.state.version||ht.outputColorSpace!==Me||P.isBatchedMesh&&ht.batching===!1||!P.isBatchedMesh&&ht.batching===!0||P.isBatchedMesh&&ht.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&ht.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&ht.instancing===!1||!P.isInstancedMesh&&ht.instancing===!0||P.isSkinnedMesh&&ht.skinning===!1||!P.isSkinnedMesh&&ht.skinning===!0||P.isInstancedMesh&&ht.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&ht.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&ht.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&ht.instancingMorph===!1&&P.morphTexture!==null||ht.envMap!==We||M.fog===!0&&ht.fog!==Q||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Be.numPlanes||ht.numIntersection!==Be.numIntersection)||ht.vertexAlphas!==dt||ht.vertexTangents!==ot||ht.morphTargets!==tt||ht.morphNormals!==kt||ht.morphColors!==mt||ht.toneMapping!==Ot||ht.morphTargetsCount!==Lt)&&(Ct=!0):(Ct=!0,ht.__version=M.version);let Sn=ht.currentProgram;Ct===!0&&(Sn=Mn(M,se,P));let Un=!1,Cn=!1,nn=!1,Rt=Sn.getUniforms(),un=ht.uniforms;if(te.useProgram(Sn.program)&&(Un=!0,Cn=!0,nn=!0),M.id!==T&&(T=M.id,Cn=!0),Un||_!==I){te.buffers.depth.getReversed()?(_e.copy(I.projectionMatrix),op(_e),ap(_e),Rt.setValue($,"projectionMatrix",_e)):Rt.setValue($,"projectionMatrix",I.projectionMatrix),Rt.setValue($,"viewMatrix",I.matrixWorldInverse);let mn=Rt.map.cameraPosition;mn!==void 0&&mn.setValue($,Fe.setFromMatrixPosition(I.matrixWorld)),O.logarithmicDepthBuffer&&Rt.setValue($,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(M.isMeshPhongMaterial||M.isMeshToonMaterial||M.isMeshLambertMaterial||M.isMeshBasicMaterial||M.isMeshStandardMaterial||M.isShaderMaterial)&&Rt.setValue($,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Cn=!0,nn=!0)}if(P.isSkinnedMesh){Rt.setOptional($,P,"bindMatrix"),Rt.setOptional($,P,"bindMatrixInverse");let pn=P.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Rt.setValue($,"boneTexture",pn.boneTexture,C))}P.isBatchedMesh&&(Rt.setOptional($,P,"batchingTexture"),Rt.setValue($,"batchingTexture",P._matricesTexture,C),Rt.setOptional($,P,"batchingIdTexture"),Rt.setValue($,"batchingIdTexture",P._indirectTexture,C),Rt.setOptional($,P,"batchingColorTexture"),P._colorsTexture!==null&&Rt.setValue($,"batchingColorTexture",P._colorsTexture,C));let En=fe.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&he.update(P,fe,Sn),(Cn||ht.receiveShadow!==P.receiveShadow)&&(ht.receiveShadow=P.receiveShadow,Rt.setValue($,"receiveShadow",P.receiveShadow)),M.isMeshGouraudMaterial&&M.envMap!==null&&(un.envMap.value=We,un.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),M.isMeshStandardMaterial&&M.envMap===null&&se.environment!==null&&(un.envMapIntensity.value=se.environmentIntensity),Cn&&(Rt.setValue($,"toneMappingExposure",b.toneMappingExposure),ht.needsLights&&ni(un,nn),Q&&M.fog===!0&&ze.refreshFogUniforms(un,Q),ze.refreshMaterialUniforms(un,M,Z,ne,f.state.transmissionRenderTarget[I.id]),Do.upload($,ts(ht),un,C)),M.isShaderMaterial&&M.uniformsNeedUpdate===!0&&(Do.upload($,ts(ht),un,C),M.uniformsNeedUpdate=!1),M.isSpriteMaterial&&Rt.setValue($,"center",P.center),Rt.setValue($,"modelViewMatrix",P.modelViewMatrix),Rt.setValue($,"normalMatrix",P.normalMatrix),Rt.setValue($,"modelMatrix",P.matrixWorld),M.isShaderMaterial||M.isRawShaderMaterial){let pn=M.uniformsGroups;for(let mn=0,Zn=pn.length;mn<Zn;mn++){let Ti=pn[mn];Y.update(Ti,Sn),Y.bind(Ti,Sn)}}return Sn}function ni(I,se){I.ambientLightColor.needsUpdate=se,I.lightProbe.needsUpdate=se,I.directionalLights.needsUpdate=se,I.directionalLightShadows.needsUpdate=se,I.pointLights.needsUpdate=se,I.pointLightShadows.needsUpdate=se,I.spotLights.needsUpdate=se,I.spotLightShadows.needsUpdate=se,I.rectAreaLights.needsUpdate=se,I.hemisphereLights.needsUpdate=se}function zi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,se,fe){ke.get(I.texture).__webglTexture=se,ke.get(I.depthTexture).__webglTexture=fe;let M=ke.get(I);M.__hasExternalTextures=!0,M.__autoAllocateDepthBuffer=fe===void 0,M.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),M.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,se){let fe=ke.get(I);fe.__webglFramebuffer=se,fe.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(I,se=0,fe=0){U=I,L=se,N=fe;let M=!0,P=null,Q=!1,le=!1;if(I){let We=ke.get(I);if(We.__useDefaultFramebuffer!==void 0)te.bindFramebuffer($.FRAMEBUFFER,null),M=!1;else if(We.__webglFramebuffer===void 0)C.setupRenderTarget(I);else if(We.__hasExternalTextures)C.rebindTextures(I,ke.get(I.texture).__webglTexture,ke.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let tt=I.depthTexture;if(We.__boundDepthTexture!==tt){if(tt!==null&&ke.has(tt)&&(I.width!==tt.image.width||I.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(I)}}let dt=I.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(le=!0);let ot=ke.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ot[se])?P=ot[se][fe]:P=ot[se],Q=!0):I.samples>0&&C.useMultisampledRTT(I)===!1?P=ke.get(I).__webglMultisampledFramebuffer:Array.isArray(ot)?P=ot[fe]:P=ot,B.copy(I.viewport),W.copy(I.scissor),X=I.scissorTest}else B.copy(ce).multiplyScalar(Z).floor(),W.copy(ge).multiplyScalar(Z).floor(),X=Ee;if(te.bindFramebuffer($.FRAMEBUFFER,P)&&M&&te.drawBuffers(I,P),te.viewport(B),te.scissor(W),te.setScissorTest(X),Q){let We=ke.get(I.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+se,We.__webglTexture,fe)}else if(le){let We=ke.get(I.texture),dt=se||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,We.__webglTexture,fe||0,dt)}T=-1},this.readRenderTargetPixels=function(I,se,fe,M,P,Q,le){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&le!==void 0&&(Me=Me[le]),Me){te.bindFramebuffer($.FRAMEBUFFER,Me);try{let We=I.texture,dt=We.format,ot=We.type;if(!O.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=I.width-M&&fe>=0&&fe<=I.height-P&&$.readPixels(se,fe,M,P,Ge.convert(dt),Ge.convert(ot),Q)}finally{let We=U!==null?ke.get(U).__webglFramebuffer:null;te.bindFramebuffer($.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(I,se,fe,M,P,Q,le){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ke.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&le!==void 0&&(Me=Me[le]),Me){let We=I.texture,dt=We.format,ot=We.type;if(!O.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=I.width-M&&fe>=0&&fe<=I.height-P){te.bindFramebuffer($.FRAMEBUFFER,Me);let tt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,tt),$.bufferData($.PIXEL_PACK_BUFFER,Q.byteLength,$.STREAM_READ),$.readPixels(se,fe,M,P,Ge.convert(dt),Ge.convert(ot),0);let kt=U!==null?ke.get(U).__webglFramebuffer:null;te.bindFramebuffer($.FRAMEBUFFER,kt);let mt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await rp($,mt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,tt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Q),$.deleteBuffer(tt),$.deleteSync(mt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,se=null,fe=0){I.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,I=arguments[1]);let M=Math.pow(2,-fe),P=Math.floor(I.image.width*M),Q=Math.floor(I.image.height*M),le=se!==null?se.x:0,Me=se!==null?se.y:0;C.setTexture2D(I,0),$.copyTexSubImage2D($.TEXTURE_2D,fe,0,0,le,Me,P,Q),te.unbindTexture()};let ns=$.createFramebuffer(),Hi=$.createFramebuffer();this.copyTextureToTexture=function(I,se,fe=null,M=null,P=0,Q=null){I.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),M=arguments[0]||null,I=arguments[1],se=arguments[2],Q=arguments[3]||0,fe=null),Q===null&&(P!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=P,P=0):Q=0);let le,Me,We,dt,ot,tt,kt,mt,Ot,Wt=I.isCompressedTexture?I.mipmaps[Q]:I.image;if(fe!==null)le=fe.max.x-fe.min.x,Me=fe.max.y-fe.min.y,We=fe.isBox3?fe.max.z-fe.min.z:1,dt=fe.min.x,ot=fe.min.y,tt=fe.isBox3?fe.min.z:0;else{let En=Math.pow(2,-P);le=Math.floor(Wt.width*En),Me=Math.floor(Wt.height*En),I.isDataArrayTexture?We=Wt.depth:I.isData3DTexture?We=Math.floor(Wt.depth*En):We=1,dt=0,ot=0,tt=0}M!==null?(kt=M.x,mt=M.y,Ot=M.z):(kt=0,mt=0,Ot=0);let Lt=Ge.convert(se.format),ht=Ge.convert(se.type),cn;se.isData3DTexture?(C.setTexture3D(se,0),cn=$.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(C.setTexture2DArray(se,0),cn=$.TEXTURE_2D_ARRAY):(C.setTexture2D(se,0),cn=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,se.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,se.unpackAlignment);let Ct=$.getParameter($.UNPACK_ROW_LENGTH),Sn=$.getParameter($.UNPACK_IMAGE_HEIGHT),Un=$.getParameter($.UNPACK_SKIP_PIXELS),Cn=$.getParameter($.UNPACK_SKIP_ROWS),nn=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Wt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Wt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,dt),$.pixelStorei($.UNPACK_SKIP_ROWS,ot),$.pixelStorei($.UNPACK_SKIP_IMAGES,tt);let Rt=I.isDataArrayTexture||I.isData3DTexture,un=se.isDataArrayTexture||se.isData3DTexture;if(I.isDepthTexture){let En=ke.get(I),pn=ke.get(se),mn=ke.get(En.__renderTarget),Zn=ke.get(pn.__renderTarget);te.bindFramebuffer($.READ_FRAMEBUFFER,mn.__webglFramebuffer),te.bindFramebuffer($.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Ti=0;Ti<We;Ti++)Rt&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ke.get(I).__webglTexture,P,tt+Ti),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ke.get(se).__webglTexture,Q,Ot+Ti)),$.blitFramebuffer(dt,ot,le,Me,kt,mt,le,Me,$.DEPTH_BUFFER_BIT,$.NEAREST);te.bindFramebuffer($.READ_FRAMEBUFFER,null),te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(P!==0||I.isRenderTargetTexture||ke.has(I)){let En=ke.get(I),pn=ke.get(se);te.bindFramebuffer($.READ_FRAMEBUFFER,ns),te.bindFramebuffer($.DRAW_FRAMEBUFFER,Hi);for(let mn=0;mn<We;mn++)Rt?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,En.__webglTexture,P,tt+mn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,En.__webglTexture,P),un?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,pn.__webglTexture,Q,Ot+mn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,pn.__webglTexture,Q),P!==0?$.blitFramebuffer(dt,ot,le,Me,kt,mt,le,Me,$.COLOR_BUFFER_BIT,$.NEAREST):un?$.copyTexSubImage3D(cn,Q,kt,mt,Ot+mn,dt,ot,le,Me):$.copyTexSubImage2D(cn,Q,kt,mt,dt,ot,le,Me);te.bindFramebuffer($.READ_FRAMEBUFFER,null),te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else un?I.isDataTexture||I.isData3DTexture?$.texSubImage3D(cn,Q,kt,mt,Ot,le,Me,We,Lt,ht,Wt.data):se.isCompressedArrayTexture?$.compressedTexSubImage3D(cn,Q,kt,mt,Ot,le,Me,We,Lt,Wt.data):$.texSubImage3D(cn,Q,kt,mt,Ot,le,Me,We,Lt,ht,Wt):I.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Q,kt,mt,le,Me,Lt,ht,Wt.data):I.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Q,kt,mt,Wt.width,Wt.height,Lt,Wt.data):$.texSubImage2D($.TEXTURE_2D,Q,kt,mt,le,Me,Lt,ht,Wt);$.pixelStorei($.UNPACK_ROW_LENGTH,Ct),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Sn),$.pixelStorei($.UNPACK_SKIP_PIXELS,Un),$.pixelStorei($.UNPACK_SKIP_ROWS,Cn),$.pixelStorei($.UNPACK_SKIP_IMAGES,nn),Q===0&&se.generateMipmaps&&$.generateMipmap(cn),te.unbindTexture()},this.copyTextureToTexture3D=function(I,se,fe=null,M=null,P=0){return I.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,M=arguments[1]||null,I=arguments[2],se=arguments[3],P=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,se,fe,M,P)},this.initRenderTarget=function(I){ke.get(I).__webglFramebuffer===void 0&&C.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?C.setTextureCube(I,0):I.isData3DTexture?C.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?C.setTexture2DArray(I,0):C.setTexture2D(I,0),te.unbindTexture()},this.resetState=function(){L=0,N=0,U=null,te.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Op=new fn,gd=new J,es=class extends La{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new qt(e,3)),this.setAttribute("uv",new qt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Qs(t,6,1);return this.setAttribute("instanceStart",new Ki(i,3,0)),this.setAttribute("instanceEnd",new Ki(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Qs(t,6,1);return this.setAttribute("instanceColorStart",new Ki(i,3,0)),this.setAttribute("instanceColorEnd",new Ki(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ra(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Op.setFromBufferAttribute(t),this.boundingBox.union(Op))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)gd.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gd)),gd.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gd));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Ye.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ut(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};oi.line={uniforms:Xa.merge([Ye.common,Ye.fog,Ye.line]),vertexShader:`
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
		`};var sr=class extends ri{constructor(e){super({type:"LineMaterial",uniforms:Xa.clone(oi.line.uniforms),vertexShader:oi.line.vertexShader,fragmentShader:oi.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var lu=new Xt,Bp=new J,zp=new J,Hn=new Xt,Vn=new Xt,fs=new Xt,cu=new J,du=new wt,Gn=new Da,Hp=new J,vd=new fn,xd=new fi,ps=new Xt,ms,Vr;function Vp(n,e,t){return ps.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),ps.multiplyScalar(1/ps.w),ps.x=Vr/t.width,ps.y=Vr/t.height,ps.applyMatrix4(n.projectionMatrixInverse),ps.multiplyScalar(1/ps.w),Math.abs(Math.max(ps.x,ps.y))}function C_(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Gn.start.fromBufferAttribute(s,a),Gn.end.fromBufferAttribute(r,a),Gn.applyMatrix4(t);let h=new J,c=new J;ms.distanceSqToSegment(Gn.start,Gn.end,c,h),c.distanceTo(h)<Vr*.5&&e.push({point:c,pointOnLine:h,distance:ms.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function R_(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,h=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),u=-e.near;ms.at(1,fs),fs.w=1,fs.applyMatrix4(e.matrixWorldInverse),fs.applyMatrix4(i),fs.multiplyScalar(1/fs.w),fs.x*=r.x/2,fs.y*=r.y/2,fs.z=0,cu.copy(fs),du.multiplyMatrices(e.matrixWorldInverse,o);for(let p=0,m=c;p<m;p++){if(Hn.fromBufferAttribute(l,p),Vn.fromBufferAttribute(h,p),Hn.w=1,Vn.w=1,Hn.applyMatrix4(du),Vn.applyMatrix4(du),Hn.z>u&&Vn.z>u)continue;if(Hn.z>u){let S=Hn.z-Vn.z,b=(Hn.z-u)/S;Hn.lerp(Vn,b)}else if(Vn.z>u){let S=Vn.z-Hn.z,b=(Vn.z-u)/S;Vn.lerp(Hn,b)}Hn.applyMatrix4(i),Vn.applyMatrix4(i),Hn.multiplyScalar(1/Hn.w),Vn.multiplyScalar(1/Vn.w),Hn.x*=r.x/2,Hn.y*=r.y/2,Vn.x*=r.x/2,Vn.y*=r.y/2,Gn.start.copy(Hn),Gn.start.z=0,Gn.end.copy(Vn),Gn.end.z=0;let y=Gn.closestPointToPointParameter(cu,!0);Gn.at(y,Hp);let g=zh.lerp(Hn.z,Vn.z,y),f=g>=-1&&g<=1,w=cu.distanceTo(Hp)<Vr*.5;if(f&&w){Gn.start.fromBufferAttribute(l,p),Gn.end.fromBufferAttribute(h,p),Gn.start.applyMatrix4(o),Gn.end.applyMatrix4(o);let S=new J,b=new J;ms.distanceSqToSegment(Gn.start,Gn.end,b,S),t.push({point:b,pointOnLine:S,distance:ms.origin.distanceTo(b),object:n,face:null,faceIndex:p,uv:null,uv1:null})}}}var gs=class extends $t{constructor(e=new es,t=new sr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)Bp.fromBufferAttribute(t,o),zp.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Bp.distanceTo(zp);let r=new Qs(s,2,1);return e.setAttribute("instanceDistanceStart",new Ki(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ki(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ms=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Vr=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),xd.copy(a.boundingSphere).applyMatrix4(o);let h;if(i)h=Vr*.5;else{let u=Math.max(s.near,xd.distanceToPoint(ms.origin));h=Vp(s,u,l.resolution)}if(xd.radius+=h,ms.intersectsSphere(xd)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),vd.copy(a.boundingBox).applyMatrix4(o);let c;if(i)c=Vr*.5;else{let u=Math.max(s.near,vd.distanceToPoint(ms.origin));c=Vp(s,u,l.resolution)}vd.expandByScalar(c),ms.intersectsBox(vd)!==!1&&(i?C_(this,t):R_(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(lu),this.material.uniforms.resolution.value.set(lu.z,lu.w))}};var qp=180/Math.PI,Gr=1e-4,Gp=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,uu=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,Za=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,Wp=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,Xp=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function _d(n,e){let t=n.o.clone().sub(e.o),i=new J().crossVectors(n.d,e.d),s=i.length();return s<Gr?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var k_=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},yd=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*qp;function fu(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(uu(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function $p(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let c=0;c<t;c+=s){let u=n[3*c],p=n[3*c+1],m=n[3*c+2];for(let d=0;d<i;d+=s){let y=e[3*d]-u,g=e[3*d+1]-p,f=e[3*d+2]-m,w=y*y+g*g+f*f;w<r&&(r=w,o=c,a=d)}}let l=new J(n[3*o],n[3*o+1],n[3*o+2]),h=new J(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:l,q:h,approx:s>1}}var I_={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function ja(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=I_[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function P_(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*qp,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=fu(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function L_(n,e,t,i){let s=_d(t,i),r=Za(n),o=Za(e),a,l=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[h,c]=fu(n,t.d,t.o),[u,p]=fu(e,t.d,t.o),m=Math.max(0,u-c,h-p),d=Math.max(Math.abs(p-h),Math.abs(c-u)),y=[["Centre distance",s]];return m>1e-6&&y.push(["Axial gap",m]),y.unshift(["Minimum distance",Math.hypot(a,m)]),y.push(["Maximum distance",Math.hypot(l,d)]),y}function D_(n,e){let t=Wp(n),i=Wp(e),s=Gp(n),r=Gp(e),o=Xp(n),a=Xp(e),l=uu(n),h=uu(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-Gr?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",yd(t.n,i.n),"\xB0"],...Ya(n,e)];let c=t||i,u=t?r||a:s||o,p=t?e:n;if(c&&u){let g=Math.abs(u.d.dot(c.n));if(g<Gr){let f=Math.abs(u.o.clone().sub(c.o).dot(c.n)),w=Za(p);return w?[["Minimum distance",Math.max(0,f-w)],["Centre distance",f],["Maximum distance",f+w]]:[["Distance",f]]}return g>1-Gr&&p.kind==="edge"&&p.type==="c"?[["Distance",Math.abs(p.o.clone().sub(c.o).dot(c.n))]]:[["Angle",90-yd(u.d,c.n),"\xB0"],...Ya(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-Gr?L_(n,e,s,r):[["Angle between axes",yd(s.d,r.d),"\xB0"],["Axis distance",_d(s,r)],...Ya(n,e)];let m=g=>g.kind==="point"?g.p:null,d=m(n),y=m(e);if(d&&(r||a)||y&&(s||o)){let g=d||y,f=d?r||a:s||o,w=d?e:n,S=k_(g,f),b=Za(w);return b?[["Minimum distance",Math.abs(S-b)],["Distance to axis",S],["Maximum distance",S+b]]:[["Distance",S]]}if(d&&i||y&&t){let g=d||y,f=t||i;return[["Distance",Math.abs(g.clone().sub(f.o).dot(f.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-Gr?[["Distance",_d(o,a)]]:[["Angle",yd(o.d,a.d),"\xB0"],...Ya(n,e)];if(o&&r||a&&s){let g=o||a,f=s||r;if(Math.abs(g.d.dot(f.d))>1-Gr){let w=s?n:e,S=_d(g,f);return[["Minimum distance",Math.max(0,S-Za(w))],["Distance to axis",S]]}}if(l&&h){let g=[["Centre distance",l.distanceTo(h)]],f=h.clone().sub(l);return g.push(["\u0394x",f.x],["\u0394y",f.y],["\u0394z",f.z]),g}return Ya(n,e)}function Ya(n,e){if(!n.pts||!e.pts)return[];let t=$p(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function pu(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:P_(n[0])};if(n.length===2){let s=D_(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let l=a.p.clone().sub(o.p);return{rows:[["Distance",l.length()],["\u0394x",l.x],["\u0394y",l.y],["\u0394z",l.z]],line:r}}if(s.some(l=>/^Minimum/.test(l[0]))&&o.pts&&a.pts){let l=$p(o.pts,a.pts);l.d>1e-6&&(r=[l.p,l.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function Yp(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,l=e[o+1]*3,h=e[o+2]*3,c=n[a],u=n[a+1],p=n[a+2],m=n[l],d=n[l+1],y=n[l+2],g=n[h],f=n[h+1],w=n[h+2];t+=(c*(d*w-y*f)-u*(m*w-y*g)+p*(m*f-d*g))/6;let S=m-c,b=d-u,F=y-p,L=g-c,N=f-u,U=w-p;i+=Math.hypot(b*U-F*N,F*L-S*U,S*N-b*L)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}function Zp(n){let e=n.map(t=>{let i=t[0]==="!";return[i,new RegExp("^"+(i?t.slice(1):t).replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$","is")]});return(...t)=>{let i=!1;for(let[s,r]of e)t.some(o=>o&&r.test(o))&&(i=!s);return i}}var ct=J,Wr=Math.PI,bd=30*Wr/180;function U_(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let l=0;l<t;l++){let h=i[3*l],c=i[3*l+1],u=i[3*l+2],p=Math.imul(Math.imul(Math.imul(h,73856093)^c,19349663)^u,83492791);for(p=(p^p>>>15)&s-1;r[p]>=0;p=p+1&s-1){let m=r[p];if(i[3*m]===h&&i[3*m+1]===c&&i[3*m+2]===u)break}r[p]<0?r[p]=l:a++,o[l]=r[p]}return a?Uint32Array.from(e,l=>o[l]):e}function N_(n,e,t=null,i=null){let s=U_(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),l=new Float32Array(r*3),h=Math.cos(35*Wr/180);for(let U=0;U<r;U++){let T=s[3*U]*3,_=s[3*U+1]*3,B=s[3*U+2]*3,W=n[_]-n[T],X=n[_+1]-n[T+1],G=n[_+2]-n[T+2],ae=n[B]-n[T],q=n[B+1]-n[T+1],ne=n[B+2]-n[T+2],Z=X*ne-G*q,de=G*ae-W*ne,ye=W*q-X*ae,ce=Math.hypot(Z,de,ye)||1;a[3*U]=Z,a[3*U+1]=de,a[3*U+2]=ye,l[3*U]=Z/ce,l[3*U+1]=de/ce,l[3*U+2]=ye/ce}let c=new Uint32Array(o+1);for(let U=0;U<s.length;U++)c[s[U]+1]++;for(let U=0;U<o;U++)c[U+1]+=c[U];let u=c.slice(0,o),p=new Uint32Array(s.length);for(let U=0;U<s.length;U++)p[u[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,d=[0,0,0];t&&t.forEach((U,T)=>{U.v?.length&&m.fill(T,U.t0,U.t0+U.n)});let y=(U,T)=>{let _=l[3*U],B=l[3*U+1],W=l[3*U+2],X=m&&m[U]>=0?t[m[U]]:null,G=0,ae=0,q=0;if(X){let ne=X.v,Z=n[3*T]-ne[0],de=n[3*T+1]-ne[1],ye=n[3*T+2]-ne[2];if(X.type==="p")G=ne[3],ae=ne[4],q=ne[5];else if(X.type==="s")G=Z,ae=de,q=ye;else{let Ee=Z*ne[3]+de*ne[4]+ye*ne[5];G=Z-Ee*ne[3],ae=de-Ee*ne[4],q=ye-Ee*ne[5];let K=Math.hypot(G,ae,q);if(K<.001)G=ae=q=0;else if(X.type==="k"){let ve=Math.sign(Ee)*Math.sin(Math.abs(ne[6])),Le=Math.cos(ne[6])/K;G=G*Le-ve*ne[3],ae=ae*Le-ve*ne[4],q=q*Le-ve*ne[5]}else if(X.type==="t"){let ve=ne[6]/K;G=Z-G*ve,ae=de-ae*ve,q=ye-q*ve}}let ce=Math.hypot(G,ae,q),ge=ce&&(G*_+ae*B+q*W)/ce;if(Math.abs(ge)>.5){let Ee=Math.sign(ge)/ce;return d[0]=G*Ee,d[1]=ae*Ee,d[2]=q*Ee,d}}return d[0]=_,d[1]=B,d[2]=W,d},g=U=>{let T=U-U%3,_=s[U]*3,B=s[T+(U+1)%3]*3,W=s[T+(U+2)%3]*3,X=n[B]-n[_],G=n[B+1]-n[_+1],ae=n[B+2]-n[_+2],q=n[W]-n[_],ne=n[W+1]-n[_+1],Z=n[W+2]-n[_+2];return Math.atan2(Math.hypot(G*Z-ae*ne,ae*q-X*Z,X*ne-G*q),X*q+G*ne+ae*Z)},f=new Uint32Array(s.length),w=[],S=[],b=new Float32Array(Math.max(9,o*3*1.5)|0),F=new Float32Array(b.length),L=0;for(let U=0;U<o;U++){w.length=0,S.length=0;let T=L;for(let _=c[U];_<c[U+1];_++){let B=p[_],W=B/3|0,X=0;for(;X<w.length;X++){let q=w[X];if(l[3*W]*l[3*q]+l[3*W+1]*l[3*q+1]+l[3*W+2]*l[3*q+2]>=h)break}X===w.length&&(w.push(W),S.push(0,0,0));let G=g(B),ae=y(W,U);S[3*X]+=G*ae[0],S[3*X+1]+=G*ae[1],S[3*X+2]+=G*ae[2],f[B]=T+X}if((L+w.length)*3>b.length){let _=B=>{let W=new Float32Array(B.length*2);return W.set(B),W};b=_(b),F=_(F)}for(let _=0;_<w.length;_++){let B=S[3*_],W=S[3*_+1],X=S[3*_+2],G=Math.hypot(B,W,X)||1,ae=3*L++;b[ae]=n[3*U],b[ae+1]=n[3*U+1],b[ae+2]=n[3*U+2],F[ae]=B/G,F[ae+1]=W/G,F[ae+2]=X/G,i?.push(U)}}let N=new dn;return N.setAttribute("position",new tn(b.slice(0,3*L),3)),N.setAttribute("normal",new tn(F.slice(0,3*L),3)),N.setIndex(new tn(L>65535?f:Uint16Array.from(f),1)),N.computeBoundingSphere(),N}function Ja(n){return new es().setPositions(n)}var jp=new es,Ka=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],mu="#b3122e";function Jp(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?Ja(e.edges):null,i=()=>t||(t=(()=>{let r=new dn;return r.setAttribute("position",new tn(e.pos,3)),r.setIndex(new tn(e.idx,1)),e.crease=new Ar(r,e.res?50:30).attributes.position.array,Ja(e.crease)})()),s=e.res?[]:null;return{geom:N_(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?Ja(e.soft):null}})}function wd(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((u,p)=>t.fill(p,u.t0,u.t0+u.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let u=0;u<e;u++){let p=s[3*u]*3,m=s[3*u+1]*3,d=s[3*u+2]*3,y=i[m]-i[p],g=i[m+1]-i[p+1],f=i[m+2]-i[p+2],w=i[d]-i[p],S=i[d+1]-i[p+1],b=i[d+2]-i[p+2],F=g*b-f*S,L=f*w-y*b,N=y*S-g*w,U=Math.hypot(F,L,N)||1;r[3*u]=F/U,r[3*u+1]=L/U,r[3*u+2]=N/U,o[u]=U/2}let a=new Map;for(let u=0;u<e;u++)for(let p=0;p<3;p++){let m=s[3*u+p],d=s[3*u+(p+1)%3],y=m<d?m*4294967296+d:d*4294967296+m,g=a.get(y);g?g.push(u):a.set(y,[u])}t.fill(-1);let l=[],h=Math.cos(30*Wr/180),c=[];for(let u=0;u<e;u++){if(t[u]>=0)continue;let p=l.length,m=[],d=!0,y=0;for(t[u]=p,c.push(u);c.length;){let f=c.pop();m.push(f),y+=o[f],r[3*f]*r[3*u]+r[3*f+1]*r[3*u+1]+r[3*f+2]*r[3*u+2]<.99995&&(d=!1);for(let w=0;w<3;w++){let S=s[3*f+w],b=s[3*f+(w+1)%3],F=S<b?S*4294967296+b:b*4294967296+S;for(let L of a.get(F))t[L]<0&&r[3*f]*r[3*L]+r[3*f+1]*r[3*L+1]+r[3*f+2]*r[3*L+2]>=h&&(t[L]=p,c.push(L))}}let g=s[3*u]*3;l.push(d?{tris:Uint32Array.from(m),type:"p",size:y,v:[i[g],i[g+1],i[g+2],r[3*u],r[3*u+1],r[3*u+2]]}:{tris:Uint32Array.from(m),type:"o",size:y,v:[]})}return n._faces={list:l,tri:t,cad:!1}}function Kp(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var Qp={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},F_=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],O_=n=>Qp[n.mat]||Qp[(F_.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function Md(n,e={}){Nt.enabled=!1;let t=new Uo({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=Di,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new Ys,r=new Pn(30,1,.1,5e3),o=new Is(-1,1,1,-1,.1,5e3),a=r,l={hemi:.52*Wr,sun:.72*Wr,fill:.2*Wr},h=new Ir(16777215,7038560,l.hemi),c=new Ks(16775923,l.sun),u=new Ks(14674175,l.fill);s.add(h,c,c.target,u,u.target),t.shadowMap.type=Ao,c.shadow.mapSize.set(2048,2048),c.shadow.bias=-4e-4,c.shadow.normalBias=.04;let p=new di(new ct(0,0,-1),1e9),m=new xn,d=new xn,y=new xn;s.add(m,d,y);let g={value:0},f={value:0},w={value:0},S=x=>{let k=new Zs(Object.assign({metalness:.15,roughness:.42,side:Dn,clippingPlanes:[p],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},x));return k.onBeforeCompile=A=>{Object.assign(A.uniforms,{faceK:g,faceC:f,faceHi:w}),A.vertexShader=`uniform float faceK, faceC, faceHi;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`{ float top = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
        if ( top > 0.8 ) outgoingLight *= ( 0.8 + 0.2 * ( 1.0 - exp( ( 0.8 - top ) * 5.0 ) ) ) / top; }
      #include <opaque_fragment>`)},k},b={lo:{value:0},hi:{value:1},amp:{value:0}},F=new Map;function L(x){if(F.has(x))return F.get(x);let k=S({color:"#ffffff",metalness:0,roughness:.8}),A=k.onBeforeCompile;return F.set(x,k),k.customProgramCacheKey=()=>"cv-result",k.onBeforeCompile=V=>{A(V),Object.assign(V.uniforms,{rLo:b.lo,rHi:b.hi,rLim:{value:x},rAmp:b.amp}),V.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let xe=Ka.length-1,Te=He=>{let Ve=new bt(He);return`vec3(${[Ve.r,Ve.g,Ve.b].map(Ue=>Ue.toFixed(5)).join()})`};V.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${Te(Ka[0])}; ${Ka.slice(1).map((He,Ve)=>`c = mix( c, ${Te(He)}, clamp( t * ${xe}.0 - ${Ve}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+V.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${Te(mu)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},k}let N=()=>t.getPixelRatio(),U=.06,T={value:0},_={value:0},B={value:0},W=x=>{let k=new sr(Object.assign({side:Dn,color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[p]},x));return k.onBeforeCompile=A=>{Object.assign(A.uniforms,{lineBias:T,lineK:_,lineHi:B}),A.vertexShader=`uniform float lineBias, lineK, lineHi;
`+A.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},k},X=W({transparent:!1}),G=W({transparent:!1}),ae=new Map,q=[X,G],ne=(x,k)=>Object.assign(k,{stencilWrite:!0,stencilRef:x,stencilFuncMask:x,stencilWriteMask:x,stencilFunc:Io,stencilFail:Li,stencilZFail:Li,stencilZPass:nr}),Z=new bt("#4c5c62"),de=new Map;function ye(x){let k=x.toFixed(3),A=de.get(k);if(A)return A;let V=xe=>{let Te=S({color:"#ffffff",transparent:!0,...xe}),He=Te.onBeforeCompile;return Te.customProgramCacheKey=()=>"cv-glass",Te.onBeforeCompile=Ve=>{He(Ve),Object.assign(Ve.uniforms,{gOp:{value:x},gCol:{value:Z}}),Ve.fragmentShader=`uniform float gOp; uniform vec3 gCol;
`+Ve.fragmentShader.replace("#include <opaque_fragment>",`{ float turn = 1.0 - abs( dot( normalize( vViewPosition ), normal ) );
          outgoingLight = gCol; diffuseColor.a = gOp * ( 0.55 + 3.2 * turn * turn * turn ); }
        #include <opaque_fragment>`)},Te};return A={pre:V({colorWrite:!1,depthWrite:!0}),face:ne(64,V({depthWrite:!1})),line:ne(128,W({color:Z,opacity:Math.min(.75,.06+3*x)}))},q.push(A.line),ae.set(A.line,.9),A.line.resolution.copy(X.resolution),A.line.linewidth=.9*N(),de.set(k,A),A}let ce=S({color:3126106}),ge=S({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),Ee=(x,k)=>new Ni({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Er,side:x,clippingPlanes:[p],stencilFail:k,stencilZFail:k,stencilZPass:k}),K=Ee(yn,Ga),ve=Ee(_i,Wa),Le=new Qi(1,1),_e=W({transparent:!1,depthWrite:!0,clippingPlanes:[]});q.push(_e);let De=new gs(new es,_e),Fe=new gs(new es,G);for(let x of[De,Fe])x.renderOrder=1e7,x.frustumCulled=!1,x.visible=!1,s.add(x);let et=new xn;s.add(et);let at=(x,k)=>S({color:x,emissive:x,emissiveIntensity:.35,transparent:!0,opacity:k,depthWrite:!1,polygonOffsetUnits:-4}),rt=at(15764480,.85),Dt=at(16101441,.45),$=at(16761963,.32),Vt=W({color:15227148,transparent:!1}),gt=W({color:16097024,transparent:!1});q.push(Vt,gt);let O={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new ct(1,0,0),at:0,flip:!1,preset:-1},te={target:new ct,dist:100,q:new si,R:50,C:new ct},Ne=new fn,ke=new ct,C=[],E=null,H=[],me=null,oe=!0,pe=[-1,1],Ke=!1,ze={},Oe=(x,k)=>(ze[x]||[]).forEach(A=>A(k)),_t=()=>{oe=!0,Oe("change")};function Be(){let x=getComputedStyle(n),k=(A,V)=>x.getPropertyValue(A).trim()||V;s.background=new bt(e.background||k("--cv-view","#dfe3e8")),X.color.set(k("--cv-edge","#2b3033")),G.color.set(k("--cv-soft-edge","#9aa3a8")),_e.color.set(k("--cv-cut","#000000")),Z.set(he(s.background)<.25?"#b4c6cc":"#43535a");for(let A of de.values())A.line.color.copy(Z);Ie(),Oe("theme")}let je=.42,lt=.27,he=x=>.2126*x.r+.7152*x.g+.0722*x.b;function be(x,k){let A=new bt(x),V=he(A);if(!k||V>=je)return A;let xe=lt+V*(je-lt)/je-V;return A.setRGB(Math.min(1,A.r+xe),Math.min(1,A.g+xe),Math.min(1,A.b+xe))}function Ie(){let x=he(s.background)<.25;for(let k of H)k.sm.color.copy(be(k.p.c,x)),k.vc&&k.vcM.color.copy(be(k.vc,x)),k.capMat.color.copy(be(k.vc||k.p.c,x&&!O.photo)).multiplyScalar(.92),O.photo&&k.capMat.color.convertSRGBToLinear();oe=!0}let Ge=null;function qe(){let x=new Ys,k=new Cr(100,32,16),A=k.attributes.position,V=[];for(let Ve=0;Ve<A.count;Ve++){let Ue=.5+.5*A.getZ(Ve)/100;V.push(.16+.5*Ue,.17+.5*Ue,.19+.52*Ue)}k.setAttribute("color",new qt(V,3)),x.add(new $t(k,new Ni({vertexColors:!0,side:yn})));let xe=(Ve,Ue,Ae,$e,nt,xt)=>{let it=new $t(new Qi(Ve,Ue),new Ni({color:new bt(xt,xt,xt),side:Dn}));it.position.set(Ae,$e,nt),it.lookAt(0,0,0),x.add(it)};xe(60,40,0,40,70,6),xe(40,30,-70,-30,20,3),xe(40,30,75,-20,10,2.5),xe(80,20,0,60,-60,1.2);let Te=new ir(t),He=Te.fromScene(x,.035).texture;return Te.dispose(),He}function Y(x){let[k,A,V]=O_(x);return new Rr({color:new bt(k||x.c).convertSRGBToLinear(),metalness:A,roughness:V,clearcoat:A?0:.25,clearcoatRoughness:.4,transparent:x.a<1,opacity:x.a,depthWrite:x.a>=1,side:Dn,clippingPlanes:[p],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Re(x){O.photo=!!x,x&&!Ge&&(Ge=qe()),t.toneMapping=x?Co:bi,t.toneMappingExposure=.85,t.outputColorSpace=x?zn:Di,t.shadowMap.enabled=x,s.environment=x?Ge:null,c.castShadow=x,c.intensity=x?1.5:l.sun,h.intensity=x?.25:l.hemi,u.intensity=x?0:l.fill;for(let k of H)x&&!k.pm&&(k.pm=Y(k.p)),k.base=x?k.pm:k.sm,k.mat!==ce&&(k.mat=k.base),k.mesh.material=k.mat,k.mesh.castShadow=k.mesh.receiveShadow=x&&k.p.a>=1;Ie(),s.traverse(k=>{k.material&&(k.material.needsUpdate=!0)}),Bt(),Pe()}let ee={l:0,r:0,t:0,b:0};function Se(x={}){Object.assign(ee,{l:0,r:0,t:0,b:0},x),Pe()}function Pe(){let x=n.clientWidth||1,k=n.clientHeight||1,A=x/k,V=new ct(0,0,1).applyQuaternion(te.q),xe=te.dist*Math.tan(bd/2),Te=te.R*(1+1.3*O.explode)*(M()?2:1);a=O.ortho?o:r;let He=te.target.distanceTo(te.C),Ve=O.ortho?Math.max(te.dist,4*Te+He):te.dist;a.position.copy(te.target).addScaledVector(V,Ve),a.quaternion.copy(te.q);let Ue=Ve+V.dot(new ct().subVectors(te.target,te.C));O.ortho?Object.assign(o,{left:-xe*A,right:xe*A,top:xe,bottom:-xe,near:Math.max(.01,Ue-3*Te),far:Ue+4*Te}):Object.assign(r,{aspect:A,near:Ue>3.2*Te?Ue-3*Te:Math.max(.05,Math.min(Ve,Math.max(Ue,0))/300),far:Ue+4*Te}),ee.r||ee.l||ee.t||ee.b?a.setViewOffset(x,k,(ee.r-ee.l)/2,(ee.b-ee.t)/2,x,k):a.view&&a.clearViewOffset(),a.updateProjectionMatrix(),a.updateMatrixWorld();let Ae=3*2*Math.tan(bd/2)/k;if(T.value=O.ortho?Ae*te.dist:0,_.value=O.ortho?0:Ae,B.value=Math.min(.004*Te,U),f.value=T.value/3,g.value=_.value/3,w.value=5*B.value,c.position.copy(a.position).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,0),-.4*Ve).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,1),.6*Ve),c.target.position.copy(te.target),c.target.updateMatrixWorld(),u.position.copy(a.position).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,0),.7*Ve).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,1),-.3*Ve),u.target.position.copy(te.target),u.target.updateMatrixWorld(),O.photo){let $e=c.shadow.camera;$e.left=$e.bottom=-1.3*Te,$e.right=$e.top=1.3*Te,$e.near=.1,$e.far=2*Ve+6*Te,$e.updateProjectionMatrix()}_t()}let Xe=()=>2*te.dist*Math.tan(bd/2)/(n.clientHeight||1),ft=x=>new ct().setFromMatrixColumn(a.matrixWorld,x);function Ft(x,k,A){let V=Xe();if(A&&!O.ortho){let xe=new ct().subVectors(A,a.position).dot(ft(2))*-1;xe>0&&(V*=xe/te.dist)}te.target.addScaledVector(ft(0),-x*V).addScaledVector(ft(1),k*V),Pe()}function Gt(x,k,A,V){if(V){let xt=Math.min(Math.max(te.dist*x,te.R*.002),te.R*30),it=xt/te.dist;te.target.sub(V).multiplyScalar(it).add(V),te.dist=xt,Pe();return}let xe=i.getBoundingClientRect(),Te=xe.left+(xe.width+ee.l-ee.r)/2,He=xe.top+(xe.height+ee.t-ee.b)/2,Ve=(k??Te)-Te,Ue=(A??He)-He,Ae=Math.min(Math.max(te.dist*x,te.R*.01),te.R*30),$e=1-Ae/te.dist,nt=Xe();te.target.addScaledVector(ft(0),Ve*nt*$e).addScaledVector(ft(1),-Ue*nt*$e),te.dist=Ae,Pe()}let Mt=[new ct(1,0,0),new ct(0,1,0),new ct(0,0,1)],on=new si,Yt=new si;function ys(x,k,A){Yt.copy(te.q).invert(),te.q.multiply(on.setFromAxisAngle(Mt[1],x)).multiply(on.setFromAxisAngle(Mt[0],k)).normalize(),A&&te.target.sub(A).applyQuaternion(Yt.premultiply(te.q)).add(A),Pe()}function Ei(x){te.q.multiply(on.setFromAxisAngle(Mt[2],x)).normalize(),Pe()}function $n(x,k,A){te.q.setFromRotationMatrix(new wt().makeBasis(x,k,A))}let en={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function hn(x,k){let A=new ct(...x).normalize(),V=new ct(...k||(Math.abs(A.z)>.99?[0,A.z>0?1:-1,0]:[0,0,1]));Math.abs(A.z)>.99&&!k&&V.set(0,1,0);let xe=new ct().crossVectors(V,A).normalize();V.crossVectors(A,xe),$n(xe,V,A)}function wn(x,k){if(Array.isArray(x))hn(x);else if(en[x])hn(en[x]);else return!1;return k?Pe():Yn(),!0}function ai(){let x=new wt().makeRotationFromQuaternion(te.q),k=(Te,He)=>{let Ve=-1;for(let Ue=0;Ue<3;Ue++)Ue!==He&&(Ve<0||Math.abs(Te.getComponent(Ue))>Math.abs(Te.getComponent(Ve)))&&(Ve=Ue);return[new ct().setComponent(Ve,Te.getComponent(Ve)<0?-1:1),Ve]},[A,V]=k(new ct().setFromMatrixColumn(x,2),-1),[xe]=k(new ct().setFromMatrixColumn(x,1),V);$n(new ct().crossVectors(xe,A),xe,A),Pe()}function Yn(x){let k=x?new Set(We(x)):null;m.updateMatrixWorld(!0),Ne.makeEmpty();for(let Qe of H)Qe.holder.visible&&(!k||k.has(Qe.k))&&Ne.expandByObject(Qe.mesh);Ne.isEmpty()&&Ne.setFromObject(m),Ne.isEmpty()&&Ne.set(new ct(-50,-50,-50),new ct(50,50,50)),te.target.copy(Ne.getCenter(new ct));let A=n.clientHeight||1,V=Math.max(80,(n.clientWidth||1)-ee.l-ee.r),xe=Math.max(80,A-ee.t-ee.b),Te=V/xe,He=new wt().makeRotationFromQuaternion(te.q),Ve=new ct().setFromMatrixColumn(He,0),Ue=new ct().setFromMatrixColumn(He,1),Ae=new ct().setFromMatrixColumn(He,2),$e=Math.tan(bd/2)*xe/A,nt=1.08,xt=new ct,it=0;for(let Qe=0;Qe<8;Qe++){xt.set(Qe&1?Ne.max.x:Ne.min.x,Qe&2?Ne.max.y:Ne.min.y,Qe&4?Ne.max.z:Ne.min.z).sub(te.target);let Je=Math.max(Math.abs(xt.dot(Ue)),Math.abs(xt.dot(Ve))/Te)*nt;it=Math.max(it,O.ortho?Je/$e:Je/$e+xt.dot(Ae))}te.dist=Math.max(it,.001),Pe()}let Mn=()=>[Math.max(80,(n.clientWidth||1)-ee.l-ee.r),Math.max(80,(n.clientHeight||1)-ee.t-ee.b)],ts=()=>Math.min(...Mn())*Xe();function ei(x,k){te.target.set(...x),te.dist*=k/ts(),Pe()}let ti=null,ni=null;function zi(x=!1){let k=p.normal.clone().negate(),A=new ct,V=new ct;Math.abs(k.z)<.7?(V.set(0,0,1),A.crossVectors(V,k).normalize(),V.crossVectors(k,A)):(V.set(0,1,0),A.crossVectors(V,k).normalize(),V.crossVectors(k,A)),$n(A,V,k),ni=te.q.clone(),O.ortho=!0,x?Yn():Pe()}function ns(x,k,A){if(!k)return A.set(0,0,0);let V=x.p.e;return Array.isArray(V)?A.set(V[0],V[1],V[2]).multiplyScalar(k):A.copy(x.center).sub(ke).multiplyScalar(1.2*k)}function Hi(x,k){for(let Ae of[m,d,y])for(;Ae.children.length;)Ae.remove(Ae.children[0]);let A=new Map(H.map(Ae=>[Ae.p.n,Ae.on]));H=[],Rt=[],me=null,Kt=[],Fn=null,Vi();let V=Jp(x),xe={};C=[];let Te=new Map;for(let Ae of x.bodies||[]){let $e=Ae.joint||null,nt={n:Ae.n,N:null,parent:Te.get(Ae.parent)||null,joint:$e,q:$e?$e.home??0:0,M:new wt,kids:[]};$e&&(nt.o=new ct(...$e.o),nt.d=new ct(...$e.d).normalize()),C.push(nt),Te.set(Ae.n,nt),nt.parent?.kids.push(nt)}ht(!1),x.parts.forEach((Ae,$e)=>{let nt=Ae.c+"|"+Ae.a,xt=xe[nt]||(xe[nt]=S({color:Ae.c,transparent:Ae.a<1,opacity:Ae.a,depthWrite:Ae.a>=1})),it=new xn,Qe=new xn,Je=V[Ae.m],pt=x.meshes[Ae.m].pos;if(Ae.x){Qe.matrixAutoUpdate=!1,Qe.matrix.set(...Ae.x);let ln=pt,v=Ae.x;pt=new Float32Array(ln.length);for(let R=0;R<ln.length;R+=3){let D=ln[R],j=ln[R+1],re=ln[R+2];pt[R]=v[0]*D+v[1]*j+v[2]*re+v[3],pt[R+1]=v[4]*D+v[5]*j+v[6]*re+v[7],pt[R+2]=v[8]*D+v[9]*j+v[10]*re+v[11]}}let Et=O.photo?Y(Ae):null,Rn=Et||xt,yt=new $t(Je.geom,Rn);yt.renderOrder=Ae.a<1?2:0,yt.castShadow=yt.receiveShadow=O.photo&&Ae.a>=1;let Ht=new gs(jp,X),Qt=Je.soft?new gs(Je.soft,G):null;Ht.frustumCulled=!1,Ht.renderOrder=1,Qt&&(Qt.frustumCulled=!1,Qt.renderOrder=1);let kn=new $t(Je.geom,K),jn=new $t(Je.geom,ve),gi=(Ae.t?$e+x.parts.length:$e)*3;kn.renderOrder=gi+1,jn.renderOrder=gi+2;let Bs=new Ni({color:Ae.c,transparent:Ae.a<1,opacity:Ae.a<1?.3:1,depthWrite:Ae.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Io,stencilFail:nr,stencilZFail:nr,stencilZPass:nr,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Dn,toneMapped:!1}),Ii=new $t(Le,Bs);Ii.renderOrder=gi+3,Ii.onAfterRender=ln=>ln.clearStencil(),Ii.frustumCulled=!1,Qe.add(yt,Ht,kn,jn),Qt&&Qe.add(Qt),it.add(Qe),m.add(it),d.add(Ii);let ci=new ct(1/0,1/0,1/0),cs=new ct(-1/0,-1/0,-1/0);for(let ln=0;ln<pt.length;ln+=3)ci.min(new ct(pt[ln],pt[ln+1],pt[ln+2])),cs.max(new ct(pt[ln],pt[ln+1],pt[ln+2]));H.push({k:$e,p:Ae,g:Je,holder:it,inner:Qe,mesh:yt,line:Ht,soft:Qt,sb:kn,sf:jn,cap:Ii,capMat:Bs,mat:Rn,base:Rn,sm:xt,pm:Et,world:pt,idx:x.meshes[Ae.m].idx,src:x.meshes[Ae.m],center:ci.clone().add(cs).multiplyScalar(.5),lo:ci,hi:cs,off:new ct,on:k&&A.has(Ae.n)?A.get(Ae.n):Ae.o!==0})});for(let Ae of H)Ae.body=Te.get(Ae.p.k)||null,Ae.holder.matrixAutoUpdate=!1;let He=new Set(H.map(Ae=>Ae.p.g+`
`+(Ae.body?.n??"")));for(let Ae of H){let $e=Ae.body?.parent;Ae.listedWith=$e&&Ae.p.g&&He.has(Ae.p.g+`
`+$e.n)?$e:Ae.body}Ie(),fe(),m.updateMatrixWorld(!0);let Ve=new fn;for(let Ae of H)Ve.expandByPoint(Ae.lo),Ve.expandByPoint(Ae.hi);Ve.isEmpty()&&Ve.set(new ct(-1,-1,-1),new ct(1,1,1)),Ve.getCenter(ke);let Ue=Ve.getSize(new ct).length()||100;te.C.copy(ke),te.R=Ue/2,Le.dispose(),Le=new Qi(Ue*3,Ue*3);for(let Ae of H)Ae.cap.geometry=Le;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[x.units]||1),E=x,O.result=x.results?.length?Math.min(k&&O.result>=0?O.result:0,x.results.length-1):-1,O.result>=0&&jr(O.result),x._tris=x.parts.reduce((Ae,$e)=>Ae+(x.meshes[$e.m]?.idx.length||0)/3,0),k?Bt():(ti=null,O.axis="off",O.preset=-1,O.explode=0,Bt(),wn("iso")),Oe("load",x)}let I=new wt,se=new wt;function fe(){for(let x of C){if(x.M.copy(x.parent?x.parent.M:I.identity()),!x.joint){x.N&&x.M.multiply(x.N);continue}let k=x.q-(x.joint.home??0);x.joint.type==="slide"?x.M.multiply(se.makeTranslation(x.d.x*k,x.d.y*k,x.d.z*k)):x.M.multiply(se.makeTranslation(x.o.x,x.o.y,x.o.z)).multiply(I.makeRotationAxis(x.d,k*Math.PI/180)).multiply(se.makeTranslation(-x.o.x,-x.o.y,-x.o.z)),x.N&&x.M.multiply(x.N)}}let M=()=>C.some(x=>x.joint&&x.q!==(x.joint.home??0));function P(x,k){let A=typeof x=="number"?C.filter(xe=>xe.joint)[x]:C.find(xe=>xe.n===x||xe.joint?.n===x);if(!A?.joint)return!1;let V=A.joint;return A.q=Math.min(V.hi??1/0,Math.max(V.lo??-1/0,+k||0)),fe(),Bt(),Pe(),Oe("pose",A),!0}let Q=!1;function le(x){let k=M();for(let A of C)A.joint&&x[A.n]!==void 0&&(A.q=Math.min(A.joint.hi??1/0,Math.max(A.joint.lo??-1/0,+x[A.n]||0)));Q=!0;try{fe(),Bt(),k!==M()&&Pe()}finally{Q=!1}Oe("pose",null)}let Me=x=>(x.p.g?x.p.g+"/":"")+x.p.n;function We(x){if(x==null)return[];let k=[].concat(x),A=k.filter(He=>typeof He=="number"),V=k.filter(He=>typeof He=="string"),xe=V.length?Zp(V):null,Te=new Set(A);return H.filter(He=>Te.has(He.k)||xe&&xe(Me(He),He.label?(He.p.g?He.p.g+"/":"")+He.label:"")).map(He=>He.k)}function dt(x,k=.08,A){let V=new Set(We(x));for(let xe of We(A))V.delete(xe);for(let xe of H)xe.gh=V.has(xe.k)?Math.max(.005,+k||.08):0;return Bt(),Vi(),[...V]}function ot(){if(H.some(x=>x.gh)){for(let x of H)x.gh=0;Bt(),Vi()}}function tt(x){let k=new Map;for(let[A,V]of Object.entries(x||{}))for(let xe of We(/^\d+$/.test(A)?+A:A))k.set(xe,V);for(let A of H)A.vc=k.get(A.k)||"",A.vc&&!A.vcM&&(A.vcM=S({color:A.vc,metalness:.05,roughness:.6}));Ie(),Bt()}function kt(x){for(let A of C){let V=x?.[A.n];A.N=V?V.isMatrix4?V.clone():new wt().set(...V):null}let k=Q;Q=!0;try{fe(),Bt()}finally{Q=k}}let mt=new Map,Ot=new xn;s.add(Ot);function Wt(x,{on:k,keep:A=!1}={}){let V=typeof k=="string"?C.find(Te=>Te.n===k):null,xe=Ot;return typeof k=="string"&&!V&&console.warn(`cadview: addLayer: no body "${k}"`),typeof k=="number"&&H[k]?xe=H[k].inner:V&&(xe=new xn,xe.matrixAutoUpdate=!1,xe.matrix.copy(V.M),Ot.add(xe)),xe.add(x),mt.set(x,{body:V,holder:xe}),oe=!0,()=>{mt.delete(x)&&(xe.remove(x),V&&Ot.remove(xe),oe=!0,A||x.traverse(Te=>{Te.geometry&&!H.some(He=>He.g.geom===Te.geometry)&&Te.geometry.dispose(),[].concat(Te.material||[]).forEach(He=>He.dispose())}))}}function Lt(){for(let x of[...mt.keys()]){let{body:k,holder:A}=mt.get(x);A.remove(x),k&&Ot.remove(A),mt.delete(x)}oe=!0}function ht(x=!0){if(Lt(),!!x){for(let k of C)k.N=null;for(let k of H)k.vc="";Ie(),fe(),Bt()}}function cn(x){let k=H.map(xe=>xe.vc),A=C.map(xe=>xe.N),V=[...mt.keys()].map(xe=>[xe,xe.visible]);for(let xe of H)xe.vc="";for(let xe of C)xe.N=null;for(let[xe]of V)xe.visible=!1;Ie(),fe();try{return x()}finally{H.forEach((xe,Te)=>{xe.vc=k[Te]}),C.forEach((xe,Te)=>{xe.N=A[Te]});for(let[xe,Te]of V)xe.visible=Te;Ie(),fe(),Bt()}}let Ct=new Set,Sn=0,Un=0;function Cn(x){Ct.add(x);let k=A=>{if(Un=0,Ke||!Ct.size)return;let V=Math.min(.1,Math.max(0,(A-Sn)/1e3));Sn=A;for(let xe of[...Ct])xe(V)===!0&&(oe=!0);Un=requestAnimationFrame(k)};return Un||(Sn=performance.now(),Un=requestAnimationFrame(k)),()=>Ct.delete(x)}let nn=x=>!!x&&!!x.on!==O.under,Rt=[],un=new Map,En=x=>nn(x)&&!x.see&&!x.vg&&!x.gh;function pn(x){let k=un.get(x.mat);return k||(k=x.mat.clone(),Object.assign(k,{transparent:!0,opacity:.07,depthWrite:!1}),un.set(x.mat,k)),k}function mn(x,k,A=!1){if(A){let V=Rt.pop();if(!V)return!1;V.vg=!1}else{let V=Nn(x,k);if(!V)return!1;V.it.vg=!0,Rt.push(V.it)}return Bt(),Vi(),lr(sn(x,k)),!0}function Zn(){if(Rt.length){for(let x of Rt)x.vg=!1;Rt=[];for(let x of un.values())x.dispose();un.clear(),Bt(),Vi()}}function Ti(x){return x.seeM&&x.seeFor===x.mat||(x.seeM?.dispose(),x.seeFor=x.mat,x.seeM=x.mat.clone(),Object.assign(x.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),x.seeM}let Ho=x=>{let k=E.results[O.result];return k.limits?.[x.p.m]??k.limit??1e30},pi=x=>O.result>=0&&!!x.src.res?.[O.result];function jr(x){let k=E?.results?.[x];if(O.result=k?x:-1,k){b.lo.value=k.lo,b.hi.value=k.hi;let A=new Set;for(let V of H){let xe=V.src.res?.[x],Te=V.g;if(!xe||A.has(Te))continue;A.add(Te);let He=Te.geom.getAttribute("rv")||Te.geom.setAttribute("rv",new tn(new Float32Array(Te.from.length),1)).getAttribute("rv");for(let Ae=0;Ae<Te.from.length;Ae++)He.array[Ae]=xe[Te.from[Ae]];He.needsUpdate=!0;let Ve=Te.geom.getAttribute("rd")||Te.geom.setAttribute("rd",new tn(new Float32Array(3*Te.from.length),3)).getAttribute("rd"),Ue=V.src.mov?.[x];for(let Ae=0;Ae<Te.from.length;Ae++)for(let $e=0;$e<3;$e++)Ve.array[3*Ae+$e]=Ue?Ue[3*Te.from[Ae]+$e]:0;Ve.needsUpdate=!0}}return k?.bends||(O.bend=!1),b.amp.value=O.bend?k.amp||1:0,Bt(),O.result}function Vo(x){return O.bend=!!x,jr(O.result),O.bend}function Go(x,k){if(O.result<0)return null;let A=Nn(x,k);if(!A||!pi(A.it)||!A.h.face||O.axis!=="off"&&A.h.face.normal.clone().transformDirection(A.it.mesh.matrixWorld).dot(ss.ray.direction)>0)return null;let V=A.it.g.geom,xe=V.getAttribute("position"),Te=V.getAttribute("rv"),He=A.h.face,Ve=A.it.mesh.worldToLocal(A.h.point.clone()),Ue=new ct,Ae=[He.a,He.b,He.c].map($e=>new ct().fromBufferAttribute(xe,$e));return yi.getBarycoord(Ve,...Ae,Ue)?Ue.x*Te.getX(He.a)+Ue.y*Te.getX(He.b)+Ue.z*Te.getX(He.c):null}function Bt(){let x=O.axis!=="off";O.under&&H.every(A=>A.on)&&(O.under=!1,Oe("side","empty"));for(let A of H){ns(A,O.explode,A.off),A.holder.matrix.makeTranslation(A.off.x,A.off.y,A.off.z),A.body&&A.holder.matrix.premultiply(A.body.M),A.holder.matrixWorldNeedsUpdate=!0,A.holder.visible=nn(A);let V=A.gh&&!A.vg?ye(A.gh):null;A.mesh.material=A.vg?pn(A):V?V.face:A.see?Ti(A):A.vc?A.vcM:pi(A)?L(Ho(A)):A.mat,V&&!A.gp&&(A.gp=new $t(A.g.geom,V.pre),A.gp.renderOrder=20,A.inner.add(A.gp)),A.gp&&(A.gp.visible=!!V,V&&(A.gp.material=V.pre)),A.mesh.renderOrder=V?21:A.p.a<1?2:0,A.line.material=V?V.line:X,A.line.renderOrder=V?22:1,A.line.visible=V?!O.photo:O.edges&&!O.photo&&A.p.a>=1&&!A.see&&!A.vg&&!(O.bend&&pi(A)),A.line.visible&&A.line.geometry===jp&&(A.line.geometry=A.g.edgesOf()),A.soft&&(A.soft.visible=A.line.visible&&O.tangent&&!V),A.sb.visible=A.sf.visible=x&&En(A),A.cap.visible=x&&En(A)}for(let{body:A,holder:V}of mt.values())A&&(V.matrix.copy(A.M),V.matrixWorldNeedsUpdate=!0);(Kt.some(A=>!nn(H[A.k]))||Fn&&!nn(H[Fn.k]))&&(Kt=Kt.filter(A=>nn(H[A.k])),Fn&&!nn(H[Fn.k])&&(Fn=null),Vi(),Oe("selection",Kt));let k=new Map(H.map(A=>[A.p.n,nn(A)]));for(let A of y.children)A.visible=k.has(A.userData.n)?k.get(A.userData.n):!O.under;if(!x)p.normal.set(0,0,-1),p.constant=1e9,De.visible=Fe.visible=!1;else{m.updateMatrixWorld(!0);let A=new fn().setFromObject(m),V=O.normal,xe=1/0,Te=-1/0;for(let $e=0;$e<8;$e++){let nt=V.x*($e&1?A.max.x:A.min.x)+V.y*($e&2?A.max.y:A.min.y)+V.z*($e&4?A.max.z:A.min.z);xe=Math.min(xe,nt),Te=Math.max(Te,nt)}pe=[xe-.5,Te+.5];let He=Math.min(Math.max(O.at,pe[0]),pe[1]),Ve=O.flip?-1:1;p.normal.copy(V).multiplyScalar(Ve),p.constant=-Ve*He;let Ue=V.clone().multiplyScalar(He),Ae=Ue.clone().add(p.normal);for(let $e of H)$e.cap.position.copy(Ue),$e.cap.lookAt(Ae);cancelAnimationFrame(sl),sl=requestAnimationFrame(()=>Wo(He))}_t()}let sl=0,is=new Float32Array(0),Ds=new wt,Ai=new ct;function Wo(x){let k=(A,V)=>{A.geometry.dispose(),A.geometry=Ja(V.slice()),A.visible=O.axis!=="off"&&V.length>0};is=rl(x,A=>nn(A)&&!A.gh),k(De,is),k(Fe,H.some(A=>A.gh)?rl(x,A=>nn(A)&&A.gh):new Float32Array(0)),oe=!0}function rl(x,k){let A=O.normal,V=new Float32Array(65536),xe=0,Te=(Ue,Ae,$e,nt,xt,it)=>{let Qe=nt/(nt-xt);V[xe++]=Ue[Ae]+(Ue[$e]-Ue[Ae])*Qe+it.x,V[xe++]=Ue[Ae+1]+(Ue[$e+1]-Ue[Ae+1])*Qe+it.y,V[xe++]=Ue[Ae+2]+(Ue[$e+2]-Ue[Ae+2])*Qe+it.z},He=new wt,Ve=new ct;for(let Ue of H){if(!k(Ue))continue;let Ae=Ue.holder.matrix;He.copy(Ae).invert(),Ve.copy(A).transformDirection(He);let $e=Ve.x,nt=Ve.y,xt=Ve.z,it=new ct().setFromMatrixPosition(Ae),Qe=xe,Je=Ue.world,pt=Ue.idx,Et={x:0,y:0,z:0},Rn=x-A.dot(it);for(let yt=0;yt<pt.length;yt+=3){let Ht=pt[yt]*3,Qt=pt[yt+1]*3,kn=pt[yt+2]*3,jn=Je[Ht]*$e+Je[Ht+1]*nt+Je[Ht+2]*xt-Rn,gi=Je[Qt]*$e+Je[Qt+1]*nt+Je[Qt+2]*xt-Rn,Bs=Je[kn]*$e+Je[kn+1]*nt+Je[kn+2]*xt-Rn,Ii=jn>0,ci=gi>0,cs=Bs>0;if(!(Ii===ci&&ci===cs)){if(xe+9>V.length){let ln=new Float32Array(V.length*2);ln.set(V),V=ln}Ii!==ci&&Te(Je,Ht,Qt,jn,gi,Et),ci!==cs&&Te(Je,Qt,kn,gi,Bs,Et),cs!==Ii&&Te(Je,kn,Ht,Bs,jn,Et)}}if(!Ae.equals(Ds))for(let yt=Qe;yt<xe;yt+=3)Ai.set(V[yt],V[yt+1],V[yt+2]).applyMatrix4(Ae),V[yt]=Ai.x,V[yt+1]=Ai.y,V[yt+2]=Ai.z}return V.subarray(0,xe)}function mi(x){if(!x||x.axis==="off"){let k=ti,A=O.axis!=="off"&&k&&ni&&te.q.angleTo(ni)<.001;ti=null,O.axis="off",O.preset=-1,A&&(te.q.copy(k.q),te.target.copy(k.t),te.dist=k.d,O.ortho=k.o),Bt(),A&&Pe();return}O.axis==="off"&&(ti={q:te.q.clone(),t:te.target.clone(),d:te.dist,o:O.ortho},ni=null),x.normal?(O.normal.set(...x.normal).normalize(),O.axis="n"):(O.axis=x.axis,O.normal.copy(Mt["xyz".indexOf(x.axis)])),O.at=x.at??0,O.preset=x.preset??-1,O.flip=x.flip??O.normal.z>.9,Bt(),x.face!==!1&&zi(!0)}function Ci(x){let k=E?.views?.[x];if(!k)return!1;let A=E.out===-1?-1:1;if(k.normal)mi({normal:k.normal,at:k.at||0,flip:k.flip,preset:x});else if(k.k==="c")mi({normal:[0,0,1],at:k.z,flip:A>=0,preset:x});else{let V=(k.deg??90)*Wr/180;mi({normal:[Math.sin(V),-Math.cos(V),0],at:0,flip:A<=0,preset:x})}return!0}let ss=new Pr;function Nn(x,k,A=!1){let V=i.getBoundingClientRect();ss.setFromCamera({x:(x-V.left)/V.width*2-1,y:-(k-V.top)/V.height*2+1},a);let xe=H.filter(Ue=>En(Ue)||A&&Ue.vg),Te=ss.intersectObjects(xe.map(Ue=>Ue.mesh),!1).filter(Ue=>p.distanceToPoint(Ue.point)>=-1e-6),He=Ue=>xe.find(Ae=>Ae.mesh===Ue.object),Ve=Te.find(Ue=>He(Ue).p.a>=1)||Te[0];return Ve?{h:Ve,it:He(Ve)}:null}function ol(x){typeof x=="string"&&(x=H.find(k=>k.p.n===x)||null),typeof x=="number"&&(x=H[x]||null),ar(x?[{k:x.k,kind:"part"}]:[])}let Kt=[],Fn=null,Us=[],Ns=(x,k)=>x&&k&&x.k===k.k&&x.kind===k.kind&&x.i===k.i&&(x.kind!=="point"||x.p.every((A,V)=>Math.abs(A-k.p[V])<1e-6)),Jr=x=>{if(x._segs)return x._segs;let k=x.edges||x.crease||new Float32Array(0),A=x.soft||new Float32Array(0),V=new Float32Array(k.length+A.length);return V.set(k),V.set(A,k.length),x._segs=V},al=(x,k)=>{let A=x.edgeInfo;if(!A)return-1;let V=0,xe=A.length-1;for(;V<xe;){let Te=V+xe+1>>1;A[Te].t0<=k?V=Te:xe=Te-1}return V},Xo=new wt,li=new ct,rs=new ct;function sn(x,k){let A=Nn(x,k);if(!A)return null;let V=A.it,xe=V.src,Te=i.getBoundingClientRect(),He=x-Te.left,Ve=k-Te.top,Ue=A.h.face&&A.h.face.normal.clone().transformDirection(V.mesh.matrixWorld).dot(ss.ray.direction)>0;if(O.axis!=="off"&&Ue)return{k:V.k,kind:"part",cut:!0};let Ae=Jr(xe),$e=V.mesh.matrixWorld,nt=A.h.distance+.01*te.R;Xo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply($e);let xt=(yt,Ht)=>(li.set(Ae[yt],Ae[yt+1],Ae[yt+2]).applyMatrix4(Xo),Ht[0]=(li.x+1)/2*Te.width,Ht[1]=(1-li.y)/2*Te.height,li.z<=1),it=yt=>(rs.set(Ae[yt],Ae[yt+1],Ae[yt+2]).applyMatrix4($e),rs.distanceTo(ss.ray.origin)<=nt&&p.distanceToPoint(rs)>=-1e-6),Qe={d:5,s:-1,end:null},Je=[0,0],pt=[0,0],Et=O.tangent?Ae.length:(xe.edges||xe.crease||Ae).length;if(xe.edgeInfo){for(let yt of xe.edgeInfo)for(let Ht of[yt.t0*6,(yt.t0+yt.n)*6-3]){if(Ht>=Et||!xt(Ht,Je))continue;let Qt=Math.hypot(Je[0]-He,Je[1]-Ve);Qt<7&&(!Qe.end||Qt<Qe.dEnd)&&it(Ht)&&(rs.set(Ae[Ht],Ae[Ht+1],Ae[Ht+2]).applyMatrix4($e),Qe.end=rs.toArray().map(kn=>+kn.toFixed(5)),Qe.dEnd=Qt)}if(Qe.end)return{k:V.k,kind:"point",p:Qe.end};for(let yt=0;yt<Et;yt+=6){if(!xt(yt,Je)||!xt(yt+3,pt))continue;let Ht=pt[0]-Je[0],Qt=pt[1]-Je[1],kn=Ht*Ht+Qt*Qt,jn=kn?Math.max(0,Math.min(1,((He-Je[0])*Ht+(Ve-Je[1])*Qt)/kn)):0,gi=Math.hypot(Je[0]+jn*Ht-He,Je[1]+jn*Qt-Ve);gi<Qe.d&&(it(yt)||it(yt+3))&&(Qe={d:gi,s:yt/6})}if(Qe.s>=0)return{k:V.k,kind:"edge",i:al(xe,Qe.s)}}let Rn=wd(xe);return{k:V.k,kind:"face",i:Rn.tri[A.h.faceIndex]}}function Ri(x){let k=H[x.k];if(!k)return null;let A=k.src,V=k.mesh.matrixWorld,xe=k.p.n,Te=(it,Qe=0)=>new ct(it[Qe],it[Qe+1],it[Qe+2]).applyMatrix4(V),He=(it,Qe)=>new ct(it[Qe],it[Qe+1],it[Qe+2]).transformDirection(V),Ve=(it,Qe)=>{let Je=new Float32Array(Qe.length*3);return Qe.forEach((pt,Et)=>{li.set(it[3*pt],it[3*pt+1],it[3*pt+2]).applyMatrix4(V),Je[3*Et]=li.x,Je[3*Et+1]=li.y,Je[3*Et+2]=li.z}),Je};if(x.kind==="point")return{kind:"point",name:xe,p:new ct(...x.p)};if(x.kind==="part"){let it=A.pos,Qe=new Float32Array(it.length);for(let Je=0;Je<it.length;Je+=3)li.set(it[Je],it[Je+1],it[Je+2]).applyMatrix4(V),Qe[Je]=li.x,Qe[Je+1]=li.y,Qe[Je+2]=li.z;return{kind:"part",name:xe,...Yp(Qe,A.idx),pts:Qe}}if(x.kind==="face"){let it=wd(A).list[x.i];if(!it)return null;let Qe=new Set;Kp(it,Et=>{Qe.add(A.idx[3*Et]),Qe.add(A.idx[3*Et+1]),Qe.add(A.idx[3*Et+2])});let Je=it.v,pt={kind:"face",name:xe,type:it.type,area:it.size,pts:Ve(A.pos,[...Qe])};return it.type==="p"?Object.assign(pt,{o:Te(Je),n:He(Je,3)}):it.type==="c"?Object.assign(pt,{o:Te(Je),d:He(Je,3),r:Je[6],inner:!!Je[7]}):it.type==="k"?Object.assign(pt,{o:Te(Je),d:He(Je,3),half:Je[6],inner:!!Je[7]}):it.type==="s"?Object.assign(pt,{o:Te(Je),r:Je[3],inner:!!Je[4]}):it.type==="t"&&Object.assign(pt,{o:Te(Je),d:He(Je,3),R:Je[6],r:Je[7]}),pt}let Ue=A.edgeInfo?.[x.i];if(!Ue)return null;let Ae=Jr(A),$e=[];for(let it=Ue.t0;it<Ue.t0+Ue.n;it++)$e.push(2*it,2*it+1);let nt=Ue.v,xt={kind:"edge",name:xe,type:Ue.type,length:Ue.size,pts:Ve(Ae,$e)};return Ue.type==="l"?Object.assign(xt,{a:Te(nt),b:Te(nt,3)}):Ue.type==="c"&&Object.assign(xt,{o:Te(nt),d:He(nt,3),r:nt[6]}),xt}function os(x,k){let A=H[x.k];if(!nn(A)||A.vg||A.gh)return null;if(x.kind==="part"){let V=new $t(A.g.geom,k?Dt:rt);return V.renderOrder=5,[A,V]}if(x.kind==="face"){let V=wd(A.src).list[x.i];if(!V)return null;let xe=A.g.geom,Te=xe.index.array,He=V.tris?V.tris.length:V.n,Ve=new Uint32Array(He*3),Ue=0;Kp(V,nt=>{Ve[Ue++]=Te[3*nt],Ve[Ue++]=Te[3*nt+1],Ve[Ue++]=Te[3*nt+2]});let Ae=new dn;Ae.setAttribute("position",xe.attributes.position),Ae.setAttribute("normal",xe.attributes.normal),Ae.setIndex(new tn(Ve,1));let $e=new $t(Ae,k?Dt:rt);return $e.renderOrder=5,$e.userData.own=!0,[A,$e]}if(x.kind==="edge"){let V=A.src.edgeInfo?.[x.i];if(!V)return null;let xe=new gs(Ja(Jr(A.src).slice(V.t0*6,(V.t0+V.n)*6)),k?gt:Vt);return xe.renderOrder=6,xe.frustumCulled=!1,xe.userData.own=!0,[A,xe]}return null}function Vi(){for(let k of Us)if(k.parent?.remove(k),k.userData.own){let A=k.geometry;A.index&&(A.deleteAttribute("position"),A.deleteAttribute("normal")),A.dispose()}Us.length=0;let x=new Set(Kt.filter(k=>k.kind!=="part").map(k=>k.k));for(let k of Kt)k.kind==="part"&&x.delete(k.k);for(let k of x){let A=H[k];if(nn(A)&&!A.vg&&!A.gh&&!pi(A)){let V=new $t(A.g.geom,$);V.renderOrder=4,A.inner.add(V),Us.push(V)}}for(let[k,A]of[...Kt.map(V=>[V,!1]),...Fn&&!(Fn.kind==="face"&&pi(H[Fn.k]))&&!Kt.some(V=>Ns(V,Fn))?[[Fn,!0]]:[]]){let V=os(k,A);V&&(V[0].inner.add(V[1]),Us.push(V[1]))}me=Kt.length===1&&Kt[0].kind==="part"?H[Kt[0].k]:null,oe=!0}function ar(x){Kt=x.filter(A=>H[A.k]),Vi(),Oe("selection",Kt);let k=Kt.length?H[Kt[Kt.length-1].k]:null;Oe("select",k?{name:k.p.n,group:k.p.g,index:k.k}:null)}function ll(x){if(!x)return;let k=Kt.findIndex(A=>Ns(A,x));ar(k>=0?Kt.filter((A,V)=>V!==k):[...Kt,x])}function lr(x){Ns(x,Fn)||!x&&!Fn||(Fn=x,Vi(),Oe("hover",x))}let qo=x=>{let k=i.getBoundingClientRect(),A=x.clone().project(a);return[(A.x+1)/2*k.width,(1-A.y)/2*k.height]};function zd(x,k,A){let V=i.getBoundingClientRect(),xe=x-V.left,Te=k-V.top,He=Nn(x,k),Ve=null,Ue=!1,Ae=!1;if(O.axis!=="off"&&He){let $e=ss.ray.intersectPlane(p,new ct);$e&&$e.distanceTo(ss.ray.origin)<He.h.distance-1e-6&&He.h.face.normal.clone().transformDirection(He.h.object.matrixWorld).dot(ss.ray.direction)>0&&(Ve=$e,Ue=!0)}if(!Ve&&He&&(Ve=He.h.point.clone()),!Ve)return null;if(!A){let $e=10,nt=null,xt=12*Xe(),it=pt=>{let[Et,Rn]=qo(pt),yt=Math.hypot(Et-xe,Rn-Te);yt<$e&&($e=yt,nt=pt)};if(He&&!Ue){let pt=He.h.object.geometry.attributes.position,Et=He.h.face;for(let Rn of[Et.a,Et.b,Et.c])it(new ct().fromBufferAttribute(pt,Rn).applyMatrix4(He.h.object.matrixWorld))}let Qe=De.visible&&is.length?is:null,Je=(pt,Et)=>pt.set(Qe[3*Et],Qe[3*Et+1],Qe[3*Et+2]);if(Qe)for(let pt=0;pt<Qe.length/3;pt++){let Et=Je(new ct,pt);Et.distanceTo(Ve)<xt&&it(Et)}if(!nt&&Qe){let pt=xt,Et=new ct,Rn=new ct,yt=new ct,Ht=new ct;for(let Qt=0;Qt+1<Qe.length/3;Qt+=2){Je(Et,Qt),Je(Rn,Qt+1),Ht.subVectors(Rn,Et);let kn=Math.max(0,Math.min(1,Ht.lengthSq()?yt.subVectors(Ve,Et).dot(Ht)/Ht.lengthSq():0));yt.copy(Et).addScaledVector(Ht,kn);let jn=yt.distanceTo(Ve);jn<pt&&(pt=jn,nt=yt.clone())}}nt&&(Ve=nt.clone(),Ae=!0)}return{p:Ve,part:He?He.it.p.n:"",onCut:Ue,snapped:Ae}}function $o(x){for(;y.children.length;)y.remove(y.children[0]);for(let nt of H)nt.mat=nt.base,nt.mesh.material=nt.base;if(!x)return oe=!0,null;let k=nt=>nt.h||JSON.stringify([nt.m,nt.x,nt.c]),A=nt=>{let xt={};return nt.map(it=>{let Qe=it.g+"/"+it.n;return xt[Qe]=(xt[Qe]||0)+1,[Qe+"#"+xt[Qe],it]})},V=A(E.parts),xe=A(x.parts),Te=new Map(V.map(([nt,xt])=>[xt,nt])),He=new Map(xe),Ve=new Map(V),Ue=0,Ae=0;for(let nt of H){let xt=He.get(Te.get(nt.p));(!xt||k(xt)!==k(nt.p)||!nt.p.h&&x.meshes[xt.m]?.pos.length!==E.meshes[nt.p.m].pos.length)&&(nt.mat=ce,nt.mesh.material=ce,Ue++)}let $e=Jp(x);for(let[nt,xt]of xe){let it=Ve.get(nt);if(it&&k(it)===k(xt)&&(xt.h||x.meshes[xt.m].pos.length===E.meshes[it.m].pos.length))continue;Ae++;let Qe=new xn,Je=new xn;xt.x&&(Je.matrixAutoUpdate=!1,Je.matrix.set(...xt.x));let pt=new $t($e[xt.m].geom,ge);pt.renderOrder=3,Je.add(pt),Qe.add(Je),Qe.userData.n=xt.n,y.add(Qe)}return Bt(),{added:Ue,removed:Ae}}let Fs=(x,k)=>{let A=i.getBoundingClientRect(),V=Math.max(28,.08*Math.min(A.width,A.height));return x-A.left<V||A.right-x<V||k-A.top<V||A.bottom-k<V},cr=(x,k)=>{let A=i.getBoundingClientRect();return Math.atan2(k-A.top-A.height/2,x-A.left-A.width/2)},On=x=>Math.atan2(Math.sin(x),Math.cos(x)),Yo=(x,k)=>{let A=as()?null:Nn(x,k);return A?A.h.point.clone():null},dr=null,zt=null,hr=!1,Os=null,ur=null;function Zo(x,k){let A=i.getBoundingClientRect(),V=Math.abs(k.x-x.x),xe=Math.abs(k.y-x.y);if(V<6||xe<6)return;let Te=(x.x+k.x)/2,He=(x.y+k.y)/2,Ve=Yo(Te,He);Ft(A.left+A.width/2-Te,A.top+A.height/2-He,Ve),Gt(Math.max(V/A.width,xe/A.height),A.left+A.width/2,A.top+A.height/2,Ve&&Ve.clone())}let an=new Map,Bn=null,jo=0,_s=0,fr=0,pr=0,mr=null,Jo=0,as=()=>(E?._tris||0)>(e.hoverLimit??1e7);function cl(x,k){mr=[x,k],!(Jo||e.hover===!1)&&(Jo=requestAnimationFrame(()=>{Jo=0,!(!mr||an.size||as())&&lr(sn(...mr))}))}let bs=e.rim!==!1;i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("pointerdown",x=>{x.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(x.pointerId)}catch{}if(an.set(x.pointerId,{x:x.clientX,y:x.clientY}),jo=0,pr=x.button,an.size===1&&hr&&x.button===0){Bn="box",Os={x:x.clientX,y:x.clientY},ur=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(ur);return}if(an.size===1&&(Bn=x.button===1||x.shiftKey||x.button===2&&(x.ctrlKey||x.metaKey)?"pan":x.altKey||bs&&Fs(x.clientX,x.clientY)?"roll":"orbit"),an.size===1)Bn!=="roll"&&(dr=Yo(x.clientX,x.clientY));else{Bn="pinch";let k=[...an.values()];_s=Math.hypot(k[0].x-k[1].x,k[0].y-k[1].y),fr=Math.atan2(k[1].y-k[0].y,k[1].x-k[0].x)}n.classList.toggle("cv-rolling",Bn==="roll")}),i.addEventListener("mousedown",x=>{x.button===1&&x.preventDefault()});let dl=(x,k)=>{ki={x,y:k}},ki=null,ls=null,Ko=null,hl=0;window.addEventListener("keydown",gr),window.addEventListener("keyup",gr),window.addEventListener("blur",Zn);function gr(x){x.key==="Alt"&&(ki&&x.preventDefault(),x.type==="keyup"&&Zn())}i.addEventListener("pointermove",x=>{dl(x.clientX,x.clientY),Rt.length&&!an.size&&(x.altKey?hl||(hl=requestAnimationFrame(()=>{hl=0,ki&&Rt.length&&!Nn(ki.x,ki.y,!0)&&Zn()})):Zn());let k=an.get(x.pointerId);if(!k){an.size||(bs&&n.classList.toggle("cv-rim",Fs(x.clientX,x.clientY)),x.pointerType==="mouse"&&cl(x.clientX,x.clientY));return}let A=x.clientX-k.x,V=x.clientY-k.y,xe=cr(k.x,k.y);if(k.x=x.clientX,k.y=x.clientY,jo+=Math.abs(A)+Math.abs(V),Bn==="box"){let Te=n.getBoundingClientRect();Object.assign(ur.style,{left:Math.min(Os.x,k.x)-Te.left+"px",top:Math.min(Os.y,k.y)-Te.top+"px",width:Math.abs(k.x-Os.x)+"px",height:Math.abs(k.y-Os.y)+"px"})}else if(Bn==="orbit")ys(-A*.0075,-V*.0075,dr);else if(Bn==="roll")Ei(On(cr(k.x,k.y)-xe));else if(Bn==="pan")Ft(A,V,dr);else if(Bn==="pinch"&&an.size>=2){let Te=[...an.values()],He=Math.hypot(Te[0].x-Te[1].x,Te[0].y-Te[1].y),Ve=Math.atan2(Te[1].y-Te[0].y,Te[1].x-Te[0].x);Ei(On(Ve-fr)),fr=Ve,Ft(A/2,V/2),_s>0&&He>0&&Gt(_s/He,(Te[0].x+Te[1].x)/2,(Te[0].y+Te[1].y)/2),_s=He}}),i.addEventListener("pointerleave",()=>{an.size||n.classList.remove("cv-rim"),mr=null,ki=null,Zn(),lr(null)});let gn=x=>{if(!an.has(x.pointerId))return;if(Bn==="box"){let A=an.get(x.pointerId);an.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}ur?.remove(),ur=null,Bn=null,Kr.zoomBox(!1),x.type==="pointerup"&&Zo(Os,A);return}let k=an.size===1&&jo<6&&x.type==="pointerup";an.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}Bn=an.size===1?"orbit":null,dr=null,n.classList.remove("cv-rolling"),k&&pr===1?ls&&x.timeStamp-ls.t<450&&Math.hypot(x.clientX-ls.x,x.clientY-ls.y)<8?(ls=null,Yn()):ls={x:x.clientX,y:x.clientY,t:x.timeStamp}:ls=null,k&&pr===2?Oe("menu",{x:x.clientX,y:x.clientY}):k&&pr===0&&Oe("tap",{x:x.clientX,y:x.clientY,shift:x.shiftKey,ctrl:x.ctrlKey||x.metaKey})};i.addEventListener("pointerup",gn),i.addEventListener("pointercancel",gn),i.addEventListener("lostpointercapture",gn),i.addEventListener("wheel",x=>{if(x.altKey&&!x.ctrlKey&&!x.metaKey){x.preventDefault();let A=x.deltaY||x.deltaX;if(!A)return;let V=Ko;if(!V||x.timeStamp-V.t>150||Math.sign(A)!==V.s)Ko={t:x.timeStamp,s:Math.sign(A),sum:0,last:x.timeStamp};else{if(V.t=x.timeStamp,V.sum+=Math.abs(A)*(x.deltaMode===1?16:1),V.sum<60||x.timeStamp-V.last<90)return;V.sum=0,V.last=x.timeStamp}mn(x.clientX,x.clientY,A>0);return}if(e.wheel==="ctrl"&&!x.ctrlKey&&!x.metaKey&&!document.fullscreenElement?.contains(n))return;x.preventDefault();let k=x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?120:1);(!zt||Math.hypot(x.clientX-zt.x,x.clientY-zt.y)>3||x.timeStamp-zt.t>400)&&(zt={x:x.clientX,y:x.clientY,p:Yo(x.clientX,x.clientY)}),zt.t=x.timeStamp,Gt(Math.exp(Math.max(-150,Math.min(150,k))*(x.ctrlKey?.012:.0016)),x.clientX,x.clientY,zt.p)},{passive:!1}),i.addEventListener("dblclick",()=>{O.axis!=="off"&&(O.flip=!O.flip,Bt(),zi())});for(let[x,k]of[[X,1.1],[G,1],[_e,1.8],[Vt,3],[gt,2.5]])ae.set(x,k);let vr=()=>{let x=n.clientWidth,k=n.clientHeight;if(!x||!k)return;t.setSize(x,k,!1);let A=t.getDrawingBufferSize(new ut);for(let V of q)V.resolution.copy(A),V.linewidth=(ae.get(V)||1)*N();Pe()},Gi=new ResizeObserver(vr);Gi.observe(n),function x(){Ke||(requestAnimationFrame(x),oe&&(oe=!1,t.render(s,a),Oe("frame")))}(),vr();let Wi=x=>+x.toFixed(4),ul=()=>{let x=new Map;for(let k of H)k.gh&&x.set(k.gh,[...x.get(k.gh)||[],k.k]);return x.size?[...x]:void 0};function Hd(){return{q:te.q.toArray().map(Wi),t:te.target.toArray().map(Wi),d:Wi(te.dist),o:O.ortho?1:0,e:O.edges?1:0,te:O.tangent?1:0,ph:O.photo?1:0,r:E?.results?.length?O.result:void 0,x:Wi(O.explode),s:O.axis==="off"?null:{n:O.normal.toArray().map(Wi),at:Wi(O.at),f:O.flip?1:0,p:O.preset},hide:H.filter(x=>!x.on).map(x=>x.k),see:H.filter(x=>x.see).map(x=>x.k),gh:ul(),pose:M()?Object.fromEntries(C.filter(x=>x.joint).map(x=>[x.n,Wi(x.q)])):void 0}}function Qo(x){if(x){if(x.s!==void 0&&(ti=null),x.q&&te.q.fromArray(x.q).normalize(),x.t&&te.target.fromArray(x.t),x.d&&(te.dist=x.d),x.o!==void 0&&(O.ortho=!!x.o),x.e!==void 0&&(O.edges=!!x.e),x.te!==void 0&&(O.tangent=!!x.te),x.x!==void 0&&(O.explode=x.x),x.hide){let k=new Set(x.hide);for(let A of H)A.on=!k.has(A.k)}if(x.see){let k=new Set(x.see);for(let A of H)A.see=k.has(A.k)}for(let k of H)k.gh=0;for(let[k,A]of x.gh||[])for(let V of A)H[V]&&(H[V].gh=k);for(let k of C)k.joint&&(k.q=x.pose?.[k.n]??k.joint.home??0);fe(),x.r!==void 0&&x.r!==O.result&&jr(x.r),x.s?(O.normal.fromArray(x.s.n),O.axis="n",O.at=x.s.at,O.flip=!!x.s.f,O.preset=x.s.p??-1):x.s===null&&(O.axis="off"),x.ph!==void 0&&!!x.ph!==O.photo&&Re(!!x.ph),Bt(),Pe()}}let Kr={THREE:hu,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return E},get items(){return H},state:O,cam:te,clip:p,cutLines:De,cutFaint:Fe,get cutRange(){return pe},edgeMat:X,load(x,k={}){Hi(x,!!k.keepView)},view:wn,fit:Yn,snap:ai,turn:ys,roll:Ei,pan:Ft,zoom:Gt,faceCut:zi,section:mi,preset:Ci,place:Pe,tint:Ie,get beforeCut(){return ti},set beforeCut(x){ti=x},setExplode(x){O.explode=+x||0,Bt(),Pe()},setEdges(x){O.edges=!!x,Bt()},setTangent(x){O.tangent=!!x,Bt()},setPhoto:Re,setOrtho(x){O.ortho=!!x,Pe()},setCut(x){O.at=x,O.preset=-1,Bt()},flipCut(){O.flip=!O.flip,Bt()},show(x,k=!0){let A=new Set([].concat(x));for(let V of H)(A.has(V.p.n)||A.has(V.k))&&(V.on=k);Bt()},showAll(){for(let x of H)x.on=!0;Bt()},setSeeThrough(x,k){for(let A of[].concat(x))H[A]&&(H[A].see=!!k);Bt()},clearSeeThrough(){for(let x of H)x.see=!1;Bt()},get zoomBoxArmed(){return hr},emit:Oe,get hovered(){return Fn},get bodies(){return C},get joints(){return C.filter(x=>x.joint).map(x=>({n:x.joint.n||x.n,body:x.n,q:x.q,lo:x.joint.lo??-180,hi:x.joint.hi??180,home:x.joint.home??0,type:x.joint.type||"turn"}))},match:We,pathOf:Me,ghost:dt,unghost:ot,setPartColor:tt,setBodyNudge:kt,addLayer:Wt,clearModuleLook:ht,plainly:cn,onFrame:Cn,setInset:Se,get inset(){return{...ee}},get layers(){return[...mt.keys()]},standard:S,lookFrom:hn,freeSize:Mn,spanNow:ts,frameAt:ei,setPose:le,get moving(){return Q},setJoint:P,resetPose(){for(let x of C)x.joint&&(x.q=x.joint.home??0);fe(),Bt(),Pe(),Oe("pose",null)},zoomBox(x=!0){hr=!!x,n.classList.toggle("cv-boxing",hr)},only(x){let k=new Set([].concat(x));for(let A of H)A.on=k.has(A.p.n)||k.has(A.k);Bt()},refresh:Bt,shown:nn,get under(){return O.under},setUnder(x){return x&&H.every(k=>k.on)?!1:(!!x!==O.under&&(Zn(),O.under=!!x,Bt(),Oe("side",O.under?"under":"up")),!0)},ghostStep(x){return ki?mn(ki.x,ki.y,x):!1},clearGhosts:Zn,get ghosts(){return Rt.map(x=>x.k)},setResult:jr,setBend:Vo,valueAt:Go,limitOf:Ho,resultOn:pi,select:ol,hitAt:Nn,pointAt:zd,pickAt:sn,toScreen:qo,perPixel:Xe,compare:$o,getState:Hd,setState:Qo,theme:Be,get picked(){return me},get selection(){return Kt},setSelection:ar,toggle:ll,hover:lr,entity:Ri,marks:Us,facesOf:wd,clearSelection(){ar([])},on(x,k){return(ze[x]||(ze[x]=[])).push(k),()=>{ze[x]=ze[x].filter(A=>A!==k)}},redraw(){oe=!0},renderNow(){t.render(s,a)},dispose(){Ke=!0,window.removeEventListener("keydown",gr),window.removeEventListener("keyup",gr),window.removeEventListener("blur",Zn),Gi.disconnect(),t.dispose(),i.remove()}};return Kr}var B_=2*Math.PI;function z_(n,e,t=0){if(n.q){let r=n.q.length,o=(e%1+1)%1*r,a=Math.floor(o)%r;return n.q[a]+(n.q[(a+1)%r]-n.q[a])*(o-Math.floor(o))}let i=Math.sin(B_*(n.x||1)*e+(n.ph||0)*Math.PI/180),s=n.k?Math.tanh(n.k*i)/Math.tanh(n.k):i;return(n.c??t)+(n.a||0)*s}function H_(n,e,t={}){return Object.fromEntries(Object.entries(n.joints||{}).map(([i,s])=>[i,z_(s,e,t[i])]))}var gu=[.25,.5,1,2];function em({v:n,view:e,host:t,el:i,btn:s,ibtn:r,press:o,compact:a}){let l=[],h=null,c=null,u=!1,p=0,m=1,d=0,y={},g=!1,f=s("","Play or pause. Paused, the pose stays: turn it, cut it, measure it",{class:"cv-playbtn","data-key":"Shift+Space","aria-pressed":"false",onclick:()=>ae()}),w=i("i",{"aria-hidden":"true"}),S=i("span");f.append(w,S);let b=i("select",{"aria-label":"Motion",hidden:!0,onchange:()=>{_(l[+b.value]),c!==null&&B(c)}}),F=i("input",{type:"range",min:0,max:1,step:.001,value:0,"aria-label":"Where in the cycle","data-tip":"Where in the cycle: drag to look at one moment",oninput:()=>{G(),B(+F.value)}}),L=s("1\xD7","Speed: click for the next one",{class:"cv-rate",onclick:()=>{m=gu[(gu.indexOf(m)+1)%gu.length],T()}}),N=r("undo","Back to rest: every joint as in the file",{label:"Back to rest",onclick:()=>{G(),c=null,n.resetPose(),T()}}),U=i("div",{class:"cv-play",role:"group","aria-label":"Motion",hidden:!0},f,...a?[]:[b,F,L,N]);e.append(U);function T(){let q=!!l.length;U.hidden=!q,t.classList.toggle("cv-hasplay",q),q&&(o(f,u),f.classList.toggle("on",u),S.textContent=l.length>1&&!a?u?"Pause":"Play":h.n,f.setAttribute("aria-label",(u?"Pause: ":"Play: ")+h.n),h.note&&(f.dataset.tip=h.note),F.value=c??0,L.textContent=m+"\xD7",N.disabled=c===null)}function _(q){h=q,y=Object.fromEntries(n.joints.map(ne=>[ne.body,ne.home])),b.value=l.indexOf(q),T()}function B(q){c=(q%1+1)%1,g=!0,n.setPose(H_(h,c,y)),g=!1,F.value=c,N.disabled=!1}function W(q){if(!u)return;d=requestAnimationFrame(W);let ne=Math.min(100,q-p)/1e3;p=q,B(c+ne*(h.hz||.5)*m)}function X(){!h||u||(u=!0,c??(c=0),p=performance.now(),d=requestAnimationFrame(W),T())}function G(){u&&(u=!1,cancelAnimationFrame(d),n.refresh(),T())}function ae(){u?G():X()}return n.on("pose",()=>{g||(G(),c=null,T())}),{load(q,ne){let Z=new Set(n.joints.map(ge=>ge.body)),de=h?.n,ye=u,ce=c;if(l=(ne||q.motions||[]).filter(ge=>{let Ee=Object.keys(ge.joints||{}).filter(K=>!Z.has(K));return Ee.length&&console.warn(`cadview: motion "${ge.n}" names joints this model does not have: ${Ee.join(", ")}`),Object.keys(ge.joints||{}).some(K=>Z.has(K))}),u=!1,cancelAnimationFrame(d),c=null,h=null,b.textContent="",b.hidden=l.length<2,l.forEach((ge,Ee)=>b.append(i("option",{value:Ee,text:ge.n}))),l.length){let ge=l.find(Ee=>Ee.n===de);_(ge||l[0]),ge&&ce!==null&&(B(ce),ye&&X())}T()},toggle:ae,start:X,stop:G,play(q){G(),_(q),X()},get playing(){return u},get motions(){return l},get at(){return c},seek(q){G(),h&&(B(q),T())}}}async function Qa(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=n.host.clientWidth||800,h=n.host.clientHeight||600,c=e.scale||2,u=Math.round((e.width||l)*c),p=Math.round((e.height||h)*c),m=Math.min(1,a/u,a/p,Math.sqrt(4e7/(u*p)));if(m<1){if(e.ortho)throw new Error(`${u} x ${p} px is more than this browser renders (${a} px a side)`);u=Math.floor(u*m),p=Math.floor(p*m),c*=m}let d=e.ink??Math.max(1,.9*c),y=Math.cos((e.crease??28)*Math.PI/180),g=e.background??"#ffffff",f=g==="transparent",w=n.camera,S={l:w.left,r:w.right,t:w.top,b:w.bottom,a:w.aspect};if(e.ortho){let he=t.Vector3,be=e.ortho,Ie=new he(...be.center),Ge=new he(...be.look).normalize(),qe=new he(...be.up).normalize(),Y=u/2/be.pxPerUnit,Re=p/2/be.pxPerUnit,ee=new t.Box3;for(let ft of n.items)ft.holder.visible&&ee.expandByObject(ft.holder);let Se=ee.isEmpty()?1e3:ee.getSize(new he).length()+Ie.distanceTo(ee.getCenter(new he)),Pe=2*Se+10;w=new t.OrthographicCamera(-Y,Y,Re,-Re,.1,2*Pe+2*Se),w.position.copy(Ie).addScaledVector(Ge,-Pe),w.up.copy(qe),w.lookAt(Ie),w.updateProjectionMatrix(),w.updateMatrixWorld();let Xe=s.children.find(ft=>ft.isDirectionalLight);Xe&&(Xe.position.copy(w.position).addScaledVector(new he().setFromMatrixColumn(w.matrixWorld,0),-.4*Pe).addScaledVector(new he().setFromMatrixColumn(w.matrixWorld,1),.6*Pe),Xe.target.position.copy(Ie),Xe.target.updateMatrixWorld())}else{if(w.isOrthographicCamera){let he=(w.top-w.bottom)/2;w.left=-he*u/p,w.right=he*u/p}else w.aspect=u/p;w.updateProjectionMatrix()}let b=n.items,F=[],L=[];w.view?.enabled&&w.clearViewOffset();let N=he=>{he&&he.visible&&(he.visible=!1,F.push(he))};for(let he of b){if(he.gh)for(let be of[he.line,he.gp])be?.visible&&(be.visible=!1,L.push(be));else N(he.line);N(he.soft)}for(let he of n.layers||[])he.visible&&(he.visible=!1,L.push(he));for(let he of n.marks||[])N(he);N(n.cutLines),N(n.cutFaint);let U=s.background,T=i.toneMapping,_=i.outputColorSpace,B=new t.WebGLRenderTarget(u,p,{stencilBuffer:!0,depthBuffer:!0}),W=(he,be,Ie)=>{let Ge=b.map(ee=>ee.mesh.material),qe=b.map(ee=>ee.cap.material),Y=b.map(ee=>ee.mesh.visible);b.forEach((ee,Se)=>{let Pe=he(ee,Se);Pe?ee.mesh.material=Pe:ee.mesh.visible=!1,ee.cap.material=be(ee,Se)}),s.background=new t.Color(Ie),i.toneMapping=t.NoToneMapping,i.setRenderTarget(B),i.clear(),i.render(s,w);let Re=new Uint8Array(u*p*4);return i.readRenderTargetPixels(B,0,0,u,p,Re),i.setRenderTarget(null),b.forEach((ee,Se)=>{ee.mesh.material=Ge[Se],ee.cap.material=qe[Se],ee.mesh.visible=Y[Se]}),Re},X={clippingPlanes:[n.clip],side:t.DoubleSide},G=(he,be)=>{let Ie=he.capMat.clone();return Ie.color=new t.Color(be),Ie.transparent=!1,Ie.opacity=1,Ie.toneMapped=!1,Ie},ae=[],q=he=>(ae.push(he),he),ne={},de=performance.now(),ye=he=>{let be=performance.now();ne[he]=Math.round(be-de),de=be},ce=W((he,be)=>he.p.a<1||he.gh?null:q(new t.MeshBasicMaterial({color:be+1,toneMapped:!1,...X})),(he,be)=>q(G(he,8388608|be+1)),0),ge=n.clip.normal.clone().transformDirection(w.matrixWorldInverse),Ee=new t.Color(ge.x*.5+.5,ge.y*.5+.5,ge.z*.5+.5),K=W(he=>he.p.a<1||he.gh?null:q(new t.MeshNormalMaterial(X)),he=>q(G(he,Ee)),0);B.dispose();let ve=null;try{let he=new t.WebGLRenderTarget(u,p,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),be=Re=>{let ee=Re.capMat,Se=new t.MeshDepthMaterial({side:t.DoubleSide});for(let Pe of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])Se[Pe]=ee[Pe];return q(Se)},Ie=b.map(Re=>Re.mesh.material),Ge=b.map(Re=>Re.cap.material),qe=b.map(Re=>Re.mesh.visible);b.forEach(Re=>{Re.p.a<1||Re.see||Re.gh?Re.mesh.visible=!1:Re.mesh.material=q(new t.MeshDepthMaterial(X)),Re.cap.material=be(Re)}),s.background=new t.Color(0),i.setRenderTarget(he),i.clear(),i.render(s,w);let Y=new Float32Array(u*p*4);i.readRenderTargetPixels(he,0,0,u,p,Y),i.setRenderTarget(null),b.forEach((Re,ee)=>{Re.mesh.material=Ie[ee],Re.cap.material=Ge[ee],Re.mesh.visible=qe[ee]}),he.dispose(),ve=Y}catch{ve=null}ye("id, normal and depth passes");for(let he of L)he.visible=!0;let Le=document.createElement("canvas");Le.width=u,Le.height=p;let _e=Le.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(f?"#ffffff":g),n.tint?.(),i.toneMapping=T,r==="lines")_e.fillStyle=f?"#ffffff":g,_e.fillRect(0,0,u,p);else{let he=b.map(qe=>qe.mesh.material),be=b.map(qe=>qe.cap.material);r==="light"&&b.forEach(qe=>{if(qe.gh)return;let Y=new t.Color(qe.vc||qe.p.c).lerp(new t.Color(1,1,1),.72);qe.mesh.material=q(new t.MeshStandardMaterial({color:Y,roughness:.9,metalness:0,transparent:qe.p.a<1||!!qe.see,opacity:qe.see?.15:qe.p.a,depthWrite:qe.p.a>=1&&!qe.see,...X,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),qe.cap.material=q(G(qe,"#ffffff"))});let Ie=i.getPixelRatio(),Ge=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(u,p,!1),i.render(s,w),_e.drawImage(i.domElement,0,0),i.setPixelRatio(Ie),i.setSize(Ge.x,Ge.y,!1),b.forEach((qe,Y)=>{qe.mesh.material=he[Y],qe.cap.material=be[Y]})}for(let he of ae)he.dispose();s.background=U,n.tint?.(),i.toneMapping=T,i.outputColorSpace=_;for(let he of F)he.visible=!0;e.ortho||(Object.assign(w,{left:S.l,right:S.r,top:S.t,bottom:S.b}),S.a&&(w.aspect=S.a),w.updateProjectionMatrix()),n.place(),n.redraw(),ye("shading");let De=_e.getImageData(0,0,u,p),Fe=De.data,et=u*p,at=new Int32Array(et),rt=new Float32Array(et),Dt=new Float32Array(et),$=new Float32Array(et);for(let he=0;he<p;he++)for(let be=0;be<u;be++){let Ie=((p-1-he)*u+be)*4,Ge=he*u+be;at[Ge]=ce[Ie]<<16|ce[Ie+1]<<8|ce[Ie+2],rt[Ge]=K[Ie]/127.5-1,Dt[Ge]=K[Ie+1]/127.5-1,$[Ge]=K[Ie+2]/127.5-1}V_(at,u,p);let Vt=new Uint8Array(et),gt=(he,be)=>at[he]!==at[be]||at[he]&&rt[he]*rt[be]+Dt[he]*Dt[be]+$[he]*$[be]<y,O=null,te=0;if(ve){O=new Float32Array(et);let he=w.near,be=w.far,Ie=w.isOrthographicCamera;for(let Ge=0;Ge<p;Ge++)for(let qe=0;qe<u;qe++){let Y=1-ve[((p-1-Ge)*u+qe)*4];O[Ge*u+qe]=Ie?he+Y*(be-he):he*be/(be-Y*(be-he))}te=(e.stepPx??1)*(Ie?(w.top-w.bottom)/p:2*Math.tan(w.fov*Math.PI/360)/p)}let Ne=(he,be,Ie,Ge)=>{if(!O||!at[he]||!at[be]||!at[Ie]||!at[Ge])return;let qe=w.isOrthographicCamera?te:te*O[be],Y=O[be]-O[he],Re=O[Ie]-O[be],ee=O[Ge]-O[Ie];Math.abs(Re)>qe&&Math.abs(Re-Y)>qe&&Math.abs(Re-ee)>qe&&(Vt[Re>0?be:Ie]=1)};for(let he=0;he<p;he++)for(let be=0;be<u;be++){let Ie=he*u+be;be+1<u&&gt(Ie,Ie+1)&&(Vt[Ie]=1),he+1<p&&gt(Ie,Ie+u)&&(Vt[Ie]=1),be>0&&be+2<u&&Ne(Ie-1,Ie,Ie+1,Ie+2),he>0&&he+2<p&&Ne(Ie-u,Ie,Ie+u,Ie+2*u)}let ke=W_(Vt,u,p,d),C=e.hatch??r!=="shaded",E=Math.max(5,7*c),H=Math.max(.6,.45*c),me=G_(e.inkColor||"#1a1a1a"),oe=r==="shaded"?.6:1;for(let he=0;he<et;he++){let be=he*4,Ie=ke[he]/255*oe,Ge=at[he];if(C&&Ge&8388608){let qe=Ge&65535,Y=he%u,Re=he/u|0,ee=(qe%2?Y+Re:Y-Re+1e6)+qe*2.3*c,Se=Math.abs((ee%E+E)%E-E/2);Ie=Math.max(Ie,Math.min(1,Math.max(0,H-(E/2-Se)+.5))*.55)}if(Ie>0)for(let qe=0;qe<3;qe++)Fe[be+qe]=Fe[be+qe]*(1-Ie)+me[qe]*Ie;f&&(Fe[be+3]=Ge||ke[he]?255:0)}_e.putImageData(De,0,0),ye("ink");let pe=w.isOrthographicCamera,Ke=pe?p/(w.top-w.bottom):null;w.updateMatrixWorld();let ze=he=>new t.Vector3().setFromMatrixColumn(w.matrixWorld,he).normalize(),Oe=ze(2).negate(),_t=w.position.clone(),Be=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||_t;_t.addScaledVector(Oe,Be.clone().sub(_t).dot(Oe));let je={right:ze(0).toArray(),up:ze(1).toArray(),look:Oe.toArray(),centre:_t.toArray()};(e.scaleBar??!0)&&pe&&X_(_e,u,p,Ke,c,n.model?.units||"mm"),e.label&&(_e.font=`${Math.round(12*c)}px system-ui, sans-serif`,_e.fillStyle="#333",_e.fillText(e.label,14*c,22*c));let lt=await new Promise(he=>Le.toBlob(he,"image/png"));return ye("png"),{blob:lt,width:u,height:p,pxPerUnit:Ke,frame:je,canvas:Le,ids:e.ids?at:void 0,timing:ne}}function V_(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,l=n[a],h=n[a-1],c=n[a+1],u=n[a-e],p=n[a+e];if(!((h===l)+(c===l)+(u===l)+(p===l)>1)){for(let m of[h,c,u,p])if(m!==l&&(h===m)+(c===m)+(u===m)+(p===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function G_(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function W_(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let l=0;l<t;l++){let h=-1e9,c=l*e;for(let u=0;u<e;u++)n[c+u]?h=u:u-h<=s&&(a[c+u]=1);h=1e9;for(let u=e-1;u>=0;u--)n[c+u]?(h=u,a[c+u]=1):h-u<=s&&(a[c+u]=1)}for(let l=0;l<e;l++){let h=-1e9;for(let c=0;c<t;c++){let u=c*e+l;a[u]&&(h=c),c-h<=s&&(r[u]=255)}h=1e9;for(let c=t-1;c>=0;c--){let u=c*e+l;a[u]&&(h=c),h-c<=s&&(r[u]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let l=1;l<e-1;l++){let h=a*e+l;if(r[h]){o[h]=255;continue}let c=r[h-1]+r[h+1]+r[h-e]+r[h+e]+(r[h-e-1]+r[h-e+1]+r[h+e-1]+r[h+e+1])/2;o[h]=Math.min(255,c/4)}return o}function X_(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),l=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,h=l*i,c=16*s,u=t-16*s,p=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(c,u-p,h,p);for(let m of[0,.5,1])n.fillRect(c+m*h-(m===1?p:0),u-(m===.5?4:7)*s,p,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+l.toPrecision(3)} ${r}`,c,u-9*s)}var el=new TextDecoder;async function vu(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Fo(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:h,value:c}=await r.read();if(h)break;s.push(c),o+=c.length,e(o,i)}let a=new Uint8Array(o),l=0;for(let h of s)a.set(h,l),l+=h.length;return a.buffer}async function Sd(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await vu(n),t=new Uint8Array(n));let i=el.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:q_(n)};if(im(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:nm(n,e)};let s=el.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(el.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:$_(r)}}if(/^solid/i.test(i))return{kind:"model",model:nm(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function q_(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(el.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(l,h)=>l?new h(n,s+l[0],l[1]/h.BYTES_PER_ELEMENT):null,o=(l,h)=>{let c=new Float32Array(l.length),u=[0,1,2].map(p=>(h[p+3]-h[p])/65535);for(let p=0;p<l.length;p+=3)for(let m=0;m<3;m++)c[p+m]=h[m]+l[p+m]*u[m];return c},a=i.meshes.map(l=>{let h=r(l.i,l.w===2?Uint16Array:Uint32Array);return{pos:o(r(l.p,Uint16Array),l.bb),idx:h instanceof Uint32Array?h.slice():Uint32Array.from(h),edges:l.e?o(r(l.e,Uint16Array),l.bb):null,soft:l.s?o(r(l.s,Uint16Array),l.bb):null,faces:l.f?tm(l.f):null,edgeInfo:l.g?tm(l.g):null}});return(i.results||[]).forEach((l,h)=>{var c,u;for(let[p,[m,d,y,g]]of Object.entries(l.f||{}))((c=a[p]).res||(c.res=[]))[h]=Float32Array.from(r([m,d],Uint16Array),f=>y+f/65535*(g-y));for(let[p,[m,d,y]]of Object.entries(l.d||{}))((u=a[p]).mov||(u.mov=[]))[h]=Float32Array.from(r([m,d],Int16Array),g=>g/32767*y)}),xu(i,a)}function tm(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function $_(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return xu({...n,parts:i},t)}function xu(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],motions:n.motions||[],presets:n.presets||null,studies:n.studies||null,wiring:n.wiring||null,results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function im(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function nm(n,e){let t;if(im(n)){let a=new DataView(n),l=a.getUint32(80,!0);t=new Float32Array(l*9);for(let h=0;h<l;h++)for(let c=0;c<9;c++)t[h*9+c]=a.getFloat32(84+h*50+12+c*4,!0)}else{let a=[...el.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(l=>[+l[1],+l[2],+l[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let l=t[a]+","+t[a+1]+","+t[a+2],h=i.get(l);h===void 0&&(h=s.length/3,i.set(l,h),s.push(t[a],t[a+1],t[a+2])),r[a/3]=h}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return xu({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var Y_="rgba(255,255,255,0.82)";function yu(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function sm(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function rm(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function _u(n,e,t){let[i,s,r,o]=yu(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let l=a.getContext("2d");rm(l,e,i,s),l.clip();for(let h of n)l.drawImage(h,-i,-s);if(t){let h=l.getImageData(0,0,a.width,a.height),c=h.data;for(let u=0;u<c.length;u+=4)c[u]>244&&c[u+1]>244&&c[u+2]>244&&(c[u+3]=0);l.putImageData(h,0,0)}return{c:a,bx:i,by:s}}function Ed(n,e,t){let{c:i,bx:s,by:r}=_u([n.canvas],e.poly,t);n.save(),rm(n,e.poly),t?(n.fillStyle=Y_,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function am(n){if(n){let e=Z_(n);if(await e.ping())return e}return bu()}function Z_(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),l=await a.json().catch(()=>({}));if(!a.ok||l.ok===!1)throw new Error(l.error||`${a.status}`);return l},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,l=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${l}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var j_="cadview-sketches",om=null;function J_(){return om||(om=new Promise((n,e)=>{let t=indexedDB.open(j_,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),om}async function vs(n,e,t){let i=await J_();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(l=>o.objectStore(l)))).then(l=>{a=l}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Oo=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function bu(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await vs("files","readonly",s=>Oo(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await vs(["pics","files"],"readwrite",(a,l)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),l.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await vs("pics","readonly",o=>Oo(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return vs("files","readonly",i=>Oo(i.get(t.view+"/picture")))},async file(t,i,s){let r=await vs("files","readonly",o=>Oo(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await vs(["files","pics"],"readwrite",(l,h)=>{if(l.put(a,n(t,i,s)),s==="png"){let c=h.get(t.view);c.onsuccess=()=>{let u=c.result;u&&(u.ink||(u.ink={}),u.ink[i]=/ink=1/.test(o),u.edited||(u.edited={}),u.edited[i]=/edited=1/.test(o),u.t=Date.now(),h.put(u))}}})},async del(t,i){await vs("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await vs("pics","readonly",s=>Oo(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>K_(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await vs("pics","readonly",r=>Oo(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(l=>r.ink?.[l]),a={view:r.id};if(o.length){let l=await this.underlay(a),h=await t.importShot({...r.req,taken:r.taken},l),c=await t.sheet(h.set,h.view);for(let u of o){let p=await this.file(a,u,"under");p&&await t.save(c,u,"under",p),await t.save(c,u,"png",await this.file(a,u,"png"),`?ink=1&edited=${r.edited?.[u]?1:0}`);let m=await this.file(a,u,"json");m&&await t.save(c,u,"json",m)}s++}await vs(["pics","files"],"readwrite",(l,h)=>{l.delete(r.id),h.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function K_(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),l=new OffscreenCanvas(a.width,a.height),h=l.getContext("2d");return h.drawImage(a,0,0),o&&h.drawImage(await createImageBitmap(o),0,0),l.convertToBlob({type:"image/jpeg",quality:.8})}var Td={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},lm=[.3,.6,1.2],cm=5,dm=.45,Q_=1200,eb="http://www.w3.org/2000/svg",tb={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},hm={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},At=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},Wn=(n,e,t={})=>At("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),rr=(n,e,t={})=>Wn("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${hm[n]}</svg>`,...t}),nb=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),wu=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],Ad=n=>new Promise(e=>n.toBlob(e,"image/png"));function um(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},l=null,h=null,c=!1,u=!1,p=!1,m=[],d=M=>{let P=URL.createObjectURL(M);return m.push(P),P},y=async M=>M?nb(d(M)):null,g=Object.keys(Td).map(M=>Wn("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[M],{class:"cv-sk-ink","data-ink":M,onclick:()=>Yn(M)})),f=[0,1,2].map(M=>Wn("",["Fine (1)","Medium (2)","Bold (3)"][M],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][M]}px"></i>`,onclick:()=>{s.size=M,wn()}})),w={erase:rr("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,Mn(!1)}}),lasso:Wn("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${hm.lasso}</svg><span>Lasso</span>`,onclick:()=>Mn(!s.select)}),undo:rr("undo","Undo (Cmd+Z)",{onclick:()=>H()}),redo:rr("redo","Redo (Shift+Cmd+Z)",{onclick:()=>me()}),zout:rr("zout","Zoom out (\u2212)",{onclick:()=>at(1/1.5)}),zpct:At("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:rr("zin","Zoom in (+)",{onclick:()=>at(1.5)}),fit:rr("fit","Fit (0, or a middle click)",{onclick:()=>{Fe(),Le=!1}}),fade:rr("fade","Fade the picture under the ink (F)",{onclick:()=>{_.classList.toggle("cv-sk-faded"),w.fade.setAttribute("aria-pressed",String(_.classList.contains("cv-sk-faded")))}}),prev:Wn("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Pe(-1)}),which:At("span",{class:"cv-sk-which"}),next:Wn("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Pe(1)}),add:Wn("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Xe()}),del:rr("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>ft()}),list:Wn("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>Mt()}),copy:Wn("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>Yt()}),down:Wn("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>ys()}),send:Wn("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>en(Z,w.send)}),help:Wn("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>en(de,w.help)}),done:Wn("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Hi()})},S=At("span",{class:"cv-sk-status",role:"status"}),b=At("span",{class:"cv-sk-where"}),F=At("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),L=At("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Ft(r.set,L.value)}),N=(...M)=>At("div",{class:"cv-sk-grp"},...M),U=At("div",{class:"cv-sk-bar"},N(...g),N(w.erase,w.lasso),N(...f),N(w.undo,w.redo),N(w.zout,w.zpct,w.zin,w.fit,w.fade),N(L,w.prev,w.which,w.next,w.add,w.del),At("div",{class:"cv-sk-gap"}),b,F,w.list,w.copy,w.down,w.send,w.help,S,w.done),T=At("img",{alt:"",draggable:"false"}),_=At("div",{class:"cv-sk-stage"},T),B=At("div",{class:"cv-sk-cursor"}),W=At("div",{class:"cv-sk-board"},_,B),X=At("div",{class:"cv-sk-hint"}),G=At("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),ae=At("select",{"aria-label":"Who gets it"}),q=At("span",{class:"cv-sk-msg"}),ne=Wn("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>$n()}),Z=At("div",{class:"cv-sk-panel",hidden:!0},At("b",{text:"Send to agent"}),At("label",{},At("span",{text:"To"}),ae),G,At("div",{class:"cv-sk-row"},q,Wn("Cancel","Close this",{onclick:()=>en(Z,w.send,!1)}),ne)),de=At("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),ye=At("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),ce=[...n.classList].filter(M=>M==="cv-dark"||M==="cv-light").join(" "),ge=At("div",{class:`cv cv-sk ${ce}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,W,X,Z,de,ye),Ee=()=>{let M=document.fullscreenElement||document.body;ge.parentNode!==M&&M.append(ge)};Ee(),e.tips?.(ge),document.addEventListener("fullscreenchange",Ee);function K(){let M=U.getBoundingClientRect(),P=M.width&&document.elementFromPoint(M.left+Math.min(40,M.width/2),M.top+M.height/2);return P&&!ge.contains(P)&&(console.error("cadview sketch: toolbar covered by",P),ge.parentNode.append(ge),ge.style.zIndex="2147483647"),!P||ge.contains(P)}let ve=()=>W.getBoundingClientRect(),Le=!1;function _e(){_.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),w.zpct.textContent=Math.round(a.s*100)+"%",ai()}let De=()=>{let M=ve();return Math.min((M.width-24)/r.width_px,(M.height-40)/r.height_px)};function Fe(){if(!r)return;let M=ve(),P=De();a={s:P,x:(M.width-r.width_px*P)/2,y:(M.height-28-r.height_px*P)/2},_e()}function et(M,P,Q){Le=!0;let le=Math.min(4,Math.max(De()*.5,a.s*Q)),Me=le/a.s;a={s:le,x:M-(M-a.x)*Me,y:P-(P-a.y)*Me},_e()}let at=M=>{let P=ve();et(P.width/2,P.height/2,M)},rt=M=>{let P=ve();return[M.clientX-P.left,M.clientY-P.top]},Dt=M=>{let[P,Q]=rt(M);return[(P-a.x)/a.s,(Q-a.y)/a.s]};function $(M,P){M.globalCompositeOperation=P.erase?"destination-out":"source-over",M.strokeStyle=M.fillStyle=Td[P.ink]||Td.black,M.lineCap=M.lineJoin="round"}function Vt(M,P,Q){let le=Q===1?P[0]:wu(P[Q-2],P[Q-1]),Me=P[Q-1],We=wu(P[Q-1],P[Q]);M.lineWidth=Math.max(.5,Me[2]),M.beginPath(),M.moveTo(le[0],le[1]),M.quadraticCurveTo(Me[0],Me[1],We[0],We[1]),M.stroke()}function gt(M,P){let Q=P.length;if(Q===1){M.beginPath(),M.arc(P[0][0],P[0][1],Math.max(.5,P[0][2]/2),0,7),M.fill();return}let le=wu(P[Q-2],P[Q-1]),Me=P[Q-1];M.lineWidth=Math.max(.5,Me[2]),M.beginPath(),M.moveTo(le[0],le[1]),M.lineTo(Me[0],Me[1]),M.stroke()}let O=(M,P,Q)=>{M.save(),$(M,P),Q(),M.restore()};function te(M,P){if(P.move)return Ed(M,P,!1);O(M,P,()=>{for(let Q=1;Q<P.pts.length;Q++)Vt(M,P.pts,Q);gt(M,P.pts)})}function Ne(M){let P=M.ctx;P.clearRect(0,0,M.canvas.width,M.canvas.height),M.base&&P.drawImage(M.base,0,0),M.strokes.forEach(Q=>te(P,Q)),(M.uc||M.uEdited||M.strokes.some(Q=>Q.move))&&Be(M)}function ke(M){let P=lm[s.size]*(r.px_per_mm||4)*(h&&h.erase?cm:1);return M.pointerType!=="pen"?P*.7:P*(.2+.8*Math.pow(M.pressure||0,.8))}function C(M){let[P,Q]=Dt(M),le=ke(M),Me=h.pts,We=h.sm;h.raw=[P,Q,We?We[2]:le],We?(We[0]+=(P-We[0])*dm,We[1]+=(Q-We[1])*dm,We[2]+=(le-We[2])*.5):h.sm=[P,Q,le];let dt=h.sm.map(tt=>Math.round(tt*10)/10),ot=Me[Me.length-1];ot&&Math.hypot(dt[0]-ot[0],dt[1]-ot[1])<.6||(Me.push(dt),Me.length>1&&O(o.ctx,h,()=>Vt(o.ctx,Me,Me.length-1)))}function E(){if(!h)return;let M={ink:h.ink,erase:h.erase,pts:h.pts},P=h.raw;if(h=null,!M.pts.length)return;let Q=M.pts[M.pts.length-1];P&&Math.hypot(P[0]-Q[0],P[1]-Q[1])>=.6&&(M.pts.push(P.map(le=>Math.round(le*10)/10)),O(o.ctx,M,()=>Vt(o.ctx,M.pts,M.pts.length-1))),O(o.ctx,M,()=>gt(o.ctx,M.pts)),o.strokes.push(M),o.redo=[],be()}function H(){if(!o?.strokes.length)return;Oe();let M=o.strokes.pop();o.uDirty||(o.uDirty=!!M.move),o.redo.push(M),Ne(o),be()}function me(){if(!o?.redo.length)return;Oe();let M=o.redo.pop();o.uDirty||(o.uDirty=!!M.move),o.strokes.push(M),Ne(o),be()}let oe={poly:null,lasso:null,grab:null,float:null},pe=document.createElementNS(eb,"svg");pe.setAttribute("class","cv-sk-sel"),pe.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let Ke=M=>M?M.map(P=>P.join(",")).join(" "):"";function ze(){let[M,P,Q]=pe.children;P.setAttribute("points",Ke(oe.poly)),Q.setAttribute("points",Ke(oe.lasso)),M.setAttribute("points",Ke(oe.grab?.poly)),hn()}function Oe(){oe.poly=oe.lasso=oe.grab=null,oe.float?.remove(),oe.float=null,ze()}async function _t(M){return M.uc||(M.uc=At("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),M.uBase||(M.uBase=T)),M.uc}async function Be(M){let P=M.strokes.filter(Me=>Me.move);if(!P.length&&!M.uEdited){M.uc&&(M.uc.remove(),M.uc=null),M===o&&Y();return}let Q=await _t(M),le=Q.getContext("2d");le.globalCompositeOperation="source-over",le.clearRect(0,0,Q.width,Q.height),le.drawImage(M.uBase,0,0),P.forEach(Me=>Ed(le,Me,!0)),M===o&&Y()}function je(M){let[P,Q]=Dt(M);if(oe.poly&&sm(oe.poly,P,Q)){let le=_u([o.uc||T,o.canvas],oe.poly,!0);oe.float=le.c,oe.float.className="cv-sk-float",Object.assign(oe.float.style,{left:le.bx+"px",top:le.by+"px"}),oe.grab={x:P,y:Q,poly:oe.poly,bx:le.bx,by:le.by,dx:0,dy:0},Y(),ze();return}oe.poly=null,oe.lasso=[[Math.round(P),Math.round(Q)]],ze()}function lt(M){let[P,Q]=Dt(M);if(oe.grab){let le=oe.grab;le.dx=Math.round(P-le.x),le.dy=Math.round(Q-le.y),Object.assign(oe.float.style,{left:le.bx+le.dx+"px",top:le.by+le.dy+"px"})}else if(oe.lasso){let le=oe.lasso[oe.lasso.length-1];Math.hypot(P-le[0],Q-le[1])>2/a.s&&oe.lasso.push([Math.round(P),Math.round(Q)]),ze()}}async function he(){if(oe.grab){let M=oe.grab;if(oe.grab=null,oe.float?.remove(),oe.float=null,M.dx||M.dy){let P={move:!0,poly:M.poly,dx:M.dx,dy:M.dy};o.strokes.push(P),o.redo=[],o.uDirty=!0,Ed(o.ctx,P,!1),await Be(o),oe.poly=M.poly.map(([Q,le])=>[Q+M.dx,le+M.dy]),be()}ze()}else if(oe.lasso){let M=oe.lasso;oe.lasso=null;let[,,P,Q]=yu(M);oe.poly=M.length>3&&P*a.s>8&&Q*a.s>8?M:null,ze()}}function be(){o&&(o.dirty=!0,Ge("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Ie(o),Q_),wn())}async function Ie(M){if(clearTimeout(M.timer),!(!M.dirty||M.deleted)){M.dirty=!1,Ge("saving");try{M.uDirty&&M.uc&&await i.save(r,M.n,"under",await Ad(M.uc)),M.uDirty=!1;let P=M.history.length+M.strokes.length>0||M.base?1:0;await i.save(r,M.n,"png",await Ad(M.canvas),`?ink=${P}&edited=${M.uc?1:0}`),await i.save(r,M.n,"json",new Blob([JSON.stringify({strokes:M.history.concat(M.strokes),resumed_from_png:!!M.base})],{type:"application/json"})),r.sheets.includes(M.n)||r.sheets.push(M.n),e.onSaved?.({set:r.set,view:r.view,n:M.n}),Ge(M.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),Se()}catch(P){M.dirty=!0,Ge("not saved, retrying: "+P.message,!0),clearTimeout(M.timer),M.timer=setTimeout(()=>Ie(M),4e3)}}}function Ge(M,P){S.textContent=M,S.classList.toggle("cv-sk-err",!!P)}async function qe(M){let P=At("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),Q={n:M,canvas:P,ctx:P.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(M)){try{Q.base=await y(await i.file(r,M,"png"))}catch{}try{Q.history=JSON.parse(await(await i.file(r,M,"json"))?.text()||"{}").strokes||[]}catch{}if(Q.history.some(le=>le.move)){Q.uEdited=!0;try{Q.uBase=await y(await i.file(r,M,"under"))||void 0}catch{}}}return Ne(Q),Q}function Y(){for(let M of[..._.children])M!==T&&M.remove();T.style.visibility=o.uc?"hidden":"visible",o.uc&&_.append(o.uc),pe.setAttribute("width",r.width_px),pe.setAttribute("height",r.height_px),pe.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),_.append(o.canvas,pe),oe.float&&_.append(oe.float)}function Re(M){o=M,Oe(),Y(),M.T?(a={...M.T},_e()):Fe(),Se(),wn()}let ee=()=>[...new Set([...r.sheets,o.n])].sort((M,P)=>M-P);function Se(){if(!o)return;let M=ee(),P=M.indexOf(o.n);w.which.textContent=`sheet ${P+1}/${M.length}`,w.prev.disabled=P<=0,w.next.disabled=P>=M.length-1}async function Pe(M){let P=ee(),Q=P[P.indexOf(o.n)+M];if(Q===void 0)return;await Ie(o);let le=o.T,Me=await qe(Q);Me.T=le,Re(Me)}async function Xe(){o.dirty=!0,await Ie(o);let M=await qe(Math.max(0,...r.sheets,o.n)+1);M.T=o.T,Re(M),M.dirty=!0,await Ie(M)}async function ft(){let M=o;if(!confirm(`Delete sheet ${ee().indexOf(M.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(M.timer),M.dirty=!1,M.deleted=!0,Oe();try{await i.del(r,M.n)}catch(le){Ge("not deleted: "+le.message,!0);return}r.sheets=r.sheets.filter(le=>le!==M.n);let P=r.sheets.filter(le=>le<M.n).pop()??r.sheets[0]??1,Q=await qe(P);Q.T=M.T,Re(Q),Ge("deleted (kept in deleted/)")}async function Ft(M,P,Q,le){o?.dirty&&await Ie(o),Ge("loading"),r=await i.sheet(M,P),T.src=d(Q||await i.underlay(r)),await T.decode().catch(()=>{}),T.width=r.width_px,T.height=r.height_px,_.style.width=r.width_px+"px",_.style.height=r.height_px+"px",L.hidden=!(r.views?.length>1),L.textContent="";for(let Me of r.views||[])L.append(At("option",{value:Me,text:Me,selected:Me===r.view}));b.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),b.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,F.hidden=i.kind!=="browser",o=null,Le=!1,Re(await qe(le??Math.max(1,...r.sheets))),Ge(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(K)}let Gt=!1;async function Mt(M=ye.hidden){if(ye.hidden=!M,w.list.setAttribute("aria-expanded",String(M)),w.list.setAttribute("aria-pressed",String(M)),!!M){ye.textContent="Loading\u2026";try{let P=await i.gallery(),Q=(e.model||"").toLowerCase(),le=ot=>!Q||[ot.model,ot.version_name].some(tt=>tt&&tt.toLowerCase()===Q),Me=Gt?P:P.filter(le);ye.textContent="";let We=At("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([ot,tt])=>Wn(ot,tt?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Gt===tt),onclick:()=>{Gt=tt,Mt(!0)}})));ye.append(At("div",{class:"cv-sk-lhead"},At("b",{text:"Sketches"}),Q?We:null,At("span",{class:"cv-sk-lnote",text:`${Me.length} kept${i.kind==="browser"?" in this browser":""}`}),Wn("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>Mt(!1)}))),Me.length||ye.append(At("p",{text:Gt||!Q?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let dt=new Map;for(let ot of Me){let tt=(Gt?(ot.model||ot.set)+" \xB7 ":"")+(ot.version?"v"+ot.version+(ot.version_name?" \xB7 "+ot.version_name:""):ot.version_name||"no version");dt.has(tt)||dt.set(tt,[]),dt.get(tt).push(ot)}for(let[ot,tt]of dt){let kt=At("div",{class:"cv-sk-cards"});ye.append(At("h4",{text:ot}),kt);for(let mt of tt.slice(0,60)){let Ot=At("img",{alt:""}),Wt=new Date(mt.t*1e3);kt.append(At("button",{type:"button",class:"cv-sk-card","data-tip":`${mt.view}, sheet ${mt.n} \xB7 ${Wt.toLocaleString()}${mt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&mt.set===r.set&&mt.view===r.view&&mt.n===o?.n),onclick:async()=>{Mt(!1),await Ft(mt.set,mt.view,null,mt.n)}},Ot,At("span",{text:Wt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Wt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(mt.n>1?` \xB7 sheet ${mt.n}`:"")}))),mt.img().then(Lt=>{Ot.src=d(Lt)}).catch(()=>{})}}}catch(P){ye.textContent="Could not list the sketches: "+P.message}}}function on(){let M=At("canvas",{width:r.width_px,height:r.height_px}),P=M.getContext("2d");return P.drawImage(o.uc||T,0,0),P.drawImage(o.canvas,0,0),M}async function Yt(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":Ad(on())})]),Ge("copied: paste it anywhere")}catch(M){Ge("not copied ("+M.message+"): use Download",!0)}}async function ys(){let M=At("a",{href:d(await Ad(on())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(M),M.click(),M.remove()}async function Ei(){let M=await i.agents().catch(()=>[]);ae.textContent="";for(let Q of M)ae.append(At("option",{value:Q.id,text:Q.name}));let P=localStorage.getItem("cadview.agent");P&&M.some(Q=>Q.id===P)&&(ae.value=P),ne.disabled=!M.length,M.length||(q.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function $n(){let M=ae.value;localStorage.setItem("cadview.agent",M),ne.disabled=!0,q.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Ie(o),await new Promise(Q=>setTimeout(Q,1800));let P=await i.send({agent:M,set:r.set,view:r.view,n:o.n,note:G.value});G.value="",q.textContent=`Sent to ${P.to}.`,Ge(`sent to ${P.to}`),setTimeout(()=>en(Z,w.send,!1),1500)}catch(P){q.textContent="Not sent: "+P.message}ne.disabled=!1}function en(M,P,Q=M.hidden){for(let[le,Me]of[[Z,w.send],[de,w.help]])le.hidden=le!==M||!Q,Me.setAttribute("aria-expanded",String(!le.hidden));Q&&M===Z&&(q.textContent="",Ei(),G.focus())}function hn(){let M=s.select?oe.grab?"lasso3":oe.lasso?"looping":oe.poly?"lasso2":"lasso1":"draw";X.textContent=tb[M],X.classList.toggle("cv-sk-hl",M!=="draw")}function wn(){g.forEach(M=>M.setAttribute("aria-pressed",String(!s.erase&&!s.select&&M.dataset.ink===s.ink))),f.forEach((M,P)=>M.setAttribute("aria-pressed",String(P===s.size))),w.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),w.lasso.setAttribute("aria-pressed",String(s.select)),W.classList.toggle("cv-sk-selecting",s.select),o&&(w.undo.disabled=!o.strokes.length,w.redo.disabled=!o.redo.length),hn(),ai()}function ai(){if(!r)return;let M=Math.max(4,lm[s.size]*(r.px_per_mm||4)*(s.erase?cm:1)*a.s);B.style.width=B.style.height=M+"px",B.style.borderColor=s.erase?"rgba(0,0,0,.6)":Td[s.ink]}let Yn=M=>{s.ink=M,s.erase=s.select=!1,Oe(),wn()},Mn=M=>{s.select=M,M||Oe(),wn()};W.addEventListener("pointerdown",M=>{if(!(!o||l||h)){M.preventDefault();try{W.setPointerCapture(M.pointerId)}catch{}if(u||M.button===1||M.button===2||M.pointerType==="touch"){let[P,Q]=rt(M);l={x:P,y:Q,tx:a.x,ty:a.y,s:a.s,zoom:M.button===1&&!u,moved:0},W.classList.add(l.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&M.button===0?(c=!0,je(M)):(M.button===0||M.button===5)&&(h={ink:s.ink,erase:s.erase||M.button===5||(M.buttons&32)!==0,pts:[],sm:null},C(M))}}),W.addEventListener("pointermove",M=>{let[P,Q]=rt(M);if(B.style.display="block",B.style.left=P+"px",B.style.top=Q+"px",l){l.moved=Math.max(l.moved,Math.hypot(P-l.x,Q-l.y)),l.zoom?(a={s:l.s,x:l.tx,y:l.ty},et(l.x,l.y,Math.exp((l.y-Q)/150))):(Le=!0,a.x=l.tx+P-l.x,a.y=l.ty+Q-l.y,_e());return}if(c)return lt(M);if(!h)return;let le=M.getCoalescedEvents?M.getCoalescedEvents():[];(le.length?le:[M]).forEach(C)});let ts=()=>{l&&(l.zoom&&l.moved<4&&(Fe(),Le=!1),l=null,W.classList.remove("cv-sk-panning","cv-sk-zooming")),c&&(c=!1,he()),E()};W.addEventListener("pointerup",ts),W.addEventListener("pointercancel",ts),W.addEventListener("pointerleave",()=>{h||(B.style.display="none")}),W.addEventListener("contextmenu",M=>M.preventDefault()),W.addEventListener("wheel",M=>{M.preventDefault();let[P,Q]=rt(M);et(P,Q,Math.exp(-M.deltaY*(M.ctrlKey?.01:.0015)))},{passive:!1});let ei=new ResizeObserver(()=>{ge.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!Le&&Fe()});ei.observe(W),ei.observe(U);let ti=M=>M.target.closest?.("input, textarea, select, [contenteditable]");function ni(M){if(ti(M))return;M.stopPropagation();let P=M.metaKey||M.ctrlKey,Q=M.key.toLowerCase();if(Q===" "){u=!0,W.classList.add("cv-sk-pan"),M.preventDefault();return}if(P&&Q==="z"){M.preventDefault(),M.shiftKey?me():H();return}if(P&&Q==="y"){M.preventDefault(),me();return}if(P&&Q==="s"){M.preventDefault(),o&&(o.dirty=!0,Ie(o));return}if(P)return;let le={r:()=>Yn("red"),u:()=>Yn("blue"),g:()=>Yn("green"),k:()=>Yn("black"),e:()=>w.erase.click(),b:()=>{s.erase=!1,Mn(!1)},l:()=>Mn(!s.select),1:()=>{s.size=0,wn()},2:()=>{s.size=1,wn()},3:()=>{s.size=2,wn()},0:Fe,"=":()=>at(1.5),"+":()=>at(1.5),"-":()=>at(1/1.5),f:()=>w.fade.click(),"[":()=>Pe(-1),"]":()=>Pe(1),escape:()=>{ye.hidden?!Z.hidden||!de.hidden?en(Z,w.send,!1):oe.poly||oe.lasso?Oe():Hi():Mt(!1)}};le[Q]&&(M.preventDefault(),le[Q]())}let zi=M=>{!ti(M)&&M.key===" "&&(u=!1,W.classList.remove("cv-sk-pan"))},ns=M=>{o?.dirty&&M.preventDefault()};window.addEventListener("keydown",ni,!0),window.addEventListener("keyup",zi,!0),window.addEventListener("beforeunload",ns);async function Hi(){if(!p){if(o?.dirty&&(Ge("saving"),await Ie(o),o.dirty)){Ge("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}p=!0,ei.disconnect(),window.removeEventListener("keydown",ni,!0),window.removeEventListener("keyup",zi,!0),window.removeEventListener("beforeunload",ns),document.removeEventListener("fullscreenchange",Ee),ge.remove(),setTimeout(()=>m.forEach(M=>URL.revokeObjectURL(M)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}wn(),Ge("loading");async function I(){i=await am(e.api||""),i.kind==="server"&&se(i);let M=e.set,P=e.view;e.shot&&({set:M,view:P}=await i.importShot(e.shot.req,e.shot.blob)),await Ft(M,P,e.shot?.blob)}async function se(M){try{let P=await bu().syncTo(M);P&&t(`${P} sketch${P>1?"es":""} kept in this browser went to the sketches folder`)}catch(P){console.warn("cadview sketch: browser sketches not moved yet",P)}}let fe=I().catch(M=>{Ge("could not open the picture: "+M.message,!0),t?.("Sketch: "+M.message),console.error(M)});return{close:Hi,ready:fe,model:e.model,checkOnTop:K,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(M,P)=>{let Q=ve();return[(M-Q.left-a.x)/a.s,(P-Q.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Ie(o))}}var ib=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],sb=64,rb=260;function fm(n,e,{onHome:t}={}){let i=n.THREE,s=(b,F,L)=>{let N=document.createElement(b);return F&&(N.className=F),L&&(N.textContent=L),N},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[b,F,L,N]of ib){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",b));for(let T=0;T<3;T++)for(let _=0;_<3;_++){let B=[0,1,2].map(X=>F[X]+(_-1)*L[X]+(1-T)*N[X]),W=s("i","cv-cube-cell"+(_===1&&T===1?" mid":_!==1&&T!==1?" corner":" edge"));W.dataset.dir=B.join(","),W.dataset.tip=_===1&&T===1?`${b} view`:_!==1&&T!==1?"Look from this corner":"Look from between these two faces",U.append(W)}o.append(U),a.push({f:U,n:new i.Vector3(...F),u:new i.Vector3(...L),w:new i.Vector3(...N)})}let l=(b,F,L)=>{let N=s("button","cv-cube-btn "+b);return N.type="button",N.dataset.tip=F,N.setAttribute("aria-label",F.split(":")[0]),N.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${L}</svg>`,N},h=l("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),c=l("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),u=l("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,h,c,u),e.append(r);let p=new i.Quaternion,m=new i.Vector3,d=b=>(m.copy(b).applyQuaternion(p),[m.x,-m.y,m.z]);function y(){p.copy(n.cam.q).invert();let b=sb/2;for(let{f:F,n:L,u:N,w:U}of a){let T=d(N),_=d(U).map(W=>-W),B=d(L);F.style.transform=`matrix3d(${T[0]},${T[1]},${T[2]},0,${_[0]},${_[1]},${_[2]},0,${B[0]},${B[1]},${B[2]},0,${B[0]*b},${B[1]*b},${B[2]*b},1)`,F.classList.toggle("back",B[2]<.02)}}let g=0;function f(b,F){let L=n.cam.q.clone(),N=n.cam.target.clone(),U=n.cam.dist;n.view(b);let T=n.cam.q.clone(),_=n.cam.target.clone(),B=n.cam.dist,W=performance.now(),X=++g;n.cam.q.copy(L),n.cam.target.copy(N),n.cam.dist=U,n.place(),function G(ae){if(X!==g)return;let q=Math.min(1,(ae-W)/rb),ne=q<.5?2*q*q:1-(-2*q+2)**2/2;n.cam.q.slerpQuaternions(L,T,ne),n.cam.target.lerpVectors(N,_,ne),n.cam.dist=U+(B-U)*ne,n.place(),q<1?requestAnimationFrame(G):F?.()}(W)}let w=null;r.addEventListener("pointerdown",b=>{b.target.closest(".cv-cube-btn")||(b.preventDefault(),b.stopPropagation(),r.setPointerCapture(b.pointerId),w={x:b.clientX,y:b.clientY,moved:0,cell:b.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",b=>{if(!w)return;let F=b.clientX-w.x,L=b.clientY-w.y;w.x=b.clientX,w.y=b.clientY,w.moved+=Math.abs(F)+Math.abs(L),w.moved>3&&(g++,n.turn(-F*.012,-L*.012))});let S=()=>{w&&w.moved<=3&&w.cell&&f(w.cell.dataset.dir.split(",").map(Number)),w=null};return r.addEventListener("pointerup",S),r.addEventListener("pointercancel",()=>{w=null}),r.addEventListener("pointerover",b=>{let F=b.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(L=>L.classList.remove("hot")),F)for(let L of r.querySelectorAll(`[data-dir="${F.dataset.dir}"]`))L.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(b=>b.classList.remove("hot"))),h.onclick=()=>t?t():f([1,-1,1]),c.onclick=()=>{g++,n.roll(Math.PI/2)},u.onclick=()=>{g++,n.roll(-Math.PI/2)},n.on("frame",y),y(),{el:r,go:f,draw:y}}var Bo="cadview.views.",ob=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,pm=n=>(n.p.g||"")+"/"+(n.label||n.p.n);function mm(n){let e="",t=[],i=()=>{try{let c=JSON.parse(localStorage.getItem(Bo+e)||"[]");return Array.isArray(c)?c.filter(u=>u&&u.n&&u.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(Bo+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let c=n.getState(),u=g=>g.map(f=>pm(n.items[f])),{hide:p,see:m,gh:d,...y}=c;return{...y,hide:u(p),see:u(m),gh:d&&d.map(([g,f])=>[g,u(f)])}}function o(c){let u=new Map(n.items.map(m=>[pm(m),m.k])),p=m=>(m||[]).map(d=>u.get(d)).filter(d=>d!==void 0);n.setState({...c,x:c.x||0,s:c.s||null,hide:p(c.hide),see:p(c.see),gh:(c.gh||[]).map(([m,d])=>[m,p(d)])})}function a(){let c=[],u=n.items.filter(d=>ob.test((d.p.g||"").replace(/[_/]/g," ")+" "+d.p.n.replace(/_/g," "))),p={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(d,y)=>()=>{n.setState({...p,...d}),n.view("iso"),y?.()};return u.length&&u.length<n.items.length&&c.push({n:"Covers off",go:m({hide:u.map(d=>d.k)})}),c.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&c.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),c}function l(c,u=132,p=88,m=!0){let d=n.getState(),y=n.beforeCut;try{return c(),h(u,p,m)}finally{n.setState(d),n.beforeCut=y,n.renderNow()}}function h(c=132,u=88,p=!1){n.renderNow();let m=n.canvas,d=document.createElement("canvas");d.width=c*2,d.height=u*2;let y=d.getContext("2d");y.fillStyle=getComputedStyle(n.host).backgroundColor,y.fillRect(0,0,d.width,d.height);let[g,f,w,S]=[0,0,m.width,m.height];if(p){let F=document.createElement("canvas"),L=F.width=160,N=F.height=Math.max(1,Math.round(160*m.height/m.width)),U=F.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,L,N);let T=U.getImageData(0,0,L,N).data,_=L,B=N,W=-1,X=-1;for(let G=0;G<N;G++)for(let ae=0;ae<L;ae++){let q=4*(G*L+ae);Math.abs(T[q]-T[0])+Math.abs(T[q+1]-T[1])+Math.abs(T[q+2]-T[2])+Math.abs(T[q+3]-T[3])>24&&(_=Math.min(_,ae),W=Math.max(W,ae),B=Math.min(B,G),X=Math.max(X,G))}if(W>=_){let G=m.width/L;[g,f,w,S]=[(_-2)*G,(B-2)*G,(W-_+5)*G,(X-B+5)*G]}}let b=p?Math.min(d.width/w,d.height/S):Math.max(d.width/w,d.height/S);return y.imageSmoothingQuality="high",y.drawImage(m,g,f,w,S,(d.width-w*b)/2,(d.height-S*b)/2,w*b,S*b),d.toDataURL("image/jpeg",.8)}return{open(c,u){if(c!==e){try{let p=localStorage.getItem(Bo+u);p&&c!==u&&!localStorage.getItem(Bo+c)&&(localStorage.setItem(Bo+c,p),localStorage.removeItem(Bo+u))}catch{}e=c,t=i()}},get list(){return t},suggested:a,picture:l,apply:o,now:r,add(c){let u={n:c,s:r(),img:h(),at:Date.now()};return t.push(u),s()?u:(t.pop(),null)},nextName(){let c=t.length+1;for(;t.some(u=>u.n==="View "+c);)c++;return"View "+c},remove(c){let u=t.indexOf(c);return u<0?()=>{}:(t.splice(u,1),s(),()=>{t.splice(u,0,c),s()})}}}var or="cadview.notes.waiting",Mu="cadview.notes.seen",ab="cadview.agent";var Xr=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},Cd=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},gm=(n,...e)=>n.append(...e.filter(t=>t||t===0));function vm({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:l,apply:h,onChange:c}){let u=s.replace(/\/$/,""),p=n.THREE,m=t("div",{class:"cv-notes"}),d=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,d);let y=[],g=[],f=!1,w=!1,S=null,b=null,F=!1,L=0,N=null,U=!1;async function T(O,te){let Ne=await fetch(u+O,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(te&&O.endsWith("/send")?4e4:6e3),...te?{method:"POST",body:JSON.stringify(te),headers:{"Content-Type":"application/json"}}:{}}),ke=await Ne.json().catch(()=>({}));if(!Ne.ok||ke.ok===!1)throw new Error(ke.error||`the sketches server answered ${Ne.status}`);return ke}let _=()=>Xr(or,[]).filter(O=>O.model===o().title),B=O=>(O.p.g||"")+"/"+(O.label||O.p.n),W=O=>n.items.find(te=>B(te)===(O.group||"")+"/"+O.part),X=O=>{let te=W(O);return te&&O.at?new p.Vector3(...O.at).applyMatrix4(te.holder.matrix):null},G=O=>Xr(Mu,{})[O.id]||0,ae=O=>(O.replies||[]).filter(te=>te.by!=="owner").length,q=O=>O.id&&ae(O)>G(O),ne=O=>O.status!=="done"||q(O),Z=()=>y.filter(O=>F||ne(O)||O===S);async function de(){let O=o().title,te=++L;if(O)try{let Ne=Xr(or,[]);if(Ne.length){await T("/api/notes?model="+encodeURIComponent(O));for(let E of Ne)await T("/api/notes",E),Cd(or,Xr(or,[]).filter(H=>H.key!==E.key))}let ke=await T("/api/notes?model="+encodeURIComponent(O));if(!Array.isArray(ke))throw new Error("an older sketches server");if(g.length||(g=await T("/api/agents").catch(()=>[])),te!==L)return;f=!0;let C=JSON.stringify(y);y=ke,S?.id&&(S=y.find(E=>E.id===S.id)||null),JSON.stringify(y)!==C&&(ce(),S&&!d.contains(document.activeElement)?rt():!S&&!b&&(d.hidden=!0))}catch{if(te!==L)return;f=!1,y=_(),ce()}}setInterval(()=>{!document.hidden&&!U&&n.model&&de()},15e3);let ye=0;function ce(){m.textContent="";for(let O of Z())O._pin=t("button",{type:"button",class:"cv-notepin"+(O.status==="done"&&!q(O)?" done":"")+(q(O)?" fresh":"")+(O===S?" on":""),"aria-label":`Note ${O.k??""}: ${O.text.slice(0,60)}`,text:O.k??"\u2022",onclick:()=>at(O)}),m.append(O._pin);b&&(b._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(b._pin)),ge(),N&&Vt(),c?.()}function ge(){for(let O of[...Z(),...b?[b]:[]]){let te=O._pin&&X(O);if(!O._pin||(O._pin.hidden=!te||!n.shown(W(O)),O._pin.hidden))continue;let[Ne,ke]=n.toScreen(te);O._pin.style.transform=`translate(${Ne}px, ${ke}px) translate(-50%, -50%)`}K(),clearTimeout(ye),ye=setTimeout(Ee,180)}function Ee(){let O=n.canvas.getBoundingClientRect(),te=n.camera.position;for(let Ne of Z()){let ke=Ne._pin&&!Ne._pin.hidden&&X(Ne);if(!ke)continue;let[C,E]=n.toScreen(ke),H=n.hitAt(C+O.left,E+O.top);Ne._pin.classList.toggle("back",!!H&&H.h.point.distanceTo(te)<ke.distanceTo(te)-.02*n.cam.R)}}function K(){let O=b||S;if(d.hidden||!O)return;let te=e.clientWidth,Ne=e.clientHeight,ke=d.offsetWidth,C=d.offsetHeight,E=X(O),[H,me]=E?n.toScreen(E):[te-ke-40,140],oe=H+22+ke<te-8?H+22:H-22-ke;d.style.left=Math.max(8,Math.min(te-ke-8,oe))+"px",d.style.top=Math.max(8,Math.min(Ne-C-8,me-24))+"px"}function ve(O=!0){w=O,e.classList.toggle("cv-noting",O),O&&r("Click the spot the note is about (Esc to stop)")}function Le(O,te){let Ne=n.pointAt(O,te,!0),ke=n.hitAt(O,te);if(!Ne||!ke)return r("Click on a part: a note needs a spot (Esc to stop)");ve(!1);let C=ke.it,E=C.holder.matrix.clone().invert(),H=Ne.onCut?null:ke.h.face.normal.clone().transformDirection(C.mesh.matrixWorld).transformDirection(E),me=o(),oe=pe=>pe.toArray().map(Ke=>+Ke.toFixed(4));S=null,b={part:C.label||C.p.n,group:C.p.g||"",at:oe(Ne.p.clone().applyMatrix4(E)),normal:H&&oe(H),face:Ne.onCut?"on the cut face":a(O,te),units:n.model.units,model:me.title,version:me.version,version_name:me.name,result:n.model.results?.[n.state.result]?.n,view:l()},ce(),rt(),d.querySelector("textarea").focus()}function _e(O){n.renderNow();let te=n.canvas,Ne=Math.min(1,1400/te.width),ke=document.createElement("canvas");ke.width=te.width*Ne,ke.height=te.height*Ne;let C=ke.getContext("2d");C.fillStyle=getComputedStyle(e).backgroundColor,C.fillRect(0,0,ke.width,ke.height),C.drawImage(te,0,0,ke.width,ke.height);let E=X(O),H=E&&n.toScreen(E),me=ke.width/te.clientWidth;if(H)for(let[oe,pe]of[["#ffffff",7],["#e5484d",3.5]])C.strokeStyle=oe,C.lineWidth=pe*me,C.beginPath(),C.arc(H[0]*me,H[1]*me,15*me,0,7),C.stroke();return ke.toDataURL("image/jpeg",.85).split(",")[1]}let De=()=>{let O=localStorage.getItem(ab);return g.find(te=>te.id===O)||g[0]};async function Fe(O,te){let{_pin:Ne,...ke}=b,C={...ke,text:O,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:_e(b)};try{if(!f)throw new Error("offline");let E=await T("/api/notes",C);b=null,d.hidden=!0,await de(),te?await et([E.id]):r(`Note ${E.k} kept. Send it from the Notes menu`)}catch(E){if(f&&E.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(E.message))return r("Not kept: "+E.message);let H={...C,time:new Date().toLocaleString()};if(!Cd(or,[...Xr(or,[]),H])&&(delete H.picture,!Cd(or,[...Xr(or,[]),H])))return r("Not kept: this browser has no room");b=null,d.hidden=!0,f=!1,y=_(),ce(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function et(O){let te=De();if(!te)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${te.name}\u2026`);try{let Ne=await T("/api/notes/send",{ids:O,agent:te.id});r(Ne.told===!1?`In ${te.name}'s mailbox, but its chat could not be told: ${Ne.why||"no reason given"}`:`Sent to ${Ne.to}`)}catch(Ne){r("Kept, not sent: "+Ne.message)}U=!1,await de()}function at(O,te){if(b=null,S===O&&!te)return S=null,d.hidden=!0,ce();S=O,te&&O.view&&h(O.view),O.id&&Cd(Mu,{...Xr(Mu,{}),[O.id]:ae(O)}),ce(),rt()}function rt(){let O=b||S;if(d.hidden=!O,!O)return;d.textContent="";let te=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:$}),Ne=De(),ke=`${O.part}${O.face?", "+O.face:""}`;if(b){let C=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),E=H=>{let me=C.value.trim();if(!me)return C.focus();for(let oe of d.querySelectorAll("button"))oe.disabled=!0;Fe(me,H).finally(()=>{for(let oe of d.querySelectorAll("button"))oe.disabled=!1})};C.onkeydown=H=>{H.stopPropagation(),H.key==="Escape"?$():H.key==="Enter"&&(H.metaKey||H.ctrlKey)&&E(!0)},gm(d,t("div",{class:"cv-khead"},t("b",{text:"New note"}),te),t("small",{text:ke}),C,t("div",{class:"cv-row"},i(f&&Ne?`Send to ${Ne.name}`:"Keep",f&&Ne?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>E(!0)}),f&&Ne&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>E(!1)})))}else{let C=(H,me)=>T("/api/notes/change",{id:O.id,do:H,text:me}).then(de).then(()=>{rt()}).catch(oe=>r("Not changed: "+oe.message)),E=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});E.onkeydown=H=>{if(H.stopPropagation(),H.key==="Escape")$();else if(H.key==="Enter"&&E.value.trim()){let me=E.value;E.value="",C("reply",me).then(()=>et([O.id]))}},gm(d,t("div",{class:"cv-khead"},t("b",{text:O.k?`Note ${O.k}`:"Note, waiting in this browser"}),te),t("small",{text:`${ke} \xB7 ${O.version!=null?"v"+O.version+" \xB7 ":""}${O.time||""}`}),t("p",{text:O.text}),...(O.replies||[]).map(H=>t("div",{class:"cv-reply"+(H.by==="owner"?" mine":"")},t("small",{text:`${H.by==="owner"?"You":H.by} \xB7 ${H.time}`}),t("p",{text:H.text}))),!W(O)&&t("small",{text:"This version has no such part."}),O.id&&t("small",{class:"cv-sent",text:Dt(O)}),O.id&&O.sent&&O.status!=="done"&&E,O.id&&t("div",{class:"cv-row"},!O.sent&&Ne&&i(`Send to ${Ne.name}`,"Send it now",{class:"cv-primary",onclick:()=>et([O.id]).then(rt)}),O.view&&i("Go to view","The view it was written in",{onclick:()=>{h(O.view),rt()}}),i(O.status==="done"?"Reopen":"Done",O.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>C(O.status==="done"?"reopen":"done").then(()=>{S?.status==="done"&&(S=null,d.hidden=!0,ce())})}),i("Delete","Take it off the model",{onclick:()=>{let H=O.id;S=null,d.hidden=!0,C("delete").then(()=>r("Note deleted",["Undo",()=>T("/api/notes/change",{id:H,do:"restore"}).then(de)]))}})))}K()}let Dt=O=>O.status==="done"?q(O)?"Done, with an answer":"Done":O.id?ae(O)?`${ae(O)} answer${ae(O)>1?"s":""}`:O.sent?O.sent.told===!1?`In ${O.sent.to}'s mailbox`:`Sent to ${O.sent.to}, ${O.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function $(){let O=w||b||S;return w&&ve(!1),b=S=null,d.hidden=!0,ce(),!!O}function Vt(){N.textContent="";let O=y.filter(ne),te=F?y:O,Ne=O.filter(C=>C.id&&!C.sent),ke=De();N.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{gt?.(),ve(!0)}})),te.length||N.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),N.append(t("div",{class:"cv-noterows"},...[...te].reverse().map(C=>t("button",{type:"button",class:"cv-noterow"+(q(C)?" fresh":""),onclick:()=>{gt?.(),at(C,!0)}},t("i",{text:C.k??"\u2022",class:C.status==="done"?"done":""}),t("span",{},t("b",{text:C.text}),t("small",{text:`${C.part}${C.version!=null?" \xB7 v"+C.version:""} \xB7 ${Dt(C)}${W(C)?"":" \xB7 not in this version"}`})))))),Ne.length&&ke&&N.append(i(`Send ${Ne.length} to ${ke.name}`,"Every note not sent yet, together",{onclick:()=>et(Ne.map(C=>C.id))})),y.some(C=>C.status==="done")&&N.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:F,onchange:C=>{F=C.target.checked,ce()}}),"Show the ones that are done")),f||N.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let gt=null;return{arm:ve,at:Le,load:de,cancel:$,place:ge,get arming(){return w},get busy(){return!!(b||S||w)},get list(){return y},get online(){return f},get count(){return y.filter(ne).length},get fresh(){return y.some(q)},menu(O,te){N=O,gt=te,Vt()},forget(){L++,y=[],S=b=null,w=!1,d.hidden=!0,ce(),de()}}}var lb='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c4 0 3.2-9 6.5-9s2.5 9 6.5 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="1.9" cy="12.5" r="1.5" fill="currentColor"/><circle cx="14.1" cy="12.5" r="1.5" fill="currentColor"/></svg>',cb=/\b(cable|wire|wiring|cord|harness)[ -]*(clamp|clip|grip|tie|saddle|anchor|holder|guide)s?\b|\bstrain[ -]*relief|\bgrommets?\b|\bcable glands?\b/i,db=/\b(cables?|cabling|wires?|wiring|harness(es)?|looms?|connectors?|leads)\b/i,hb=/\b(plugs?|connectors?|sockets?|headers?|receptacles?|terminals?|mate)\b/i,qr=[["wires","Wires","#e98a00","#ffab2e"],["plugs","Plugs","#c2378f","#f07cc4"],["clamps","Clamps","#1f6fd6","#5aa2ff"]],Su=n=>(n||"").replace(/_/g," ");function xm(n,e){let t=e||{},i={wires:new Set,plugs:new Set,clamps:new Set},s=(l,h)=>n.items.filter(c=>l.test(Su(h(c)))).map(c=>c.k),r=l=>l.p.g,o=l=>l.p.n,a=l=>{let h=s(l,r);return h.length?h:s(l,o)};i.clamps=new Set(t.clamps?n.match(t.clamps):a(cb)),i.wires=new Set((t.wires?n.match(t.wires):a(db)).filter(l=>!i.clamps.has(l))),i.plugs=new Set(t.plugs?n.match(t.plugs):[...i.wires].filter(l=>hb.test(Su(n.items[l].p.n))));for(let l of i.plugs)i.wires.delete(l);return i}var ub=n=>{let e=Su(n).replace(/^[^:]*:\s*/,"").replace(/[\s#<(]*\d+[>)]*$/,"").trim();return e?e[0].toUpperCase()+e.slice(1):n},Tu=n=>(n.p.g||"").split("/").filter(Boolean).slice(1).pop()||n.listedWith?.n||"",st=null,bm={id:"wiring",name:"Wiring",icon:lb,tip:"See through everything but the cables, and follow one wire at a time",needsStudy:!1,available({v:n,config:e}){return xm(n,e).wires.size>0},css:`.cvm-key { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; } .cv .cvm-key button { display: grid; gap: 4px; justify-items: start; padding: 8px 9px; text-align: left; }
    .cvm-key i { width: 100%; height: 5px; border-radius: 3px; background: var(--k); } .cvm-key small { color: var(--cv-muted); font-size: 11.5px; }
    .cv .cvm-key button[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); } .cv .cvm-key button[aria-pressed="false"] { opacity: .5; }`,open(n,e,t){let{v:i,el:s,btn:r,panel:o,config:a}=n,l=xm(i,a),h=[...l.wires,...l.plugs,...l.clamps],c=new Set(h),u=new Map;for(let[f]of qr)for(let w of l[f])u.set(w,f);let p=[],m=new Set;for(let f of a?.runs||[]){let w=i.match(f.parts).filter(S=>c.has(S)&&!m.has(S));w.length&&(p.push({n:f.n,ks:w,say:f.say}),w.forEach(S=>m.add(S)))}let d=new Map;for(let f of[...l.wires])if(!m.has(f)){let w=ub(i.items[f].p.n);d.set(w,[...d.get(w)||[],f])}a?.runs||p.push(...[...d].map(([f,w])=>({n:f,ks:w})).sort((f,w)=>w.ks.length-f.ks.length));let y=[...new Set(h.map(f=>Tu(i.items[f])).filter(Boolean))],g=i.bodies.map(f=>f.n);y.sort((f,w)=>g.indexOf(f)-g.indexOf(w)),st={ctx:n,sets:l,all:h,kindOf:u,runs:p,places:y,on:new Set(t.show||qr.map(f=>f[0])),run:p.find(f=>f.n===t.run)||null,place:y.includes(t.place)?t.place:"",faint:t.faint??.07,halo:[],hot:null},o.append(st.say=s("p",{class:"cvm-say"}),s("div",{class:"cvm-key",role:"group","aria-label":"Show"},...qr.filter(([f])=>l[f].size).map(([f,w])=>r("",`Show or hide the ${w.toLowerCase()}. Double-click: only these`,{label:w,"data-k":f,onclick:()=>{st.on.has(f)?st.on.delete(f):st.on.add(f),st.on.size||(st.on=new Set(qr.map(S=>S[0]))),$r()},ondblclick:()=>{st.on=new Set([f]),$r()}})))),p.length&&o.append(s("h4",{text:"Follow one"}),st.list=s("div",{class:"cvm-list"},...p.map(f=>r(f.n,null,{onclick:()=>ym(st.run===f?null:f),onpointerenter:()=>Rd(f),onpointerleave:()=>Rd(null)})))),y.length>1&&o.append(s("h4",{text:"One place"}),st.where=s("div",{class:"cvm-chips"},...["",...y].map(f=>r(f||"All",null,{"data-p":f,onclick:()=>_m(f)})))),o.append(s("label",{class:"cv-sl cvm-faint","data-tip":"How much of everything else you see"},"The rest",s("input",{type:"range",min:0,max:.3,step:.01,value:st.faint,"aria-label":"How much of everything else you see",oninput:f=>{st.faint=+f.target.value,$r()}})));for(let f of o.querySelectorAll(".cvm-key button")){let[w,S]=qr.find(b=>b[0]===f.dataset.k);f.textContent="",f.append(s("i"),s("span",{text:S}),s("small",{text:l[w].size}))}n.onTheme(()=>$r()),n.on("hover",f=>{f?c.has(f.k)&&Rd(p.find(w=>w.ks.includes(f.k))||null):Rd(null)}),t.place?_m(t.place):$r()},close(){st=null},state(){if(!st)return{};let n={};return st.on.size<qr.length&&(n.show=[...st.on]),st.run&&(n.run=st.run.n),st.place&&(n.place=st.place),st.faint!==.07&&(n.faint=st.faint),n},tap(n){if(!st)return!1;let e=n&&st.runs.find(t=>t.ks.includes(n.k));return n&&!e?(wm(n.k),!0):(ym(e&&e!==st.run?e:null,n?.k),!0)},hint(n){if(!st)return"";let e=st.ctx.v.items[n.k],t=st.runs.find(i=>i.ks.includes(n.k));return t?`${t.n} \xB7 click to follow it`:e.label||e.p.n}},Eu=n=>!st.place||Tu(st.ctx.v.items[n])===st.place;function $r(){let{ctx:n,sets:e}=st,{v:t}=n,i=n.theme()==="dark",s=t.THREE,r=t.scene.background,o={},a=[];for(let[u,,p,m]of qr){let d=i?m:p;n.panel.querySelector(`[data-k="${u}"]`)?.style.setProperty("--k",d),n.panel.querySelector(`[data-k="${u}"]`)?.setAttribute("aria-pressed",String(st.on.has(u)));for(let y of e[u]){if(!st.on.has(u)&&!st.run?.ks.includes(y))continue;a.push(y);let g=st.run&&!st.run.ks.includes(y)||!Eu(y);o[y]=g?"#"+new s.Color(d).lerp(r,u==="clamps"&&st.run&&Eu(y)?.55:.78).getHexString():d}}for(let u of st.list?.children||[])u.setAttribute("aria-pressed",String(u.textContent===st.run?.n));for(let u of st.where?.children||[])u.setAttribute("aria-pressed",String(u.dataset.p===st.place));st.say.textContent=st.run?st.run.say||`${st.run.n}: ${st.run.ks.length} ${st.run.ks.length===1?"piece":"pieces"}${st.places.length>1?`, ${new Set(st.run.ks.map(u=>Tu(t.items[u]))).size} places`:""}.`:"Click a wire to follow it through the whole model.";let l=new Set(a),h=st.faint<=0,c=new Set(st.all);n.quietly(()=>{for(let u of t.items)c.has(u.k)?u.on=l.has(u.k):h&&!st.hid?(u.was=u.on,u.on=!1):!h&&st.hid&&(u.on=u.was);st.hid=h,t.setPartColor(o),t.ghost(["*"],st.faint||.01,a)}),Mm(st.run),n.changed()}function ym(n,e){st.run=n,$r(),wm(n?e??n.ks[Math.floor(n.ks.length/2)]:void 0,n?.n)}function wm(n,e){let{ctx:t}=st,i=n!==void 0&&t.v.items[n];t.pins(i?[{k:n,t:e||i.label||i.p.n}]:[])}function _m(n){st.place=n,$r();let e=n?st.all.filter(Eu):null;st.ctx.v.fit(e)}function Rd(n){!st||n===st.hot||(st.hot=n,Mm(n||st.run))}function Mm(n){for(let a of st.halo.splice(0))a();if(!n)return;let{ctx:e}=st,{v:t}=e,i=t.THREE,s=e.theme()==="dark"?"#ffffff":"#1c1300",r={value:new i.Vector2},o=new i.MeshBasicMaterial({color:s,side:i.BackSide,clippingPlanes:[t.clip]});o.onBeforeCompile=a=>{a.uniforms.size=r,a.vertexShader=`uniform vec2 size;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    { vec3 n = normalize( normalMatrix * normal ); vec2 d = ( projectionMatrix * vec4( n, 0.0 ) ).xy * size; float l = length( d ); if ( l > 1e-6 ) gl_Position.xy += d / l * 4.0 / size * gl_Position.w; }`)};for(let a of n.ks){let l=t.items[a];if(!l.on)continue;let h=new i.Mesh(l.g.geom,o);h.renderOrder=0,h.onBeforeRender=c=>c.getDrawingBufferSize(r.value),st.halo.push(e.addLayer(h,{on:a}))}}var fb='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3v10M2 6c5 0 8 1.5 11.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 4v4M11.8 6.4l1.7 1.8 1.7-1.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',Sm,tl=!0,Em={id:"structures",name:"Structures",icon:fb,tip:"Where the tip gives way under load, and why",open(n,e,t){Sm=n,tl=t.on!==!1;let{v:i,el:s,panel:r}=n,o=e.header,a=i.THREE,l=0,h=e.array(o.turn);r.append(s("p",{class:"cvm-say",text:o.say}),s("label",{class:"cvm-check"},s("input",{type:"checkbox",checked:tl,onchange:c=>{tl=c.target.checked,n.changed()}}),`Move (${o.amp} times larger than life)`)),n.onFrame(c=>{if(!tl)return!1;l+=c;let u=o.amp*(.5-.5*Math.cos(l*2)),p={};return o.bodies.forEach((m,d)=>{let[y,g,f,w,S,b,F]=h.subarray(7*d,7*d+7);p[m]=new a.Matrix4().makeTranslation(w,S,b).multiply(new a.Matrix4().makeRotationAxis(new a.Vector3(y,g,f),F*u*Math.PI/180)).multiply(new a.Matrix4().makeTranslation(-w,-S,-b))}),i.setBodyNudge(p),!0})},close(){Sm=null},state(){return{on:tl}}};var Tm=(n,e,t)=>{let i=n.torque?.[e];return i?Math.abs(i[0]+i[1]*t):null},pb=(n,e,t)=>"fixed"in n?n.fixed:n.k*e*e*(1+n.alpha*(t-20));function Am(n,{pose:e,load:t=0,kase:i="likely",room:s=25,every:r=10,until:o=1800,watch:a=28800}){if(!n.heat)return null;let[l,h]=n.cases[i],[c,u]=n.store,[p,m]=n.limits,d=n.heat.idle||0,y=Tm(n,e,t)??0,g=Math.floor(o/r)+1,f={w:new Float32Array(g),h:new Float32Array(g),made:new Float32Array(g),out:new Float32Array(g)},w=s,S=s,b=null,F=null,L=null,N=0;for(let U=0;U<a;U++){let T=pb(n.heat,y,w),_=w>=p||S>=m;if(U%r===0&&N<g&&(f.w[N]=w,f.h[N]=S,f.made[N]=T+d,f.out[N]=l*(S-s),N++),_&&b===null&&(b=U/60,F=w>=p?"winding":"housing",L={made:T,housing:S,winding:w}),N>=g&&b!==null)break;let B=(w-S)/h,W=(T-B)/c,X=(B+d-l*(S-s))/u;if(N>=g&&W<1e-6&&X<1e-6)break;w=Math.min(w+W,900),S+=X,b===null&&(L={made:T,housing:S,winding:w})}return{min:b,by:F,end:L,torque:Tm(n,e,t),curve:f,every:r}}function Cm(n,{pose:e,kase:t="likely",room:i=25,top:s=20}){let r=0,o=s,a=l=>Am(n,{pose:e,load:l,kase:t,room:i,until:0,every:60}).min===null;if(!a(0))return 0;for(let l=0;l<12;l++){let h=(r+o)/2;a(h)?r=h:o=h}return r}function Au(n,e,t,i=1800){let s=n.room,r=n.joints.map(l=>{let h={j:l};if(l.heat)for(let c of["likely","best","worst"])h[c]=Am(l,{pose:e,load:t,kase:c,room:s,until:i});return h}),o=r.filter(l=>l.likely&&l.likely.torque!==null),a=null;for(let l of o)l.likely.min!==null&&(!a||l.likely.min<a.likely.min)&&(a=l);if(!a)for(let l of o)(!a||Yr(l.j,l.likely.end,s)>Yr(a.j,a.likely.end,s))&&(a=l);return{rows:r,lead:a,pose:e,load:t}}var Yr=(n,e,t)=>Math.max((e.winding-t)/(n.limits[0]-t),(e.housing-t)/(n.limits[1]-t));function Rm(n,e){let t=n.curve,i=Math.min(t.w.length-1,Math.max(0,e/n.every)),s=Math.floor(i),r=Math.min(t.w.length-1,s+1),o=i-s,a=l=>l[s]+(l[r]-l[s])*o;return{winding:a(t.w),housing:a(t.h),made:a(t.made),out:a(t.out)}}var Mi=n=>n===null?"for good":n<5?(Math.round(n*2)/2).toString():Math.round(n).toString();var mb=n=>n.map(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255)),km={temp:{light:["#2a78d6","#7a5fc4","#c94f8c","#e8552d","#b3200f"],dark:["#4a96f0","#a07fe6","#e8649f","#ff8a4a","#ffd27a"]},speed:{light:["#8fb7dd","#4a8fd4","#1a5fae","#0c366b"],dark:["#2f5f93","#4a8fd4","#8cc0f2","#e3f1ff"]},heat:{light:["#e9d8bd","#f2b25c","#e5692a","#b8161f"],dark:["#6e6250","#c98a3a","#f0702f","#ff4338"]}};function Zr(n,e,t){let i=mb(km[n][e?"dark":"light"]),s=Math.min(.9999,Math.max(0,t||0))*(i.length-1),r=Math.floor(s),o=s-r;return[0,1,2].map(a=>i[r][a]+(i[r+1][a]-i[r][a])*o)}var Cu=n=>"#"+n.map(e=>Math.round(e*255).toString(16).padStart(2,"0")).join(""),Im=(n,e)=>`linear-gradient(90deg, ${km[n][e?"dark":"light"].join(", ")})`,kd=(n,[e,t])=>(n-e)/(t-e);function Pm(n,e,{colour:t,fan:i,back:s,dark:r}){let o=n.THREE,a=e.header.air,l=G=>e.array(G),[h,c,u]=a.xyz.map(l),p=l(a.t),m=l(a.off),d=l(a.fan),y=l(a.back),g=l(t==="speed"?a.speed:a.temp),f=t==="speed"?a.speeds:a.scale,w=[];for(let G=0;G<m.length-1;G++)(y[G]?s&&(i===null||d[G]===i):(!s||s==="both")&&(i===null||d[G]===i))&&w.push(G);let S=0;for(let G of w)S+=m[G+1]-m[G]-1;if(!S)return null;let b=new Float32Array(S*12),F=new Float32Array(S*12),L=new Float32Array(S*12),N=new Float32Array(S*16),U=new Uint32Array(S*6),T=0;for(let G of w){let ae=G*.61803%1;for(let q=m[G];q<m[G+1]-1;q++,T++){let ne=Zr(t,r,kd(g[q],f)),Z=Zr(t,r,kd(g[q+1],f));for(let ye=0;ye<4;ye++){let ce=(T*4+ye)*3,ge=ye>1;b.set([h[q],c[q],u[q]],ce),F.set([h[q+1],c[q+1],u[q+1]],ce),L.set(ge?Z:ne,ce),N.set([ge?1:0,ye%2?1:-1,ge?p[q+1]:p[q],ae],(T*4+ye)*4)}let de=T*4;U.set([de,de+1,de+2,de+2,de+1,de+3],T*6)}}let _=new o.BufferGeometry;for(let[G,ae,q]of[["position",b,3],["pb",F,3],["col",L,3],["e",N,4]])_.setAttribute(G,new o.BufferAttribute(ae,q));_.setIndex(new o.BufferAttribute(U,1));let B={clock:{value:0},size:{value:new o.Vector2(1,1)},wide:{value:3},cut:{value:new o.Vector4(0,0,0,1)},rest:{value:r?.24:.3}},W=new o.ShaderMaterial({uniforms:B,transparent:!0,depthWrite:!1,side:o.DoubleSide,vertexShader:`attribute vec3 pb, col; attribute vec4 e; uniform vec2 size; uniform float wide; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ), q = projectionMatrix * modelViewMatrix * vec4( pb, 1.0 );
        vec2 d = ( q.xy / q.w - p.xy / p.w ) * size; float l = length( d ); d = l > 1e-5 ? d / l : vec2( 1.0, 0.0 );
        vec4 o = mix( p, q, e.x ); o.xy += vec2( - d.y, d.x ) * e.y * wide / size * o.w; gl_Position = o; vC = col; vS = e.y; vT = e.z; vP = e.w; vW = mix( position, pb, e.x ); }`,fragmentShader:`uniform float clock, rest; uniform vec4 cut; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { if ( dot( cut.xyz, vW ) + cut.w < 0.0 ) discard; float g = fract( ( clock - vT ) / 0.45 + vP ), head = exp( - 7.0 * g );
        float w = 0.34 + 0.66 * head, edge = 1.0 - smoothstep( w - 0.3, w, abs( vS ) ), al = edge * ( rest + ( 1.0 - rest ) * head ); if ( al < 0.01 ) discard; gl_FragColor = vec4( vC, al ); }`}),X=new o.Mesh(_,W);return X.frustumCulled=!1,X.renderOrder=6,X.onBeforeRender=G=>{G.getDrawingBufferSize(B.size.value),B.wide.value=2.8*G.getPixelRatio(),B.cut.value.set(n.clip.normal.x,n.clip.normal.y,n.clip.normal.z,n.clip.constant)},{object:X,tick(G){B.clock.value+=G/(a.slow||8)},set clock(G){B.clock.value=G}}}function Lm(n,e,{colour:t,dark:i}){let s=n.THREE,r=e.header.cut,o=e.header.air||{},a=e.array(t==="speed"?r.speed:r.temp),l=e.array(r.air),[h,c]=a.shape,u=(t==="speed"?o.speeds:o.scale)||[25,45],p=new Uint8Array(c*h*4);for(let f=0;f<c*h;f++){let w=Zr(t,i,kd(a[f],u));p.set([w[0]*255,w[1]*255,w[2]*255,l[f]?235:0],f*4)}let m=new s.DataTexture(p,c,h);m.magFilter=m.minFilter=1006,m.needsUpdate=!0;let d=c*r.step,y=h*r.step,g=new s.Mesh(new s.PlaneGeometry(d,y),new s.MeshBasicMaterial({map:m,transparent:!0,side:s.DoubleSide,depthWrite:!1}));return g.position.set(r.x0+d/2-r.step/2,r.y0+y/2-r.step/2,r.z-.4),g.renderOrder=5,g}function Dm(n,e,{by:t,dark:i,joint:s}){let r=n.THREE,o=e.header.skin,a=new r.Group,l=t==="flux"?o.fluxes:o.temps;for(let h of o.pieces){let[c,u,p]=h.v.map(b=>e.array(b)),m=c.length,d=new Float32Array(m*3),y=new Float32Array(m*3),g=e.array(h[t==="flux"?"flux":"temp"]),f=!!s&&h.joint!==s;for(let b=0;b<m;b++){d.set([c[b],u[b],p[b]],b*3);let F=kd(g[b],l);t==="flux"&&(F=Math.sqrt(Math.max(0,F))),y.set(Zr("heat",i,F),b*3)}let w=new r.BufferGeometry;w.setAttribute("position",new r.BufferAttribute(d,3)),w.setAttribute("color",new r.BufferAttribute(y,3)),w.setIndex(new r.BufferAttribute(e.array(h.f),1)),w.computeVertexNormals();let S=new r.Mesh(w,n.standard({color:"#ffffff",vertexColors:!0,metalness:0,roughness:.85,flatShading:!1,transparent:f,opacity:f?.25:1}));S.renderOrder=3,a.add(S)}return a}function Id(n,e,t){let i=n.cam,s={q:i.q.clone(),t:i.target.clone(),d:i.dist};if(e(),t)return()=>{};let r={q:i.q.clone(),t:i.target.clone(),d:i.dist},o=0,a=null,l=c=>{i.q.slerpQuaternions(s.q,r.q,c),i.target.lerpVectors(s.t,r.t,c),i.dist=s.d*Math.pow(r.d/s.d,c),n.place(),a=i.target.x+i.dist+i.q.x};l(0);let h=n.onFrame(c=>a!==i.target.x+i.dist+i.q.x?(h(),!0):(o=Math.min(1,o+c/.55),l(o*o*(3-2*o)),o===1&&h(),!0));return h}var gb='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.2 9.4V3.2a1.8 1.8 0 0 1 3.6 0v6.2a3.2 3.2 0 1 1-3.6 0z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><path d="M8 6v5" stroke="currentColor" stroke-width="1.4"/></svg>',vb=[["limit","What stops it"],["air","Airflow"],["cool","Cooling"]],Xn=Math.round,Nd=(n,e,t)=>Math.min(t,Math.max(e,n)),Jt=(n,e={},...t)=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);for(let[s,r]of Object.entries(e))r!=null&&i.setAttribute(s,r);return i.append(...t.filter(s=>s!=null)),i},ku='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8 13 8l-8.5 5.2z" fill="currentColor"/></svg>',Iu='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor"/></svg>',z=null,Nm={id:"thermals",name:"Thermals",icon:gb,tip:"What stops it from holding more, or longer",css:`.cvm-panel[data-id="thermals"] { width: 384px; } .cv-modsheet .cvm-panel[data-id="thermals"] { width: auto; max-height: 52%; }
  .cvt-seg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2px; padding: 2px; border-radius: 9px; background: var(--cv-soft); } .cv .cvt-seg button { background: none; border-color: transparent; padding: 7px 4px; }
  .cv .cvt-seg button[aria-pressed="true"] { background: var(--cv-panel); color: var(--cv-ink); border-color: var(--cv-line); font-weight: 650; }
  .cvt { display: grid; gap: 10px; } .cvt .cvm-say { font-size: 16px; line-height: 1.35; font-weight: 560; min-height: 0; } .cvt small, .cvt-dim { color: var(--cv-muted); font-size: 11.5px; }
  .cvt-head, .cvt-bars { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; } .cvt-head { color: var(--cv-muted); font-size: 11.5px; padding: 0 8px; margin-bottom: -6px; }
  .cvt-rows { display: grid; gap: 1px; } .cv .cvt-row { display: grid; gap: 4px; width: 100%; text-align: left; white-space: normal; background: none; border: 1.5px solid transparent; border-radius: 9px; padding: 5px 7px 6px; font-weight: 400; line-height: 1.25; }
  .cv .cvt-row:hover { background: var(--cv-soft); } .cv .cvt-row.lead { border-color: var(--hot); background: color-mix(in srgb, var(--hot) 8%, transparent); }
  .cvt-row .top { display: flex; align-items: baseline; gap: 7px; } .cvt-row .top b { font-size: 13px; font-weight: 620; } .cvt-row .top small { flex: 1; } .cvt-row .top span { font-weight: 620; } .cvt-row .top span.dim { font-weight: 400; color: var(--cv-muted); font-size: 12px; }
  .cvt-bar { position: relative; height: 9px; border-radius: 3px; background: color-mix(in srgb, var(--cv-muted) 18%, transparent); overflow: visible; } .cvt-bar i { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 3px; } .cvt-bar u { position: absolute; top: 3.5px; height: 2px; background: var(--cv-ink); opacity: .75; }
  .cvt-bar i + i { border-radius: 0 3px 3px 0; } .cvt-bar.none { background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--cv-muted) 30%, transparent) 0 3px, transparent 3px 7px); } .cvt-bars small { display: block; margin-top: 2px; }
  .cvt-key { display: flex; gap: 12px; flex-wrap: wrap; color: var(--cv-muted); font-size: 11.5px; } .cvt-key i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 5px; vertical-align: -1px; }
  .cvt-set { display: flex; align-items: center; gap: 9px; } .cvt-set input { flex: 1; min-width: 0; } .cvt-set output { font-weight: 650; min-width: 3.6em; text-align: right; } .cvt-set > span { min-width: 34px; color: var(--cv-muted); font-size: 12px; } .cv .cvt-set button { padding: 5px 7px; } .cvt-set button svg { width: 14px; height: 14px; display: block; }
  .cvt-chart { display: block; width: 100%; touch-action: none; cursor: ew-resize; } .cvt-chart text { font: 11px var(--cv-f); fill: var(--cv-muted); } .cvt-chart .strong { fill: var(--cv-ink); font-weight: 620; }
  .cvt-scale { display: grid; gap: 3px; } .cvt-scale i { height: 8px; border-radius: 3px; } .cvt-scale div { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--cv-muted); }
  .cv .cvt-line { display: grid; grid-template-columns: 116px 1fr; gap: 3px 10px; align-items: center; width: 100%; text-align: left; white-space: normal; font-weight: 400; background: none; border-color: transparent; padding: 5px 7px; line-height: 1.25; } .cv button.cvt-line:hover { background: var(--cv-soft); } .cv .cvt-line[aria-pressed="true"] { background: var(--cv-soft); border-color: var(--cv-muted); color: var(--cv-ink); }
  .cvt-line b { font-weight: 600; font-size: 12.5px; } .cvt-line svg { width: 100%; display: block; overflow: visible; } .cvt-line svg text { font: 600 11.5px var(--cv-f); fill: var(--cv-ink); } .cvt-line svg text.dim { font-weight: 400; fill: var(--cv-muted); }`,open(n,e,t){let{el:i,btn:s,panel:r,v:o}=n,a=e.header,l=a.load;z={ctx:n,study:e,H:a,page:"limit",load:Nd(t.load??l.at,0,l.max),pose:a.poses.some(h=>h.id===t.pose)?t.pose:a.poses[0].id,t:t.t??null,colour:t.colour==="speed"?"speed":"temp",fan:t.fan??null,back:!!t.back,cut:!!t.cut,by:t.by==="temp"?"temp":"flux",follow:t.t===void 0,joint:null,playing:!1,run:!0,layer:[],still:matchMedia("(prefers-reduced-motion: reduce)").matches},z.pages=vb.filter(([h])=>h==="limit"||(h==="air"?a.air:a.skin||a.help)),z.pages.some(([h])=>h===t.page)&&(z.page=t.page),z.motors=[...new Set(a.joints.flatMap(h=>o.match(h.parts||[])))],z.pages.length>1&&r.append(z.nav=i("div",{class:"cvt-seg",role:"group","aria-label":"Page"},...z.pages.map(([h,c])=>s(c,null,{"data-k":h,onclick:()=>{z.page=h,il()}})))),r.append(z.box=i("div",{class:"cvt"})),z.still&&(z.run=!1),n.onTheme(()=>{z&&il(!0)}),n.onFrame(Ab),z.dark=()=>n.theme()==="dark",Ld(),il("open")},close(){z=null},state(){if(!z)return{};let n={page:z.page,load:z.load,pose:z.pose};return z.page==="limit"&&z.t!==null&&(n.t=Xn(z.t)),z.page==="air"&&Object.assign(n,{colour:z.colour,back:z.back,cut:z.cut},z.fan!==null?{fan:z.fan}:{}),z.page==="cool"&&(n.by=z.by),n},tap(n){if(!z||!n)return!1;let e=z.H.joints.find(t=>z.ctx.v.match(t.parts||[]).includes(n.k));return e&&Bm(e),!!e},hint(n){let e=z&&z.H.joints.find(t=>z.ctx.v.match(t.parts||[]).includes(n.k));return e?`${e.n} motor \xB7 click to look closer`:""}},xs=n=>Cu(Zr("heat",z.dark(),n)),xb=n=>Cu(Zr("temp",z.dark(),n)),Si=(n,e=0)=>(+n.toFixed(e)).toString(),Du=n=>n.replace(/(\d) (°C|W|m³\/h|min|%)/g,"$1\xA0$2"),Pu=()=>z.H.poses.find(n=>n.id===z.pose),Pd=(n,e)=>{let t=(e.winding-z.H.room)/(n.limits[0]-z.H.room)>=(e.housing-z.H.room)/(n.limits[1]-z.H.room);return{wind:t,name:t?"winding":"housing",c:t?e.winding:e.housing,lim:n.limits[t?0:1]}};function yb(){var n,e;return(n=z.goods||(z.goods={}))[e=z.pose]||(n[e]=["worst","likely","best"].map(t=>Math.min(...z.H.joints.filter(i=>i.torque?.[z.pose]).map(i=>Cm(i,{pose:z.pose,kase:t,room:z.H.room})))))}var Fm=(n,e)=>n===null&&e===null?"":n!==null&&e!==null?Mi(n)===Mi(e)?"":`${Mi(n)} to ${Mi(e)}`:`at least ${Mi(n??e)}`;function Ld(){let n=Au(z.H,z.pose,z.load,600),e=n.lead?.likely.min??null;z.end=Nd(e===null?60:Math.ceil(e*1.6/10)*10,20,240)*60,z.r=Au(z.H,z.pose,z.load,z.end),z.stop=z.r.lead?.likely.min===null||!z.r.lead?1/0:z.r.lead.likely.min*60,(z.t===null||z.follow!==!1)&&(z.t=Math.min(z.stop,z.end))}var nl=(n,e="likely")=>{let t=n[e],i=t.min===null?1/0:t.min*60,s=Math.min(z.t,z.stop,i),r=Rm(t,s);return i<=Math.min(z.t,z.stop)+1?{...r,winding:t.end.winding,housing:t.end.housing}:r},Dd=()=>z.dark()?"#4a96f0":"#2a78d6",_b=()=>{for(let n of z.layer.splice(0))n()};function il(n=!1){let{ctx:e,H:t}=z,{v:i}=e;for(let s of z.nav?.children||[])s.setAttribute("aria-pressed",String(s.dataset.k===z.page));_b(),z.joint=null,z.playing=!1,z.box.textContent="",z.page!=="limit"&&(z.pose=(t.poses.find(s=>s.id===(t.air?.pose||t.poses[0].id))||t.poses[0]).id,Ld()),Om(),{limit:wb,air:Cb,cool:Rb}[z.page](),Uu(),(n!==!0||z.cutOn!==(z.page==="air"&&z.cut))&&bb(n),e.changed()}function Om(){let{v:n}=z.ctx,e=Object.fromEntries(n.joints.map(t=>[t.body,t.home]));Object.assign(e,Pu().pose),z.ctx.quietly(()=>n.setPose(e))}function bb(n){let{v:e}=z.ctx,t=z.page==="air"&&z.cut,i=z.cutOn;z.cutOn=t,z.ctx.quietly(()=>{t?e.section({normal:[0,0,1],at:z.H.cut.z}):i&&e.section(null)}),!t&&(z.off?.(),n==="open"?e.fit():n||(z.off=Id(e,()=>e.fit(),z.still)))}function Bm(n){let{v:e}=z.ctx,t=z.joint===n.id;z.joint=t?null:n.id;let i=e.match(n.parts||[]);z.off?.();let s=t?null:e.items.filter(r=>i.some(o=>e.items[o].p.g.split("/").pop()===r.p.g.split("/").pop())).map(r=>r.k).filter(r=>i.includes(r));z.off=Id(e,()=>{e.fit(s),s&&(e.cam.dist*=2.1,e.place())},z.still),Uu()}function Uu(){let{ctx:n,H:e,r:t}=z,{v:i}=n,s={},r=[];for(let a of t.rows)for(let l of a.j.parts||[]){let h=a.likely?Yr(a.j,nl(a),e.room):null;s[l]=h===null||z.page==="air"?z.dark()?"#59625f":"#b9c0be":xs(h),r.push(l)}let o=z.page==="cool"&&e.skin;n.quietly(()=>{i.setPartColor(o?null:s),i.ghost(["*"],z.page==="air"?.05:.07,o?[]:r)}),z.page==="limit"&&Tb()}function wb(){let{el:n,btn:e}=z.ctx,{H:t}=z,i=t.load;z.rows=new Map;let s=n("input",{type:"range",min:0,max:i.max,step:i.step||.1,value:z.load,"aria-label":"Load held",oninput:o=>{z.load=+o.target.value,z.follow=!0,z.playing=!1,Ld(),Ru()}});z.box.append(z.say=n("p",{class:"cvm-say","aria-live":"polite"}),n("div",{class:"cvt-set"},n("span",{text:"Load"}),s,z.loadOut=n("output")),z.goodOut=n("small",{style:"margin-top:-6px"}),t.poses.length>1?z.poses=n("div",{class:"cvt-seg",role:"group","aria-label":"Pose"},...t.poses.map(o=>e(o.n,o.solved?"The airflow was solved in this pose":"Same cooling assumed; only the load on the joints changes",{"data-k":o.id,onclick:()=>{z.pose=o.id,z.follow=!0,z.playing=!1,Ld(),Om(),Ru(),z.off?.(),z.off=Id(z.ctx.v,()=>z.ctx.v.fit(),z.still)}}))):"",n("div",{class:"cvt-head"},n("span",{text:"How close to its limit"}),n("span",{class:"cvt-key",style:"gap:9px"},n("span",{},n("i",{style:`background:${Dd()}`}),"heat to the air"),n("span",{},n("i",{style:`background:${xs(.62)}`}),"stays in"))),n("div",{class:"cvt-rows"},...t.joints.map(o=>{let a=n("button",{type:"button",class:"cvt-row","data-tip":o.note||"Click to look closer; again to go back",onclick:()=>Bm(o)});return z.rows.set(o.id,a),a})),z.chart=Jt("svg",{class:"cvt-chart",viewBox:"0 0 352 128",role:"img"}),n("div",{class:"cvt-set"},z.play=e("","Watch it warm up from cold",{label:"Play from cold",onclick:()=>{z.playing?z.playing=!1:(z.playing=!0,z.t>=Math.min(z.stop,z.end)-1&&(z.t=0)),Fd()}}),z.scrub=n("input",{type:"range",min:0,max:1e3,"aria-label":"Time since cold",oninput:o=>Um(o.target.value/1e3*z.end)}),z.clock=n("output")),t.model?n("small",{text:t.model}):"");let r=o=>{let a=z.chart.getBoundingClientRect(),l=(o.clientX-a.left)/a.width*352;Um((l-30)/314*z.end)};z.chart.onpointerdown=o=>{z.chart.setPointerCapture(o.pointerId),r(o)},z.chart.onpointermove=o=>{o.buttons&&r(o)},Ru()}function Um(n){z.t=Nd(n,0,Math.min(z.stop,z.end)),z.follow=z.t>=Math.min(z.stop,z.end),z.playing=!1,Fd()}function Mb(){let{H:n,r:e}=z,t=e.lead,i=z.load?`${Si(z.load,1)} ${n.load.unit}`:"its own weight",s=Pu().say||Pu().n.toLowerCase();if(!t)return n.say;let[r,o]=[t.worst.min,t.best.min],a=t.j.n.toLowerCase(),l=Fm(r,o);return t.likely.min===null?`It holds ${i} ${s} for good${r!==null?`, though in the worst case only ${Mi(r)} minutes`:""}. The ${a} motor comes nearest its limit.`:`The ${a} motor sets the limit: ${i} ${s} for ${t.likely.min>=50?`about an hour or more${r!==null&&r<50?`, or ${Mi(r)} minutes at worst`:""}`:`about ${Mi(t.likely.min)} minutes${l?` (${l})`:""}`}.`}function Ru(){let{H:n}=z;z.say.textContent=Mb(),z.loadOut.textContent=`${Si(z.load,1)} ${n.load.unit}`;let e=yb();z.goodOut.textContent=Number.isFinite(e[1])?`For good in this pose: about ${Si(e[1],1)} ${n.load.unit} (${Si(e[0],1)} to ${Si(e[2],1)}).`:"";for(let t of z.poses?.children||[])t.setAttribute("aria-pressed",String(t.dataset.k===z.pose));Eb(),Fd(),z.ctx.changed()}function Sb(n){let e=n.likely;return e?e.torque===null?["load not worked out",1]:e.min===null?[n.worst.min===null?"for good":`for good; worst case ${Mi(n.worst.min)} min`,0]:[e.min>=50?"an hour or more":`${Mi(e.min)} min (${Fm(n.worst.min,n.best.min)||Mi(e.min)})`,0]:["not simulated",1]}function Fd(){let{H:n,r:e}=z,{el:t}=z.ctx,i=Math.max(60,...e.rows.filter(a=>a.likely).map(a=>a.likely.end.made+5)),s=z.dark();for(let a of e.rows){let l=a.j,h=z.rows.get(l.id),[c,u]=Sb(a),p=a===e.lead;if(h.classList.toggle("lead",p),h.style.setProperty("--hot",xs(1)),h.textContent="",h.append(t("div",{class:"top"},t("b",{text:l.n}),t("small",{text:a.likely&&a.likely.torque!==null?`${Xn(a.likely.torque/l.rated*100)} % of rated`:""}),t("span",{class:u?"dim":"",text:c}))),!a.likely){h.append(t("div",{class:"cvt-bars"},t("div",{class:"cvt-bar none"}),t("div",{class:"cvt-bar none"})));continue}let m=nl(a),d=Yr(l,m,n.room),y=Yr(l,nl(a,"best"),n.room),g=Yr(l,nl(a,"worst"),n.room),f=Pd(l,m),w=Math.min(m.out,m.made),S=b=>Nd(b*100,0,100).toFixed(1)+"%";h.append(t("div",{class:"cvt-bars"},t("div",{},t("div",{class:"cvt-bar"},t("i",{style:`width:${S(d)};background:${xs(d)}`}),t("u",{style:`left:${S(Math.min(y,g))};width:${S(Math.abs(g-y))}`})),t("small",{text:`${f.name} ${Xn(f.c)} of ${f.lim} \xB0C`})),t("div",{},t("div",{class:"cvt-bar"},t("i",{style:`width:${S(w/i)};background:${Dd()}`}),t("i",{style:`left:calc(${S(w/i)} + 1.5px);width:${S(Math.max(0,m.made-w)/i)};background:${xs(.62)}`})),t("small",{text:`makes ${Xn(m.made)} W, air takes ${Xn(w)}`}))))}let r=Math.min(z.t,z.stop),o=30+r/z.end*314;z.cursor?.setAttribute("transform",`translate(${o.toFixed(1)} 0)`),z.scrub.value=r/z.end*1e3,z.clock.textContent=r>=z.stop-1?`${Mi(z.stop/60)} min, stop`:`${Xn(r/60)} min`,z.play.innerHTML=z.playing?Iu:ku,z.play.setAttribute("aria-label",z.playing?"Pause":"Play from cold"),Uu()}function Eb(){let{H:n,r:e}=z,t=e.lead,i=352,s=f=>30+f/z.end*314,r=z.chart,o=xs(.85);if(r.textContent="",z.cursor=null,!t)return;let a=t.likely.by?t.likely.by!=="housing":Pd(t.j,t.likely.end).wind,l=t.j.limits[a?0:1],h=l*1.12,c=f=>108-(f-n.room)/(h-n.room)*98,u=a?"w":"h",p=(f,w)=>{let S=[];return f.curve[w].forEach((b,F)=>{let L=F*f.every;(f.min===null||L<=f.min*60)&&S.push([s(L),c(b)])}),f.min!==null&&S.push([s(f.min*60),c(l)]),S.filter(b=>b[0]<=s(z.end)+.1)},m=f=>"M"+f.map(w=>w.map(S=>S.toFixed(1)).join()).join("L");r.setAttribute("aria-label",`${t.j.n} ${a?"winding":"housing"} temperature from cold`);for(let f of[n.room,Math.round((n.room+l)/2/10)*10])r.append(Jt("line",{x1:30,x2:344,y1:c(f),y2:c(f),stroke:"var(--cv-line)"}),Jt("text",{x:25,y:c(f)+4,"text-anchor":"end"},`${f}\xB0`));let d=[5,10,15,30,60].find(f=>z.end/60/f<=6.5)||60;for(let f=0;f<=z.end/60;f+=d)r.append(Jt("text",{x:s(f*60),y:123,"text-anchor":f?s(f*60)>325?"end":"middle":"start"},f?f+d>z.end/60?`${f} min`:`${f}`:"cold"));let y=p(t.worst,u),g=p(t.best,u);r.append(Jt("path",{d:m([...y,...t.worst.min!==null&&t.best.min===null?[[s(z.end),c(l)]]:[],...g.slice().reverse()])+"Z",fill:o,opacity:.16}));for(let f of e.rows)f!==t&&f.likely&&r.append(Jt("path",{d:m(p({...f.likely,min:z.stop<1/0?z.stop/60:null,curve:f.likely.curve},"w").slice(0,z.stop<1/0?-1:void 0)),fill:"none",stroke:"var(--cv-muted)","stroke-width":1,opacity:.5}));r.append(Jt("line",{x1:30,x2:344,y1:c(l),y2:c(l),stroke:"var(--cv-ink)","stroke-width":1.2,"stroke-dasharray":"4 3"}),Jt("text",{x:344,y:c(l)-4,"text-anchor":"end",class:"strong"},`${a?"winding":"housing"} limit ${l} \xB0C`),Jt("path",{d:m(p(t.likely,u)),fill:"none",stroke:o,"stroke-width":2.4,"stroke-linejoin":"round"})),r.append(z.cursor=Jt("g",{},Jt("line",{y1:c(h),y2:108,stroke:"var(--cv-ink)","stroke-width":1.2}),Jt("circle",{cy:108,r:4.5,fill:"var(--cv-ink)"})))}var Nu=()=>z.ctx.v.host.clientWidth>=700,zm=n=>{let e=z.ctx.v.match(n.parts||[])[0];return e===void 0?{at:n.at,on:n.on}:{k:e}};function Tb(){let{r:n,ctx:e}=z,t=z.t>=z.stop-1;e.pins(n.rows.filter(i=>i.likely&&(Nu()||i===n.lead)).map(i=>{let s=nl(i),r=i===n.lead;return{...zm(i.j),t:Du(r?`${i.j.n}: ${Xn(Pd(i.j,s).c)} \xB0C${t?", has to stop":""}`:`${Xn(Pd(i.j,s).c)} \xB0C`)}}))}function Ab(n){if(!z)return!1;let e=!1;return z.playing&&z.page==="limit"&&(z.t=Math.min(z.t+n*z.end/9,z.stop,z.end),z.t>=Math.min(z.stop,z.end)&&(z.playing=!1),Fd(),e=!0),z.air&&z.run&&z.page==="air"&&!z.cut&&(z.air.tick(n),e=!0),e}var Ud=(n,[e,t],i)=>{let{el:s}=z.ctx;return s("div",{class:"cvt-scale"},s("i",{style:`background:${Im(n,z.dark())}`}),s("div",{},s("span",{text:`${e} ${i}`}),s("span",{text:`${t} ${i} and more`})))},Lu=(n,e,t,i)=>{let{el:s,btn:r}=z.ctx;return s("div",{class:"cvt-seg",role:"group","aria-label":n},...e.map(([a,l,h])=>r(l,h,{"aria-pressed":String(t()===a),onclick:()=>{i(a),il(!0)}})))};function Cb(){let{el:n,btn:e,v:t,addLayer:i}=z.ctx,{H:s,study:r}=z,o=s.air,a=z.dark(),l=c=>6+(c-s.room)/27*176;z.air=null,z.cut&&s.cut?z.layer.push(i(Lm(t,r,{colour:z.colour,dark:a}))):(z.air=Pm(t,r,{colour:z.colour,fan:z.fan,back:z.back,dark:a}),z.air&&(z.layer.push(i(z.air.object)),z.run||(z.air.clock=.37)));let h=z.back?"intake":z.cut?"cut":"fans";if(z.box.append(n("p",{class:"cvm-say",text:o.say}),Lu("Show",[["fans","From the fans"],...r.array(o.back).some(c=>c)?[["intake","What it breathes","Traced back from the warmest fan's intake"]]:[],...s.cut?[["cut","Level cut","A flat slice through the middle, seen from above"]]:[]],()=>h,c=>{z.back=c==="intake",z.cut=c==="cut",z.fan=null}),Lu("Colour",[["temp","Temperature"],["speed","Speed"]],()=>z.colour,c=>{z.colour=c}),z.colour==="temp"?Ud("temp",o.scale,"\xB0C"):Ud("speed",o.speeds,"m/s"),n("h4",{text:"Air into each fan, and out again"}),n("div",{},...o.fans.map((c,u)=>{let p=l(c.c),m=l(c.out);return e("","Show only this fan's air",{class:"cvt-line",label:c.n,"aria-pressed":String(z.fan===u),onclick:()=>{z.fan=z.fan===u?null:u,z.cut=z.back=!1,il(!0)}})})),n("small",{text:`Room ${s.room} \xB0C. In: simulated, with its swing. Out: by hand, from the heat it picks up.`})),z.box.querySelectorAll(".cvt-line").forEach((c,u)=>{let p=o.fans[u],m=l(p.c),d=l(p.out),y=g=>xb((g-o.scale[0])/(o.scale[1]-o.scale[0]));c.append(n("span",{},n("b",{text:p.n}),n("br"),n("small",{text:`${Si(p.m3h,1)} m\xB3/h, ${Si(p.speed,1)} m/s`,"data-tip":p.note})),Jt("svg",{viewBox:"0 0 206 34"},Jt("line",{x1:l(s.room),x2:l(s.room),y1:12,y2:32,stroke:"var(--cv-muted)","stroke-dasharray":"2 2"}),Jt("line",{x1:m,x2:d,y1:24,y2:24,stroke:y((p.c+p.out)/2),"stroke-width":3,opacity:.55}),Jt("line",{x1:l(p.lo),x2:l(p.hi),y1:31,y2:31,stroke:"var(--cv-ink)","stroke-width":1.5,opacity:.6}),Jt("circle",{cx:m,cy:24,r:5,fill:y(p.c)}),Jt("circle",{cx:d,cy:24,r:5,fill:y(p.out)}),Jt("text",{x:m,y:13,"text-anchor":"middle"},`${Si(p.c)}\xB0`),Jt("text",{x:d,y:13,"text-anchor":"middle"},`${p.out}\xB0`)))}),o.split){let c=o.split.rows.reduce((u,p)=>u+p[1],0);z.box.append(n("h4",{text:o.split.say.split(",")[0]}),n("div",{class:"cvt-bar",style:"height:14px"},...o.split.rows.map(([,u],p)=>n("i",{style:`left:${p?`calc(${o.split.rows[0][1]/c*100}% + 2px)`:0};width:${u/c*100}%;background:${xs(p?.62:.36)}`}))),n("div",{class:"cvt-key"},...o.split.rows.map(([u,p],m)=>n("span",{},n("i",{style:`background:${xs(m?.62:.36)}`}),`${u} +${Si(p)} \xB0C`))),n("small",{text:`One moment of an earlier shape, so read it as ${o.split.say.split("as ")[1]||"rough"}.`}))}z.cut||(z.box.append(n("div",{class:"cvt-set"},e("","Stop or start the air",{label:z.run?"Pause the air":"Move the air",onclick:c=>{z.run=!z.run,c.currentTarget.innerHTML=z.run?Iu:ku}}),n("small",{text:`The dashes move with the solved air, slowed ${o.slow} times.`}))),z.box.lastChild.firstChild.innerHTML=z.run?Iu:ku),s.shape_note&&z.box.append(n("small",{text:s.shape_note})),z.ctx.pins(o.fans.filter((c,u)=>z.back?c.id===o.split?.fan:z.fan===null||z.fan===u).map(c=>({at:c.at,on:c.on,t:Du(Nu()?`${c.n} fan: ${Si(c.m3h)} m\xB3/h, breathes ${Si(c.c)} \xB0C`:`${Si(c.m3h)} m\xB3/h`)})))}function Rb(){let{el:n,v:e,addLayer:t}=z.ctx,{H:i,study:s}=z,r=i.skin,o=i.joints.filter(c=>c.heat&&c.cases),a=z.dark();r&&(z.layer.push(t(Dm(e,s,{by:z.by,dark:a}))),z.box.append(n("p",{class:"cvm-say",text:r.say}),Lu("Colour",[["flux","Heat into the air"],["temp","Surface temperature"]],()=>z.by,c=>{z.by=c}),z.by==="flux"?Ud("heat",r.fluxes,"W/m\xB2"):Ud("heat",r.temps,"\xB0C")),r.note&&z.box.append(n("small",{text:r.note})));let l=o.map(c=>{let[u]=c.cases.likely,p="fixed"in c.heat?c.heat.fixed:c.run_w,m=p/u;return{j:c,q:p,rise:m,warm:Math.min(m,Math.max(0,(c.breathes||i.room)-i.room)),per:1/u}}).filter(c=>c.q),h=Math.max(...l.map(c=>c.rise));if(z.box.append(n("h4",{text:"Degrees above the room, and why"}),n("div",{class:"cvt-key"},n("span",{},n("i",{style:`background:${Dd()}`}),"the air it breathes is warm"),n("span",{},n("i",{style:`background:${xs(.62)}`}),"its own heat")),n("div",{},...l.map(c=>{let u=106/h;return n("div",{class:"cvt-line"},n("span",{},n("b",{text:c.j.n}),n("br"),n("small",{text:`${Si(c.per,c.per<3?1:0)} \xB0C per watt`})),Jt("svg",{viewBox:"0 0 206 20"},Jt("rect",{x:0,y:5,width:c.warm*u,height:10,fill:Dd()}),Jt("rect",{x:c.warm*u+1.5,y:5,width:Math.max(1,(c.rise-c.warm)*u),height:10,rx:2,fill:xs(.62)}),Jt("text",{x:c.rise*u+7,y:14},`+${Xn(c.rise)} \xB0C`,Jt("tspan",{class:"dim","font-weight":400},` at ${Xn(c.q)} W`))))}))),i.help){let c=i.help,u=i.joints.find(y=>y.id===c.joint),p=Math.max(...c.rows.flatMap(y=>y.min)),m=y=>2+y/p*136,d=y=>c.rows.filter(g=>g.kind===y).map(g=>{let f=Array.isArray(g.min),w=f?g.min[0]:Math.min(c.base,g.min),S=f?g.min[1]:Math.max(c.base,g.min),b=S-w<1;return n("div",{class:"cvt-line","data-tip":g.how},n("span",{text:g.n}),Jt("svg",{viewBox:"0 0 206 22"},Jt("line",{x1:m(c.base),x2:m(c.base),y1:0,y2:22,stroke:"var(--cv-muted)","stroke-dasharray":"2 2"}),Jt("rect",{x:m(w),y:6,width:Math.max(3,m(S)-m(w)),height:10,rx:2,fill:y==="change"?"var(--cv-accent)":"var(--cv-muted)"}),Jt("text",{x:m(S)+6,y:15},f?`${Xn(w)} to ${Xn(S)} min`:b?`${Xn(g.min)} min, hardly changes`:`${Xn(g.min)} min`)))});z.box.append(n("h4",{text:`What would help the ${u.n.toLowerCase()} hold ${c.load} ${i.load.unit} longer than ${Xn(c.base)} minutes`}),n("div",{},...d("change")),n("h4",{text:"What we don't know yet"}),n("div",{},...d("unknown")),n("small",{text:"Estimated by hand, one change at a time. Hover a line for how."}))}i.shape_note&&z.box.append(n("small",{text:i.shape_note})),z.ctx.pins(r?o.map(c=>{let u=r.pieces.filter(d=>d.joint===c.id),p=u.find(d=>d.kind==="clamp"),m=u.reduce((d,y)=>d+y.w,0);return p&&m>=10&&(Nu()||c.id===i.help?.joint)?{...zm(c),t:Du(`${c.n}: clamp ${Xn(p.w)} of ${Xn(m)} W`)}:null}).filter(Boolean):[])}var Od=[bm,Em,Nm];var Hm={f4:Float32Array,f8:Float64Array,i1:Int8Array,u1:Uint8Array,i2:Int16Array,u2:Uint16Array,i4:Int32Array,u4:Uint32Array};function kb(n,e="study"){let t=new Uint8Array(n),i=new TextDecoder;if(i.decode(t.subarray(0,4))!=="CVS1")throw new Error(`${e}: not a study file (.cvs)`);let s=new DataView(n).getUint32(4,!0),r=JSON.parse(i.decode(t.subarray(8,8+s))),o=8+s+(4-s%4)%4,a=new Map;return{header:r,array(l){if(!Array.isArray(l)||!Hm[l[2]])throw new Error(`${e}: ${JSON.stringify(l)} is not a reference to an array`);let h=l.slice(0,3).join();if(a.has(h))return a.get(h);let[c,u,p,m,d]=l,y=Hm[p],g=new y(n.slice(o+c,o+c+u));if(d){let f={u1:255,u2:65535}[p],w=(d[1]-d[0])/f;g=Float32Array.from(g,S=>d[0]+S*w)}return g.shape=m||[g.length],a.set(h,g),g}}}async function Vm(n,e){let t=await Fo(n,e),i=new Uint8Array(t,0,Math.min(2,t.byteLength));return i[0]===31&&i[1]===139&&(t=await vu(t)),kb(t,typeof n=="string"?n.split("/").pop():"study")}function zo(n,e,t){let i=t("div",{class:"cv-pins",hidden:!0}),s=[],r=0,o=c=>{let u=n.items[c.k],p=new n.THREE.Vector3;if(c.at)p.fromArray(c.at);else if(u)p.copy(u.center);else return null;let m=c.on&&n.bodies.find(d=>d.n===c.on);return u?p.applyMatrix4(u.holder.matrix):m&&p.applyMatrix4(m.M),p};function a(){if(i.hidden)return;let{l:c,r:u,t:p,b:m}=n.inset,d=e.clientWidth-u,y=e.clientHeight-m,g=[];s.forEach((f,w)=>{let S=i.children[w],b=o(f);if(!S)return;if(!b){S.hidden=!0;return}let[F,L]=n.toScreen(b),N=F<c||L<p||F>d||L>y;if(S.hidden=N,N)return;let U=S.lastChild,T=U.offsetWidth,_=U.offsetHeight,B=F>(d+c)/2?F+46+T<d-8:F-46-T<c+8,W=f.down?-1:1,X=Math.max(p+8,Math.min(y-_-8,L-W*46-_/2));for(;g.some(ne=>ne.right===B&&Math.abs(ne.y-X)<_+6);)X+=_+6;g.push({right:B,y:X});let G=Math.max(c+6,Math.min(B?F+46:F-46-T,d-T-6)),ae=B?G:G+T,q=X+_/2;S.firstChild.style.cssText=`left:${F}px;top:${L}px;width:${Math.hypot(ae-F,q-L)}px;transform:rotate(${Math.atan2(q-L,ae-F)}rad)`,U.style.cssText=`left:${G}px;top:${X}px`})}function l(){clearTimeout(r),r=setTimeout(()=>{if(i.hidden)return;let c=n.canvas.getBoundingClientRect();s.forEach((u,p)=>{let m=o(u);if(!m)return;let d=n.toScreen(m),y=n.hitAt(d[0]+c.left,d[1]+c.top),g=n.camera.position;i.children[p]?.classList.toggle("back",!!y&&y.it.k!==u.k&&y.h.point.distanceTo(g)<m.distanceTo(g)-.03*n.cam.R)})},180)}let h=n.on("change",()=>{a(),l()});return{set(c){s=c||[],i.textContent="";for(let u of s)i.append(t("div",{class:"cv-pin"+(u.c?" "+u.c:"")},t("i"),t("span",{text:u.t})));i.hidden=!s.length,s.length?e.append(i):i.remove(),a(),l()},get list(){return s},place:a,box:i,remove(){h(),clearTimeout(r),i.remove()}}}var Ib={measured:"Measured",simulated:"Simulated, not tested",estimated:"Estimated",guess:"A guess"};function Gm({v:n,view:e,host:t,el:i,btn:s,source:r,sync:o,quietly:a,say:l,stopMotion:h,pad:c,leave:u,onChange:p}){let m=i("b"),d=i("div",{class:"cvm-body"}),y=i("div",{class:"cvm-foot"}),g=s("","Fold the panel away; the view stays",{class:"cv-x cvm-fold",label:"Fold the panel","aria-expanded":"true",onclick:()=>{let ce=f.classList.toggle("cvm-folded");g.setAttribute("aria-expanded",String(!ce)),T()}}),f=i("aside",{class:"cvm-panel",hidden:!0,"aria-label":"Module"},i("div",{class:"cvm-head"},m,g,s("\u2715","Close: everything back as it was before",{label:"Close the module",class:"cv-x","data-key":"Esc",onclick:()=>u()})),d,y);e.append(f);let w=new Map,S=zo(n,e,i),b=null,F=null,L=0,N=[],U="";function T(){let ce=!!b&&!f.hidden,ge=e.clientWidth<700;t.classList.toggle("cv-hasmod",ce),t.classList.toggle("cv-modsheet",ce&&ge);let Ee=ce&&!ge?f.offsetWidth+10:0,K=ce&&ge?f.offsetHeight+8:0;t.style.setProperty("--cv-modw",Ee+"px"),t.style.setProperty("--cv-modh",K+"px"),c({r:Ee,mod:K})}let _=new ResizeObserver(()=>{b&&T()});_.observe(e),_.observe(f);let B=ce=>{let ge=r().files[ce];if(!ge)return Promise.reject(new Error("this model has no study for it"));if(!w.has(ge)){let Ee=Vm(ge);Ee.catch(()=>w.delete(ge)),w.set(ge,Ee)}return w.get(ge)};function W(){let ce=r();return ce.doc?Od.filter(ge=>ge.needsStudy===!1?!ge.available||ge.available({v:n,config:ce.config[ge.id]}):ce.files[ge.id]):[]}let X=()=>getComputedStyle(t).colorScheme==="dark";function G(ce){let ge=Ee=>(N.push(Ee),Ee);return{v:n,el:i,btn:s,panel:d,config:r().config[ce.id]||null,study:B,quietly:a,say:l,sync:o,theme:()=>X()?"dark":"light",onTheme:Ee=>ge(n.on("theme",Ee)),on:(Ee,K)=>ge(n.on(Ee,K)),addLayer:(Ee,K)=>ge(n.addLayer(Ee,K)),onFrame:Ee=>ge(n.onFrame(Ee)),pins:Ee=>S.set(Ee),changed:()=>p()}}function ae(ce){if(y.textContent="",!ce)return;let ge=ce.solved||{},Ee=r(),K=Ee.version,ve=/^v?(\d+)\b/i.exec(ge.shape||"")?.[1],Le=ve&&K&&ve!==String(K)?`Solved on version ${ve}; this is version ${K}.`:"";Le&&y.append(i("p",{class:"cvm-warn",text:Le}));let _e=[Ib[ce.known]||ce.known,ge.date].filter(Boolean).join(" \xB7 "),De=[ge.shape&&`Shape: ${ge.shape}`,ge.run&&`Run: ${ge.run}`,...ce.caveats||[]].filter(Boolean);y.append(De.length?i("details",{},i("summary",{text:_e||"About these numbers"}),i("ul",{},...De.map(Fe=>i("li",{text:Fe})))):i("small",{text:_e}))}async function q(ce,ge=null,Ee=!1){let K=Od.find(_e=>_e.id===ce),ve=++L;if(!K)return l(`This viewer has no module \u201C${ce}\u201D`),!1;if(!W().includes(K))return l(`This model has no ${K.name.toLowerCase()} study`),!1;let Le=b?F:n.getState();if(b&&!Ee?ne(!0):b&&ne(!1),h(),n.under&&n.setUnder(!1),n.clearSelection(),b=K,F=Le,U="",m.textContent=K.name,d.textContent="",y.textContent="",f.hidden=!1,f.dataset.id=K.id,f.setAttribute("aria-label",K.name),K.css&&!document.getElementById("cvm-"+K.id)){let _e=document.createElement("style");_e.id="cvm-"+K.id,_e.textContent=K.css,document.head.append(_e)}T(),p();try{let _e=null;if(K.needsStudy!==!1){if(d.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})),_e=await B(K.id),ve!==L)return!1;d.textContent=""}if(ae(_e?.header),await K.open(G(K),_e,ge||{}),ve!==L)return!1}catch(_e){if(ve!==L)return!1;console.error(_e),U=_e.message,d.textContent="",d.append(i("p",{class:"cvm-warn",text:`${K.name} could not be opened: ${_e.message}`}))}return o(),p(),!U}function ne(ce){let ge=b;if(ge){b=null;try{ge.close?.()}catch(Ee){console.error(Ee)}for(let Ee of N.splice(0))try{Ee()}catch(K){console.error(K)}n.clearModuleLook(),n.unghost(),S.set([]),ce&&F&&(n.setState(F),o())}}function Z(ce=!0){L++,b&&(ne(ce),F=null,f.hidden=!0,T(),p())}function de(){if(!b)return;let ce=b.id,ge=ye();W().some(K=>K.id===ce)?q(ce,ge,!0):(l(`${b.name}: not on this version`),ne(!1),L++,F=null,f.hidden=!0,T(),p())}let ye=()=>{try{return b?.state?.()||{}}catch{return{}}};return{available:W,open:q,close:Z,reload:de,panel:f,get current(){return b?.id||null},get module(){return b},get failed(){return U},state:ye,get before(){return F},set before(ce){F=ce},all:Od}}function Wm({v:n,view:e,host:t,el:i,btn:s,ibtn:r,modules:o,motion:a,sync:l,say:h,pad:c,onChange:u}){let p=[],m=null,d=null,y=null,g=zo(n,e,i),f=i("small"),w=i("b"),S=i("span",{class:"cv-capsay"}),b=r("left","The one before",{label:"Previous view",onclick:()=>W(-1)}),F=r("right","The next one",{label:"Next view",onclick:()=>W(1)}),L=i("div",{class:"cv-cap",role:"group","aria-label":"Preset view",hidden:!0},b,i("div",{class:"cv-captext","aria-live":"polite"},i("p",{},w,f),S),F,s("\u2715","Close: back to how it was",{label:"Close the preset view",class:"cv-x","data-key":"Esc",onclick:()=>G()}));e.append(L),new ResizeObserver(()=>{t.style.setProperty("--cv-caph",L.hidden?"0px":L.offsetHeight+8+"px"),m&&X()}).observe(L);function U(ne){let Z=[],de=Fe=>(ne[Fe]||[]).filter(et=>{let at=n.match(et).length;return at||Z.push(`${Fe}: \u201C${et}\u201D`),at||et[0]==="!"}),ye=new Set(ne.only?n.match(de("only")):n.items.map(Fe=>Fe.k)),ce=new Set(ne.ghost?n.match(de("ghost")):[]),ge=new Set(ne.hide?n.match(de("hide")):[]);if(ne.only)for(let Fe of ye)ce.delete(Fe);let Ee=n.items.filter(Fe=>ge.has(Fe.k)||(ne.only?!ye.has(Fe.k)&&!ce.has(Fe.k):Fe.p.o===0&&!ce.has(Fe.k))).map(Fe=>Fe.k),K=new Set(Ee),ve=Object.fromEntries(n.joints.map(Fe=>[Fe.body,Fe.home]));for(let[Fe,et]of Object.entries(ne.pose||{})){let at=n.joints.find(rt=>rt.body===Fe||rt.n===Fe);at?ve[at.body]=Math.max(at.lo,Math.min(at.hi,et)):Z.push(`pose: \u201C${Fe}\u201D`)}let Le=[...ce].filter(Fe=>!K.has(Fe)),_e=ne.section,De=_e&&Math.hypot(..._e.normal);return{warn:Z,state:{hide:Ee,see:[],gh:Le.length?[[ne.ghostTo??.08,Le]]:[],x:ne.explode||0,o:ne.ortho?1:0,ph:0,r:n.model.results?.length?ne.result??-1:void 0,pose:ve,s:_e?{n:_e.normal.map(Fe=>Fe/De),at:_e.at||0,f:_e.flip?1:0,p:-1}:null}}}function T(ne,Z=!0){let{warn:de,state:ye}=U(ne),ce=ne.cam||{};if(n.setState(ye),!Z)return de;if(n.lookFrom(ce.from||[1,-1,1],ce.up),ce.at)n.frameAt(ce.at,ce.span||2*n.cam.R);else{let ge=(ce.fit||[]).filter(Ee=>{let K=n.match(Ee).length;return K||de.push(`cam.fit: \u201C${Ee}\u201D`),K});n.fit(ge.length?ge:null),ce.zoom&&(n.cam.dist/=ce.zoom),ce.shift&&n.pan(-ce.shift[0]*n.freeSize()[0],ce.shift[1]*n.freeSize()[1])}return n.place(),de}function _(ne){y?.();let Z={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let de=0,ye=()=>{ge(),y=null;for(let Ee of["pointerdown","wheel"])n.canvas.removeEventListener(Ee,ye,!0)},ce=Ee=>{n.cam.q.slerpQuaternions(ne.q,Z.q,Ee),n.cam.target.lerpVectors(ne.t,Z.t,Ee),n.cam.dist=Math.exp(Math.log(ne.d)*(1-Ee)+Math.log(Z.d)*Ee),n.place()},ge=n.onFrame(Ee=>{if(de=Math.min(1,de+Ee/.55),de>=1)return n.cam.q.copy(Z.q),n.cam.target.copy(Z.t),n.cam.dist=Z.d,n.place(),ye();ce(de*de*(3-2*de))});ce(0),y=ye;for(let Ee of["pointerdown","wheel"])n.canvas.addEventListener(Ee,ye,!0)}async function B(ne,{quick:Z=!1}={}){let de=p.find(ge=>ge.id===ne);if(!de)return h(`This model has no preset view \u201C${ne}\u201D`),!1;a?.stop(),n.under&&n.setUnder(!1),n.clearSelection(),m||(d=o?.before||n.getState());let ye={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};o?.current&&o.current!==de.module&&o.close(!1),m=de,L.hidden=!1,t.classList.add("cv-hascap"),w.textContent=de.n,S.textContent=de.say||"",f.textContent=`${p.indexOf(de)+1} of ${p.length}`,b.hidden=F.hidden=f.hidden=p.length<2,t.style.setProperty("--cv-caph",L.offsetHeight+8+"px"),X();let ce=T(de);if(de.module){if(await o.open(de.module,de.moduleState),m!==de)return!1;ce=T(de),o.before=d}if(g.set((de.pins||[]).map(ge=>{let Ee=ge.on?n.match(ge.on)[0]:void 0;return ge.on&&Ee===void 0&&ce.push(`pins: \u201C${ge.on}\u201D`),{at:ge.at,k:Ee,t:ge.t,down:ge.down}}).filter(ge=>ge.at||ge.k!==void 0)),ce.length&&console.warn(`cadview: preset "${de.id}" names what this model does not have: ${[...new Set(ce)].join(", ")}`),Z||_(ye),de.motion&&a){let ge=a.motions.find(Ee=>Ee.n===de.motion);ge&&a.play(ge)}return l(),u(),!0}let W=ne=>{m&&B(p[(p.indexOf(m)+ne+p.length)%p.length].id)},X=()=>c({cap:L.hidden?0:L.offsetHeight+14});function G(ne=!0){m&&(y?.(),a?.stop(),m=null,L.hidden=!0,t.classList.remove("cv-hascap"),t.style.setProperty("--cv-caph","0px"),g.set([]),o?.close(!1),X(),ne&&d&&n.setState(d),d=null,l(),u())}function ae(ne){let Z=new Set(ne),de=[],ye={kids:new Map,items:[],path:""};for(let Ee of n.items){let K=ye;for(let ve of(Ee.p.g||"").split("/").filter(Boolean))K.kids.has(ve)||K.kids.set(ve,{kids:new Map,items:[],path:(K.path?K.path+"/":"")+ve}),K=K.kids.get(ve);K.items.push(Ee)}let ce=Ee=>Ee.items.every(K=>Z.has(K.k))&&[...Ee.kids.values()].every(ce),ge=Ee=>{if(Ee.path&&ce(Ee)){de.push(Ee.path+"/*");return}for(let ve of Ee.kids.values())ge(ve);let K=new Map;for(let ve of Ee.items)K.set(ve.p.n,[...K.get(ve.p.n)||[],ve]);for(let ve of K.values()){let Le=ve.filter(_e=>Z.has(_e.k));if(Le.length===ve.length)de.push(n.pathOf(ve[0]));else for(let _e of Le)de.push((_e.p.g?_e.p.g+"/":"")+(_e.label||_e.p.n))}};return ye&&ce(ye)?["*"]:(ge(ye),de)}function q(ne={}){let Z=n.getState(),de=(De,Fe=2)=>+De.toFixed(Fe),ye=n.THREE,ce=n.items.filter(De=>De.on),ge=ce.filter(De=>De.gh||De.see),Ee=ce.filter(De=>!De.gh&&!De.see),K={id:"",n:"",group:"",say:"",...ne};if(K.id||(K.id=(K.n||"view").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"view"),ge.length)K.only=ae(Ee.map(De=>De.k)),K.ghost=ge.length+Ee.length===n.items.length?["*"]:ae(ge.map(De=>De.k)),K.ghostTo=Math.max(...ge.map(De=>De.gh||.08));else if(ce.length<n.items.length){let De=ae(ce.map(et=>et.k)),Fe=ae(n.items.filter(et=>!et.on).map(et=>et.k));Fe.length<=De.length?K.hide=Fe:K.only=De}let ve=new ye.Vector3(0,0,1).applyQuaternion(n.cam.q),Le=new ye.Vector3(0,1,0).applyQuaternion(n.cam.q);K.cam={from:ve.toArray().map(De=>de(De,3)),up:Le.toArray().map(De=>de(De,3)),at:n.cam.target.toArray().map(De=>de(De,1)),span:de(n.spanNow(),1)},Z.o&&(K.ortho=!0),Z.s&&(K.section={normal:Z.s.n,at:de(Z.s.at),flip:!!Z.s.f}),Z.x&&(K.explode=Z.x);let _e=n.joints.filter(De=>Math.abs(De.q-De.home)>.05);if(_e.length&&(K.pose=Object.fromEntries(_e.map(De=>[De.body,de(De.q,1)]))),o?.current){K.module=o.current;let De=o.state();Object.keys(De).length&&(K.moduleState=De)}return K}return{set(ne){if(p=(ne||[]).filter(Z=>Z&&Z.id&&Z.n),m&&!p.includes(m)){let Z=p.find(de=>de.id===m.id);Z?(m=null,B(Z.id,{quick:!0})):G(!1)}},get list(){return p},get active(){return m?.id||null},open:B,close:G,step:W,look:T,describe:q,patternsOf:ae,pins:g}}var Pb=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ie=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},St=(n,e,t={})=>ie("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),_n=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),bn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};bn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';bn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';bn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';bn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';bn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';bn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';bn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';bn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';bn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';bn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';bn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';bn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';bn.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';bn.explain='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 11.2C4 10.2 3.2 8.7 3.2 6.9a4.8 4.8 0 0 1 9.6 0c0 1.8-.8 3.3-2.4 4.3v1.3H5.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.3 14.6h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';bn.left='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';bn.right='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';var qn=(n,e,t={})=>{let i=St("",e,{class:"cv-ib",...t});return i.innerHTML=bn[n],i},Lb=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"],["Shift+Space","play or pause the motion (models that have one)"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],Db=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],Ub="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",Nb=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Xm={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},Fb=15e5;function qm(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=ie("div",{class:"cv-view"}),r=ie("div",{class:"cv-msg hb-loading",role:"status"},ie("span",{class:"cv-spin","aria-hidden":"true"}),ie("span",{text:"Loading\u2026"})),o=ie("div",{class:"cv-rimband","aria-hidden":"true"}),a=v=>{let R=document.createElementNS("http://www.w3.org/2000/svg","svg");return R.setAttribute("class",v),R.setAttribute("aria-hidden","true"),R},l=a("cv-triad");l.setAttribute("viewBox","-42 -42 84 84");let h=a("cv-mline"),c=ie("div",{class:"cv-mlabel",hidden:!0}),u=ie("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),p=ie("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{p.hidden=!0}}),m=ie("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,l,h,c,u,m,p);let d=Md(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),y=null,g="",f=null,w=null,S=null,b=!1,F=!1,L=0,N=e.title||"",U=[],T=new Map,_={},B,W,X,G,ae,q,ne,Z,de,ye,ce,ge,Ee=null,K=null,ve=null,Le=ie("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),_e=ie("div",{class:"cv-corner"});if(t==="full"){B=ie("h1",{text:N||" "}),W=ie("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),G=St("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>$e()}),X=ie("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},G),ne=St("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),_.parts=qn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),_.parts.append(ie("span",{text:"Parts"})),Z=ie("div",{class:"cv-stamp",role:"status",hidden:!0}),Ee=ie("div",{class:"cv-res",hidden:!0});let v=ie("div",{class:"cv-head",role:"banner"},ve=ie("div",{class:"cv-chip"},_.parts,B,W,X,ne),Z,Ee);s.append(v),K=v,ye=ie("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),ce=ie("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),ge=ie("div",{class:"cv-nohit",hidden:!0,role:"status"}),_.showAll=St("Show all","Show every part",{"data-key":"Shift+Y"}),_.expand=St("Expand","Open every level of the tree (click again to close them)"),_.treeType=St("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>ll("type")}),_.treeKin=St("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>ll("kin")});let R=ie("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},_.treeType,_.treeKin);_.treeTitle=ie("b",{text:"Parts"}),_.undoVis=qn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>an(!1)}),_.redoVis=qn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>an(!0)}),de=ie("aside",{class:"cv-side","aria-label":"Parts"},ie("div",{class:"cv-sidehead"},_.treeTitle,R,_.undoVis,_.redoVis,_.expand,_.showAll),ce,ge,ye),_.modeBox=R,n.append(ie("main",{class:"cv-main"},de,s))}else n.append(s);if(i){s.append(Le,_e);let v=()=>{if(s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",_e.offsetWidth+"px"),t==="full"){if(s.classList.toggle("cv-stack",s.clientWidth<Le.offsetWidth+380),s.style.setProperty("--cv-strip",Le.offsetWidth+"px"),ve){ve.classList.remove("cv-rows"),ve.classList.add("cv-natural");let D=re=>re?.offsetWidth?re.offsetWidth+6:0,j=y?6+D(_.parts)+D(B)+D(W)+(y.models.some(re=>re.versions?.length>1)?370:0):0;ve.classList.remove("cv-natural"),ve.classList.toggle("cv-rows",!W.hidden&&j>s.clientWidth-(s.classList.contains("cv-stack")?20:Le.offsetWidth+32)),n.style.setProperty("--cv-under",ve.offsetHeight+18+"px")}n.style.setProperty("--cv-top",Le.offsetTop+Le.offsetHeight+8+"px"),K&&n.style.setProperty("--cv-head",K.offsetTop+K.offsetHeight+8+"px")}E()},R=new ResizeObserver(v);R.observe(s),R.observe(_e),R.observe(Le),ve&&R.observe(ve),K&&R.observe(K)}let De=null;t==="full"&&(De=fm(d,s),_.flip=qn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>Yo()}),_.under=ie("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(_.flip,_.under));let Fe=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),et=0,at=null,rt=null;function Dt(v,R,D,j,re=n){if(!v)return;rt=re._tip,rt.textContent="",rt.append(ie("span",{text:v})),R&&rt.append(ie("kbd",{text:R})),rt.hidden=!1;let ue=re.getBoundingClientRect(),Ce=rt.offsetWidth,we=rt.offsetHeight;rt.style.left=Math.max(4,Math.min(D-ue.left+12,ue.width-Ce-4))+"px",rt.style.top=(j-ue.top+20+we>ue.height?j-ue.top-we-10:j-ue.top+20)+"px"}let $=()=>{clearTimeout(et),rt&&(rt.hidden=!0),at=null};function Vt(v){v._tip=ie("div",{class:"cv-tip",role:"tooltip",hidden:!0}),v.append(v._tip),v.addEventListener("pointerover",R=>{let D=R.target.closest?.("[data-tip]");!D||D===at||!v.contains(D)||($(),Fe&&(at=D,et=setTimeout(()=>{at===D&&Dt(D.dataset.tip,D.dataset.key,R.clientX,R.clientY,v)},450)))}),v.addEventListener("pointerout",R=>{at&&!at.contains(R.relatedTarget)&&$()}),v.addEventListener("pointerdown",$,!0)}Vt(n),rt=n._tip;let gt=null;d.canvas.addEventListener("pointermove",v=>{v.buttons||!Fe||!i||v.pointerType!=="mouse"||(gt=[v.clientX,v.clientY],clearTimeout(et),at||(rt.hidden=!0),et=setTimeout(()=>{let R=d.pickAt(...gt);R&&!at&&Dt(O(R),"",...gt)},650))}),d.canvas.addEventListener("pointerleave",()=>{at||$()});function O(v){let R=le?.module?.hint?.(v);if(R)return R;let D=d.entity(v);if(!D)return"";let j=d.items[v.k],ue=D.kind==="face"&&(D.type==="c"||D.type==="s")||D.kind==="edge"&&D.type==="c"?` \u2300${mi(2*D.r)}`:D.kind==="edge"?` ${mi(D.length)} ${Ci()}`:"",Ce=d.selection.some(vt=>vt.k===v.k&&vt.kind===v.kind&&vt.i===v.i),we=gt&&d.valueAt(...gt),Ze=d.model.results?.[d.state.result];return we!=null&&Ze?`${Mn(we)} ${Ze.u} ${Ze.q}${Ze.limit!==void 0?`, ${Math.round(100*we/d.limitOf(j))} % of ${Ze.limits?"its limit":Ze.limitName||"the limit"}`:""} \xB7 ${j.label||j.p.n}`:`${j.label||j.p.n} \xB7 ${v.cut?"cut face":ja(D)}${ue} \xB7 ${Ce?"click to deselect":"click to select"}`}let te=null,Ne=null,ke=!1,C=()=>{te&&(te.pop.hidden=!0,_n(te.b,!1),te=null,Le.classList.remove("cv-open")),ke=!1};function E(){if(!te)return;let{pop:v,b:R}=te,D=v.style,j=8;Le.classList.add("cv-open"),D.left=D.top=D.maxHeight="",D.maxWidth=s.clientWidth-2*j+"px";let re=s.getBoundingClientRect(),ue=v.parentNode.getBoundingClientRect(),Ce=v.offsetHeight,we=re.bottom-j-(R.getBoundingClientRect().bottom+5),Ze=Math.min(Ce,Math.max(we,Math.min(220,re.height-2*j)));D.maxHeight=Ze+"px",D.left=Math.max(re.left+j,Math.min(ue.left,re.right-j-v.offsetWidth))-ue.left+"px",D.top=Math.min(R.getBoundingClientRect().bottom+5,re.bottom-j-Ze)-ue.top+"px",H(v)}let H=v=>v.classList.toggle("cv-below",v.scrollHeight-v.clientHeight-v.scrollTop>6),me=()=>{Ne?.remove(),Ne=null};function oe(v,R,D,j,re="",ue=null){let Ce=qn(R,null,{class:"cv-ib cv-mb",label:v,"aria-haspopup":"true","aria-pressed":"false"}),we=ie("div",{class:"cv-pop "+re,hidden:!0,role:re?"dialog":"menu","aria-label":v}),Ze=ie("div",{class:"cv-menu"},Ce,we),vt=()=>ie("div",{class:"cv-poph"},ie("b",{text:v}),D?ie("kbd",{text:D}):null);we.append(vt()),j(we,vt),we.append(ie("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),we.addEventListener("scroll",()=>H(we));let Ut=0,Qr=fl=>{te?.pop!==we&&(C(),$(),ue?.(),we.hidden=!1,_n(Ce,!0),te={pop:we,b:Ce},as(),E()),ke=ke||fl};return Ce.onclick=()=>{clearTimeout(Ut),te?.pop===we&&ke?C():Qr(!0)},we.addEventListener("pointerdown",()=>{te?.pop===we&&(ke=!0)}),Ze.addEventListener("pointerenter",fl=>{clearTimeout(Ut),fl.pointerType==="mouse"&&!fl.buttons&&!ke&&(Ut=setTimeout(()=>{ke||Qr(!1)},te?60:140))}),Ze.addEventListener("pointerleave",()=>{clearTimeout(Ut),Ut=setTimeout(()=>{te?.pop===we&&!ke&&C()},280)}),Ze}let pe=(v,R,D,j={})=>ie("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:D,...j},ie("span",{text:v}),R?ie("kbd",{text:R}):null),Ke=(v,R,D)=>{let j=pe(v,R,D,{role:"menuitemcheckbox","aria-checked":"false"});return j.prepend(ie("i",{class:"ck","aria-hidden":"true"})),j},ze=null,Oe=null,_t="type",Be,je,lt,he,be,Ie,Ge,qe,Y,Re,ee,Se,Pe,Xe,ft,Ft,Gt,Mt,on,Yt=mm(d),ys=Yt.apply;Yt.apply=v=>{hn?.stop(),(Me?.active||le?.current)&&(Me.close(!1),le?.close(!1)),ys(v)};let Ei=null,$n=null,en=t==="full"&&e.sketchpad?vm({v:d,view:s,el:ie,btn:St,api:e.sketchpad===!0?"":e.sketchpad,say:(...v)=>sn(...v),now:()=>Yt.now(),apply:v=>{d.under&&d.setUnder(!1),Yt.apply(v),On(),ei()},model:()=>({title:ht(),version:w?.v??null,name:(f?.versions||[]).find(v=>v.v===w?.v)?.name||""}),what:(v,R)=>{let D=d.pickAt(v,R),j=D&&d.entity(D);return j?ja(j).toLowerCase()+(j.kind==="face"&&(j.type==="c"||j.type==="s")||j.kind==="edge"&&j.type==="c"?` \u2300${mi(2*j.r)}`:""):""},onChange:()=>{if(!Ei)return;let v=Ei.firstChild,R=v.querySelector("sup");R||v.append(R=ie("sup")),R.textContent=en.count||"",R.hidden=!en.count,R.classList.toggle("fresh",en.fresh)}}):null;t==="full"?(Le.append(ft=oe("View","cube","Shift+V",v=>{on=ie("div",{class:"cv-saved"}),v.append(on,ie("i",{text:"Look from"}),ie("div",{class:"cv-from"},...Nb.map(([R,D,j])=>St(R,null,{"data-tip":R+" view","data-key":j,onclick:()=>{C(),d.section(null),d.view(D)}})))),v.append(ie("hr"),pe("Fit everything","F",()=>{C(),d.fit()}),pe("Look at the selected face","N",()=>{C(),al()}),pe("Zoom to a box","W",()=>{C(),d.zoomBox(!0)}),pe("Square up","Shift+N",()=>{C(),d.snap()}),ie("hr"),Re=Ke("Parallel projection","O",()=>d.setOrtho(!d.state.ortho)))},"",()=>Ct())),Le.append(Pe=oe("Section","cut","Shift+X",v=>{Be=ie("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let R of["off","x","y","z"])Be.append(St(R==="off"?"Off":R.toUpperCase(),R==="off"?"No section":`Section across ${R.toUpperCase()}; press again to flip which side stays`,{"data-key":R==="off"?"Alt+0":"Alt+"+R.toUpperCase(),"data-ax":R,"aria-pressed":"false",onclick:()=>pt(R)}));je=ie("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[R,D]=d.cutRange;d.setCut(R+(D-R)*+je.value)},ondblclick:()=>d.setCut(0)}),lt=ie("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>d.setCut(+lt.value||0)}),Se=pe("Through the selected face","",()=>{C(),li()}),he=ie("div",{class:"cv-presets"}),v.append(Be,ie("label",{class:"cv-sl"},je,lt),ie("div",{class:"cv-row"},St("Flip","Keep the other side",{onclick:()=>{d.flipCut(),d.faceCut()}}),St("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>d.faceCut()})),Se,he)})),Le.append(Xe=oe("Display","look","",v=>{Ge=Ke("Edges","E",()=>d.setEdges(!d.state.edges)),qe=Ke("Tangent edges","",()=>d.setTangent(!d.state.tangent)),qe.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",Y=Ke("Photo rendering","G",()=>d.setPhoto(!d.state.photo)),be=ie("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>d.setExplode(+be.value)}),Ie=ie("output",{text:"0%"}),ee=Ke("Show changes","C",()=>it()),ee.hidden=!0,v.append(Ge,qe,Y,ee,ie("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",be,Ie))})),_.measure=qn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Ns()}),_.shot=qn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>Ai()}),_.pose=oe("Pose","joint","",v=>{Oe=v},"cv-posepop",()=>ar()),_.pose.hidden=!0,_.pose.firstChild.classList.add("cv-named"),_.pose.firstChild.append(ie("span",{text:"Pose"})),_.sketch=qn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>Ds()}),_.explain=oe("Explain","explain","",v=>{v.append(ze=ie("div",{class:"cv-explain"}))},"cv-expop",()=>kt()),_.explain.hidden=!0,_.explain.firstChild.classList.add("cv-named"),_.explain.firstChild.append(ie("span",{text:"Explain"})),Le.append(...[_.pose,_.explain,ie("span",{class:"cv-sep"}),_.measure,_.sketch,en?Ei=oe("Notes","note","",v=>{v.append($n=ie("div",{class:"cv-notelist"}))},"cv-notespop",()=>{en.menu($n,C),en.load()}):null,_.shot].filter(Boolean))):t==="min"&&(_.fit=qn("fit","Back to the starting view",{onclick:()=>{d.section(null),x(e.view||"iso")}}),_.sec=qn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>d.state.axis==="off"?d.model?.views?.length?d.preset(0):d.section({axis:"x"}):(d.section(null),x(e.view||"iso"))}),_.shot=qn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>Ai()}),Le.append(_.fit,_.sec,_.shot));let hn=i?em({v:d,view:s,host:n,el:ie,btn:St,ibtn:qn,press:_n,compact:t==="min"}):null,wn=()=>getComputedStyle(n).colorScheme==="dark";if(i){let v=()=>{Fe=!Fe,_n(_.tips,Fe),as();try{localStorage.setItem("cadview.tips",Fe?"1":"0")}catch{}$()},R=j=>{n.classList.toggle("cv-dark",j==="dark"),n.classList.toggle("cv-light",j==="light"),_.theme&&(_.theme.innerHTML=bn[wn()?"sun":"moon"]),d.theme(),as()},D=()=>{let j=wn()?"light":"dark";try{localStorage.setItem("cadview.theme",j)}catch{}R(j)};if(t==="full"?(Ft=oe("More","more","",j=>{j.append(Gt=Ke("Dark","",D),Mt=Ke("Hover tips","",v),ie("hr"),pe("Mouse and keyboard shortcuts","?",()=>{C(),nn()}))}),_e.append(ie("span",{class:"cv-sep"}),Ft)):(_.tips=qn("tip","Hover tips on / off",{"aria-pressed":String(Fe),onclick:v}),_.keys=qn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>nn()}),_.theme=qn("moon","Light / dark",{onclick:D}),_e.append(_.theme,_.tips,_.keys)),t==="full"&&document.fullscreenEnabled){let j=()=>!!document.fullscreenElement?.contains(n);_.full=qn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(j()?document.exitFullscreen():n.requestFullscreen()).catch(re=>sn("Full screen was refused: "+re.message))}),document.addEventListener("fullscreenchange",()=>_n(_.full,j())),_.full.append(ie("span",{text:"Full screen"})),_e.append(_.full)}t==="full"&&Le.append(_e);try{let j=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>R(j||""))}catch{requestAnimationFrame(()=>R(""))}}document.addEventListener("pointerdown",v=>{te&&!te.pop.parentNode.contains(v.target)&&C(),Ne&&!Ne.contains(v.target)&&me()},!0);let ai=ie("div",{class:"cv-scale",hidden:!0}),Yn=zo(d,s,ie);t==="full"&&s.append(ai);let Mn=v=>(Math.abs(v)>=100?Math.round(v):+v.toPrecision(3)).toString(),ts={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function ei(){if(!Ee)return;let v=d.model?.results||[],R=d.state.result,D=v[R];if(Ee.hidden=!v.length,ai.hidden=!D,Yn.set([]),n.classList.toggle("cv-hasres",!!D),!v.length||(Ee.textContent="",Ee.append(ie("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...v.map((vt,Ut)=>St(vt.n,vt.load||null,{"aria-pressed":String(Ut===R),"data-s":vt.status,onclick:()=>ti(Ut)})),St("No colours","The parts in their own colours",{"aria-pressed":String(!D),onclick:()=>ti(-1)}))),!D))return;let j=[D.tested?"Tested":"Simulated, not tested",D.shape,D.mesh,D.date].filter(Boolean).join(" \xB7 ");Ee.append(ie("div",{class:"cv-verdict",role:"status"},ie("b",{class:"cv-stat","data-s":D.status,text:ts[D.status]||D.status}),ie("p",{text:D.verdict}),ie("small",{text:j}),D.bends&&ie("label",{class:"cv-bend"},ie("input",{type:"checkbox",checked:d.state.bend,onchange:vt=>{d.setBend(vt.target.checked),ei()}}),`Show the bending, ${Mn(D.amp||1)} times larger than it is`)));let re=D.limit!==void 0,ue=vt=>Math.max(0,Math.min(100,(vt-D.lo)/(D.hi-D.lo)*100)),Ce=(D.hi-D.lo)/5,we=[...new Set(Object.values(D.limits||{}))].filter(vt=>vt!==D.limit);ai.textContent="",ai.append(...[ie("b",{text:`${D.q}, ${D.u}`}),ie("div",{class:"cv-ramp"},ie("i",{style:`background: linear-gradient(90deg, ${Ka.join(", ")})`}),re&&ie("i",{class:"over",style:`background: ${mu}`})),ie("div",{class:"cv-ticks"},...[0,1,2,3,4].map(vt=>ie("span",{style:`left: ${ue(D.lo+vt*Ce)}%`,text:Mn(D.lo+vt*Ce)})),ie("span",{style:"left: 100%",text:Mn(D.hi)})),re&&ie("small",{text:`Red: past ${Mn(D.limit)}${D.limitName?`, ${D.limitName}`:""}${we.length?` (other metals at their own: ${we.map(Mn).join(", ")})`:""}.${D.reads?" "+D.reads:""}`}),!re&&D.reads&&ie("small",{text:D.reads})].filter(Boolean));let Ze=d.items.find(vt=>d.resultOn(vt));Yn.set((D.pins||[]).map(vt=>({...vt,k:Ze?.k})))}let ti=v=>{d.setResult(v),ei()};d.on("change",()=>en?.place());let ni={r:0,mod:0,cap:0},zi=v=>{Object.assign(ni,v);let R=d.inset,D=ni.mod+ni.cap;(R.r!==ni.r||R.b!==D)&&d.setInset({r:ni.r,b:D})},ns=null,Hi=null,I=new Map,se=null,fe=()=>y&&f?(f.versions||[]).find(v=>v.v===w?.v):null;function M(){let v=fe()||{},R=y&&f||{},D=y?.base||location.href,j=g||(y?gn(v.file||R.file||"",D):location.href),re={},ue={};for(let[we,Ze]of[[w?.studies,j],[R.studies,D],[v.studies,D],[e.studies,location.href]])for(let[vt,Ut]of Object.entries(we||{}))re[vt]=Ut&&gn(Ut,Ze);for(let we of le?.all||[])ue[we.id]=v[we.id]??R[we.id]??ns?.[we.id]??w?.[we.id];let Ce=v.presets??R.presets??e.presets??w?.presets;return{doc:w,files:re,config:ue,version:w?.v??v.v,presets:typeof Ce=="string"?gn(Ce,v.presets||R.presets?D:e.presets?location.href:j):Ce}}let P=()=>{if(!_.explain&&t!=="min")return;let v=le?.current||Me?.active;_.explain?.firstChild.classList.toggle("on",!!v),dl(),ci({event:"explain",module:le?.current||null,preset:Me?.active||null})},Q=()=>{Me?.active?Me.close():le?.close()},le=t==="full"?Gm({v:d,view:s,host:n,el:ie,btn:St,source:M,sync:()=>{On(),ei()},quietly:v=>Sn(v),say:(...v)=>sn(...v),stopMotion:()=>hn?.stop(),pad:zi,leave:Q,onChange:P}):null,Me=i?Wm({v:d,view:s,host:n,el:ie,btn:St,ibtn:qn,modules:le,motion:hn,sync:()=>{On(),ei()},say:(...v)=>sn(...v),pad:zi,onChange:P}):null,We=null;async function dt(){if(!Me)return;let v=M().presets,R=typeof v=="string"?v:w;if(se=null,R!==Hi){Hi=R;let D=v||[];if(typeof v=="string"){try{let j=await fetch(v,{cache:"no-cache"});if(!j.ok)throw new Error(`${j.status} ${j.statusText}`);D=await j.json()}catch(j){console.warn(`cadview: presets ${v}: ${j.message}`),D=[]}if(R!==Hi)return}ns=Array.isArray(D)?{presets:D}:D}if(Me.set(ns?.presets),le?.reload(),_.explain&&(_.explain.hidden=!Me.list.length&&!le.available().length&&e.mode!=="internal"),We){let D=We;We=null,D.preset?await Me.open(D.preset,{quick:!0}):D.module&&await le?.open(D.module,D.state)}ci({event:"explain-ready",presets:Me.list.map(({id:D,n:j,group:re,say:ue})=>({id:D,n:j,group:re,say:ue})),modules:le?.available().map(D=>D.id)||[]})}let ot=()=>{let v=new URLSearchParams(e.hash?location.hash.slice(1):""),R=v.get("preset")||e.preset,D=v.get("module")||e.module,j=null;try{j=v.get("ms")?JSON.parse(decodeURIComponent(escape(atob(v.get("ms"))))):null}catch{}return R?{preset:R}:D?{module:D,state:j}:null};We=ot(),e.hash&&window.addEventListener("hashchange",()=>{let v=ot();v?.preset&&v.preset!==Me?.active?Me?.open(v.preset):v?.module&&v.module!==le?.current&&le?.open(v.module,v.state)});let tt=0;function kt(){if(!ze||!d.model)return;ze.textContent="";let v=le.available(),R=++tt,D=getComputedStyle(s).backgroundColor;se!==d.model.title+D&&(se=d.model.title+D,I=new Map),v.length&&ze.append(ie("div",{class:"cv-exmods"},...v.map(Ce=>{let we=St("",Ce.tip,{class:"cv-exmod",label:Ce.name,"aria-pressed":String(le.current===Ce.id),onclick:()=>{if(C(),le.current===Ce.id)return Q();Me.close(),le.open(Ce.id)}});return we.innerHTML=Ce.icon,we.append(ie("span",{text:Ce.name})),we})));let j=new Map;for(let Ce of Me.list)j.set(Ce.group||"Views",[...j.get(Ce.group||"Views")||[],Ce]);let re=[];for(let[Ce,we]of j)ze.append(ie("i",{text:Ce}),ie("div",{class:"cv-svgrid"},...we.map(Ze=>{let vt=ie("img",{alt:""}),Ut=I.get(Ze.id);return Ut?vt.src=Ut:re.push([Ze,vt]),ie("div",{class:"cv-sv"},ie("button",{type:"button",class:"cv-svb","aria-label":Ze.n,"aria-pressed":String(Me.active===Ze.id),"data-preset":Ze.id,"data-tip":Ze.say,onclick:()=>{C(),Me.open(Ze.id)}},vt,ie("span",{text:Ze.n})))})));e.mode==="internal"&&ze.append(ie("div",{class:"cv-row cv-exrow"},St("+ Copy this view as a preset","The camera, section, pose and what is shown, as text to give to an agent or paste in the model's presets file",{class:"cv-svadd",onclick:()=>mt()}))),!v.length&&!Me.list.length&&ze.prepend(ie("p",{class:"cv-hint",text:"This model has no ready-made views yet."}));let ue=()=>{if(R!==tt||!re.length||ze.parentNode.hidden)return;let[Ce,we]=re.shift();d.under||Sn(()=>d.plainly(()=>{let Ze=d.inset;d.setInset();try{let vt=Yt.picture(()=>Me.look(Ce),132,88,!1);I.set(Ce.id,vt),we.src=vt}finally{d.setInset(Ze)}})),requestAnimationFrame(ue)};requestAnimationFrame(ue)}function mt(){C();let v=(Ze,vt,Ut)=>ie("input",{type:"text",class:"cv-find",placeholder:vt,"aria-label":Ze,maxlength:Ut,oninput:Ce,onkeydown:Qr=>Qr.stopPropagation()}),R=v("Name","Name: How the wires are held",60),D=v("Topic","Topic: Wiring",30),j=v("What to look at","One sentence: what to look at",160),re=ie("textarea",{readonly:!0,rows:9,"aria-label":"The preset",spellcheck:"false"}),ue=Me.describe();function Ce(){re.value=JSON.stringify({...Me.describe({n:R.value.trim(),group:D.value.trim(),say:j.value.trim()}),cam:ue.cam},null,1)}let we=ie("div",{class:"cv-shot cv-author",role:"dialog","aria-label":"This view as a preset"},ie("div",{class:"cv-khead"},ie("b",{text:"This view as a preset"}),St("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>we.remove()})),R,D,j,re,ie("div",{class:"cv-row"},St("Copy","Copy the text",{class:"cv-primary",onclick:()=>{re.select(),navigator.clipboard?.writeText(re.value).then(()=>sn("Copied: paste it to the agent, or in the presets file"),()=>{document.execCommand?.("copy"),sn("Copied")})}})));s.querySelector(".cv-author")?.remove(),s.append(we),Ce(),R.focus()}let Ot=new Map,Wt=null,Lt="",ht=()=>y&&f?.of||N,cn=()=>{let v=y&&f?y.base:g;return(v?new URL(v,location.href).pathname+"#":"")+(y&&f?f.of||f.id||f.title:N)};function Ct(){if(!on||!d.model)return;on.textContent="",Yt.open(cn(),y&&f?.of?cn().replace(/#.*$/,"#")+f.id:N);let v=getComputedStyle(s).backgroundColor;(Wt!==d.model||Lt!==v)&&(Wt=d.model,Lt=v,Ot=new Map);let R=we=>()=>{C(),Me?.close(!1),le?.close(!1),d.under&&d.setUnder(!1),we(),On()},D=(we,Ze,vt,Ut)=>ie("div",{class:"cv-sv"},ie("button",{type:"button",class:"cv-svb","aria-label":we,onclick:R(vt)},Ze?ie("img",{src:Ze,alt:""}):ie("em",{text:"3-D"}),ie("span",{text:we})),Ut&&St("\u2715","Remove this view",{label:"Remove "+we,class:"cv-svx",onclick:Ut})),j=ie("div",{class:"cv-svgrid"});for(let we of Yt.suggested())!Ot.has(we.n)&&!d.under&&Sn(()=>d.plainly(()=>Ot.set(we.n,Yt.picture(we.go)))),j.append(D(we.n,Ot.get(we.n),we.go));for(let we of Yt.list)j.append(D(we.n,we.img,()=>Yt.apply(we.s),()=>{let Ze=Yt.remove(we);Ct(),E(),sn(`Removed \u201C${we.n}\u201D`,["Undo",()=>{Ze(),Ct(),E()}])}));let re=ie("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:Yt.nextName()}),ue=St("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{re.hidden?(re.hidden=!1,ue.textContent="Save",re.focus(),re.select(),E()):Ce()}}),Ce=()=>{let we=Yt.add(re.value.trim()||Yt.nextName());Ct(),E(),sn(we?`Saved \u201C${we.n}\u201D in this browser`:"This browser has no room or does not allow saving")};re.onkeydown=we=>{we.stopPropagation(),we.key==="Enter"?Ce():we.key==="Escape"&&(Ct(),E())},on.append(j,ie("div",{class:"cv-row cv-svrow"},re,ue))}function Sn(v){let R=zt.busy,D=bs;zt.busy=bs=!0;try{v()}finally{zt.busy=R,bs=D}}let Un=ie("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},ie("div",{class:"cv-khead"},ie("b",{text:"Mouse and keys"}),St("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>nn(!1)})),ie("div",{class:"cv-common"},Cn(Db)),ie("div",{class:"cv-allkeys"},ie("p",{text:Ub}),...Lb.map(([v,R])=>ie("section",{},ie("h3",{text:v}),Cn(R)))),ie("p",{class:"cv-kfoot"},"Same as Onshape, except ",ie("i",{class:"cv-own",text:"*"})," (this viewer only). ",ie("button",{type:"button",class:"cv-link",onclick:v=>{let R=Un.classList.toggle("cv-all");v.target.textContent=R?"Fewer keys":"All keys"}},"All keys")));function Cn(v){return ie("div",{class:"cv-kgrid"},...v.filter(([R])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(R)).flatMap(([R,D,j])=>[ie("kbd",{text:R}),ie("span",{},D,j?null:ie("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(Un);function nn(v=Un.hidden){Un.hidden=!v,_n(_.keys,v)}let Rt=ie("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),un=(v,R,D)=>ie("div",{class:"cv-seg",role:"radiogroup","aria-label":v},...R.map(([j,re])=>St(re,`${v}: ${re}`,{"data-v":j,"aria-pressed":j===D?"true":"false",onclick:ue=>{for(let Ce of ue.target.parentNode.children)_n(Ce,Ce===ue.target)}}))),En=un("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),pn=un("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),mn=un("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),Zn=ie("input",{type:"checkbox",checked:!0}),Ti=St("Download PNG","Save the picture"),Ho=St("Copy","Copy the picture to the clipboard"),pi=ie("div",{class:"cv-note"}),jr=St("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>Ds()});Rt.append(ie("div",{class:"cv-khead"},ie("b",{text:"Snapshot"}),St("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Ai(!1)})),ie("div",{class:"cv-row"},ie("span",{text:"Style"}),En),ie("div",{class:"cv-row"},ie("span",{text:"Size"}),pn),ie("div",{class:"cv-row"},ie("span",{text:"Background"}),mn),ie("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},Zn,ie("span",{text:"Parallel projection, with a scale bar"})),ie("div",{class:"cv-row"},Ti,Ho,jr),pi),s.append(Rt);let Vo=v=>[...v.children].find(R=>R.getAttribute("aria-pressed")==="true")?.dataset.v;async function Go(){hn?.stop();let v=d.state.ortho;Zn.checked&&!v&&d.setOrtho(!0),pi.textContent="Rendering\u2026";try{let R=await Qa(d,{style:Vo(En),scale:+Vo(pn),background:Vo(mn)});return pi.textContent=`${R.width} \xD7 ${R.height} px`+(R.pxPerUnit?` \xB7 ${R.pxPerUnit.toFixed(2)} px per ${Ci()}`:""),R}finally{!v&&Zn.checked&&d.setOrtho(!1)}}let Bt=()=>`${(N||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;Ti.onclick=async()=>{let v=await Go(),R=ie("a",{href:URL.createObjectURL(v.blob),download:Bt()});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),5e3)},Ho.onclick=async()=>{try{let v=await Go();await navigator.clipboard.write([new ClipboardItem({"image/png":v.blob})]),pi.textContent+=" \xB7 copied"}catch(v){pi.textContent="Copy is not allowed here: use Download. ("+v.message+")"}};async function sl(){let v=await Go(),R=v.frame,D=(ue,Ce)=>ue[0]*Ce[0]+ue[1]*Ce[1]+ue[2]*Ce[2],j=(f?.versions||[]).find(ue=>ue.v===w?.v)?.name||"";return{req:{source:"cadview",name:[N||"model",w?.v?"v"+w.v:""].filter(Boolean).join(" "),view:"cadview",width_px:v.width,height_px:v.height,to_scale:!!v.pxPerUnit,px_per_mm:v.pxPerUnit||null,right:R.right,up:R.up,look:R.look,center_uv_mm:[D(R.centre,R.right),D(R.centre,R.up)],plane_point_mm:R.centre,units:Ci(),model:ht()||"",version:w?.v??null,version_name:j,hidden:d.items.filter(ue=>!d.shown(ue)).map(ue=>ue.p.n),section:d.state.axis&&d.state.axis!=="off"?d.state.axis:null},blob:v.blob}}let is=null;async function Ds(v,R){if(hn?.stop(),is||!e.sketchpad)return;let D=null;if(!v){if(!d.model)return;sn("Taking the picture for the sketch\u2026");try{D=await sl()}catch(j){sn("Could not take the picture: "+j.message);return}Ai(!1)}n.classList.add("cv-sketching"),C?.(),$(),is=um(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:D,set:v,view:R,model:ht(),say:sn,tips:Vt,onClose:()=>{is=null,ln.sketch=null,n.classList.remove("cv-sketching")}}),ln.sketch=is}function Ai(v=Rt.hidden){v&&hn?.stop(),Rt.hidden=!v,_n(_.shot,v),pi.textContent=""}let Wo=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function rl(){let v=d.cam.q.clone().invert(),R=[[1,0,0],[0,1,0],[0,0,1]].map((D,j)=>({v:new d.THREE.Vector3(...D).applyQuaternion(v),k:j})).sort((D,j)=>D.v.z-j.v.z);l.innerHTML=R.map(({v:D,k:j})=>`<line x1="0" y1="0" x2="${(26*D.x).toFixed(1)}" y2="${(-26*D.y).toFixed(1)}" stroke="${Wo[j][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*D.x).toFixed(1)}" y="${(-34*D.y+3.5).toFixed(1)}" fill="${Wo[j][1]}">${Wo[j][0]}</text>`).join("")}let mi=v=>(Math.abs(v)<5e-7?0:v).toFixed(Math.abs(v)>=1e3?1:2),Ci=()=>d.model?.units||"mm",ss=(v,R)=>R==="\xB0"?"\xB0":R==="\xB2"?" "+Ci()+"\xB2":R==="\xB3"?" "+Ci()+"\xB3":R===""?/^(x|y|z|Δ)/.test(v)?" "+Ci():"":" "+Ci(),Nn=null,ol=([v,R,D])=>ie("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(v)?" key":"")},ie("span",{text:v}),ie("b",{text:typeof R=="number"?mi(R)+ss(v,D):R+(D===""?" "+Ci():"")}));function Kt(){let v=[],R=d.selection;if(Nn=null,F){if(v.push(ie("div",{class:"cv-mh"},ie("b",{text:"Point to point"}),St("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Ns(!1)}))),U.length||v.push(ie("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((D,j)=>v.push(ie("p",{class:"cv-ent"},ie("b",{text:`P${j+1} `}),`${mi(D.p.x)}, ${mi(D.p.y)}, ${mi(D.p.z)}`,ie("span",{text:(D.onCut?" \xB7 on the cut":"")+(D.part?" \xB7 "+D.part:"")})))),U.length===2){let[D,j]=U.map(ue=>ue.p),re=j.clone().sub(D);Nn=[D,j];for(let ue of[["Distance",re.length()],["\u0394x",re.x,""],["\u0394y",re.y,""],["\u0394z",re.z,""]])v.push(ol(ue))}}else if(R.length){let D=R.map(re=>d.entity(re)),j=pu(D.filter(Boolean));if(Nn=j.line||null,v.push(ie("div",{class:"cv-mh"},ie("b",{text:R.length===1&&D[0]?ja(D[0])+(R[0].kind==="part"?": "+(d.items[R[0].k].label||""):""):`${R.length} selected`}),St("Copy","Copy these values",{class:"cv-copy",onclick:Fn}),St("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>d.clearSelection()}))),!(R.length===1&&R[0].kind==="part")){let re=ie("ul",{class:"cv-sel"});R.forEach((ue,Ce)=>{let we=d.items[ue.k],Ze=D[Ce];!Ze||!we||re.append(ie("li",{onpointerenter:()=>d.hover(ue),onpointerleave:()=>d.hover(null)},ie("span",{text:ja(Ze)}),ie("span",{class:"pn",text:we.label||we.p.n}),St("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>d.toggle(ue)})))}),v.push(re)}for(let re of j.rows)v.push(ol(re));j.rows.length||v.push(ie("p",{class:"cv-hint",text:"Nothing to measure between these."})),R.length===1&&R[0].kind!=="part"&&v.push(ie("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}u.textContent="",u.append(...v),u.hidden=!v.length||t==="none",Us()}function Fn(){let v=[...u.querySelectorAll(".cv-mr")].map(R=>R.children[0].textContent+"	"+R.children[1].textContent).join(`
`);navigator.clipboard?.writeText(v).catch(()=>{})}function Us(){let v=s.clientWidth,R=s.clientHeight,D="",j=F?U.map(re=>re.p):d.selection.filter(re=>re.kind==="point").map(re=>new d.THREE.Vector3(...re.p));if(Nn){let[re,ue]=Nn.map(Ce=>d.toScreen(Ce));D+=`<line x1="${re[0]}" y1="${re[1]}" x2="${ue[0]}" y2="${ue[1]}"/>`,c.textContent=mi(Nn[0].distanceTo(Nn[1]))+" "+Ci(),c.style.left=(re[0]+ue[0])/2+"px",c.style.top=(re[1]+ue[1])/2+"px"}c.hidden=!Nn;for(let re of j){let[ue,Ce]=d.toScreen(re);D+=`<circle cx="${ue}" cy="${Ce}" r="4.5"/>`}h.setAttribute("viewBox",`0 0 ${v||1} ${R||1}`),h.innerHTML=D}function Ns(v=!F){v&&hn?.stop(),F=v,_n(_.measure,F),s.classList.toggle("cv-measuring",F),U.length=0,F&&d.clearSelection(),Kt()}d.on("frame",()=>{rl(),(Nn||U.length||d.selection.some(v=>v.kind==="point"))&&Us()}),d.on("selection",()=>{Kt(),Bn(),as(),ci({event:"selection",selection:d.selection})}),d.on("tap",v=>{if(me(),en?.arming)return en.at(v.x,v.y);if(F){let D=d.pointAt(v.x,v.y,v.shift);if(!D)return;U.length>=2&&(U.length=0),U.push(D),Kt();return}if(t==="none")return;let R=d.pickAt(v.x,v.y);if(!le?.module?.tap?.(R,v)){if(!R){d.clearSelection();return}d.toggle(R),jo(d.items[R.k])}}),d.on("select",v=>{v&&(e.onSelect?.(v),ci({event:"select",part:v}))}),d.on("menu",v=>{if(me(),t==="none")return;let R=d.pickAt(v.x,v.y),D=R&&d.items[R.k],j=R&&d.entity(R),re=s.getBoundingClientRect(),ue=d.selection,Ce=new Set(ue.map(Ze=>Ze.k));D&&Ce.add(D.k);let we=[];if(D){let Ze=Ce.size>1?`${Ce.size} parts`:D.label||D.p.n;we.push(pe(`${d.under?"Show":"Hide"} ${Ze}${d.under?" again":""}`,"Y",()=>{for(let vt of Ce)d.items[vt].on=d.under;On(),me()})),we.push(pe(`Isolate ${Ze}`,"Shift+I",()=>{me(),d.setSeeThrough(d.items.filter(vt=>d.shown(vt)&&!Ce.has(vt.k)).map(vt=>vt.k),!0)})),we.push(pe(`Make ${Ze} see-through`,"Shift+T",()=>{me(),d.setSeeThrough([...Ce],!0)})),d.under||we.push(pe(`Show only ${Ze}`,"",()=>{for(let vt of d.items)vt.on=Ce.has(vt.k);On(),me(),d.fit()})),en&&we.push(pe("Write a note here","",()=>{me(),en.at(v.x,v.y)})),we.push(pe("Select the whole part","",()=>{d.setSelection([{k:D.k,kind:"part"}]),me()})),j&&j.kind==="face"&&j.type==="p"&&we.push(pe("Section through this face","",()=>{me(),Xo(j)})),j&&(j.n||j.d)&&we.push(pe("Look at this face","N",()=>{me(),Jr(j)}))}d.items.some(Ze=>Ze.see)&&we.push(pe("Leave isolate / see-through","Esc",()=>{d.clearSeeThrough(),me()})),we.push(pe("Show all parts","Shift+Y",()=>{_s(),me()})),ue.length&&we.push(pe("Clear the selection","Space",()=>{d.clearSelection(),me()})),d.state.axis!=="off"&&we.push(pe("No section","Alt+0",()=>{pt("off"),me()})),Ne=ie("div",{class:"cv-pop cv-ctx",role:"menu"},...we),Ne.style.maxHeight=re.height-10+"px",s.append(Ne),Ne.style.left=Math.max(4,Math.min(v.x-re.left,re.width-Ne.offsetWidth-6))+"px",Ne.style.top=Math.max(4,Math.min(v.y-re.top,re.height-Ne.offsetHeight-6))+"px"});function Jr(v,R=!1){let D=v.n||v.d||v.a&&v.b&&v.b.clone().sub(v.a).normalize();if(!D)return!1;let j=R?-1:1;return d.view([j*D.x,j*D.y,j*D.z],!0),!0}function al(){let v=d.selection[d.selection.length-1]||d.hovered,R=v&&d.entity(v),D=v&&JSON.stringify(v),j=JSON.stringify(d.getState().q),re=!!Et&&Et.key===D&&Et.q===j&&!Et.flip;if(!R||!Jr(R,re))return Et=null,sn("Select or point at a flat face, a cylinder or a straight edge, then press N");Et={key:D,q:JSON.stringify(d.getState().q),flip:re}}function Xo(v){d.section({normal:v.n.toArray(),at:v.n.dot(v.o),flip:!0})}function li(){let v=d.selection.map(R=>d.entity(R)).find(R=>R&&R.kind==="face"&&R.type==="p");v?Xo(v):sn("Select a flat face first")}let rs=0;function sn(v,R){m.textContent=v,R&&m.append(St(R[0],null,{onclick:()=>{m.hidden=!0,R[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(rs),rs=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},R?6e3:2600)}let Ri=[],os=null;function Vi(v){return _t!=="kin"||!d.bodies.length?(v.p.g||"").split("/").filter(Boolean):[(d.items[v.k].listedWith||d.bodies[0]).n]}function ar(){if(!Oe)return;Oe.textContent="";let v=ie("div",{class:"cv-mh"},ie("b",{text:"Pose"}),St("Home","Every joint back to the pose in the file",{onclick:()=>{d.resetPose(),ar()}}));Oe.append(v);for(let R of d.joints){let D=R.type==="slide"?Ci():"\xB0",j=R.type==="slide"?.5:1,re=ie("input",{type:"number",step:j,value:+R.q.toFixed(1),"aria-label":R.n+" "+D,class:"cv-num"}),ue=ie("input",{type:"range",min:R.lo,max:R.hi,step:j,value:R.q,"aria-label":R.n});ue.oninput=()=>{d.setJoint(R.body,+ue.value),re.value=+(+ue.value).toFixed(1)},re.onchange=()=>{d.setJoint(R.body,+re.value),ue.value=re.value},Oe.append(ie("label",{class:"cv-sl cv-joint","data-tip":`${R.body}: ${R.lo} to ${R.hi}${D}`},ie("span",{text:R.n}),ue,re,ie("span",{class:"cv-u",text:D})))}}function ll(v){_t=v,_n(_.treeType,v==="type"),_n(_.treeKin,v==="kin"),d.model&&lr(d.model)}function lr(v){if(_.modeBox){let ue=!!d.bodies.length;_.modeBox.hidden=!ue,_.treeTitle.hidden=ue,!ue&&_t==="kin"&&(_t="type",_n(_.treeType,!0),_n(_.treeKin,!1))}_.pose&&(_.pose.hidden=!d.joints.length);for(let ue of d.items)ue.row=null,ue.visBtn=null;let R={},D={};for(let ue of d.items)R[ue.p.g+"/"+ue.p.n]=(R[ue.p.g+"/"+ue.p.n]||0)+1;for(let ue of d.items){let Ce=ue.p.g+"/"+ue.p.n;D[Ce]=(D[Ce]||0)+1,ue.label=R[Ce]>1?`${ue.p.n} <${D[Ce]}>`:ue.p.n}if(!ye)return;if(os={name:v.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Ri=[os],_t==="kin")for(let ue of d.bodies){if(!d.items.some(we=>(we.listedWith||d.bodies[0])===ue))continue;let Ce={name:ue.n,kids:new Map,leaves:[],open:!1,up:os,depth:1};os.kids.set(ue.n,Ce),Ri.push(Ce)}for(let ue of d.items){let Ce=os;for(let we of Vi(ue)){if(!Ce.kids.has(we)){let Ze={name:we,kids:new Map,leaves:[],open:!1,up:Ce,depth:Ce.depth+1};Ce.kids.set(we,Ze),Ri.push(Ze)}Ce=Ce.kids.get(we)}Ce.leaves.push(ue),ue.node=Ce}let j=ue=>ue.all=ue.leaves.concat(...[...ue.kids.values()].map(j));if(j(os),d.items.length<=60)for(let ue of Ri)ue.open=!0;ye.textContent="";let re=ie("ul",{role:"group"});ye.append(re),qo(os,re),ce.hidden=d.items.length<15,ce.value="",ge&&(ge.hidden=!0),ye.hidden=!1,_.expand.hidden=Ri.length<2,_.expand.textContent=Ri.slice(1).every(ue=>ue.open)?"Collapse":"Expand",Bn()}function qo(v,R){let D=St(v.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+v.name,"aria-expanded":String(v.open)}),j=St("","Show or hide "+v.name,{class:"vis"}),re=ie("span",{class:"nm grp",text:v.name,"data-tip":"Click: select all of it. Double-click: open or close"}),ue=St("only","Show only "+v.name,{class:"only"}),Ce=ie("div",{class:"row",role:"treeitem"},D,j,re,ie("span",{class:"ct",text:v.all.length}),ue),we=ie("ul",{role:"group",hidden:!v.open});R.append(ie("li",{},Ce,we)),Object.assign(v,{row:Ce,vis:j,tw:D,ul:we,drawn:!1}),v.fill=()=>{if(!v.drawn){v.drawn=!0;for(let Ze of v.kids.values())qo(Ze,we);for(let Ze of v.leaves)zd(Ze,we);cr(),Bn()}},v.open&&v.fill(),D.onclick=()=>Fs(v,!v.open),j.onclick=()=>{let Ze=!v.all.every(d.shown);for(let vt of v.all)vt.on=Ze!==d.under;On()},re.onclick=()=>d.setSelection(v.all.filter(d.shown).map(Ze=>({k:Ze.k,kind:"part"}))),re.ondblclick=()=>Fs(v,!v.open),ue.onclick=()=>{for(let Ze of d.items)Ze.on=!1;for(let Ze of v.all)Ze.on=!0;On(),d.fit()}}function zd(v,R){let D=St("","Show or hide this part",{class:"vis"}),j=ie("span",{class:"sw"});j.style.background=v.p.c;let re=ie("span",{class:"nm",text:v.label}),ue=St("only","Show only this part",{class:"only"}),Ce=ie("div",{class:"row",role:"treeitem"},ie("span",{class:"tw leaf","aria-hidden":"true"}),D,j,re,ue);R.append(ie("li",{},Ce)),v.row=Ce,v.visBtn=D,D.onclick=()=>{v.on=!v.on,On()},re.onclick=we=>{let Ze={k:v.k,kind:"part"};we.shiftKey||we.metaKey||we.ctrlKey?d.toggle(Ze):d.setSelection([Ze])},ue.onclick=()=>{for(let we of d.items)we.on=!1;v.on=!0,On(),d.fit()},Ce.onpointerenter=()=>{d.shown(v)&&d.hover({k:v.k,kind:"part"})},Ce.onpointerleave=()=>d.hover(null),$o(D,d.shown(v))}let $o=(v,R,D)=>{v&&(v.innerHTML=R||D?bn.eye:bn.shut,v.classList.toggle("off",!R),v.classList.toggle("some",!!D&&!R),v.setAttribute("aria-pressed",String(!!R)))};function Fs(v,R){v.open=R,R&&v.fill(),v.ul.hidden=!R,v.tw.textContent=R?"\u25BE":"\u25B8",v.tw.setAttribute("aria-expanded",String(R))}function cr(){for(let v of d.items)$o(v.visBtn,d.shown(v));for(let v of Ri)if(v.vis){let R=v.all.filter(d.shown).length;$o(v.vis,R===v.all.length,R>0)}}function On(){d.refresh(),cr()}function Yo(){d.setUnder(!d.under)||sn("Nothing is hidden, so there is nothing upside down")}function dr(){if(!_.flip)return;let v=d.under?d.items.filter(R=>!R.on).length:0;_n(_.flip,d.under),n.classList.toggle("cv-isunder",d.under),_.under.hidden=!d.under,_.under.textContent=`Upside down: ${v} hidden ${v===1?"part":"parts"}. Y shows the selected one again.`}d.on("side",v=>{m.hidden=!0,dr(),cr(),v==="empty"&&sn("Nothing is hidden any more: back the right way up")});let zt={undo:[],redo:[],last:"",busy:!1},hr=()=>{let v="";for(let R of d.items)v+=R.on?R.see?"S":"1":R.see?"s":"0";return v};function Os(){if(zt.busy||!d.items.length)return;let v=hr();v!==zt.last&&(zt.last.length===v.length&&(zt.undo.push(zt.last),zt.undo.length>200&&zt.undo.shift(),zt.redo=[]),zt.last=v,Zo())}function ur(){zt.undo=[],zt.redo=[],zt.last=hr(),Zo()}function Zo(){_.undoVis&&(_.undoVis.disabled=!zt.undo.length,_.redoVis.disabled=!zt.redo.length)}function an(v){let R=v?zt.redo:zt.undo,D=v?zt.undo:zt.redo;if(!R.length)return sn(v?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");D.push(zt.last);let j=R.pop();zt.busy=!0,d.items.forEach((re,ue)=>{re.on=j[ue]==="1"||j[ue]==="S",re.see=j[ue]==="S"||j[ue]==="s"}),d.refresh(),cr(),zt.busy=!1,zt.last=j,Zo()}function Bn(){let v=new Set(d.selection.map(R=>R.k));for(let R of d.items)R.row?.classList.toggle("sel",v.has(R.k))}function jo(v){if(!v?.node||!ye)return;let R=[];for(let D=v.node;D;D=D.up)R.unshift(D);for(let D of R)D.open||Fs(D,!0);v.row?.scrollIntoView({block:"nearest"})}let _s=()=>{d.showAll(),On()},fr=()=>Ri.slice(1).filter(v=>!ce.value.trim()||v.match),pr=()=>fr().length>0&&fr().every(v=>v.open),mr=()=>{_.expand.textContent=pr()?"Collapse":"Expand"};function Jo(v){let R=v.trim().toLowerCase().split(/\s+/).filter(Boolean);v=R.join(" ");for(let j of Ri)j.match=!1;for(let j of d.items){let re=(j.label+" "+Vi(j).join(" ")).toLowerCase();if(j.hit=R.every(ue=>re.includes(ue)),j.hit&&v){let ue=[];for(let Ce=j.node;Ce;Ce=Ce.up)ue.unshift(Ce);for(let Ce of ue)Ce.match=!0,Ce.open||Fs(Ce,!0)}}for(let j of d.items)j.row&&(j.row.parentNode.hidden=!j.hit);for(let j of Ri)j.row&&j!==os&&(j.row.parentNode.hidden=!!v&&!j.match);let D=!!v&&!d.items.some(j=>j.hit);ge.hidden=!D,ye.hidden=D,ge.textContent=`No part matches \u201C${v}\u201D`,mr()}function as(){let v=d.state;_n(_.sec,v.axis!=="off");let R=(D,j)=>D&&D.setAttribute("aria-checked",String(!!j));if(R(Re,v.ortho),R(Ge,v.edges),R(qe,v.tangent),qe&&(qe.disabled=!v.edges),R(Y,v.photo),R(ee,b),Gt&&(R(Gt,wn()),R(Mt,Fe)),be&&(be.value=v.explode,Ie.textContent=Math.round(v.explode*100)+"%"),Be)for(let D of Be.children){let j=D.dataset.ax,re=j===v.axis||j==="off"&&v.axis==="off";_n(D,re),j!=="off"&&(D.textContent=(re&&v.flip?"\u2212":"")+j.toUpperCase())}if(he)for(let D of he.children)D.classList.toggle("on",+D.dataset.i===v.preset);if(je){let D=v.axis!=="off",[j,re]=d.cutRange;je.disabled=lt.disabled=!D,D?(je.value=(v.at-j)/(re-j),document.activeElement!==lt&&(lt.value=+v.at.toFixed(3))):lt.value=""}Se&&(Se.disabled=!d.selection.some(D=>D.kind==="face"&&d.entity(D)?.type==="p")),Pe?.firstChild.classList.toggle("on",v.axis!=="off"),Xe?.firstChild.classList.toggle("on",v.photo||v.explode>0||b||!v.edges)}d.on("change",()=>{d.moving||(as(),dl(),Os(),dr())});let cl=0,bs=!1;function dl(){!e.hash||bs||(clearTimeout(cl),cl=setTimeout(()=>{let v=d.getState(),R=new URLSearchParams(location.hash.slice(1));R.set("view",btoa(JSON.stringify(v)).replace(/=+$/,""));for(let D of["preset","module","ms"])R.delete(D);if(Me?.active)R.delete("view"),R.set("preset",Me.active);else if(le?.current){R.set("module",le.current);let D=le.state();Object.keys(D).length&&R.set("ms",btoa(unescape(encodeURIComponent(JSON.stringify(D)))))}try{history.replaceState(history.state,"","#"+R.toString())}catch{}},400))}function ki(){try{let v=new URLSearchParams(location.hash.slice(1)).get("view");return v?JSON.parse(atob(v)):null}catch{return null}}let ls=()=>new URLSearchParams(location.hash.slice(1)).get("m"),Ko=v=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=v,r.firstChild.hidden=!0},hl=(v="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=v},gr=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof Gi<"u"&&(Gi.hidden=!0)},gn=(v,R)=>new URL(v,R||location.href).href,vr=v=>(v/1048576).toFixed(v<10485760?1:0)+" MB",Gi=ie("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},ie("i"));s.append(Gi);function Wi(v="Loading\u2026",R=null){if(!d.model)return hl(v);Gi.hidden=!1,Gi.dataset.tip=v,Gi.classList.toggle("cv-indet",R===null),Gi.firstChild.style.width=R===null?"":Math.max(3,R*100).toFixed(1)+"%"}let ul=(v,R)=>{(v>2e6||d.model)&&Wi(R?`Loading ${vr(v)} of ${vr(R)}\u2026`:`Loading ${vr(v)}\u2026`,R?v/R:null)},Hd=8e6;async function Qo(v){let R=T.get(v);R||(R={p:Fo(v,ul).then(re=>Sd(re,v))},R.p.catch(()=>T.delete(v))),T.delete(v),T.set(v,R);let D=(await R.p).model;R.m=D,R.tris=D._tris||0;let j=0;for(let[re,ue]of[...T.entries()].reverse())j+=ue.tris||0,j>Hd&&ue.m&&ue.m!==D&&ue.m!==w&&T.delete(re);return D}function Kr(v,R,D){w=v;let j=!d.model;d.load(v,{keepView:R}),N=e.title||(y&&f?f.title:"")||v.title||N,B&&(B.textContent=N),t!=="full"&&N&&s.setAttribute("aria-label",N+" (3-D view)"),lr(v),k(v),ur(),ei(),en?.forget(),hn?.load(v,y&&f?f.motions||y.motions:null);let re=v.results?.[0]?.look;if(j){let Ce=e.hash?ki():null;Ce?(bs=!0,d.setState(Ce),bs=!1,On()):e.view?x(e.view):re&&d.view(re)}let ue=v._tris||0;Z&&(Z.textContent=[v.v?"v"+v.v:"",v.time,v.note,v.parts.length+(v.parts.length===1?" body":" bodies"),ue>=1e5?(ue/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),B.dataset.tip=Z.textContent,Z.hidden=!0),ue>Fb&&t==="full"?(m.textContent="",m.append(ie("b",{text:"Large model"}),`: ${(ue/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${ue>1e7?" Highlighting under the pointer is off at this size.":""} `,St("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(rs),rs=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),b&&xt(),as(),Kt(),gr(),ci({event:"load",title:N,parts:v.parts.length,src:D}),dt(),n.dispatchEvent(new CustomEvent("cadview:load",{bubbles:!0,detail:{id:f?.id||"",title:N,entry:y?f:null}}))}function x(v){/^section-?[xyz]$/.test(v)?d.section({axis:v.slice(-1)}):/^preset-?\d+$/.test(v)?d.preset(+v.replace(/\D/g,"")-1):d.view(v)}function k(v){he&&(he.textContent="",v.views?.length&&he.append(ie("i",{text:"From the file"})),(v.views||[]).forEach((R,D)=>he.append(pe(R.n||"Section "+(D+1),D<9?String(D+1):"",()=>{C(),d.preset(D)},{"data-i":D}))))}async function A(v){if(typeof v!="string"||!(e.maxMB>0))return;let R=0;try{R=+(await fetch(v,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!R||R<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(D=>r.lastChild.append(St(`Load the 3-D model (${vr(R)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:D}))),r.classList.remove("cv-gate"))}async function V(v,R=!1){let D=++L;try{if(await A(v),D!==L)return;Wi();let j=typeof v=="string"?v:v&&v.name||"",re=await Sd(await Fo(v,ul),j);if(D!==L)return;re.kind==="index"?(y={...re.index,base:typeof v=="string"?gn(v):location.href},Te(),await He(ls()||e.model||y.models[0].id)):(y=null,f=null,g=typeof v=="string"?gn(v):"",W&&(W.hidden=!0,B.hidden=!1),X&&(X.hidden=!0,ne.hidden=!0),Kr(re.model,R,j))}catch(j){D===L&&xe("This model could not be loaded: "+j.message),console.error(j)}}function xe(v){d.model?(Gi.hidden=!0,sn(v)):Ko(v)}function Te(){if(W){W.textContent="",W.hidden=y.models.length<2;for(let v of y.models)W.append(St(v.title||v.id,"Open "+(v.title||v.id),{"data-id":v.id,"aria-pressed":"false",onclick:()=>He(v.id)}))}}async function He(v,R){let D=y.models.find(we=>we.id===v)||y.models[0],j=!!f&&f.id===D.id,re=D.versions||[{v:1,file:D.file}],ue=re.find(we=>we.v===R)||re[re.length-1],Ce=++L;Wi(`Loading v${ue.v}${ue.name?" \xB7 "+ue.name:""}\u2026`);try{let we=await Qo(gn(ue.file,y.base));if(Ce!==L)return;let Ze=j?d.selection.map(Ut=>({...Ut,n:d.items[Ut.k]?.p.n})):[];f=D,we.v=we.v??ue.v,we.note=we.note||ue.note||"",we.time=we.time||ue.time||"";let vt=d.model&&!j?d.cam.R:0;if(Kr(we,!!w||!!e.hash&&!!ki()),vt&&(d.cam.R>2*vt||d.cam.R<vt/2)&&(d.section(null),d.view(we.results?.[0]?.look||"iso")),Ze.length&&d.setSelection(Ze.filter(Ut=>d.items[Ut.k]?.p.n===Ut.n).map(({n:Ut,...Qr})=>Qr)),G&&Ve(re,ue.v),W)for(let Ut of W.children)_n(Ut,Ut.dataset.id===D.id);if(W&&B){B.hidden=!W.hidden&&N===(D.title||D.id);for(let Ut of W.children)Ut.dataset.tip=Ut.dataset.id===D.id?B.dataset.tip:"Open "+Ut.textContent}if(e.hash&&y.models.length>1&&ls()!==D.id){let Ut=new URLSearchParams(location.hash.slice(1));Ut.set("m",D.id),Ut.delete("view"),location.hash=Ut.toString()}}catch(we){Ce===L&&xe("This model could not be loaded: "+we.message)}}function Ve(v,R){let D=v.find(re=>re.v===R),j=v.length>1&&R===v[v.length-1].v;G.textContent=`v${R}${D?.name?" \xB7 "+D.name:""}${j?" (newest)":""} \u25BE`,G.dataset.tip=(D?.note?D.note+" \xB7 ":"")+(D?.time?D.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",X.hidden=v.length<2,ne.hidden=v.length<2,ee&&(ee.hidden=v.length<2),Ue.hidden||Ae()}let Ue=ie("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function Ae(){if(f?.versions){if(f.id==="live"&&Qe)try{let v=await fetch(gn("versions",gn(Qe)),{cache:"no-store"});v.ok&&(f.versions=await v.json())}catch{}Ue.textContent="";for(let v of[...f.versions].reverse()){let R=ie("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(v.v===w?.v),"data-tip":[v.note,v.time].filter(Boolean).join(" \xB7 "),onclick:()=>{$e(!1),v.v!==w?.v&&He(f.id,v.v)}},v.thumb?ie("img",{src:gn(v.thumb,y.base),alt:"",loading:"lazy",decoding:"async"}):ie("i",{class:"cv-vnone",text:"v"+v.v}),ie("b",{text:`v${v.v}`}),ie("span",{text:v.name||""}));Ue.append(R)}}}function $e(v=Ue.hidden){Ue.hidden=!v,G?.setAttribute("aria-expanded",String(v)),_n(G,v),v&&Ae().then(()=>Ue.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let nt=v=>{if(!f?.versions)return;let R=f.versions,D=R.findIndex(j=>j.v===w.v)+v;D>=0&&D<R.length&&He(f.id,R[D].v)};async function xt(){if(!b){d.compare(null);return}let v=S;if(f?.versions){let D=f.versions,j=D.findIndex(re=>re.v===w.v);v=j>0?await Qo(gn(D[j-1].file,y.base)):null}let R=d.compare(v);Z&&R&&(Z.innerHTML=Pb(Z.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${R.added} new or changed (green)</span>, <span class="del">${R.removed} as they were (red)</span>`),Z&&(Z.hidden=!R)}let it=()=>{!ne||ne.hidden||(b=!b,_n(ne,b),xt(),as())},Qe=null;function Je(v){Qe=v;let R=new EventSource(v),D=0;return R.addEventListener("model",async j=>{let re=JSON.parse(j.data);D++;let ue=null;try{let Ze=await fetch(gn("versions",gn(v)),{cache:"no-store"});Ze.ok&&(ue=await Ze.json())}catch{}if(Array.isArray(ue)&&ue.length&&t==="full")return T.delete(gn(re.file,gn(v))),y={models:[{id:"live",title:e.title||"",versions:ue}],base:gn(v)},p.hidden=!0,He("live",re.v);let Ce=await Qo(gn(re.file));S=w,Ce.v=re.v,Ce.time=re.time,Ce.note=re.note||Ce.note;let we=d.selection.map(Ze=>({...Ze,n:d.items[Ze.k]?.p.n}));Kr(Ce,!!d.model),d.setSelection(we.filter(Ze=>d.items[Ze.k]?.p.n===Ze.n).map(({n:Ze,...vt})=>vt)),ne&&D>1&&(ne.hidden=!1,ee&&(ee.hidden=!1)),p.hidden=!0}),R.addEventListener("log",j=>{let re=JSON.parse(j.data);re.level==="error"&&(p.textContent=re.text,p.hidden=!1,gr())}),R.onerror=()=>{Z&&!Z.textContent.includes("(server stopped?)")&&(Z.textContent+=" (server stopped?)",Z.hidden=!1)},R}if(t==="full"){ne.onclick=it,s.append(Ue),Ue.addEventListener("wheel",D=>{Math.abs(D.deltaY)>Math.abs(D.deltaX)&&Ue.scrollWidth>Ue.clientWidth&&(Ue.scrollLeft+=D.deltaY,D.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",D=>{!Ue.hidden&&!Ue.contains(D.target)&&!G.contains(D.target)&&$e(!1)},!0),_.showAll.onclick=_s,_.expand.onclick=()=>{let D=!pr();for(let j of fr())Fs(j,D);mr()},ce.oninput=()=>Jo(ce.value);let v=(D,j)=>{if(de.classList.toggle("closed",!D),_n(_.parts,D),_.parts.setAttribute("aria-expanded",String(D)),j)try{localStorage.setItem("cadview.parts",D?"1":"0")}catch{}};_.parts.onclick=()=>v(de.classList.contains("closed"),!0);let R=!1;try{R=localStorage.getItem("cadview.parts")==="1"}catch{}v(R&&n.clientWidth>760)}function pt(v){if(v==="off")return d.section(null);v===d.state.axis?(d.flipCut(),d.faceCut()):d.section({axis:v})}let Et=null;function Rn(v){if(t==="none"||is||/^(INPUT|TEXTAREA|SELECT)$/.test(v.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||v.key===" "&&v.target.tagName==="BUTTON")return;let R=v.key.length===1?v.key.toLowerCase():v.key,D=v.shiftKey,j=v.code,re=v.ctrlKey||v.metaKey,ue={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v.key],Ce;if(re){if(R==="z"||R==="y")return v.preventDefault(),an(R==="y"||D);if(!ue)return;if(D){let we=s.clientHeight*.1;Ce=()=>d.pan(-ue[0]*we,-ue[1]*we)}else{let we=5*Math.PI/180;Ce=()=>d.turn(ue[0]*we,ue[1]*we)}}else if(v.altKey)Ce={KeyX:()=>pt("x"),KeyY:()=>pt("y"),KeyZ:()=>pt("z"),KeyG:()=>d.ghostStep(),Digit0:()=>pt("off")}[j];else if(D&&Xm[j])Ce=()=>{d.section(null),d.view(Xm[j])};else if(ue){let we=(D?90:15)*Math.PI/180;Ce=()=>d.turn(ue[0]*we,ue[1]*we)}else D?Ce={" ":()=>hn?.toggle(),z:()=>d.zoom(.8),n:()=>d.snap(),y:_s,t:Qt,i:kn,s:()=>Ds(),x:()=>jn(Pe),v:()=>jn(ft),"?":()=>nn(),"{":()=>nt(-1),"}":()=>nt(1)}[R]:/^[1-9]$/.test(R)&&d.model?.views?.[+R-1]?Ce=()=>d.preset(+R-1):Ce={f:()=>d.fit(),n:al,z:()=>d.zoom(1.25),w:()=>{d.zoomBox(!0),sn("Drag a box to zoom to (Esc to cancel)")},y:Ht,s:()=>Bs(),"[":()=>t==="full"&&Ns()," ":()=>{d.clearSelection(),F&&(U.length=0,Kt())},o:()=>d.setOrtho(!d.state.ortho),e:()=>d.setEdges(!d.state.edges),g:()=>d.setPhoto(!d.state.photo),c:()=>it(),r:()=>Ai(),Enter:()=>{Rt.hidden||Ds()},PageUp:()=>nt(-1),PageDown:()=>nt(1),Escape:()=>{Ue.hidden?d.zoomBoxArmed?d.zoomBox(!1):Ne?me():te?C():en?.busy?en.cancel():Un.hidden?Rt.hidden?F&&U.length?(U.length=0,Kt()):F?Ns(!1):d.items.some(we=>we.see)?d.clearSeeThrough():d.selection.length?d.clearSelection():(Me?.active||le?.current)&&Q():Ai(!1):nn(!1):$e(!1)},",":()=>d.roll(15*Math.PI/180),".":()=>d.roll(-15*Math.PI/180),"+":()=>d.zoom(.85),"=":()=>d.zoom(.85),"-":()=>d.zoom(1/.85),"?":()=>nn()}[R];Ce&&(v.preventDefault(),Ce())}let yt=()=>new Set(d.selection.map(v=>v.k));function Ht(){let v=yt();if(!v.size)return sn("Select a part, face or edge first, then press Y");for(let R of v)d.items[R].on=d.under;On()}function Qt(){let v=yt();if(!v.size)return sn("Select a part, face or edge first, then press Shift+T");let R=![...v].every(D=>d.items[D].see);d.setSeeThrough([...v],R),d.clearSelection()}function kn(){if(d.items.some(R=>R.see))return d.clearSeeThrough();let v=yt();if(!v.size)return sn("Select a part, face or edge first, then press Shift+I");d.setSeeThrough(d.items.filter(R=>d.shown(R)&&!v.has(R.k)).map(R=>R.k),!0)}function jn(v){if(!v)return;let R=v.firstChild;R.getAttribute("aria-pressed")!=="true"&&R.click()}let gi=null;s.addEventListener("pointermove",v=>{gi={x:v.clientX,y:v.clientY}});function Bs(){let v=s.getBoundingClientRect();d.emit("menu",gi||{x:v.left+v.width/2,y:v.top+v.height/2})}window.addEventListener("keydown",Rn);let Ii=()=>d.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ii),new MutationObserver(Ii).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",v=>{v.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",v=>{v.preventDefault(),s.classList.remove("cv-drop");let R=v.dataTransfer.files[0];R&&V(R)});function ci(v){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(v))},"*")}catch{}}let cs=()=>pu(d.selection.map(v=>d.entity(v)).filter(Boolean));window.addEventListener("message",async v=>{if(v.source!==window.parent||!v.data||!v.data.cadview)return;let R=v.data.cadview,D=re=>v.source.postMessage({cadview:{id:R.id,result:re}},v.origin==="null"?"*":v.origin),j={view:re=>x(re),section:re=>d.section(re),explode:re=>d.setExplode(re),edges:re=>d.setEdges(re),tangent:re=>d.setTangent(re),photo:re=>d.setPhoto(re),ortho:re=>d.setOrtho(re),only:re=>{d.only(re),On()},showAll:_s,select:re=>d.select(re),getState:()=>d.getState(),setState:re=>d.setState(re),preset:re=>re?Me.open(re):Me.close(),presets:()=>Me.list,module:re=>re?le?.open(re.id||re,re.state):Q(),modules:()=>le?.available().map(re=>re.id)||[],selection:()=>d.selection,measure:()=>cs().rows,snapshot:async re=>{hn?.stop();let ue=await Qa(d,re||{});return{width:ue.width,height:ue.height,pxPerUnit:ue.pxPerUnit,png:await ue.blob.arrayBuffer(),ids:ue.ids&&ue.ids.buffer}}};if(j[R.do])try{D(await j[R.do](R.arg))}catch(re){D({error:re.message})}}),d.theme();let ln={viewer:d,modules:le,presets:Me,motion:hn,cube:De,undoVis:an,open:V,live:Je,snapshot:v=>Qa(d,v),show:He,toggleShot:Ai,applyView:x,measure:cs,sketchMode:Ds,sketch:null};if(e.src?V(e.src).then(()=>{e.live&&Je(e.live)}):e.live?Je(e.live):e.sketch||Ko(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[v,R]=e.sketch.split("/");v&&R&&Ds(v,R)}return ln}var Ym=(n,e)=>(Fu(),qm(n,e));function VS(n,e={}){return e.bare||console.warn('cadview: createViewer() is the engine alone: no parts list, sections, show/hide or measuring. For a page people use: <cad-view ui="full">, mountApp(), or `python -m cadview page`. Pass { bare: true } if the engine alone is what you want.'),Md(n,e)}function Fu(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=Ou,document.head.append(n)}var Zm="http://127.0.0.1:8779",Bd=n=>n!=null&&n!=="0"&&n!=="false";function jm(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:Bd(n("edges")),tangent:Bd(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:Bd(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?Zm:n("sketchpad")||void 0,preset:n("preset")||void 0,module:n("module")||void 0,presets:n("presets")||void 0,studies:n("studies")?Object.fromEntries(n("studies").split(",").map(e=>e.split(":",1).concat(e.slice(e.indexOf(":")+1)))):void 0,sketch:n("sketch")||void 0}}function Jm(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:Zm;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Fu(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=jm(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=Ym(this,{...Jm(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var $m=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;Fu();let e=new URLSearchParams(location.search),t=jm(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=Ym(n,{...Jm(t,!0),hash:!i||Bd(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$m):$m());export{Fo as bytesOf,VS as createViewer,Ym as mountApp,Sd as parse,Qa as snapshot};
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

var vm=Object.defineProperty;var xm=(n,e)=>{for(var t in e)vm(n,t,{get:e[t],enumerable:!0})};var pu=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
.cv-head { position: absolute; left: 10px; top: 10px; z-index: 3; max-width: calc(100% - var(--cv-strip, 0px) - 32px); display: grid; grid-template-columns: minmax(0, auto); gap: 5px; justify-items: start; pointer-events: none; }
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
.cv-captext .cv-capskip { display: block; margin-top: 3px; color: var(--cv-warn); white-space: normal; }
.cv .cv-cap .cv-ib { flex: none; background: none; box-shadow: none; } .cv .cv-cap .cv-ib:hover { background: var(--cv-soft); } .cv-cap .cv-x { align-self: start; }
.cv-hascap .cv-play, .cv-hascap .cv-scale, .cv-hascap .cv-underbar, .cv-hascap .cv-banner:not(.brief) { bottom: calc(12px + var(--cv-modh) + var(--cv-caph)); }
.cv-hasmod .cv-play, .cv-hasmod .cv-scale, .cv-hasmod .cv-underbar, .cv-hasmod .cv-banner { left: calc((100% - var(--cv-modw)) / 2); max-width: calc(100% - var(--cv-modw) - 40px); }
.cv-modsheet .cv-cube { display: none; } .cv-modsheet .cvm-panel { left: 8px; right: 8px; bottom: 8px; top: auto; width: auto; height: 40%; max-height: none; } .cv-modsheet .cvm-panel.cvm-folded { height: auto; } .cv-modsheet:not(.cv-hascap) .cv-play { bottom: calc(12px + var(--cv-modh)); } .cv-modsheet .cv-flip, .cv-modsheet .cv-measure, .cv-modsheet .cv-triad { bottom: calc(10px + var(--cv-modh)); }
@media (max-width: 760px) { .cv-cap { max-width: calc(100% - 16px); width: calc(100% - 16px); gap: 2px; padding: 8px 4px; } .cv-capsay { font-size: 14px; } .cv-hascap .cv-flip, .cv-hascap .cv-triad { bottom: calc(14px + var(--cv-modh) + var(--cv-caph)); } .cv-pop.cv-expop { width: min(372px, calc(100vw - 16px)); } }
.cv-author textarea { font: 11.5px/1.45 ui-monospace, Menlo, monospace; color: var(--cv-ink); background: var(--cv-bg); border: 1px solid var(--cv-line); border-radius: 7px; padding: 7px 9px; resize: vertical; } .cv-author { width: min(420px, calc(100% - 20px)); box-sizing: border-box; } .cv-author .cv-find { margin: 0; }
`;var Kd={};xm(Kd,{ACESFilmicToneMapping:()=>wo,AdditiveBlending:()=>Ra,AlwaysStencilFunc:()=>vr,BackSide:()=>xn,Box3:()=>fn,BufferAttribute:()=>Qt,BufferGeometry:()=>hn,CatmullRomCurve3:()=>xo,Color:()=>wt,ColorManagement:()=>Ft,ConeGeometry:()=>ba,CylinderGeometry:()=>yo,DataTexture:()=>fo,DecrementWrapStencilOp:()=>Oa,DirectionalLight:()=>js,DoubleSide:()=>Nn,EdgesGeometry:()=>yr,Float32BufferAttribute:()=>$t,FloatType:()=>_i,FrontSide:()=>xi,Group:()=>vn,HemisphereLight:()=>Mr,IncrementWrapStencilOp:()=>Fa,InstancedMesh:()=>ma,KeepStencilOp:()=>Ri,Line:()=>go,LineBasicMaterial:()=>mo,LineMaterial:()=>ir,LineSegments:()=>ga,LineSegments2:()=>ls,LineSegmentsGeometry:()=>$i,LinearSRGBColorSpace:()=>Ii,Matrix4:()=>Mt,Mesh:()=>Yt,MeshBasicMaterial:()=>Pi,MeshDepthMaterial:()=>_o,MeshNormalMaterial:()=>Sa,MeshPhysicalMaterial:()=>br,MeshStandardMaterial:()=>Ys,NoToneMapping:()=>yi,NormalBlending:()=>Es,NotEqualStencilFunc:()=>Eo,OrthographicCamera:()=>As,PCFSoftShadowMap:()=>bo,PMREMGenerator:()=>nr,PerspectiveCamera:()=>Dn,Plane:()=>hi,PlaneGeometry:()=>qi,Points:()=>va,PointsMaterial:()=>vo,Quaternion:()=>oi,Raycaster:()=>Sr,ReplaceStencilOp:()=>tr,SRGBColorSpace:()=>zn,Scene:()=>$s,ShaderMaterial:()=>ai,SphereGeometry:()=>_r,Triangle:()=>vi,TubeGeometry:()=>wa,Vector2:()=>ft,Vector3:()=>Y,WebGLRenderTarget:()=>ki,WebGLRenderer:()=>Ro});var dl="171";var Yu=0,ld=1,Zu=2;var hd=1,bo=2,ss=3,xi=0,xn=1,Nn=2,Cs=0,Es=1,Ra=2,dd=3,ud=4,Ju=5,qs=100,ju=101,Ku=102,Qu=103,ef=104,tf=200,nf=201,sf=202,rf=203,Lc=204,Dc=205,of=206,af=207,cf=208,lf=209,hf=210,df=211,uf=212,ff=213,pf=214,ul=0,fl=1,pl=2,mr=3,ml=4,gl=5,vl=6,xl=7,fd=0,mf=1,gf=2,yi=0,vf=1,xf=2,yf=3,wo=4,_f=5,bf=6,wf=7;var pd=300,Er=301,Tr=302,yl=303,_l=304,Ia=306,Uc=1e3,Xs=1001,Nc=1002,di=1003,Mf=1004;var ka=1005;var Vi=1006,bl=1007;var Qs=1008;var rs=1009,md=1010,gd=1011,Mo=1012,wl=1013,er=1014,_i=1015,So=1016,Ml=1017,Sl=1018,Ar=1020,vd=35902,xd=1021,yd=1022,Ui=1023,_d=1024,bd=1025,pr=1026,gr=1027,El=1028,Tl=1029,wd=1030,Al=1031;var Cl=1033,Pa=33776,La=33777,Da=33778,Ua=33779,Rl=35840,Il=35841,kl=35842,Pl=35843,Ll=36196,Dl=37492,Ul=37496,Nl=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,$l=37819,Yl=37820,Zl=37821,Na=36492,Jl=36494,jl=36495,Md=36283,Kl=36284,Ql=36285,eh=36286;var sa=2300,Fc=2301,Pc=2302,td=2400,nd=2401,id=2402;var Sf=3200,Ef=3201;var th=0,Tf=1,Rs="",zn="srgb",Ii="srgb-linear",ra="linear",Jt="srgb";var Ri=7680,tr=7681;var Fa=34055,Oa=34056;var Eo=517;var vr=519,Af=512,Cf=513,Rf=514,Sd=515,If=516,kf=517,Pf=518,Lf=519,Oc=35044;var Ed="300 es",is=2e3,oa=2001,Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,ao=Math.PI/180,lo=180/Math.PI;function Ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Td(n,e){return(n%e+e)%e}function _m(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function bm(n,e,t){return n!==e?(t-n)/(e-n):0}function ta(n,e,t){return(1-t)*n+t*e}function wm(n,e,t,i){return ta(n,e,1-Math.exp(-t*i))}function Mm(n,e=1){return e-Math.abs(Td(n,e*2)-e)}function Sm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Em(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Tm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Am(n,e){return n+Math.random()*(e-n)}function Cm(n){return n*(.5-Math.random())}function Rm(n){n!==void 0&&(mu=n);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Im(n){return n*ao}function km(n){return n*lo}function Pm(n){return(n&n-1)===0&&n!==0}function Lm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Um(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),d=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),p=o((e-i)/2),m=r((i-e)/2),l=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*p,a*d);break;case"YZY":n.set(c*p,a*u,c*h,a*d);break;case"ZXZ":n.set(c*h,c*p,a*u,a*d);break;case"XZX":n.set(a*u,c*l,c*m,a*d);break;case"YXY":n.set(c*m,a*u,c*l,a*d);break;case"ZYZ":n.set(c*l,c*m,a*u,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ad={DEG2RAD:ao,RAD2DEG:lo,generateUUID:Ms,clamp:It,euclideanModulo:Td,mapLinear:_m,inverseLerp:bm,lerp:ta,damp:wm,pingpong:Mm,smoothstep:Sm,smootherstep:Em,randInt:Tm,randFloat:Am,randFloatSpread:Cm,seededRandom:Rm,degToRad:Im,radToDeg:km,isPowerOfTwo:Pm,ceilPowerOfTwo:Lm,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:Um,normalize:Zt,denormalize:Hi},ft=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class n{constructor(e,t,i,s,r,o,a,c,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,d)}set(e,t,i,s,r,o,a,c,d){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],d=i[1],u=i[4],h=i[7],p=i[2],m=i[5],l=i[8],_=s[0],x=s[3],f=s[6],M=s[1],T=s[4],w=s[7],O=s[2],N=s[5],F=s[8];return r[0]=o*_+a*M+c*O,r[3]=o*x+a*T+c*N,r[6]=o*f+a*w+c*F,r[1]=d*_+u*M+h*O,r[4]=d*x+u*T+h*N,r[7]=d*f+u*w+h*F,r[2]=p*_+m*M+l*O,r[5]=p*x+m*T+l*N,r[8]=p*f+m*w+l*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],d=e[7],u=e[8];return t*o*u-t*a*d-i*r*u+i*a*c+s*r*d-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],d=e[7],u=e[8],h=u*o-a*d,p=a*c-u*r,m=d*r-o*c,l=t*h+i*p+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/l;return e[0]=h*_,e[1]=(s*d-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=p*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(i*c-d*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),d=Math.sin(r);return this.set(i*c,i*d,-i*(c*o+d*a)+o+e,-s*d,s*c,-s*(-d*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rh.makeScale(e,t)),this}rotate(e){return this.premultiply(Rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rh=new Tt;function Cd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Df(){let n=aa("canvas");return n.style.display="block",n}var gu={};function Cr(n){n in gu||(gu[n]=!0,console.warn(n))}function Uf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Nf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ff(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vu=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let n={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Jt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Jt&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?ra:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ii]:{primaries:e,whitePoint:i,transfer:ra,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:i,transfer:Jt,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var Ft=Nm();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yr,Bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yr===void 0&&(Yr=aa("canvas")),Yr.width=e.width,Yr.height=e.height;let i=Yr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Yr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ih(s[o].image)):r.push(Ih(s[o]))}else r=Ih(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Om=0,ui=class n extends Ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xs,s=Xs,r=Vi,o=Qs,a=Ui,c=rs,d=n.DEFAULT_ANISOTROPY,u=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Ms(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uc:e.x=e.x-Math.floor(e.x);break;case Xs:e.x=e.x<0?0:1;break;case Nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uc:e.y=e.y-Math.floor(e.y);break;case Xs:e.y=e.y<0?0:1;break;case Nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=pd;ui.DEFAULT_ANISOTROPY=1;var jt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,d=c[0],u=c[4],h=c[8],p=c[1],m=c[5],l=c[9],_=c[2],x=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(l-x)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(l+x)<.1&&Math.abs(d+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(d+1)/2,w=(m+1)/2,O=(f+1)/2,N=(u+p)/4,F=(h+_)/4,U=(l+x)/4;return T>w&&T>O?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=N/i,r=F/i):w>O?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=N/s,r=U/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=F/r,s=U/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-l)*(x-l)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(x-l)/M,this.y=(h-_)/M,this.z=(p-u)/M,this.w=Math.acos((d+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends Ts{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ui(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends zc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},la=class extends ui{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends ui{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],d=i[s+1],u=i[s+2],h=i[s+3],p=r[o+0],m=r[o+1],l=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=l,e[t+3]=_;return}if(h!==_||c!==p||d!==m||u!==l){let x=1-a,f=c*p+d*m+u*l+h*_,M=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let O=Math.sqrt(T),N=Math.atan2(O,f*M);x=Math.sin(x*N)/O,a=Math.sin(a*N)/O}let w=a*M;if(c=c*x+p*w,d=d*x+m*w,u=u*x+l*w,h=h*x+_*w,x===1-a){let O=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=O,d*=O,u*=O,h*=O}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],d=i[s+2],u=i[s+3],h=r[o],p=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+u*h+c*m-d*p,e[t+1]=c*l+u*p+d*h-a*m,e[t+2]=d*l+u*m+a*p-c*h,e[t+3]=u*l-a*h-c*p-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,d=a(i/2),u=a(s/2),h=a(r/2),p=c(i/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=p*u*h+d*m*l,this._y=d*m*h-p*u*l,this._z=d*u*l+p*m*h,this._w=d*u*h-p*m*l;break;case"YXZ":this._x=p*u*h+d*m*l,this._y=d*m*h-p*u*l,this._z=d*u*l-p*m*h,this._w=d*u*h+p*m*l;break;case"ZXY":this._x=p*u*h-d*m*l,this._y=d*m*h+p*u*l,this._z=d*u*l+p*m*h,this._w=d*u*h-p*m*l;break;case"ZYX":this._x=p*u*h-d*m*l,this._y=d*m*h+p*u*l,this._z=d*u*l-p*m*h,this._w=d*u*h+p*m*l;break;case"YZX":this._x=p*u*h+d*m*l,this._y=d*m*h+p*u*l,this._z=d*u*l-p*m*h,this._w=d*u*h-p*m*l;break;case"XZY":this._x=p*u*h-d*m*l,this._y=d*m*h-p*u*l,this._z=d*u*l+p*m*h,this._w=d*u*h+p*m*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],d=t[2],u=t[6],h=t[10],p=i+a+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-d)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+d)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,d=t._z,u=t._w;return this._x=i*u+o*a+s*d-r*c,this._y=s*u+o*c+r*a-i*d,this._z=r*u+o*d+i*c-s*a,this._w=o*u-i*a-s*c-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,a),h=Math.sin((1-t)*u)/d,p=Math.sin(t*u)/d;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,d=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*d+o*h-a*u,this.y=i+c*u+a*d-r*h,this.z=s+c*h+r*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kh.copy(this).projectOnVector(e),this.sub(kh)}reflect(e){return this.sub(kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new Y,yu=new oi,fn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),rc.subVectors(this.max,Yo),Zr.subVectors(e.a,Yo),Jr.subVectors(e.b,Yo),jr.subVectors(e.c,Yo),Bs.subVectors(Jr,Zr),zs.subVectors(jr,Jr),hr.subVectors(Zr,jr);let t=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-hr.z,hr.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,hr.z,0,-hr.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-hr.y,hr.x,0];return!Ph(t,Zr,Jr,jr,rc)||(t=[1,0,0,0,1,0,0,0,1],!Ph(t,Zr,Jr,jr,rc))?!1:(oc.crossVectors(Bs,zs),t=[oc.x,oc.y,oc.z],Ph(t,Zr,Jr,jr,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Oi=new Y,sc=new fn,Zr=new Y,Jr=new Y,jr=new Y,Bs=new Y,zs=new Y,hr=new Y,Yo=new Y,rc=new Y,oc=new Y,dr=new Y;function Ph(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){dr.fromArray(n,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),c=e.dot(dr),d=t.dot(dr),u=i.dot(dr);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>a)return!1}return!0}var Bm=new fn,Zo=new Y,Lh=new Y,fi=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);let t=Zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(Lh)),this.expandByPoint(Zo.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ys=new Y,Dh=new Y,ac=new Y,Hs=new Y,Uh=new Y,cc=new Y,Nh=new Y,xr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dh.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),Hs.copy(this.origin).sub(Dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ac),a=Hs.dot(this.direction),c=-Hs.dot(ac),d=Hs.lengthSq(),u=Math.abs(1-o*o),h,p,m,l;if(u>0)if(h=o*c-a,p=o*a-c,l=r*u,h>=0)if(p>=-l)if(p<=l){let _=1/u;h*=_,p*=_,m=h*(h+o*p+2*a)+p*(o*h+p+2*c)+d}else p=r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+d;else p=-r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+d;else p<=-l?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+d):p<=l?(h=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+d):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+d);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dh).addScaledVector(ac,p),m}intersectSphere(e,t){ys.subVectors(e.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return d>=0?(i=(e.min.x-p.x)*d,s=(e.max.x-p.x)*d):(i=(e.max.x-p.x)*d,s=(e.min.x-p.x)*d),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,i,s,r){Uh.subVectors(t,e),cc.subVectors(i,e),Nh.crossVectors(Uh,cc);let o=this.direction.dot(Nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hs.subVectors(this.origin,e);let c=a*this.direction.dot(cc.crossVectors(Hs,cc));if(c<0)return null;let d=a*this.direction.dot(Uh.cross(Hs));if(d<0||c+d>o)return null;let u=-a*Hs.dot(Nh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class n{constructor(e,t,i,s,r,o,a,c,d,u,h,p,m,l,_,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,d,u,h,p,m,l,_,x)}set(e,t,i,s,r,o,a,c,d,u,h,p,m,l,_,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=d,f[6]=u,f[10]=h,f[14]=p,f[3]=m,f[7]=l,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),d=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,m=o*h,l=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=m+l*d,t[5]=p-_*d,t[9]=-a*c,t[2]=_-p*d,t[6]=l+m*d,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,m=c*h,l=d*u,_=d*h;t[0]=p+_*a,t[4]=l*a-m,t[8]=o*d,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-l,t[6]=_+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,m=c*h,l=d*u,_=d*h;t[0]=p-_*a,t[4]=-o*h,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*d,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,m=o*h,l=a*u,_=a*h;t[0]=c*u,t[4]=l*d-m,t[8]=p*d+_,t[1]=c*h,t[5]=_*d+p,t[9]=m*d-l,t[2]=-d,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,m=o*d,l=a*c,_=a*d;t[0]=c*u,t[4]=_-p*h,t[8]=l*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-d*u,t[6]=m*h+l,t[10]=p-_*h}else if(e.order==="XZY"){let p=o*c,m=o*d,l=a*c,_=a*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=p*h+_,t[5]=o*u,t[9]=m*h-l,t[2]=l*h-m,t[6]=a*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Hm)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Vs.crossVectors(i,mi),Vs.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Vs.crossVectors(i,mi)),Vs.normalize(),lc.crossVectors(mi,Vs),s[0]=Vs.x,s[4]=lc.x,s[8]=mi.x,s[1]=Vs.y,s[5]=lc.y,s[9]=mi.y,s[2]=Vs.z,s[6]=lc.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],d=i[12],u=i[1],h=i[5],p=i[9],m=i[13],l=i[2],_=i[6],x=i[10],f=i[14],M=i[3],T=i[7],w=i[11],O=i[15],N=s[0],F=s[4],U=s[8],E=s[12],y=s[1],B=s[5],W=s[9],X=s[13],Z=s[2],re=s[6],$=s[10],he=s[14],ne=s[3],Ce=s[7],Ae=s[11],ze=s[15];return r[0]=o*N+a*y+c*Z+d*ne,r[4]=o*F+a*B+c*re+d*Ce,r[8]=o*U+a*W+c*$+d*Ae,r[12]=o*E+a*X+c*he+d*ze,r[1]=u*N+h*y+p*Z+m*ne,r[5]=u*F+h*B+p*re+m*Ce,r[9]=u*U+h*W+p*$+m*Ae,r[13]=u*E+h*X+p*he+m*ze,r[2]=l*N+_*y+x*Z+f*ne,r[6]=l*F+_*B+x*re+f*Ce,r[10]=l*U+_*W+x*$+f*Ae,r[14]=l*E+_*X+x*he+f*ze,r[3]=M*N+T*y+w*Z+O*ne,r[7]=M*F+T*B+w*re+O*Ce,r[11]=M*U+T*W+w*$+O*Ae,r[15]=M*E+T*X+w*he+O*ze,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],d=e[13],u=e[2],h=e[6],p=e[10],m=e[14],l=e[3],_=e[7],x=e[11],f=e[15];return l*(+r*c*h-s*d*h-r*a*p+i*d*p+s*a*m-i*c*m)+_*(+t*c*m-t*d*p+r*o*p-s*o*m+s*d*u-r*c*u)+x*(+t*d*h-t*a*m-r*o*h+i*o*m+r*a*u-i*d*u)+f*(-s*a*u-t*c*h+t*a*p+s*o*h-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],d=e[7],u=e[8],h=e[9],p=e[10],m=e[11],l=e[12],_=e[13],x=e[14],f=e[15],M=h*x*d-_*p*d+_*c*m-a*x*m-h*c*f+a*p*f,T=l*p*d-u*x*d-l*c*m+o*x*m+u*c*f-o*p*f,w=u*_*d-l*h*d+l*a*m-o*_*m-u*a*f+o*h*f,O=l*h*c-u*_*c-l*a*p+o*_*p+u*a*x-o*h*x,N=t*M+i*T+s*w+r*O;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return e[0]=M*F,e[1]=(_*p*r-h*x*r-_*s*m+i*x*m+h*s*f-i*p*f)*F,e[2]=(a*x*r-_*c*r+_*s*d-i*x*d-a*s*f+i*c*f)*F,e[3]=(h*c*r-a*p*r-h*s*d+i*p*d+a*s*m-i*c*m)*F,e[4]=T*F,e[5]=(u*x*r-l*p*r+l*s*m-t*x*m-u*s*f+t*p*f)*F,e[6]=(l*c*r-o*x*r-l*s*d+t*x*d+o*s*f-t*c*f)*F,e[7]=(o*p*r-u*c*r+u*s*d-t*p*d-o*s*m+t*c*m)*F,e[8]=w*F,e[9]=(l*h*r-u*_*r-l*i*m+t*_*m+u*i*f-t*h*f)*F,e[10]=(o*_*r-l*a*r+l*i*d-t*_*d-o*i*f+t*a*f)*F,e[11]=(u*a*r-o*h*r-u*i*d+t*h*d+o*i*m-t*a*m)*F,e[12]=O*F,e[13]=(u*_*s-l*h*s+l*i*p-t*_*p-u*i*x+t*h*x)*F,e[14]=(l*a*s-o*_*s-l*i*c+t*_*c+o*i*x-t*a*x)*F,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*p+t*a*p)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,d=r*o,u=r*a;return this.set(d*o+i,d*a-s*c,d*c+s*a,0,d*a+s*c,u*a+i,u*c-s*o,0,d*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,d=r+r,u=o+o,h=a+a,p=r*d,m=r*u,l=r*h,_=o*u,x=o*h,f=a*h,M=c*d,T=c*u,w=c*h,O=i.x,N=i.y,F=i.z;return s[0]=(1-(_+f))*O,s[1]=(m+w)*O,s[2]=(l-T)*O,s[3]=0,s[4]=(m-w)*N,s[5]=(1-(p+f))*N,s[6]=(x+M)*N,s[7]=0,s[8]=(l+T)*F,s[9]=(x-M)*F,s[10]=(1-(p+_))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bi.copy(this);let d=1/r,u=1/o,h=1/a;return Bi.elements[0]*=d,Bi.elements[1]*=d,Bi.elements[2]*=d,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=h,Bi.elements[9]*=h,Bi.elements[10]*=h,t.setFromRotationMatrix(Bi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=is){let c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),m,l;if(a===is)m=-(o+r)/(o-r),l=-2*o*r/(o-r);else if(a===oa)m=-o/(o-r),l=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=is){let c=this.elements,d=1/(t-e),u=1/(i-s),h=1/(o-r),p=(t+e)*d,m=(i+s)*u,l,_;if(a===is)l=(o+r)*h,_=-2*h;else if(a===oa)l=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Kr=new Y,Bi=new Mt,zm=new Y(0,0,0),Hm=new Y(1,1,1),Vs=new Y,lc=new Y,mi=new Y,_u=new Mt,bu=new oi,Gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],d=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,wu=new Y,Qr=new oi,_s=new Mt,hc=new Y,Jo=new Y,Gm=new Y,Wm=new oi,Mu=new Y(1,0,0),Su=new Y(0,1,0),Eu=new Y(0,0,1),Tu={type:"added"},Xm={type:"removed"},eo={type:"childadded",child:null},Fh={type:"childremoved",child:null},Un=class n extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new Gi,i=new oi,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Tt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hc.copy(e):hc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Jo,hc,this.up):_s.lookAt(hc,Jo,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(_s),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xm),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,Wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let h=c[d];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),d=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let d in a){let u=a[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Un.DEFAULT_UP=new Y(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new Y,bs=new Y,Oh=new Y,ws=new Y,to=new Y,no=new Y,Au=new Y,Bh=new Y,zh=new Y,Hh=new Y,Vh=new jt,Gh=new jt,Wh=new jt,vi=class n{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zi.subVectors(s,t),bs.subVectors(i,t),Oh.subVectors(e,t);let o=zi.dot(zi),a=zi.dot(bs),c=zi.dot(Oh),d=bs.dot(bs),u=bs.dot(Oh),h=o*d-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(d*c-a*u)*p,l=(o*u-a*c)*p;return r.set(1-m-l,l,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(o,ws.y),c.addScaledVector(a,ws.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Vh.setScalar(0),Gh.setScalar(0),Wh.setScalar(0),Vh.fromBufferAttribute(e,t),Gh.fromBufferAttribute(e,i),Wh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vh,r.x),o.addScaledVector(Gh,r.y),o.addScaledVector(Wh,r.z),o}static isFrontFacing(e,t,i,s){return zi.subVectors(i,t),bs.subVectors(e,t),zi.cross(bs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),zi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,i),no.subVectors(r,i),Bh.subVectors(e,i);let c=to.dot(Bh),d=no.dot(Bh);if(c<=0&&d<=0)return t.copy(i);zh.subVectors(e,s);let u=to.dot(zh),h=no.dot(zh);if(u>=0&&h<=u)return t.copy(s);let p=c*h-u*d;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(to,o);Hh.subVectors(e,r);let m=to.dot(Hh),l=no.dot(Hh);if(l>=0&&m<=l)return t.copy(r);let _=m*d-c*l;if(_<=0&&d>=0&&l<=0)return a=d/(d-l),t.copy(i).addScaledVector(no,a);let x=u*l-m*h;if(x<=0&&h-u>=0&&m-l>=0)return Au.subVectors(r,s),a=(h-u)/(h-u+(m-l)),t.copy(s).addScaledVector(Au,a);let f=1/(x+_+p);return o=_*f,a=p*f,t.copy(i).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},dc={h:0,s:0,l:0};function Xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=Td(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xh(o,r,e+1/3),this.g=Xh(o,r,e),this.b=Xh(o,r,e-1/3)}return Ft.toWorkingColorSpace(this,s),this}setStyle(e,t=zn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let i=Of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return Ft.fromWorkingColorSpace(jn.copy(this),e),Math.round(It(jn.r*255,0,255))*65536+Math.round(It(jn.g*255,0,255))*256+Math.round(It(jn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(jn.copy(this),t);let i=jn.r,s=jn.g,r=jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,d,u=(a+o)/2;if(a===o)c=0,d=0;else{let h=o-a;switch(d=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=zn){Ft.fromWorkingColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,s=jn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(dc);let i=ta(Gs.h,dc.h,t),s=ta(Gs.s,dc.s,t),r=ta(Gs.l,dc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new wt;wt.NAMES=Of;var qm=0,Wi=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Es,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lc&&(i.blendSrc=this.blendSrc),this.blendDst!==Dc&&(i.blendDst=this.blendDst),this.blendEquation!==qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pi=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gn=new Y,uc=new ft,Qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oc,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}};var ha=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var da=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $t=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},$m=0,Ci=new Mt,qh=new Un,io=new Y,gi=new fn,jo=new fn,Ln=new Y,hn=class n extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cd(e)?da:ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,i){return Ci.makeTranslation(e,t,i),this.applyMatrix4(Ci),this}scale(e,t,i){return Ci.makeScale(e,t,i),this.applyMatrix4(Ci),this}lookAt(e){return qh.lookAt(e),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(gi.min,jo.min),gi.expandByPoint(Ln),Ln.addVectors(gi.max,jo.max),gi.expandByPoint(Ln)):(gi.expandByPoint(jo.min),gi.expandByPoint(jo.max))}gi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let d=0,u=a.count;d<u;d++)Ln.fromBufferAttribute(a,d),c&&(io.fromBufferAttribute(e,d),Ln.add(io)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new Y,c[U]=new Y;let d=new Y,u=new Y,h=new Y,p=new ft,m=new ft,l=new ft,_=new Y,x=new Y;function f(U,E,y){d.fromBufferAttribute(i,U),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),p.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),l.fromBufferAttribute(r,y),u.sub(d),h.sub(d),m.sub(p),l.sub(p);let B=1/(m.x*l.y-l.x*m.y);isFinite(B)&&(_.copy(u).multiplyScalar(l.y).addScaledVector(h,-m.y).multiplyScalar(B),x.copy(h).multiplyScalar(m.x).addScaledVector(u,-l.x).multiplyScalar(B),a[U].add(_),a[E].add(_),a[y].add(_),c[U].add(x),c[E].add(x),c[y].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,E=M.length;U<E;++U){let y=M[U],B=y.start,W=y.count;for(let X=B,Z=B+W;X<Z;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let T=new Y,w=new Y,O=new Y,N=new Y;function F(U){O.fromBufferAttribute(s,U),N.copy(O);let E=a[U];T.copy(E),T.sub(O.multiplyScalar(O.dot(E))).normalize(),w.crossVectors(N,E);let B=w.dot(c[U])<0?-1:1;o.setXYZW(U,T.x,T.y,T.z,B)}for(let U=0,E=M.length;U<E;++U){let y=M[U],B=y.start,W=y.count;for(let X=B,Z=B+W;X<Z;X+=3)F(e.getX(X+0)),F(e.getX(X+1)),F(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,d=new Y,u=new Y,h=new Y;if(e)for(let p=0,m=e.count;p<m;p+=3){let l=e.getX(p+0),_=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,_),d.fromBufferAttribute(i,x),a.add(u),c.add(u),d.add(u),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,d.x,d.y,d.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,c){let d=a.array,u=a.itemSize,h=a.normalized,p=new d.constructor(c.length*u),m=0,l=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let f=0;f<u;f++)p[l++]=d[m++]}return new Qt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],d=e(c,i);t.setAttribute(a,d)}let r=this.morphAttributes;for(let a in r){let c=[],d=r[a];for(let u=0,h=d.length;u<h;u++){let p=d[u],m=e(p,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let d=o[a];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let d=i[c];e.data.attributes[c]=d.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let h=0,p=d.length;h<p;h++){let m=d[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let d in s){let u=s[d];this.setAttribute(d,u.clone(t))}let r=e.morphAttributes;for(let d in r){let u=[],h=r[d];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let d=0,u=o.length;d<u;d++){let h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new Mt,ur=new xr,fc=new fi,Ru=new Y,pc=new Y,mc=new Y,gc=new Y,$h=new Y,vc=new Y,Iu=new Y,xc=new Y,Yt=class extends Un{constructor(e=new hn,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){vc.set(0,0,0);for(let c=0,d=r.length;c<d;c++){let u=a[c],h=r[c];u!==0&&($h.fromBufferAttribute(h,e),o?vc.addScaledVector($h,u):vc.addScaledVector($h.sub(t),u))}t.add(vc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(r),ur.copy(e.ray).recast(e.near),!(fc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(fc,Ru)===null||ur.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),ur.copy(e.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,d=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,_=p.length;l<_;l++){let x=p[l],f=o[x.materialIndex],M=Math.max(x.start,m.start),T=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,O=T;w<O;w+=3){let N=a.getX(w),F=a.getX(w+1),U=a.getX(w+2);s=yc(this,f,e,i,d,u,h,N,F,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let x=l,f=_;x<f;x+=3){let M=a.getX(x),T=a.getX(x+1),w=a.getX(x+2);s=yc(this,o,e,i,d,u,h,M,T,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,_=p.length;l<_;l++){let x=p[l],f=o[x.materialIndex],M=Math.max(x.start,m.start),T=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,O=T;w<O;w+=3){let N=w,F=w+1,U=w+2;s=yc(this,f,e,i,d,u,h,N,F,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let x=l,f=_;x<f;x+=3){let M=x,T=x+1,w=x+2;s=yc(this,o,e,i,d,u,h,M,T,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Ym(n,e,t,i,s,r,o,a){let c;if(e.side===xn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===xi,a),c===null)return null;xc.copy(a),xc.applyMatrix4(n.matrixWorld);let d=t.ray.origin.distanceTo(xc);return d<t.near||d>t.far?null:{distance:d,point:xc.clone(),object:n}}function yc(n,e,t,i,s,r,o,a,c,d){n.getVertexPosition(a,pc),n.getVertexPosition(c,mc),n.getVertexPosition(d,gc);let u=Ym(n,e,t,i,pc,mc,gc,Iu);if(u){let h=new Y;vi.getBarycoord(Iu,pc,mc,gc,h),s&&(u.uv=vi.getInterpolatedAttribute(s,a,c,d,h,new ft)),r&&(u.uv1=vi.getInterpolatedAttribute(r,a,c,d,h,new ft)),o&&(u.normal=vi.getInterpolatedAttribute(o,a,c,d,h,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:d,normal:new Y,materialIndex:0};vi.getNormal(pc,mc,gc,p.normal),u.face=p,u.barycoord=h}return u}var uo=class n extends hn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],d=[],u=[],h=[],p=0,m=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function l(_,x,f,M,T,w,O,N,F,U,E){let y=w/F,B=O/U,W=w/2,X=O/2,Z=N/2,re=F+1,$=U+1,he=0,ne=0,Ce=new Y;for(let Ae=0;Ae<$;Ae++){let ze=Ae*B-X;for(let Ze=0;Ze<re;Ze++){let ct=Ze*y-W;Ce[_]=ct*M,Ce[x]=ze*T,Ce[f]=Z,d.push(Ce.x,Ce.y,Ce.z),Ce[_]=0,Ce[x]=0,Ce[f]=N>0?1:-1,u.push(Ce.x,Ce.y,Ce.z),h.push(Ze/F),h.push(1-Ae/U),he+=1}}for(let Ae=0;Ae<U;Ae++)for(let ze=0;ze<F;ze++){let Ze=p+ze+re*Ae,ct=p+ze+re*(Ae+1),ie=p+(ze+1)+re*(Ae+1),oe=p+(ze+1)+re*Ae;c.push(Ze,ct,oe),c.push(ct,ie,oe),ne+=6}a.addGroup(m,ne,E),m+=ne,p+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Kn(n){let e={};for(let t=0;t<n.length;t++){let i=Rr(n[t]);for(let s in i)e[s]=i[s]}return e}function Zm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Ba={clone:Rr,merge:Kn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ua=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=is}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ws=new Y,ku=new ft,Pu=new ft,Dn=class extends ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Pu),t.subVectors(Pu,ku)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/d,s*=o.width/c,i*=o.height/d}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},so=-90,ro=1,Vc=class extends Un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new Dn(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new Dn(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new Dn(so,ro,e,t);a.layers=this.layers,this.add(a);let c=new Dn(so,ro,e,t);c.layers=this.layers,this.add(c);let d=new Dn(so,ro,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let d of t)this.remove(d);if(e===is)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,d,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,d),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,p,m),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},fa=class extends ui{constructor(e,t,i,s,r,o,a,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,i,s,r,o,a,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gc=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new uo(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Cs});r.uniforms.tEquirect.value=t;let o=new Yt(s,r),a=t.minFilter;return t.minFilter===Qs&&(t.minFilter=Vi),new Vc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var $s=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new Y,Xi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var fo=class extends ui{constructor(e=null,t=1,i=1,s,r,o,a,c,d=di,u=di,h,p){super(null,o,a,c,d,u,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pa=class extends Qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new Mt,Lu=new Mt,_c=[],Du=new fn,Km=new Mt,Ko=new Yt,Qo=new fi,ma=class extends Yt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oo),Du.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oo),Qo.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),Lu.multiplyMatrices(i,oo),Ko.matrixWorld=Lu,Ko.raycast(e,_c);for(let o=0,a=_c.length;o<a;o++){let c=_c[o];c.instanceId=r,c.object=this,t.push(c)}_c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(s*this.count),s,this.count,El,_i));let r=this.morphTexture.source.data.data,o=0;for(let d=0;d<i.length;d++)o+=i[d];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Yh=new Y,Qm=new Y,eg=new Tt,hi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yh.subVectors(i,t).cross(Qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||eg.getNormalMatrix(e),s=this.coplanarPoint(Yh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fr=new fi,bc=new Y,po=class{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=is){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],d=s[4],u=s[5],h=s[6],p=s[7],m=s[8],l=s[9],_=s[10],x=s[11],f=s[12],M=s[13],T=s[14],w=s[15];if(i[0].setComponents(c-r,p-d,x-m,w-f).normalize(),i[1].setComponents(c+r,p+d,x+m,w+f).normalize(),i[2].setComponents(c+o,p+u,x+l,w+M).normalize(),i[3].setComponents(c-o,p-u,x-l,w-M).normalize(),i[4].setComponents(c-a,p-h,x-_,w-T).normalize(),t===is)i[5].setComponents(c+a,p+h,x+_,w+T).normalize();else if(t===oa)i[5].setComponents(a,h,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mo=class extends Wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xc=new Y,qc=new Y,Uu=new Mt,ea=new xr,wc=new fi,Zh=new Y,Nu=new Y,go=class extends Un{constructor(e=new hn,t=new mo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Xc.fromBufferAttribute(t,s-1),qc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Xc.distanceTo(qc);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;Uu.copy(s).invert(),ea.copy(e.ray).applyMatrix4(Uu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),l=Math.min(u.count,o.start+o.count);for(let _=m,x=l-1;_<x;_+=d){let f=u.getX(_),M=u.getX(_+1),T=Mc(this,e,ea,c,f,M);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(l-1),x=u.getX(m),f=Mc(this,e,ea,c,_,x);f&&t.push(f)}}else{let m=Math.max(0,o.start),l=Math.min(p.count,o.start+o.count);for(let _=m,x=l-1;_<x;_+=d){let f=Mc(this,e,ea,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=Mc(this,e,ea,c,l-1,m);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Xc.fromBufferAttribute(o,s),qc.fromBufferAttribute(o,r),t.distanceSqToSegment(Xc,qc,Zh,Nu)>i)return;Zh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zh);if(!(c<e.near||c>e.far))return{distance:c,point:Nu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Fu=new Y,Ou=new Y,ga=class extends go{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Fu.fromBufferAttribute(t,s),Ou.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fu.distanceTo(Ou);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vo=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bu=new Mt,sd=new xr,Sc=new fi,Ec=new Y,va=class extends Un{constructor(e=new hn,t=new vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;Bu.copy(s).invert(),sd.copy(e.ray).applyMatrix4(Bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=i.index,h=i.attributes.position;if(d!==null){let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let l=p,_=m;l<_;l++){let x=d.getX(l);Ec.fromBufferAttribute(h,x),zu(Ec,x,c,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let l=p,_=m;l<_;l++)Ec.fromBufferAttribute(h,l),zu(Ec,l,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zu(n,e,t,i,s,r,o){let a=sd.distanceSqToPoint(n);if(a<t){let c=new Y;sd.closestPointToPoint(n,c),c.applyMatrix4(i);let d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vn=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}};var xa=class extends ui{constructor(e,t,i,s,r,o,a,c,d,u=pr){if(u!==pr&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===pr&&(i=er),i===void 0&&u===gr&&(i=Ar),super(null,s,r,o,a,c,u,i,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:di,this.minFilter=c!==void 0?c:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,d;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),d=i[s]-o,d<0)a=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,m=(o-u)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ft:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new Y,s=[],r=[],o=[],a=new Y,c=new Mt;for(let m=0;m<=e;m++){let l=m/e;s[m]=this.getTangentAt(l,new Y)}r[0]=new Y,o[0]=new Y;let d=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=d&&(d=u,i.set(1,0,0)),h<=d&&(d=h,i.set(0,1,0)),p<=d&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let l=Math.acos(It(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,l))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(It(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let l=1;l<=e;l++)r[l].applyMatrix4(c.makeRotationAxis(s[l],m*l)),o[l].crossVectors(s[l],r[l])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ya=class extends Li{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ft){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,m=d-this.aY;c=p*u-m*h+this.aX,d=p*h+m*u+this.aY}return i.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$c=class extends ya{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Id(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,d){s(o,a,d*(a-r),d*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,d,u,h){let p=(o-r)/d-(a-r)/(d+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,m*=u,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Tc=new Y,Jh=new Id,jh=new Id,Kh=new Id,xo=class extends Li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new Y){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let d,u;this.closed||a>0?d=s[(a-1)%r]:(Tc.subVectors(s[0],s[1]).add(s[0]),d=Tc);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Tc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Tc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,l=Math.pow(d.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(u),m);_<1e-4&&(_=1),l<1e-4&&(l=_),x<1e-4&&(x=_),Jh.initNonuniformCatmullRom(d.x,h.x,p.x,u.x,l,_,x),jh.initNonuniformCatmullRom(d.y,h.y,p.y,u.y,l,_,x),Kh.initNonuniformCatmullRom(d.z,h.z,p.z,u.z,l,_,x)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(d.x,h.x,p.x,u.x,this.tension),jh.initCatmullRom(d.y,h.y,p.y,u.y,this.tension),Kh.initCatmullRom(d.z,h.z,p.z,u.z,this.tension));return i.set(Jh.calc(c),jh.calc(c),Kh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function tg(n,e){let t=1-n;return t*t*e}function ng(n,e){return 2*(1-n)*n*e}function ig(n,e){return n*n*e}function na(n,e,t,i){return tg(n,e)+ng(n,t)+ig(n,i)}function sg(n,e){let t=1-n;return t*t*t*e}function rg(n,e){let t=1-n;return 3*t*t*n*e}function og(n,e){return 3*(1-n)*n*n*e}function ag(n,e){return n*n*n*e}function ia(n,e,t,i,s){return sg(n,e)+rg(n,t)+og(n,i)+ag(n,s)}var Yc=class extends Li{constructor(e=new ft,t=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ft){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(e,s.x,r.x,o.x,a.x),ia(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends Li{constructor(e=new Y,t=new Y,i=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Y){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(e,s.x,r.x,o.x,a.x),ia(e,s.y,r.y,o.y,a.y),ia(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Li{constructor(e=new ft,t=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ft){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ft){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends Li{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Li{constructor(e=new ft,t=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ft){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(na(e,s.x,r.x,o.x),na(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Li{constructor(e=new Y,t=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Y){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(na(e,s.x,r.x,o.x),na(e,s.y,r.y,o.y),na(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ft){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],d=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Hu(a,c.x,d.x,u.x,h.x),Hu(a,c.y,d.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ft().fromArray(s))}return this}},cg=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:xo,CubicBezierCurve:Yc,CubicBezierCurve3:Zc,EllipseCurve:ya,LineCurve:Jc,LineCurve3:jc,QuadraticBezierCurve:Kc,QuadraticBezierCurve3:_a,SplineCurve:Qc});var yo=class n extends hn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let d=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],m=[],l=0,_=[],x=i/2,f=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(m,2));function M(){let w=new Y,O=new Y,N=0,F=(t-e)/i;for(let U=0;U<=r;U++){let E=[],y=U/r,B=y*(t-e)+e;for(let W=0;W<=s;W++){let X=W/s,Z=X*c+a,re=Math.sin(Z),$=Math.cos(Z);O.x=B*re,O.y=-y*i+x,O.z=B*$,h.push(O.x,O.y,O.z),w.set(re,F,$).normalize(),p.push(w.x,w.y,w.z),m.push(X,1-y),E.push(l++)}_.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let y=_[E][U],B=_[E+1][U],W=_[E+1][U+1],X=_[E][U+1];(e>0||E!==0)&&(u.push(y,B,X),N+=3),(t>0||E!==r-1)&&(u.push(B,W,X),N+=3)}d.addGroup(f,N,0),f+=N}function T(w){let O=l,N=new ft,F=new Y,U=0,E=w===!0?e:t,y=w===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,x*y,0),p.push(0,y,0),m.push(.5,.5),l++;let B=l;for(let W=0;W<=s;W++){let Z=W/s*c+a,re=Math.cos(Z),$=Math.sin(Z);F.x=E*$,F.y=x*y,F.z=E*re,h.push(F.x,F.y,F.z),p.push(0,y,0),N.x=re*.5+.5,N.y=$*.5*y+.5,m.push(N.x,N.y),l++}for(let W=0;W<s;W++){let X=O+W,Z=B+W;w===!0?u.push(Z,Z+1,X):u.push(Z+1,Z,X),U+=3}d.addGroup(f,U,w===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ba=class n extends yo{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ac=new Y,Cc=new Y,Qh=new Y,Rc=new vi,yr=class extends hn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ao*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),p={},m=[];for(let l=0;l<c;l+=3){o?(d[0]=o.getX(l),d[1]=o.getX(l+1),d[2]=o.getX(l+2)):(d[0]=l,d[1]=l+1,d[2]=l+2);let{a:_,b:x,c:f}=Rc;if(_.fromBufferAttribute(a,d[0]),x.fromBufferAttribute(a,d[1]),f.fromBufferAttribute(a,d[2]),Rc.getNormal(Qh),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let T=(M+1)%3,w=h[M],O=h[T],N=Rc[u[M]],F=Rc[u[T]],U=`${w}_${O}`,E=`${O}_${w}`;E in p&&p[E]?(Qh.dot(p[E].normal)<=r&&(m.push(N.x,N.y,N.z),m.push(F.x,F.y,F.z)),p[E]=null):U in p||(p[U]={index0:d[M],index1:d[T],normal:Qh.clone()})}}for(let l in p)if(p[l]){let{index0:_,index1:x}=p[l];Ac.fromBufferAttribute(a,_),Cc.fromBufferAttribute(a,x),m.push(Ac.x,Ac.y,Ac.z),m.push(Cc.x,Cc.y,Cc.z)}this.setAttribute("position",new $t(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var qi=class n extends hn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),d=a+1,u=c+1,h=e/a,p=t/c,m=[],l=[],_=[],x=[];for(let f=0;f<u;f++){let M=f*p-o;for(let T=0;T<d;T++){let w=T*h-r;l.push(w,-M,0),_.push(0,0,1),x.push(T/a),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){let T=M+d*f,w=M+d*(f+1),O=M+1+d*(f+1),N=M+1+d*f;m.push(T,w,N),m.push(w,O,N)}this.setIndex(m),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class n extends hn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),d=0,u=[],h=new Y,p=new Y,m=[],l=[],_=[],x=[];for(let f=0;f<=i;f++){let M=[],T=f/i,w=0;f===0&&o===0?w=.5/t:f===i&&c===Math.PI&&(w=-.5/t);for(let O=0;O<=t;O++){let N=O/t;h.x=-e*Math.cos(s+N*r)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(s+N*r)*Math.sin(o+T*a),l.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),x.push(N+w,1-T),M.push(d++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){let T=u[f][M+1],w=u[f][M],O=u[f+1][M],N=u[f+1][M+1];(f!==0||o>0)&&m.push(T,w,N),(f!==i-1||c<Math.PI)&&m.push(w,O,N)}this.setIndex(m),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wa=class n extends hn{constructor(e=new _a(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,c=new Y,d=new ft,u=new Y,h=[],p=[],m=[],l=[];_(),this.setIndex(l),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(m,2));function _(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),M(),f()}function x(T){u=e.getPointAt(T/t,u);let w=o.normals[T],O=o.binormals[T];for(let N=0;N<=s;N++){let F=N/s*Math.PI*2,U=Math.sin(F),E=-Math.cos(F);c.x=E*w.x+U*O.x,c.y=E*w.y+U*O.y,c.z=E*w.z+U*O.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let T=1;T<=t;T++)for(let w=1;w<=s;w++){let O=(s+1)*(T-1)+(w-1),N=(s+1)*T+(w-1),F=(s+1)*T+w,U=(s+1)*(T-1)+w;l.push(O,N,U),l.push(N,F,U)}}function M(){for(let T=0;T<=t;T++)for(let w=0;w<=s;w++)d.x=T/t,d.y=w/s,m.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ma=class extends hn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new Y,r=new Y;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let d=0,u=c.length;d<u;++d){let h=c[d],p=h.start,m=h.count;for(let l=p,_=p+m;l<_;l+=3)for(let x=0;x<3;x++){let f=a.getX(l+x),M=a.getX(l+(x+1)%3);s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,M),Vu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let d=0;d<3;d++){let u=3*a+d,h=3*a+(d+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Vu(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new $t(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Vu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Ys=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},br=class extends Ys{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sa=class extends Wi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var _o=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ic(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nd:r=e,a=2*t-i;break;case id:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nd:o=e,c=2*i-t;break;case id:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let d=(i-t)*.5,u=this.valueSize;this._weightPrev=d/(t-a),this._weightNext=d/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,d=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,l=(i-t)/(s-t),_=l*l,x=_*l,f=-p*x+2*p*_-p*l,M=(1+p)*x+(-1.5-2*p)*_+(-.5+p)*l+1,T=(-1-m)*x+(1.5+m)*_+.5*l,w=m*x-m*_;for(let O=0;O!==a;++O)r[O]=f*o[u+O]+M*o[d+O]+T*o[c+O]+w*o[h+O];return r}},nl=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,d=c-a,u=(i-t)/(s-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[d+p]*h+o[c+p]*u;return r}},il=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case Fc:t=this.InterpolantFactoryMethodLinear;break;case Pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&lg(s))for(let a=0,c=s.length;a!==c;++a){let d=s[a];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,d=e[a],u=e[a+1];if(d!==u&&(a!==1||d!==e[0]))if(s)c=!0;else{let h=a*i,p=h-i,m=h+i;for(let l=0;l!==i;++l){let _=t[h+l];if(_!==t[p+l]||_!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,d=0;d!==i;++d)t[c+d]=t[a+d];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Fc;var Zs=class extends Di{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=sa;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Di{};sl.prototype.ValueTypeName="color";var rl=class extends Di{};rl.prototype.ValueTypeName="number";var ol=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),d=e*a;for(let u=d+a;d!==u;d+=4)oi.slerpFlat(r,0,o,d-a,o,d,c);return r}},Ea=class extends Di{InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Di{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=sa;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Di{};al.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){let h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=d.length;h<p;h+=2){let m=d[h],l=d[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return l}return null}}},Bf=new cl,ll=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends Un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mr=class extends Ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ed=new Mt,Gu=new Y,Wu=new Y,rd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var As=class extends ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},od=class extends rd{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new od}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Aa=class extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hl=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var kd="\\[\\]\\.:\\/",hg=new RegExp("["+kd+"]","g"),Pd="[^"+kd+"]",dg="[^"+kd.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",Pd),fg=/(WCOD+)?/.source.replace("WCOD",dg),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),gg=new RegExp("^"+ug+fg+pg+mg+"$"),vg=["material","materials","bones","map"],ad=class{constructor(e,t,i){let s=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let o=e[s];if(o===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=ad;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var Ks=class extends Wc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Xu=new Mt,Sr=class{constructor(e,t,i=0,s=1/0){this.ray=new xr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,i=[]){return cd(e,this,i,t),i.sort(qu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)cd(e[s],this,i,t);return i.sort(qu),i}};function qu(n,e){return n.distance-e.distance}function cd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)cd(r[o],e,t,!0)}}var $u=new Y,kc=new Y,Ca=class{constructor(e=new Y,t=new Y){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){$u.subVectors(e,this.start),kc.subVectors(this.end,this.start);let i=kc.dot(kc),r=kc.dot($u)/i;return t&&(r=It(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Ld(n,e,t,i){let s=xg(i);switch(t){case xd:return n*e;case _d:return n*e;case bd:return n*e*2;case El:return n*e/s.components*s.byteLength;case Tl:return n*e/s.components*s.byteLength;case wd:return n*e*2/s.components*s.byteLength;case Al:return n*e*2/s.components*s.byteLength;case yd:return n*e*3/s.components*s.byteLength;case Ui:return n*e*4/s.components*s.byteLength;case Cl:return n*e*4/s.components*s.byteLength;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case Pl:return Math.max(n,16)*Math.max(e,8)/4;case Rl:case kl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Na:case Jl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Md:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ql:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(n){switch(n){case rs:case md:return{byteLength:1,components:1};case Mo:case gd:case So:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case er:case wl:case _i:return{byteLength:4,components:1};case vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);function lp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function yg(n){let e=new WeakMap;function t(a,c){let d=a.array,u=a.usage,h=d.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,d,u),a.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,d){let u=c.array,h=c.updateRanges;if(n.bindBuffer(d,a),h.length===0)n.bufferSubData(d,0,u);else{h.sort((m,l)=>m.start-l.start);let p=0;for(let m=1;m<h.length;m++){let l=h[p],_=h[m];_.start<=l.start+l.count+1?l.count=Math.max(l.count,_.start+_.count-l.start):(++p,h[p]=_)}h.length=p+1;for(let m=0,l=h.length;m<l;m++){let _=h[m];n.bufferSubData(d,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let d=e.get(a);if(d===void 0)e.set(a,t(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,a,c),d.version=a.version}}return{get:s,remove:r,update:o}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gg=`#define PI 3.141592653589793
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
} // validated`,Wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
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
}`,cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dv=`uniform bool receiveShadow;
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
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vv=`PhysicalMaterial material;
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
#endif`,xv=`struct PhysicalMaterial {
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
}`,yv=`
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Hx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:_g,alphahash_pars_fragment:bg,alphamap_fragment:wg,alphamap_pars_fragment:Mg,alphatest_fragment:Sg,alphatest_pars_fragment:Eg,aomap_fragment:Tg,aomap_pars_fragment:Ag,batching_pars_vertex:Cg,batching_vertex:Rg,begin_vertex:Ig,beginnormal_vertex:kg,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:zg,color_pars_vertex:Hg,color_vertex:Vg,common:Gg,cube_uv_reflection_fragment:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:$g,emissivemap_fragment:Yg,emissivemap_pars_fragment:Zg,colorspace_fragment:Jg,colorspace_pars_fragment:jg,envmap_fragment:Kg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:uv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:sv,fog_fragment:rv,fog_pars_fragment:ov,gradientmap_pars_fragment:av,lightmap_pars_fragment:cv,lights_lambert_fragment:lv,lights_lambert_pars_fragment:hv,lights_pars_begin:dv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:vv,lights_physical_pars_fragment:xv,lights_fragment_begin:yv,lights_fragment_maps:_v,lights_fragment_end:bv,logdepthbuf_fragment:wv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:Ev,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Cv,map_particle_pars_fragment:Rv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:kv,morphinstance_vertex:Pv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Nv,normal_fragment_begin:Fv,normal_fragment_maps:Ov,normal_pars_fragment:Bv,normal_pars_vertex:zv,normal_vertex:Hv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:qv,opaque_fragment:$v,packing:Yv,premultiplied_alpha_fragment:Zv,project_vertex:Jv,dithering_fragment:jv,dithering_pars_fragment:Kv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ox,skinning_vertex:ax,skinnormal_vertex:cx,specularmap_fragment:lx,specularmap_pars_fragment:hx,tonemapping_fragment:dx,tonemapping_pars_fragment:ux,transmission_fragment:fx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:vx,worldpos_vertex:xx,background_vert:yx,background_frag:_x,backgroundCube_vert:bx,backgroundCube_frag:wx,cube_vert:Mx,cube_frag:Sx,depth_vert:Ex,depth_frag:Tx,distanceRGBA_vert:Ax,distanceRGBA_frag:Cx,equirect_vert:Rx,equirect_frag:Ix,linedashed_vert:kx,linedashed_frag:Px,meshbasic_vert:Lx,meshbasic_frag:Dx,meshlambert_vert:Ux,meshlambert_frag:Nx,meshmatcap_vert:Fx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:Hx,meshphong_frag:Vx,meshphysical_vert:Gx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:$x,points_frag:Yx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:jx,sprite_frag:Kx},Ke={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},ci={basic:{uniforms:Kn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Kn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new wt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Kn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Kn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Kn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new wt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Kn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Kn([Ke.points,Ke.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Kn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Kn([Ke.common,Ke.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Kn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Kn([Ke.sprite,Ke.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Kn([Ke.common,Ke.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Kn([Ke.lights,Ke.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};ci.physical={uniforms:Kn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var nh={r:0,b:0,g:0},Ir=new Gi,Qx=new Mt;function e0(n,e,t,i,s,r,o){let a=new wt(0),c=r===!0?0:1,d,u,h=null,p=0,m=null;function l(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function _(T){let w=!1,O=l(T);O===null?f(a,c):O&&O.isColor&&(f(O,1),w=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,w){let O=l(w);O&&(O.isCubeTexture||O.mapping===Ia)?(u===void 0&&(u=new Yt(new uo(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Rr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ir.copy(w.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(Ir)),u.material.toneMapped=Ft.getTransfer(O.colorSpace)!==Jt,(h!==O||p!==O.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=O,p=O.version,m=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(d===void 0&&(d=new Yt(new qi(2,2),new ai({name:"BackgroundMaterial",uniforms:Rr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=O,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Ft.getTransfer(O.colorSpace)!==Jt,O.matrixAutoUpdate===!0&&O.updateMatrix(),d.material.uniforms.uvTransform.value.copy(O.matrix),(h!==O||p!==O.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,h=O,p=O.version,m=n.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null))}function f(T,w){T.getRGB(nh,Rd(n)),i.buffers.color.setClear(nh.r,nh.g,nh.b,w,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),c=w,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(a,c)},render:_,addToRenderList:x,dispose:M}}function t0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(y,B,W,X,Z){let re=!1,$=h(X,W,B);r!==$&&(r=$,d(r.object)),re=m(y,X,W,Z),re&&l(y,X,W,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,w(y,B,W,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return n.createVertexArray()}function d(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,B,W){let X=W.wireframe===!0,Z=i[y.id];Z===void 0&&(Z={},i[y.id]=Z);let re=Z[B.id];re===void 0&&(re={},Z[B.id]=re);let $=re[X];return $===void 0&&($=p(c()),re[X]=$),$}function p(y){let B=[],W=[],X=[];for(let Z=0;Z<t;Z++)B[Z]=0,W[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:X,object:y,attributes:{},index:null}}function m(y,B,W,X){let Z=r.attributes,re=B.attributes,$=0,he=W.getAttributes();for(let ne in he)if(he[ne].location>=0){let Ae=Z[ne],ze=re[ne];if(ze===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(ze=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(ze=y.instanceColor)),Ae===void 0||Ae.attribute!==ze||ze&&Ae.data!==ze.data)return!0;$++}return r.attributesNum!==$||r.index!==X}function l(y,B,W,X){let Z={},re=B.attributes,$=0,he=W.getAttributes();for(let ne in he)if(he[ne].location>=0){let Ae=re[ne];Ae===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(Ae=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(Ae=y.instanceColor));let ze={};ze.attribute=Ae,Ae&&Ae.data&&(ze.data=Ae.data),Z[ne]=ze,$++}r.attributes=Z,r.attributesNum=$,r.index=X}function _(){let y=r.newAttributes;for(let B=0,W=y.length;B<W;B++)y[B]=0}function x(y){f(y,0)}function f(y,B){let W=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;W[y]=1,X[y]===0&&(n.enableVertexAttribArray(y),X[y]=1),Z[y]!==B&&(n.vertexAttribDivisor(y,B),Z[y]=B)}function M(){let y=r.newAttributes,B=r.enabledAttributes;for(let W=0,X=B.length;W<X;W++)B[W]!==y[W]&&(n.disableVertexAttribArray(W),B[W]=0)}function T(y,B,W,X,Z,re,$){$===!0?n.vertexAttribIPointer(y,B,W,Z,re):n.vertexAttribPointer(y,B,W,X,Z,re)}function w(y,B,W,X){_();let Z=X.attributes,re=W.getAttributes(),$=B.defaultAttributeValues;for(let he in re){let ne=re[he];if(ne.location>=0){let Ce=Z[he];if(Ce===void 0&&(he==="instanceMatrix"&&y.instanceMatrix&&(Ce=y.instanceMatrix),he==="instanceColor"&&y.instanceColor&&(Ce=y.instanceColor)),Ce!==void 0){let Ae=Ce.normalized,ze=Ce.itemSize,Ze=e.get(Ce);if(Ze===void 0)continue;let ct=Ze.buffer,ie=Ze.type,oe=Ze.bytesPerElement,le=ie===n.INT||ie===n.UNSIGNED_INT||Ce.gpuType===wl;if(Ce.isInterleavedBufferAttribute){let xe=Ce.data,Ne=xe.stride,ge=Ce.offset;if(xe.isInstancedInterleavedBuffer){for(let ue=0;ue<ne.locationSize;ue++)f(ne.location+ue,xe.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ue=0;ue<ne.locationSize;ue++)x(ne.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ue=0;ue<ne.locationSize;ue++)T(ne.location+ue,ze/ne.locationSize,ie,Ae,Ne*oe,(ge+ze/ne.locationSize*ue)*oe,le)}else{if(Ce.isInstancedBufferAttribute){for(let xe=0;xe<ne.locationSize;xe++)f(ne.location+xe,Ce.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let xe=0;xe<ne.locationSize;xe++)x(ne.location+xe);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let xe=0;xe<ne.locationSize;xe++)T(ne.location+xe,ze/ne.locationSize,ie,Ae,ze*oe,ze/ne.locationSize*xe*oe,le)}}else if($!==void 0){let Ae=$[he];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(ne.location,Ae);break;case 3:n.vertexAttrib3fv(ne.location,Ae);break;case 4:n.vertexAttrib4fv(ne.location,Ae);break;default:n.vertexAttrib1fv(ne.location,Ae)}}}}M()}function O(){U();for(let y in i){let B=i[y];for(let W in B){let X=B[W];for(let Z in X)u(X[Z].object),delete X[Z];delete B[W]}delete i[y]}}function N(y){if(i[y.id]===void 0)return;let B=i[y.id];for(let W in B){let X=B[W];for(let Z in X)u(X[Z].object),delete X[Z];delete B[W]}delete i[y.id]}function F(y){for(let B in i){let W=i[B];if(W[y.id]===void 0)continue;let X=W[y.id];for(let Z in X)u(X[Z].object),delete X[Z];delete W[y.id]}}function U(){E(),o=!0,r!==s&&(r=s,d(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:N,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function n0(n,e,t){let i;function s(d){i=d}function r(d,u){n.drawArrays(i,d,u),t.update(u,i,1)}function o(d,u,h){h!==0&&(n.drawArraysInstanced(i,d,u,h),t.update(u,i,h))}function a(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,h);let m=0;for(let l=0;l<h;l++)m+=u[l];t.update(m,i,1)}function c(d,u,h,p){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<d.length;l++)o(d[l],u[l],p[l]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,u,0,p,0,h);let l=0;for(let _=0;_<h;_++)l+=u[_]*p[_];t.update(l,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==Ui&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let U=F===So&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==rs&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==_i&&!U)}function c(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=l>0,N=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:l,maxTextureSize:_,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:O,maxSamples:N}}function s0(n){let e=this,t=null,i=0,s=!1,r=!1,o=new hi,a=new Tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||i!==0||s;return s=p,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,m){let l=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,f=n.get(h);if(!s||l===null||l.length===0||r&&!x)r?u(null):d();else{let M=r?0:i,T=M*4,w=f.clippingState||null;c.value=w,w=u(l,p,T,m);for(let O=0;O!==T;++O)w[O]=t[O];f.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,m,l){let _=h!==null?h.length:0,x=null;if(_!==0){if(x=c.value,l!==!0||x===null){let f=m+_*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<f)&&(x=new Float32Array(f));for(let T=0,w=m;T!==_;++T,w+=4)o.copy(h[T]).applyMatrix4(M,a),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function r0(n){let e=new WeakMap;function t(o,a){return a===yl?o.mapping=Er:a===_l&&(o.mapping=Tr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===yl||a===_l)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let d=new Gc(c.height);return d.fromEquirectangularTexture(n,o),e.set(o,d),o.addEventListener("dispose",s),t(d.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ao=4,zf=[.125,.215,.35,.446,.526,.582],Lr=20,Dd=new As,Hf=new wt,Ud=null,Nd=0,Fd=0,Od=!1,Pr=(1+Math.sqrt(5))/2,To=1/Pr,Vf=[new Y(-Pr,To,0),new Y(Pr,To,0),new Y(-To,0,Pr),new Y(To,0,Pr),new Y(0,Pr,-To),new Y(0,Pr,To),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ud=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ud,Nd,Fd),this._renderer.xr.enabled=Od,e.scissorTest=!1,ih(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ud=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:So,format:Ui,colorSpace:Ii,depthBuffer:!1},s=Gf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o0(r)),this._blurMaterial=a0(r,e,t)}return s}_compileMaterial(e){let t=new Yt(this._lodPlanes[0],e);this._renderer.compile(t,Dd)}_sceneToCubeUV(e,t,i,s){let a=new Dn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Hf),u.toneMapping=yi,u.autoClear=!1;let m=new Pi({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),l=new Yt(new uo,m),_=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,_=!0):(m.color.copy(Hf),_=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(a.up.set(0,c[f],0),a.lookAt(d[f],0,0)):M===1?(a.up.set(0,0,c[f]),a.lookAt(0,d[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,d[f]));let T=this._cubeSize;ih(s,M*T,f>2?T:0,T,T),u.setRenderTarget(s),_&&u.render(l,a),u.render(e,a)}l.geometry.dispose(),l.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Er||e.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ih(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Dd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vf[(s-r-1)%Vf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Yt(this._lodPlanes[s],d),p=d.uniforms,m=this._sizeLods[i]-1,l=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Lr-1),_=r/l,x=isFinite(r)?1+Math.floor(u*_):Lr;x>Lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Lr}`);let f=[],M=0;for(let F=0;F<Lr;++F){let U=F/_,E=Math.exp(-U*U/2);f.push(E),F===0?M+=E:F<x&&(M+=2*E)}for(let F=0;F<f.length;F++)f[F]=f[F]/M;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:T}=this;p.dTheta.value=l,p.mipInt.value=T-i;let w=this._sizeLods[s],O=3*w*(s>T-Ao?s-T+Ao:0),N=4*(this._cubeSize-w);ih(t,O,N,3*w,2*w),c.setRenderTarget(t),c.render(h,Dd)}};function o0(n){let e=[],t=[],i=[],s=n,r=n-Ao+1+zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Ao?c=zf[o-n+Ao-1]:o===0&&(c=0),i.push(c);let d=1/(a-2),u=-d,h=1+d,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,l=6,_=3,x=2,f=1,M=new Float32Array(_*l*m),T=new Float32Array(x*l*m),w=new Float32Array(f*l*m);for(let N=0;N<m;N++){let F=N%3*2/3-1,U=N>2?0:-1,E=[F,U,0,F+2/3,U,0,F+2/3,U+1,0,F,U,0,F+2/3,U+1,0,F,U+1,0];M.set(E,_*l*N),T.set(p,x*l*N);let y=[N,N,N,N,N,N];w.set(y,f*l*N)}let O=new hn;O.setAttribute("position",new Qt(M,_)),O.setAttribute("uv",new Qt(T,x)),O.setAttribute("faceIndex",new Qt(w,f)),e.push(O),s>Ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gf(n,e,t){let i=new ki(n,e,t);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ih(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function a0(n,e,t){let i=new Float32Array(Lr),s=new Y(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Wf(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yd(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Xf(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Yd(){return`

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
	`}function c0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,d=c===yl||c===_l,u=c===Er||c===Tr;if(d||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new nr(n)),h=d?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return d&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new nr(n)),h=d?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,d=6;for(let u=0;u<d;u++)a[u]!==void 0&&c++;return c===d}function r(a){let c=a.target;c.removeEventListener("dispose",r);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function l0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function h0(n,e,t,i){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let l in p.attributes)e.remove(p.attributes[l]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let m in p)e.update(p[m],n.ARRAY_BUFFER)}function d(h){let p=[],m=h.index,l=h.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let T=0,w=M.length;T<w;T+=3){let O=M[T+0],N=M[T+1],F=M[T+2];p.push(O,N,N,F,F,O)}}else if(l!==void 0){let M=l.array;_=l.version;for(let T=0,w=M.length/3-1;T<w;T+=3){let O=T+0,N=T+1,F=T+2;p.push(O,N,N,F,F,O)}}else return;let x=new(Cd(p)?da:ha)(p,1);x.version=_;let f=r.get(h);f&&e.remove(f),r.set(h,x)}function u(h){let p=r.get(h);if(p){let m=h.index;m!==null&&p.version<m.version&&d(h)}else d(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function d0(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function d(p,m,l){l!==0&&(n.drawElementsInstanced(i,m,r,p*o,l),t.update(m,i,l))}function u(p,m,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,l);let x=0;for(let f=0;f<l;f++)x+=m[f];t.update(x,i,1)}function h(p,m,l,_){if(l===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<p.length;f++)d(p[f]/o,m[f],_[f]);else{x.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,_,0,l);let f=0;for(let M=0;M<l;M++)f+=m[M]*_[M];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function u0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function f0(n,e,t){let i=new WeakMap,s=new jt;function r(o,a,c){let d=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==h){let E=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;m===!0&&(T=1),l===!0&&(T=2),_===!0&&(T=3);let w=a.attributes.position.count*T,O=1;w>e.maxTextureSize&&(O=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let N=new Float32Array(w*O*4*h),F=new la(N,w,O,h);F.type=_i,F.needsUpdate=!0;let U=T*4;for(let y=0;y<h;y++){let B=x[y],W=f[y],X=M[y],Z=w*O*4*y;for(let re=0;re<B.count;re++){let $=re*U;m===!0&&(s.fromBufferAttribute(B,re),N[Z+$+0]=s.x,N[Z+$+1]=s.y,N[Z+$+2]=s.z,N[Z+$+3]=0),l===!0&&(s.fromBufferAttribute(W,re),N[Z+$+4]=s.x,N[Z+$+5]=s.y,N[Z+$+6]=s.z,N[Z+$+7]=0),_===!0&&(s.fromBufferAttribute(X,re),N[Z+$+8]=s.x,N[Z+$+9]=s.y,N[Z+$+10]=s.z,N[Z+$+11]=X.itemSize===4?s.w:1)}}p={count:h,texture:F,size:new ft(w,O)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<d.length;_++)m+=d[_];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function p0(n,e,t,i){let s=new WeakMap;function r(c){let d=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==d&&(e.update(h),s.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return h}function o(){s=new WeakMap}function a(c){let d=c.target;d.removeEventListener("dispose",a),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}var hp=new ui,qf=new xa(1,1),dp=new la,up=new Hc,fp=new fa,$f=[],Yf=[],Zf=new Float32Array(16),Jf=new Float32Array(9),jf=new Float32Array(4);function Io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rh(n,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function v0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function x0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function y0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;jf.set(i),n.uniformMatrix2fv(this.addr,!1,jf),Cn(t,i)}}function _0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;Jf.set(i),n.uniformMatrix3fv(this.addr,!1,Jf),Cn(t,i)}}function b0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,i))return;Zf.set(i),n.uniformMatrix4fv(this.addr,!1,Zf),Cn(t,i)}}function w0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function S0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function E0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function T0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function A0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function C0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function I0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qf.compareFunction=Sd,r=qf):r=hp,t.setTexture2D(e||r,s)}function k0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||up,s)}function P0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fp,s)}function L0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dp,s)}function D0(n){switch(n){case 5126:return m0;case 35664:return g0;case 35665:return v0;case 35666:return x0;case 35674:return y0;case 35675:return _0;case 35676:return b0;case 5124:case 35670:return w0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}function U0(n,e){n.uniform1fv(this.addr,e)}function N0(n,e){let t=Io(e,this.size,2);n.uniform2fv(this.addr,t)}function F0(n,e){let t=Io(e,this.size,3);n.uniform3fv(this.addr,t)}function O0(n,e){let t=Io(e,this.size,4);n.uniform4fv(this.addr,t)}function B0(n,e){let t=Io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z0(n,e){let t=Io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function H0(n,e){let t=Io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function V0(n,e){n.uniform1iv(this.addr,e)}function G0(n,e){n.uniform2iv(this.addr,e)}function W0(n,e){n.uniform3iv(this.addr,e)}function X0(n,e){n.uniform4iv(this.addr,e)}function q0(n,e){n.uniform1uiv(this.addr,e)}function $0(n,e){n.uniform2uiv(this.addr,e)}function Y0(n,e){n.uniform3uiv(this.addr,e)}function Z0(n,e){n.uniform4uiv(this.addr,e)}function J0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hp,r[o])}function j0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||up,r[o])}function K0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fp,r[o])}function Q0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);An(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function ey(n){switch(n){case 5126:return U0;case 35664:return N0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return H0;case 5124:case 35670:return V0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return $0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Q0}}var zd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=D0(t.type)}},Hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ey(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function Kf(n,e){n.seq.push(e),n.map[e.id]=e}function ty(n,e,t){let i=n.name,s=i.length;for(Bd.lastIndex=0;;){let r=Bd.exec(i),o=Bd.lastIndex,a=r[1],c=r[2]==="]",d=r[3];if(c&&(a=a|0),d===void 0||d==="["&&o+2===s){Kf(t,d===void 0?new zd(a,n,e):new Hd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Vd(a),Kf(t,h)),t=h}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ty(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Qf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ny=37297,iy=0;function sy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ep=new Tt;function ry(n){Ft._getMatrix(ep,Ft.workingColorSpace,n);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case ra:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+sy(n.getShaderSource(e),o)}else return s}function oy(n,e){let t=ry(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ay(n,e){let t;switch(e){case vf:t="Linear";break;case xf:t="Reinhard";break;case yf:t="Cineon";break;case wo:t="ACESFilmic";break;case bf:t="AgX";break;case wf:t="Neutral";break;case _f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new Y;function cy(){Ft.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function hy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function za(n){return n!==""}function np(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ip(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(n){return n.replace(uy,py)}var fy=new Map;function py(n,e){let t=kt[e];if(t===void 0){let i=fy.get(e);if(i!==void 0)t=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gd(t)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(my,gy)}function gy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ss&&(e="SHADOWMAP_TYPE_VSM"),e}function xy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Er:case Tr:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Tr:e="ENVMAP_MODE_REFRACTION";break}return e}function _y(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fd:e="ENVMAP_BLENDING_MULTIPLY";break;case mf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function by(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function wy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=vy(t),d=xy(t),u=yy(t),h=_y(t),p=by(t),m=ly(t),l=hy(r),_=s.createProgram(),x,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(za).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(za).join(`
`),f.length>0&&(f+=`
`)):(x=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),f=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?kt.tonemapping_pars_fragment:"",t.toneMapping!==yi?ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,oy("linearToOutputTexel",t.outputColorSpace),cy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),o=Gd(o),o=np(o,t),o=ip(o,t),a=Gd(a),a=np(a,t),a=ip(a,t),o=sp(o),a=sp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=M+x+o,w=M+f+a,O=Qf(s,s.VERTEX_SHADER,T),N=Qf(s,s.FRAGMENT_SHADER,w);s.attachShader(_,O),s.attachShader(_,N),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function F(B){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),X=s.getShaderInfoLog(O).trim(),Z=s.getShaderInfoLog(N).trim(),re=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,O,N);else{let he=tp(s,O,"vertex"),ne=tp(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+W+`
`+he+`
`+ne)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||Z==="")&&($=!1);$&&(B.diagnostics={runnable:re,programLog:W,vertexShader:{log:X,prefix:x},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(O),s.deleteShader(N),U=new Co(s,_),E=dy(s,_)}let U;this.getUniforms=function(){return U===void 0&&F(this),U};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,ny)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=N,this}var My=0,Wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xd(e),t.set(e,i)),i}},Xd=class{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}};function Sy(n,e,t,i,s,r,o){let a=new ho,c=new Wd,d=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return d.add(E),E===0?"uv":`uv${E}`}function x(E,y,B,W,X){let Z=W.fog,re=X.geometry,$=E.isMeshStandardMaterial?W.environment:null,he=(E.isMeshStandardMaterial?t:e).get(E.envMap||$),ne=he&&he.mapping===Ia?he.image.height:null,Ce=l[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Ae=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ze=Ae!==void 0?Ae.length:0,Ze=0;re.morphAttributes.position!==void 0&&(Ze=1),re.morphAttributes.normal!==void 0&&(Ze=2),re.morphAttributes.color!==void 0&&(Ze=3);let ct,ie,oe,le;if(Ce){let St=ci[Ce];ct=St.vertexShader,ie=St.fragmentShader}else ct=E.vertexShader,ie=E.fragmentShader,c.update(E),oe=c.getVertexShaderID(E),le=c.getFragmentShaderID(E);let xe=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),ge=X.isInstancedMesh===!0,ue=X.isBatchedMesh===!0,be=!!E.map,ve=!!E.matcap,dt=!!he,V=!!E.aoMap,je=!!E.lightMap,$e=!!E.bumpMap,D=!!E.normalMap,J=!!E.displacementMap,De=!!E.emissiveMap,ke=!!E.metalnessMap,C=!!E.roughnessMap,S=E.anisotropy>0,z=E.clearcoat>0,me=E.dispersion>0,se=E.iridescence>0,fe=E.sheen>0,tt=E.transmission>0,Be=S&&!!E.anisotropyMap,Fe=z&&!!E.clearcoatMap,bt=z&&!!E.clearcoatNormalMap,Oe=z&&!!E.clearcoatRoughnessMap,Qe=se&&!!E.iridescenceMap,ht=se&&!!E.iridescenceThicknessMap,ae=fe&&!!E.sheenColorMap,ye=fe&&!!E.sheenRoughnessMap,Pe=!!E.specularMap,Xe=!!E.specularColorMap,Je=!!E.specularIntensityMap,q=tt&&!!E.transmissionMap,Te=tt&&!!E.thicknessMap,K=!!E.gradientMap,we=!!E.alphaMap,Re=E.alphaTest>0,Ye=!!E.alphaHash,pt=!!E.extensions,Ot=yi;E.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let Ht={shaderID:Ce,shaderType:E.type,shaderName:E.name,vertexShader:ct,fragmentShader:ie,defines:E.defines,customVertexShaderID:oe,customFragmentShaderID:le,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:ue,batchingColor:ue&&X._colorsTexture!==null,instancing:ge,instancingColor:ge&&X.instanceColor!==null,instancingMorph:ge&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ii,alphaToCoverage:!!E.alphaToCoverage,map:be,matcap:ve,envMap:dt,envMapMode:dt&&he.mapping,envMapCubeUVHeight:ne,aoMap:V,lightMap:je,bumpMap:$e,normalMap:D,displacementMap:p&&J,emissiveMap:De,normalMapObjectSpace:D&&E.normalMapType===Tf,normalMapTangentSpace:D&&E.normalMapType===th,metalnessMap:ke,roughnessMap:C,anisotropy:S,anisotropyMap:Be,clearcoat:z,clearcoatMap:Fe,clearcoatNormalMap:bt,clearcoatRoughnessMap:Oe,dispersion:me,iridescence:se,iridescenceMap:Qe,iridescenceThicknessMap:ht,sheen:fe,sheenColorMap:ae,sheenRoughnessMap:ye,specularMap:Pe,specularColorMap:Xe,specularIntensityMap:Je,transmission:tt,transmissionMap:q,thicknessMap:Te,gradientMap:K,opaque:E.transparent===!1&&E.blending===Es&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:Re,alphaHash:Ye,combine:E.combine,mapUv:be&&_(E.map.channel),aoMapUv:V&&_(E.aoMap.channel),lightMapUv:je&&_(E.lightMap.channel),bumpMapUv:$e&&_(E.bumpMap.channel),normalMapUv:D&&_(E.normalMap.channel),displacementMapUv:J&&_(E.displacementMap.channel),emissiveMapUv:De&&_(E.emissiveMap.channel),metalnessMapUv:ke&&_(E.metalnessMap.channel),roughnessMapUv:C&&_(E.roughnessMap.channel),anisotropyMapUv:Be&&_(E.anisotropyMap.channel),clearcoatMapUv:Fe&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:bt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(E.sheenRoughnessMap.channel),specularMapUv:Pe&&_(E.specularMap.channel),specularColorMapUv:Xe&&_(E.specularColorMap.channel),specularIntensityMapUv:Je&&_(E.specularIntensityMap.channel),transmissionMapUv:q&&_(E.transmissionMap.channel),thicknessMapUv:Te&&_(E.thicknessMap.channel),alphaMapUv:we&&_(E.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(D||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!re.attributes.uv&&(be||we),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:X.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:Ze,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:be&&E.map.isVideoTexture===!0&&Ft.getTransfer(E.map.colorSpace)===Jt,decodeVideoTextureEmissive:De&&E.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(E.emissiveMap.colorSpace)===Jt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Nn,flipSided:E.side===xn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:pt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&E.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ht.vertexUv1s=d.has(1),Ht.vertexUv2s=d.has(2),Ht.vertexUv3s=d.has(3),d.clear(),Ht}function f(E){let y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)y.push(B),y.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(M(y,E),T(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function M(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function T(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function w(E){let y=l[E.type],B;if(y){let W=ci[y];B=Ba.clone(W.uniforms)}else B=E.uniforms;return B}function O(E,y){let B;for(let W=0,X=u.length;W<X;W++){let Z=u[W];if(Z.cacheKey===y){B=Z,++B.usedTimes;break}}return B===void 0&&(B=new wy(n,y,E,r),u.push(B)),B}function N(E){if(--E.usedTimes===0){let y=u.indexOf(E);u[y]=u[u.length-1],u.pop(),E.destroy()}}function F(E){c.remove(E)}function U(){c.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:w,acquireProgram:O,releaseProgram:N,releaseShaderCache:F,programs:u,dispose:U}}function Ey(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function op(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,p,m,l,_,x){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:m,groupOrder:l,renderOrder:h.renderOrder,z:_,group:x},n[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=m,f.groupOrder=l,f.renderOrder=h.renderOrder,f.z=_,f.group=x),e++,f}function a(h,p,m,l,_,x){let f=o(h,p,m,l,_,x);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(h,p,m,l,_,x){let f=o(h,p,m,l,_,x);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function d(h,p){t.length>1&&t.sort(h||Ty),i.length>1&&i.sort(p||op),s.length>1&&s.sort(p||op)}function u(){for(let h=e,p=n.length;h<p;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:d}}function Ay(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ap,n.set(i,[o])):s>=r.length?(o=new ap,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new wt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function Ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Iy=0;function ky(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Py(n){let e=new Cy,t=Ry(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new Y);let s=new Y,r=new Mt,o=new Mt;function a(d){let u=0,h=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,l=0,_=0,x=0,f=0,M=0,T=0,w=0,O=0,N=0,F=0;d.sort(ky);for(let E=0,y=d.length;E<y;E++){let B=d[E],W=B.color,X=B.intensity,Z=B.distance,re=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=W.r*X,h+=W.g*X,p+=W.b*X;else if(B.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(B.sh.coefficients[$],X);F++}else if(B.isDirectionalLight){let $=e.get(B);if($.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let he=B.shadow,ne=t.get(B);ne.shadowIntensity=he.intensity,ne.shadowBias=he.bias,ne.shadowNormalBias=he.normalBias,ne.shadowRadius=he.radius,ne.shadowMapSize=he.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=B.shadow.matrix,M++}i.directional[m]=$,m++}else if(B.isSpotLight){let $=e.get(B);$.position.setFromMatrixPosition(B.matrixWorld),$.color.copy(W).multiplyScalar(X),$.distance=Z,$.coneCos=Math.cos(B.angle),$.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),$.decay=B.decay,i.spot[_]=$;let he=B.shadow;if(B.map&&(i.spotLightMap[O]=B.map,O++,he.updateMatrices(B),B.castShadow&&N++),i.spotLightMatrix[_]=he.matrix,B.castShadow){let ne=t.get(B);ne.shadowIntensity=he.intensity,ne.shadowBias=he.bias,ne.shadowNormalBias=he.normalBias,ne.shadowRadius=he.radius,ne.shadowMapSize=he.mapSize,i.spotShadow[_]=ne,i.spotShadowMap[_]=re,w++}_++}else if(B.isRectAreaLight){let $=e.get(B);$.color.copy(W).multiplyScalar(X),$.halfWidth.set(B.width*.5,0,0),$.halfHeight.set(0,B.height*.5,0),i.rectArea[x]=$,x++}else if(B.isPointLight){let $=e.get(B);if($.color.copy(B.color).multiplyScalar(B.intensity),$.distance=B.distance,$.decay=B.decay,B.castShadow){let he=B.shadow,ne=t.get(B);ne.shadowIntensity=he.intensity,ne.shadowBias=he.bias,ne.shadowNormalBias=he.normalBias,ne.shadowRadius=he.radius,ne.shadowMapSize=he.mapSize,ne.shadowCameraNear=he.camera.near,ne.shadowCameraFar=he.camera.far,i.pointShadow[l]=ne,i.pointShadowMap[l]=re,i.pointShadowMatrix[l]=B.shadow.matrix,T++}i.point[l]=$,l++}else if(B.isHemisphereLight){let $=e.get(B);$.skyColor.copy(B.color).multiplyScalar(X),$.groundColor.copy(B.groundColor).multiplyScalar(X),i.hemi[f]=$,f++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ke.LTC_FLOAT_1,i.rectAreaLTC2=Ke.LTC_FLOAT_2):(i.rectAreaLTC1=Ke.LTC_HALF_1,i.rectAreaLTC2=Ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let U=i.hash;(U.directionalLength!==m||U.pointLength!==l||U.spotLength!==_||U.rectAreaLength!==x||U.hemiLength!==f||U.numDirectionalShadows!==M||U.numPointShadows!==T||U.numSpotShadows!==w||U.numSpotMaps!==O||U.numLightProbes!==F)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=x,i.point.length=l,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=w+O-N,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=F,U.directionalLength=m,U.pointLength=l,U.spotLength=_,U.rectAreaLength=x,U.hemiLength=f,U.numDirectionalShadows=M,U.numPointShadows=T,U.numSpotShadows=w,U.numSpotMaps=O,U.numLightProbes=F,i.version=Iy++)}function c(d,u){let h=0,p=0,m=0,l=0,_=0,x=u.matrixWorldInverse;for(let f=0,M=d.length;f<M;f++){let T=d[f];if(T.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),h++}else if(T.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(T.isRectAreaLight){let w=i.rectArea[l];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),l++}else if(T.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),p++}else if(T.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:i}}function cp(n){let e=new Py(n),t=[],i=[];function s(u){d.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ly(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new cp(n),e.set(s,[a])):r>=o.length?(a=new cp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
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
}`;function Ny(n,e,t){let i=new po,s=new ft,r=new ft,o=new jt,a=new _o({depthPacking:Ef}),c=new el,d={},u=t.maxTextureSize,h={[xi]:xn,[xn]:xi,[Nn]:Nn},p=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Dy,fragmentShader:Uy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let l=new hn;l.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yt(l,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hd;let f=this.type;this.render=function(N,F,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||N.length===0)return;let E=n.getRenderTarget(),y=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Cs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=f!==ss&&this.type===ss,Z=f===ss&&this.type!==ss;for(let re=0,$=N.length;re<$;re++){let he=N[re],ne=he.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let Ce=ne.getFrameExtents();if(s.multiply(Ce),r.copy(ne.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ce.x),s.x=r.x*Ce.x,ne.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ce.y),s.y=r.y*Ce.y,ne.mapSize.y=r.y)),ne.map===null||X===!0||Z===!0){let ze=this.type!==ss?{minFilter:di,magFilter:di}:{};ne.map!==null&&ne.map.dispose(),ne.map=new ki(s.x,s.y,ze),ne.map.texture.name=he.name+".shadowMap",ne.camera.updateProjectionMatrix()}n.setRenderTarget(ne.map),n.clear();let Ae=ne.getViewportCount();for(let ze=0;ze<Ae;ze++){let Ze=ne.getViewport(ze);o.set(r.x*Ze.x,r.y*Ze.y,r.x*Ze.z,r.y*Ze.w),W.viewport(o),ne.updateMatrices(he,ze),i=ne.getFrustum(),w(F,U,ne.camera,he,this.type)}ne.isPointLightShadow!==!0&&this.type===ss&&M(ne,U),ne.needsUpdate=!1}f=this.type,x.needsUpdate=!1,n.setRenderTarget(E,y,B)};function M(N,F){let U=e.update(_);p.defines.VSM_SAMPLES!==N.blurSamples&&(p.defines.VSM_SAMPLES=N.blurSamples,m.defines.VSM_SAMPLES=N.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new ki(s.x,s.y)),p.uniforms.shadow_pass.value=N.map.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(F,null,U,p,_,null),m.uniforms.shadow_pass.value=N.mapPass.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(F,null,U,m,_,null)}function T(N,F,U,E){let y=null,B=U.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(B!==void 0)y=B;else if(y=U.isPointLight===!0?c:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let W=y.uuid,X=F.uuid,Z=d[W];Z===void 0&&(Z={},d[W]=Z);let re=Z[X];re===void 0&&(re=y.clone(),Z[X]=re,F.addEventListener("dispose",O)),y=re}if(y.visible=F.visible,y.wireframe=F.wireframe,E===ss?y.side=F.shadowSide!==null?F.shadowSide:F.side:y.side=F.shadowSide!==null?F.shadowSide:h[F.side],y.alphaMap=F.alphaMap,y.alphaTest=F.alphaTest,y.map=F.map,y.clipShadows=F.clipShadows,y.clippingPlanes=F.clippingPlanes,y.clipIntersection=F.clipIntersection,y.displacementMap=F.displacementMap,y.displacementScale=F.displacementScale,y.displacementBias=F.displacementBias,y.wireframeLinewidth=F.wireframeLinewidth,y.linewidth=F.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let W=n.properties.get(y);W.light=U}return y}function w(N,F,U,E,y){if(N.visible===!1)return;if(N.layers.test(F.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&y===ss)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,N.matrixWorld);let X=e.update(N),Z=N.material;if(Array.isArray(Z)){let re=X.groups;for(let $=0,he=re.length;$<he;$++){let ne=re[$],Ce=Z[ne.materialIndex];if(Ce&&Ce.visible){let Ae=T(N,Ce,E,y);N.onBeforeShadow(n,N,F,U,X,Ae,ne),n.renderBufferDirect(U,null,X,Ae,N,ne),N.onAfterShadow(n,N,F,U,X,Ae,ne)}}}else if(Z.visible){let re=T(N,Z,E,y);N.onBeforeShadow(n,N,F,U,X,re,null),n.renderBufferDirect(U,null,X,re,N,null),N.onAfterShadow(n,N,F,U,X,re,null)}}let W=N.children;for(let X=0,Z=W.length;X<Z;X++)w(W[X],F,U,E,y)}function O(N){N.target.removeEventListener("dispose",O);for(let U in d){let E=d[U],y=N.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}var Fy={[ul]:fl,[pl]:vl,[ml]:xl,[mr]:gl,[fl]:ul,[vl]:pl,[xl]:ml,[gl]:mr};function Oy(n,e){function t(){let q=!1,Te=new jt,K=null,we=new jt(0,0,0,0);return{setMask:function(Re){K!==Re&&!q&&(n.colorMask(Re,Re,Re,Re),K=Re)},setLocked:function(Re){q=Re},setClear:function(Re,Ye,pt,Ot,Ht){Ht===!0&&(Re*=Ot,Ye*=Ot,pt*=Ot),Te.set(Re,Ye,pt,Ot),we.equals(Te)===!1&&(n.clearColor(Re,Ye,pt,Ot),we.copy(Te))},reset:function(){q=!1,K=null,we.set(-1,0,0,0)}}}function i(){let q=!1,Te=!1,K=null,we=null,Re=null;return{setReversed:function(Ye){if(Te!==Ye){let pt=e.get("EXT_clip_control");Te?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);let Ot=Re;Re=null,this.setClear(Ot)}Te=Ye},getReversed:function(){return Te},setTest:function(Ye){Ye?xe(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(Ye){K!==Ye&&!q&&(n.depthMask(Ye),K=Ye)},setFunc:function(Ye){if(Te&&(Ye=Fy[Ye]),we!==Ye){switch(Ye){case ul:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=Ye}},setLocked:function(Ye){q=Ye},setClear:function(Ye){Re!==Ye&&(Te&&(Ye=1-Ye),n.clearDepth(Ye),Re=Ye)},reset:function(){q=!1,K=null,we=null,Re=null,Te=!1}}}function s(){let q=!1,Te=null,K=null,we=null,Re=null,Ye=null,pt=null,Ot=null,Ht=null;return{setTest:function(St){q||(St?xe(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(St){Te!==St&&!q&&(n.stencilMask(St),Te=St)},setFunc:function(St,nn,Vt){(K!==St||we!==nn||Re!==Vt)&&(n.stencilFunc(St,nn,Vt),K=St,we=nn,Re=Vt)},setOp:function(St,nn,Vt){(Ye!==St||pt!==nn||Ot!==Vt)&&(n.stencilOp(St,nn,Vt),Ye=St,pt=nn,Ot=Vt)},setLocked:function(St){q=St},setClear:function(St){Ht!==St&&(n.clearStencil(St),Ht=St)},reset:function(){q=!1,Te=null,K=null,we=null,Re=null,Ye=null,pt=null,Ot=null,Ht=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,d=new WeakMap,u={},h={},p=new WeakMap,m=[],l=null,_=!1,x=null,f=null,M=null,T=null,w=null,O=null,N=null,F=new wt(0,0,0),U=0,E=!1,y=null,B=null,W=null,X=null,Z=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,he=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(ne)[1]),$=he>=1):ne.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),$=he>=2);let Ce=null,Ae={},ze=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),ct=new jt().fromArray(ze),ie=new jt().fromArray(Ze);function oe(q,Te,K,we){let Re=new Uint8Array(4),Ye=n.createTexture();n.bindTexture(q,Ye),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<K;pt++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(Te+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Ye}let le={};le[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),o.setFunc(mr),$e(!1),D(ld),xe(n.CULL_FACE),V(Cs);function xe(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function Ne(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function ge(q,Te){return h[q]!==Te?(n.bindFramebuffer(q,Te),h[q]=Te,q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Te),q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function ue(q,Te){let K=m,we=!1;if(q){K=p.get(Te),K===void 0&&(K=[],p.set(Te,K));let Re=q.textures;if(K.length!==Re.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Ye=0,pt=Re.length;Ye<pt;Ye++)K[Ye]=n.COLOR_ATTACHMENT0+Ye;K.length=Re.length,we=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,we=!0);we&&n.drawBuffers(K)}function be(q){return l!==q?(n.useProgram(q),l=q,!0):!1}let ve={[qs]:n.FUNC_ADD,[ju]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};ve[Qu]=n.MIN,ve[ef]=n.MAX;let dt={[tf]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[Lc]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[cf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Dc]:n.ONE_MINUS_SRC_ALPHA,[lf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[uf]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function V(q,Te,K,we,Re,Ye,pt,Ot,Ht,St){if(q===Cs){_===!0&&(Ne(n.BLEND),_=!1);return}if(_===!1&&(xe(n.BLEND),_=!0),q!==Ju){if(q!==x||St!==E){if((f!==qs||w!==qs)&&(n.blendEquation(n.FUNC_ADD),f=qs,w=qs),St)switch(q){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ra:n.blendFunc(n.ONE,n.ONE);break;case dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ra:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ud:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,T=null,O=null,N=null,F.set(0,0,0),U=0,x=q,E=St}return}Re=Re||Te,Ye=Ye||K,pt=pt||we,(Te!==f||Re!==w)&&(n.blendEquationSeparate(ve[Te],ve[Re]),f=Te,w=Re),(K!==M||we!==T||Ye!==O||pt!==N)&&(n.blendFuncSeparate(dt[K],dt[we],dt[Ye],dt[pt]),M=K,T=we,O=Ye,N=pt),(Ot.equals(F)===!1||Ht!==U)&&(n.blendColor(Ot.r,Ot.g,Ot.b,Ht),F.copy(Ot),U=Ht),x=q,E=!1}function je(q,Te){q.side===Nn?Ne(n.CULL_FACE):xe(n.CULL_FACE);let K=q.side===xn;Te&&(K=!K),$e(K),q.blending===Es&&q.transparent===!1?V(Cs):V(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let we=q.stencilWrite;a.setTest(we),we&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),De(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(q){y!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),y=q)}function D(q){q!==Yu?(xe(n.CULL_FACE),q!==B&&(q===ld?n.cullFace(n.BACK):q===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),B=q}function J(q){q!==W&&($&&n.lineWidth(q),W=q)}function De(q,Te,K){q?(xe(n.POLYGON_OFFSET_FILL),(X!==Te||Z!==K)&&(n.polygonOffset(Te,K),X=Te,Z=K)):Ne(n.POLYGON_OFFSET_FILL)}function ke(q){q?xe(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function C(q){q===void 0&&(q=n.TEXTURE0+re-1),Ce!==q&&(n.activeTexture(q),Ce=q)}function S(q,Te,K){K===void 0&&(Ce===null?K=n.TEXTURE0+re-1:K=Ce);let we=Ae[K];we===void 0&&(we={type:void 0,texture:void 0},Ae[K]=we),(we.type!==q||we.texture!==Te)&&(Ce!==K&&(n.activeTexture(K),Ce=K),n.bindTexture(q,Te||le[q]),we.type=q,we.texture=Te)}function z(){let q=Ae[Ce];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function me(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function tt(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Qe(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(q){ct.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),ct.copy(q))}function ye(q){ie.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),ie.copy(q))}function Pe(q,Te){let K=d.get(Te);K===void 0&&(K=new WeakMap,d.set(Te,K));let we=K.get(q);we===void 0&&(we=n.getUniformBlockIndex(Te,q.name),K.set(q,we))}function Xe(q,Te){let we=d.get(Te).get(q);c.get(Te)!==we&&(n.uniformBlockBinding(Te,we,q.__bindingPointIndex),c.set(Te,we))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Ce=null,Ae={},h={},p=new WeakMap,m=[],l=null,_=!1,x=null,f=null,M=null,T=null,w=null,O=null,N=null,F=new wt(0,0,0),U=0,E=!1,y=null,B=null,W=null,X=null,Z=null,ct.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Ne,bindFramebuffer:ge,drawBuffers:ue,useProgram:be,setBlending:V,setMaterial:je,setFlipSided:$e,setCullFace:D,setLineWidth:J,setPolygonOffset:De,setScissorTest:ke,activeTexture:C,bindTexture:S,unbindTexture:z,compressedTexImage2D:me,compressedTexImage3D:se,texImage2D:Qe,texImage3D:ht,updateUBOMapping:Pe,uniformBlockBinding:Xe,texStorage2D:bt,texStorage3D:Oe,texSubImage2D:fe,texSubImage3D:tt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Fe,scissor:ae,viewport:ye,reset:Je}}function By(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ft,u=new WeakMap,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(C,S){return m?new OffscreenCanvas(C,S):aa("canvas")}function _(C,S,z){let me=1,se=ke(C);if((se.width>z||se.height>z)&&(me=z/Math.max(se.width,se.height)),me<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let fe=Math.floor(me*se.width),tt=Math.floor(me*se.height);h===void 0&&(h=l(fe,tt));let Be=S?l(fe,tt):h;return Be.width=fe,Be.height=tt,Be.getContext("2d").drawImage(C,0,0,fe,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+tt+")."),Be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function x(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,S,z,me,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe=S;if(S===n.RED&&(z===n.FLOAT&&(fe=n.R32F),z===n.HALF_FLOAT&&(fe=n.R16F),z===n.UNSIGNED_BYTE&&(fe=n.R8)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(fe=n.R8UI),z===n.UNSIGNED_SHORT&&(fe=n.R16UI),z===n.UNSIGNED_INT&&(fe=n.R32UI),z===n.BYTE&&(fe=n.R8I),z===n.SHORT&&(fe=n.R16I),z===n.INT&&(fe=n.R32I)),S===n.RG&&(z===n.FLOAT&&(fe=n.RG32F),z===n.HALF_FLOAT&&(fe=n.RG16F),z===n.UNSIGNED_BYTE&&(fe=n.RG8)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(fe=n.RG8UI),z===n.UNSIGNED_SHORT&&(fe=n.RG16UI),z===n.UNSIGNED_INT&&(fe=n.RG32UI),z===n.BYTE&&(fe=n.RG8I),z===n.SHORT&&(fe=n.RG16I),z===n.INT&&(fe=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),z===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),z===n.UNSIGNED_INT&&(fe=n.RGB32UI),z===n.BYTE&&(fe=n.RGB8I),z===n.SHORT&&(fe=n.RGB16I),z===n.INT&&(fe=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),z===n.UNSIGNED_INT&&(fe=n.RGBA32UI),z===n.BYTE&&(fe=n.RGBA8I),z===n.SHORT&&(fe=n.RGBA16I),z===n.INT&&(fe=n.RGBA32I)),S===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),S===n.RGBA){let tt=se?ra:Ft.getTransfer(me);z===n.FLOAT&&(fe=n.RGBA32F),z===n.HALF_FLOAT&&(fe=n.RGBA16F),z===n.UNSIGNED_BYTE&&(fe=tt===Jt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function w(C,S){let z;return C?S===null||S===er||S===Ar?z=n.DEPTH24_STENCIL8:S===_i?z=n.DEPTH32F_STENCIL8:S===Mo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===er||S===Ar?z=n.DEPTH_COMPONENT24:S===_i?z=n.DEPTH_COMPONENT32F:S===Mo&&(z=n.DEPTH_COMPONENT16),z}function O(C,S){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==di&&C.minFilter!==Vi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function N(C){let S=C.target;S.removeEventListener("dispose",N),U(S),S.isVideoTexture&&u.delete(S)}function F(C){let S=C.target;S.removeEventListener("dispose",F),y(S)}function U(C){let S=i.get(C);if(S.__webglInit===void 0)return;let z=C.source,me=p.get(z);if(me){let se=me[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(C),Object.keys(me).length===0&&p.delete(z)}i.remove(C)}function E(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let z=C.source,me=p.get(z);delete me[S.__cacheKey],o.memory.textures--}function y(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(S.__webglFramebuffer[me]))for(let se=0;se<S.__webglFramebuffer[me].length;se++)n.deleteFramebuffer(S.__webglFramebuffer[me][se]);else n.deleteFramebuffer(S.__webglFramebuffer[me]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[me])}else{if(Array.isArray(S.__webglFramebuffer))for(let me=0;me<S.__webglFramebuffer.length;me++)n.deleteFramebuffer(S.__webglFramebuffer[me]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let me=0;me<S.__webglColorRenderbuffer.length;me++)S.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[me]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=C.textures;for(let me=0,se=z.length;me<se;me++){let fe=i.get(z[me]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(z[me])}i.remove(C)}let B=0;function W(){B=0}function X(){let C=B;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function re(C,S){let z=i.get(C);if(C.isVideoTexture&&J(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let me=C.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(z,C,S);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function $(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){ie(z,C,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function he(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){ie(z,C,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function ne(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){oe(z,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let Ce={[Uc]:n.REPEAT,[Xs]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},Ae={[di]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[Vi]:n.LINEAR,[bl]:n.LINEAR_MIPMAP_NEAREST,[Qs]:n.LINEAR_MIPMAP_LINEAR},ze={[Af]:n.NEVER,[Lf]:n.ALWAYS,[Cf]:n.LESS,[Sd]:n.LEQUAL,[Rf]:n.EQUAL,[Pf]:n.GEQUAL,[If]:n.GREATER,[kf]:n.NOTEQUAL};function Ze(C,S){if(S.type===_i&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Vi||S.magFilter===bl||S.magFilter===ka||S.magFilter===Qs||S.minFilter===Vi||S.minFilter===bl||S.minFilter===ka||S.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ce[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ce[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ce[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ae[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ae[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ze[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===di||S.minFilter!==ka&&S.minFilter!==Qs||S.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ct(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",N));let me=S.source,se=p.get(me);se===void 0&&(se={},p.set(me,se));let fe=Z(S);if(fe!==C.__cacheKey){se[fe]===void 0&&(se[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),se[fe].usedTimes++;let tt=se[C.__cacheKey];tt!==void 0&&(se[C.__cacheKey].usedTimes--,tt.usedTimes===0&&E(S)),C.__cacheKey=fe,C.__webglTexture=se[fe].texture}return z}function ie(C,S,z){let me=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(me=n.TEXTURE_3D);let se=ct(C,S),fe=S.source;t.bindTexture(me,C.__webglTexture,n.TEXTURE0+z);let tt=i.get(fe);if(fe.version!==tt.__version||se===!0){t.activeTexture(n.TEXTURE0+z);let Be=Ft.getPrimaries(Ft.workingColorSpace),Fe=S.colorSpace===Rs?null:Ft.getPrimaries(S.colorSpace),bt=S.colorSpace===Rs||Be===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Oe=_(S.image,!1,s.maxTextureSize);Oe=De(S,Oe);let Qe=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),ae=T(S.internalFormat,Qe,ht,S.colorSpace,S.isVideoTexture);Ze(me,S);let ye,Pe=S.mipmaps,Xe=S.isVideoTexture!==!0,Je=tt.__version===void 0||se===!0,q=fe.dataReady,Te=O(S,Oe);if(S.isDepthTexture)ae=w(S.format===gr,S.type),Je&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,ae,Oe.width,Oe.height):t.texImage2D(n.TEXTURE_2D,0,ae,Oe.width,Oe.height,0,Qe,ht,null));else if(S.isDataTexture)if(Pe.length>0){Xe&&Je&&t.texStorage2D(n.TEXTURE_2D,Te,ae,Pe[0].width,Pe[0].height);for(let K=0,we=Pe.length;K<we;K++)ye=Pe[K],Xe?q&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ye.width,ye.height,Qe,ht,ye.data):t.texImage2D(n.TEXTURE_2D,K,ae,ye.width,ye.height,0,Qe,ht,ye.data);S.generateMipmaps=!1}else Xe?(Je&&t.texStorage2D(n.TEXTURE_2D,Te,ae,Oe.width,Oe.height),q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe.width,Oe.height,Qe,ht,Oe.data)):t.texImage2D(n.TEXTURE_2D,0,ae,Oe.width,Oe.height,0,Qe,ht,Oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ae,Pe[0].width,Pe[0].height,Oe.depth);for(let K=0,we=Pe.length;K<we;K++)if(ye=Pe[K],S.format!==Ui)if(Qe!==null)if(Xe){if(q)if(S.layerUpdates.size>0){let Re=Ld(ye.width,ye.height,S.format,S.type);for(let Ye of S.layerUpdates){let pt=ye.data.subarray(Ye*Re/ye.data.BYTES_PER_ELEMENT,(Ye+1)*Re/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Ye,ye.width,ye.height,1,Qe,pt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ye.width,ye.height,Oe.depth,Qe,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,ae,ye.width,ye.height,Oe.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ye.width,ye.height,Oe.depth,Qe,ht,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,ae,ye.width,ye.height,Oe.depth,0,Qe,ht,ye.data)}else{Xe&&Je&&t.texStorage2D(n.TEXTURE_2D,Te,ae,Pe[0].width,Pe[0].height);for(let K=0,we=Pe.length;K<we;K++)ye=Pe[K],S.format!==Ui?Qe!==null?Xe?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ye.width,ye.height,Qe,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,K,ae,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?q&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ye.width,ye.height,Qe,ht,ye.data):t.texImage2D(n.TEXTURE_2D,K,ae,ye.width,ye.height,0,Qe,ht,ye.data)}else if(S.isDataArrayTexture)if(Xe){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,ae,Oe.width,Oe.height,Oe.depth),q)if(S.layerUpdates.size>0){let K=Ld(Oe.width,Oe.height,S.format,S.type);for(let we of S.layerUpdates){let Re=Oe.data.subarray(we*K/Oe.data.BYTES_PER_ELEMENT,(we+1)*K/Oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,Oe.width,Oe.height,1,Qe,ht,Re)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Oe.width,Oe.height,Oe.depth,Qe,ht,Oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,Oe.width,Oe.height,Oe.depth,0,Qe,ht,Oe.data);else if(S.isData3DTexture)Xe?(Je&&t.texStorage3D(n.TEXTURE_3D,Te,ae,Oe.width,Oe.height,Oe.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Oe.width,Oe.height,Oe.depth,Qe,ht,Oe.data)):t.texImage3D(n.TEXTURE_3D,0,ae,Oe.width,Oe.height,Oe.depth,0,Qe,ht,Oe.data);else if(S.isFramebufferTexture){if(Je)if(Xe)t.texStorage2D(n.TEXTURE_2D,Te,ae,Oe.width,Oe.height);else{let K=Oe.width,we=Oe.height;for(let Re=0;Re<Te;Re++)t.texImage2D(n.TEXTURE_2D,Re,ae,K,we,0,Qe,ht,null),K>>=1,we>>=1}}else if(Pe.length>0){if(Xe&&Je){let K=ke(Pe[0]);t.texStorage2D(n.TEXTURE_2D,Te,ae,K.width,K.height)}for(let K=0,we=Pe.length;K<we;K++)ye=Pe[K],Xe?q&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Qe,ht,ye):t.texImage2D(n.TEXTURE_2D,K,ae,Qe,ht,ye);S.generateMipmaps=!1}else if(Xe){if(Je){let K=ke(Oe);t.texStorage2D(n.TEXTURE_2D,Te,ae,K.width,K.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Qe,ht,Oe)}else t.texImage2D(n.TEXTURE_2D,0,ae,Qe,ht,Oe);x(S)&&f(me),tt.__version=fe.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function oe(C,S,z){if(S.image.length!==6)return;let me=ct(C,S),se=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let fe=i.get(se);if(se.version!==fe.__version||me===!0){t.activeTexture(n.TEXTURE0+z);let tt=Ft.getPrimaries(Ft.workingColorSpace),Be=S.colorSpace===Rs?null:Ft.getPrimaries(S.colorSpace),Fe=S.colorSpace===Rs||tt===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,Oe=S.image[0]&&S.image[0].isDataTexture,Qe=[];for(let we=0;we<6;we++)!bt&&!Oe?Qe[we]=_(S.image[we],!0,s.maxCubemapSize):Qe[we]=Oe?S.image[we].image:S.image[we],Qe[we]=De(S,Qe[we]);let ht=Qe[0],ae=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),Pe=T(S.internalFormat,ae,ye,S.colorSpace),Xe=S.isVideoTexture!==!0,Je=fe.__version===void 0||me===!0,q=se.dataReady,Te=O(S,ht);Ze(n.TEXTURE_CUBE_MAP,S);let K;if(bt){Xe&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Pe,ht.width,ht.height);for(let we=0;we<6;we++){K=Qe[we].mipmaps;for(let Re=0;Re<K.length;Re++){let Ye=K[Re];S.format!==Ui?ae!==null?Xe?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re,0,0,Ye.width,Ye.height,ae,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re,Pe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re,0,0,Ye.width,Ye.height,ae,ye,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re,Pe,Ye.width,Ye.height,0,ae,ye,Ye.data)}}}else{if(K=S.mipmaps,Xe&&Je){K.length>0&&Te++;let we=ke(Qe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Pe,we.width,we.height)}for(let we=0;we<6;we++)if(Oe){Xe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Qe[we].width,Qe[we].height,ae,ye,Qe[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Pe,Qe[we].width,Qe[we].height,0,ae,ye,Qe[we].data);for(let Re=0;Re<K.length;Re++){let pt=K[Re].image[we].image;Xe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re+1,0,0,pt.width,pt.height,ae,ye,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re+1,Pe,pt.width,pt.height,0,ae,ye,pt.data)}}else{Xe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae,ye,Qe[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Pe,ae,ye,Qe[we]);for(let Re=0;Re<K.length;Re++){let Ye=K[Re];Xe?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re+1,0,0,ae,ye,Ye.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Re+1,Pe,ae,ye,Ye.image[we])}}}x(S)&&f(n.TEXTURE_CUBE_MAP),fe.__version=se.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function le(C,S,z,me,se,fe){let tt=r.convert(z.format,z.colorSpace),Be=r.convert(z.type),Fe=T(z.internalFormat,tt,Be,z.colorSpace),bt=i.get(S),Oe=i.get(z);if(Oe.__renderTarget=S,!bt.__hasExternalTextures){let Qe=Math.max(1,S.width>>fe),ht=Math.max(1,S.height>>fe);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,fe,Fe,Qe,ht,S.depth,0,tt,Be,null):t.texImage2D(se,fe,Fe,Qe,ht,0,tt,Be,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),D(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,se,Oe.__webglTexture,0,$e(S)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,se,Oe.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(C,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let me=S.depthTexture,se=me&&me.isDepthTexture?me.type:null,fe=w(S.stencilBuffer,se),tt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=$e(S);D(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,fe,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,fe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,fe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,C)}else{let me=S.textures;for(let se=0;se<me.length;se++){let fe=me[se],tt=r.convert(fe.format,fe.colorSpace),Be=r.convert(fe.type),Fe=T(fe.internalFormat,tt,Be,fe.colorSpace),bt=$e(S);z&&D(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,Fe,S.width,S.height):D(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,Fe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=i.get(S.depthTexture);me.__renderTarget=S,(!me.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),re(S.depthTexture,0);let se=me.__webglTexture,fe=$e(S);if(S.depthTexture.format===pr)D(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(S.depthTexture.format===gr)D(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ge(C){let S=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let me=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),me){let se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,me.removeEventListener("dispose",se)};me.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=me}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ne(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[me]),S.__webglDepthbuffer[me]===void 0)S.__webglDepthbuffer[me]=n.createRenderbuffer(),xe(S.__webglDepthbuffer[me],C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),xe(S.__webglDepthbuffer,C,!1);else{let me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(C,S,z){let me=i.get(C);S!==void 0&&le(me.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ge(C)}function be(C){let S=C.texture,z=i.get(C),me=i.get(S);C.addEventListener("dispose",F);let se=C.textures,fe=C.isWebGLCubeRenderTarget===!0,tt=se.length>1;if(tt||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=S.version,o.memory.textures++),fe){z.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[Be]=[];for(let Fe=0;Fe<S.mipmaps.length;Fe++)z.__webglFramebuffer[Be][Fe]=n.createFramebuffer()}else z.__webglFramebuffer[Be]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Be=0;Be<S.mipmaps.length;Be++)z.__webglFramebuffer[Be]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(tt)for(let Be=0,Fe=se.length;Be<Fe;Be++){let bt=i.get(se[Be]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&D(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Be=0;Be<se.length;Be++){let Fe=se[Be];z.__webglColorRenderbuffer[Be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Be]);let bt=r.convert(Fe.format,Fe.colorSpace),Oe=r.convert(Fe.type),Qe=T(Fe.internalFormat,bt,Oe,Fe.colorSpace,C.isXRRenderTarget===!0),ht=$e(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Qe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,z.__webglColorRenderbuffer[Be])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,S);for(let Be=0;Be<6;Be++)if(S.mipmaps&&S.mipmaps.length>0)for(let Fe=0;Fe<S.mipmaps.length;Fe++)le(z.__webglFramebuffer[Be][Fe],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Fe);else le(z.__webglFramebuffer[Be],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);x(S)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(tt){for(let Be=0,Fe=se.length;Be<Fe;Be++){let bt=se[Be],Oe=i.get(bt);t.bindTexture(n.TEXTURE_2D,Oe.__webglTexture),Ze(n.TEXTURE_2D,bt),le(z.__webglFramebuffer,C,bt,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,0),x(bt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Be=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Be=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Be,me.__webglTexture),Ze(Be,S),S.mipmaps&&S.mipmaps.length>0)for(let Fe=0;Fe<S.mipmaps.length;Fe++)le(z.__webglFramebuffer[Fe],C,S,n.COLOR_ATTACHMENT0,Be,Fe);else le(z.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,Be,0);x(S)&&f(Be),t.unbindTexture()}C.depthBuffer&&ge(C)}function ve(C){let S=C.textures;for(let z=0,me=S.length;z<me;z++){let se=S[z];if(x(se)){let fe=M(C),tt=i.get(se).__webglTexture;t.bindTexture(fe,tt),f(fe),t.unbindTexture()}}}let dt=[],V=[];function je(C){if(C.samples>0){if(D(C)===!1){let S=C.textures,z=C.width,me=C.height,se=n.COLOR_BUFFER_BIT,fe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=i.get(C),Be=S.length>1;if(Be)for(let Fe=0;Fe<S.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Fe=0;Fe<S.length;Fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,tt.__webglColorRenderbuffer[Fe]);let bt=i.get(S[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,z,me,0,0,z,me,se,n.NEAREST),c===!0&&(dt.length=0,V.length=0,dt.push(n.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(dt.push(fe),V.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Be)for(let Fe=0;Fe<S.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,tt.__webglColorRenderbuffer[Fe]);let bt=i.get(S[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,bt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function $e(C){return Math.min(s.maxSamples,C.samples)}function D(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function J(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function De(C,S){let z=C.colorSpace,me=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ii&&z!==Rs&&(Ft.getTransfer(z)===Jt?(me!==Ui||se!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(d.width=C.displayWidth,d.height=C.displayHeight):(d.width=C.width,d.height=C.height),d}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=re,this.setTexture2DArray=$,this.setTexture3D=he,this.setTextureCube=ne,this.rebindTextures=ue,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=le,this.useMultisampledRTT=D}function zy(n,e){function t(i,s=Rs){let r,o=Ft.getTransfer(s);if(i===rs)return n.UNSIGNED_BYTE;if(i===Ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===md)return n.BYTE;if(i===gd)return n.SHORT;if(i===Mo)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===So)return n.HALF_FLOAT;if(i===xd)return n.ALPHA;if(i===yd)return n.RGB;if(i===Ui)return n.RGBA;if(i===_d)return n.LUMINANCE;if(i===bd)return n.LUMINANCE_ALPHA;if(i===pr)return n.DEPTH_COMPONENT;if(i===gr)return n.DEPTH_STENCIL;if(i===El)return n.RED;if(i===Tl)return n.RED_INTEGER;if(i===wd)return n.RG;if(i===Al)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===Pa||i===La||i===Da||i===Ua)if(o===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Il||i===kl||i===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Fl||i===Ol||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Na||i===Jl||i===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Na)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Md||i===Kl||i===Ql||i===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hy={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),f=this._getHandJoint(d,_);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,l=.005;d.inputState.pinching&&p>m+l?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&p<=m-l&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`,qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ui,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ai({vertexShader:Vy,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$d=class extends Ts{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,d=null,u=null,h=null,p=null,m=null,l=null,_=new qd,x=t.getContextAttributes(),f=null,M=null,T=[],w=[],O=new ft,N=null,F=new Dn;F.viewport=new jt;let U=new Dn;U.viewport=new jt;let E=[F,U],y=new hl,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Ha,T[ie]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Ha,T[ie]=oe),oe.getGripSpace()},this.getHand=function(ie){let oe=T[ie];return oe===void 0&&(oe=new Ha,T[ie]=oe),oe.getHandSpace()};function X(ie){let oe=w.indexOf(ie.inputSource);if(oe===-1)return;let le=T[oe];le!==void 0&&(le.update(ie.inputSource,ie.frame,d||o),le.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",re);for(let ie=0;ie<T.length;ie++){let oe=w[ie];oe!==null&&(w[ie]=null,T[ie].disconnect(oe))}B=null,W=null,_.reset(),e.setRenderTarget(f),m=null,p=null,h=null,s=null,M=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(ie){d=ie},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ki(m.framebufferWidth,m.framebufferHeight,{format:Ui,type:rs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let oe=null,le=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?gr:pr,le=x.stencil?Ar:er);let Ne={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=new XRWebGLBinding(s,t),p=h.createProjectionLayer(Ne),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new ki(p.textureWidth,p.textureHeight,{format:Ui,type:rs,depthTexture:new xa(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(ie){for(let oe=0;oe<ie.removed.length;oe++){let le=ie.removed[oe],xe=w.indexOf(le);xe>=0&&(w[xe]=null,T[xe].disconnect(le))}for(let oe=0;oe<ie.added.length;oe++){let le=ie.added[oe],xe=w.indexOf(le);if(xe===-1){for(let ge=0;ge<T.length;ge++)if(ge>=w.length){w.push(le),xe=ge;break}else if(w[ge]===null){w[ge]=le,xe=ge;break}if(xe===-1)break}let Ne=T[xe];Ne&&Ne.connect(le)}}let $=new Y,he=new Y;function ne(ie,oe,le){$.setFromMatrixPosition(oe.matrixWorld),he.setFromMatrixPosition(le.matrixWorld);let xe=$.distanceTo(he),Ne=oe.projectionMatrix.elements,ge=le.projectionMatrix.elements,ue=Ne[14]/(Ne[10]-1),be=Ne[14]/(Ne[10]+1),ve=(Ne[9]+1)/Ne[5],dt=(Ne[9]-1)/Ne[5],V=(Ne[8]-1)/Ne[0],je=(ge[8]+1)/ge[0],$e=ue*V,D=ue*je,J=xe/(-V+je),De=J*-V;if(oe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(De),ie.translateZ(J),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Ne[10]===-1)ie.projectionMatrix.copy(oe.projectionMatrix),ie.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let ke=ue+J,C=be+J,S=$e-De,z=D+(xe-De),me=ve*be/C*ke,se=dt*be/C*ke;ie.projectionMatrix.makePerspective(S,z,me,se,ke,C),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function Ce(ie,oe){oe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(oe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let oe=ie.near,le=ie.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(le=_.depthFar)),y.near=U.near=F.near=oe,y.far=U.far=F.far=le,(B!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),B=y.near,W=y.far),F.layers.mask=ie.layers.mask|2,U.layers.mask=ie.layers.mask|4,y.layers.mask=F.layers.mask|U.layers.mask;let xe=ie.parent,Ne=y.cameras;Ce(y,xe);for(let ge=0;ge<Ne.length;ge++)Ce(Ne[ge],xe);Ne.length===2?ne(y,F,U):y.projectionMatrix.copy(F.projectionMatrix),Ae(ie,y,xe)};function Ae(ie,oe,le){le===null?ie.matrix.copy(oe.matrixWorld):(ie.matrix.copy(le.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(oe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(oe.projectionMatrix),ie.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=lo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(ie){c=ie,p!==null&&(p.fixedFoveation=ie),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ze=null;function Ze(ie,oe){if(u=oe.getViewerPose(d||o),l=oe,u!==null){let le=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let xe=!1;le.length!==y.cameras.length&&(y.cameras.length=0,xe=!0);for(let ge=0;ge<le.length;ge++){let ue=le[ge],be=null;if(m!==null)be=m.getViewport(ue);else{let dt=h.getViewSubImage(p,ue);be=dt.viewport,ge===0&&(e.setRenderTargetTextures(M,dt.colorTexture,p.ignoreDepthValues?void 0:dt.depthStencilTexture),e.setRenderTarget(M))}let ve=E[ge];ve===void 0&&(ve=new Dn,ve.layers.enable(ge),ve.viewport=new jt,E[ge]=ve),ve.matrix.fromArray(ue.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(ue.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(be.x,be.y,be.width,be.height),ge===0&&(y.matrix.copy(ve.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),xe===!0&&y.cameras.push(ve)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let ge=h.getDepthInformation(le[0]);ge&&ge.isValid&&ge.texture&&_.init(e,ge,s.renderState)}}for(let le=0;le<T.length;le++){let xe=w[le],Ne=T[le];xe!==null&&Ne!==void 0&&Ne.update(xe,oe,d||o)}ze&&ze(ie,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),l=null}let ct=new lp;ct.setAnimationLoop(Ze),this.setAnimationLoop=function(ie){ze=ie},this.dispose=function(){}}},kr=new Gi,Wy=new Mt;function Xy(n,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function i(x,f){f.color.getRGB(x.fogColor.value,Rd(n)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,M,T,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(x,f):f.isMeshToonMaterial?(r(x,f),h(x,f)):f.isMeshPhongMaterial?(r(x,f),u(x,f)):f.isMeshStandardMaterial?(r(x,f),p(x,f),f.isMeshPhysicalMaterial&&m(x,f,w)):f.isMeshMatcapMaterial?(r(x,f),l(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),_(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?c(x,f,M,T):f.isSpriteMaterial?d(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===xn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===xn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let M=e.get(f),T=M.envMap,w=M.envMapRotation;T&&(x.envMap.value=T,kr.copy(w),kr.x*=-1,kr.y*=-1,kr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),x.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(kr)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,M,T){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*M,x.scale.value=T*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function d(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function u(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function h(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function p(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function m(x,f,M){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===xn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function l(x,f){f.matcap&&(x.matcap.value=f.matcap)}function _(x,f){let M=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,T){let w=T.program;i.uniformBlockBinding(M,w)}function d(M,T){let w=s[M.id];w===void 0&&(l(M),w=u(M),s[M.id]=w,M.addEventListener("dispose",x));let O=T.program;i.updateUBOMapping(M,O);let N=e.render.frame;r[M.id]!==N&&(p(M),r[M.id]=N)}function u(M){let T=h();M.__bindingPointIndex=T;let w=n.createBuffer(),O=M.__size,N=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,O,N),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,w),w}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let T=s[M.id],w=M.uniforms,O=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let N=0,F=w.length;N<F;N++){let U=Array.isArray(w[N])?w[N]:[w[N]];for(let E=0,y=U.length;E<y;E++){let B=U[E];if(m(B,N,E,O)===!0){let W=B.__offset,X=Array.isArray(B.value)?B.value:[B.value],Z=0;for(let re=0;re<X.length;re++){let $=X[re],he=_($);typeof $=="number"||typeof $=="boolean"?(B.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,W+Z,B.__data)):$.isMatrix3?(B.__data[0]=$.elements[0],B.__data[1]=$.elements[1],B.__data[2]=$.elements[2],B.__data[3]=0,B.__data[4]=$.elements[3],B.__data[5]=$.elements[4],B.__data[6]=$.elements[5],B.__data[7]=0,B.__data[8]=$.elements[6],B.__data[9]=$.elements[7],B.__data[10]=$.elements[8],B.__data[11]=0):($.toArray(B.__data,Z),Z+=he.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,T,w,O){let N=M.value,F=T+"_"+w;if(O[F]===void 0)return typeof N=="number"||typeof N=="boolean"?O[F]=N:O[F]=N.clone(),!0;{let U=O[F];if(typeof N=="number"||typeof N=="boolean"){if(U!==N)return O[F]=N,!0}else if(U.equals(N)===!1)return U.copy(N),!0}return!1}function l(M){let T=M.uniforms,w=0,O=16;for(let F=0,U=T.length;F<U;F++){let E=Array.isArray(T[F])?T[F]:[T[F]];for(let y=0,B=E.length;y<B;y++){let W=E[y],X=Array.isArray(W.value)?W.value:[W.value];for(let Z=0,re=X.length;Z<re;Z++){let $=X[Z],he=_($),ne=w%O,Ce=ne%he.boundary,Ae=ne+Ce;w+=Ce,Ae!==0&&O-Ae<he.storage&&(w+=O-Ae),W.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=w,w+=he.storage}}}let N=w%O;return N>0&&(w+=O-N),M.__size=w,M.__cache={},this}function _(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function x(M){let T=M.target;T.removeEventListener("dispose",x);let w=o.indexOf(T.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:d,dispose:f}}var Ro=class{constructor(e={}){let{canvas:t=Df(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let l=new Uint32Array(4),_=new Int32Array(4),x=null,f=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=yi,this.toneMappingExposure=1;let w=this,O=!1,N=0,F=0,U=null,E=-1,y=null,B=new jt,W=new jt,X=null,Z=new wt(0),re=0,$=t.width,he=t.height,ne=1,Ce=null,Ae=null,ze=new jt(0,0,$,he),Ze=new jt(0,0,$,he),ct=!1,ie=new po,oe=!1,le=!1,xe=new Mt,Ne=new Mt,ge=new Y,ue=new jt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function dt(){return U===null?ne:1}let V=i;function je(P,ee){return t.getContext(P,ee)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dl}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),V===null){let ee="webgl2";if(V=je(ee,P),V===null)throw je(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let $e,D,J,De,ke,C,S,z,me,se,fe,tt,Be,Fe,bt,Oe,Qe,ht,ae,ye,Pe,Xe,Je,q;function Te(){$e=new l0(V),$e.init(),Xe=new zy(V,$e),D=new i0(V,$e,e,Xe),J=new Oy(V,$e),D.reverseDepthBuffer&&p&&J.buffers.depth.setReversed(!0),De=new u0(V),ke=new Ey,C=new By(V,$e,J,ke,D,Xe,De),S=new r0(w),z=new c0(w),me=new yg(V),Je=new t0(V,me),se=new h0(V,me,De,Je),fe=new p0(V,se,me,De),ae=new f0(V,D,C),Oe=new s0(ke),tt=new Sy(w,S,z,$e,D,Je,Oe),Be=new Xy(w,ke),Fe=new Ay,bt=new Ly($e),ht=new e0(w,S,z,J,fe,m,c),Qe=new Ny(w,fe,D),q=new qy(V,De,D,J),ye=new n0(V,$e,De),Pe=new d0(V,$e,De),De.programs=tt.programs,w.capabilities=D,w.extensions=$e,w.properties=ke,w.renderLists=Fe,w.shadowMap=Qe,w.state=J,w.info=De}Te();let K=new $d(w,V);this.xr=K,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=$e.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=$e.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(P){P!==void 0&&(ne=P,this.setSize($,he,!1))},this.getSize=function(P){return P.set($,he)},this.setSize=function(P,ee,de=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=P,he=ee,t.width=Math.floor(P*ne),t.height=Math.floor(ee*ne),de===!0&&(t.style.width=P+"px",t.style.height=ee+"px"),this.setViewport(0,0,P,ee)},this.getDrawingBufferSize=function(P){return P.set($*ne,he*ne).floor()},this.setDrawingBufferSize=function(P,ee,de){$=P,he=ee,ne=de,t.width=Math.floor(P*de),t.height=Math.floor(ee*de),this.setViewport(0,0,P,ee)},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(ze)},this.setViewport=function(P,ee,de,b){P.isVector4?ze.set(P.x,P.y,P.z,P.w):ze.set(P,ee,de,b),J.viewport(B.copy(ze).multiplyScalar(ne).round())},this.getScissor=function(P){return P.copy(Ze)},this.setScissor=function(P,ee,de,b){P.isVector4?Ze.set(P.x,P.y,P.z,P.w):Ze.set(P,ee,de,b),J.scissor(W.copy(Ze).multiplyScalar(ne).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(P){J.setScissorTest(ct=P)},this.setOpaqueSort=function(P){Ce=P},this.setTransparentSort=function(P){Ae=P},this.getClearColor=function(P){return P.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(P=!0,ee=!0,de=!0){let b=0;if(P){let k=!1;if(U!==null){let j=U.texture.format;k=j===Cl||j===Al||j===Tl}if(k){let j=U.texture.type,pe=j===rs||j===er||j===Mo||j===Ar||j===Ml||j===Sl,Le=ht.getClearColor(),Ie=ht.getClearAlpha(),qe=Le.r,rt=Le.g,ot=Le.b;pe?(l[0]=qe,l[1]=rt,l[2]=ot,l[3]=Ie,V.clearBufferuiv(V.COLOR,0,l)):(_[0]=qe,_[1]=rt,_[2]=ot,_[3]=Ie,V.clearBufferiv(V.COLOR,0,_))}else b|=V.COLOR_BUFFER_BIT}ee&&(b|=V.DEPTH_BUFFER_BIT),de&&(b|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),ht.dispose(),Fe.dispose(),bt.dispose(),ke.dispose(),S.dispose(),z.dispose(),fe.dispose(),Je.dispose(),q.dispose(),tt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ds),K.removeEventListener("sessionend",bi),qn.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let P=De.autoReset,ee=Qe.enabled,de=Qe.autoUpdate,b=Qe.needsUpdate,k=Qe.type;Te(),De.autoReset=P,Qe.enabled=ee,Qe.autoUpdate=de,Qe.needsUpdate=b,Qe.type=k}function Ye(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pt(P){let ee=P.target;ee.removeEventListener("dispose",pt),Ot(ee)}function Ot(P){Ht(P),ke.remove(P)}function Ht(P){let ee=ke.get(P).programs;ee!==void 0&&(ee.forEach(function(de){tt.releaseProgram(de)}),P.isShaderMaterial&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,ee,de,b,k,j){ee===null&&(ee=be);let pe=k.isMesh&&k.matrixWorld.determinant()<0,Le=ei(P,ee,de,b,k);J.setMaterial(b,pe);let Ie=de.index,qe=1;if(b.wireframe===!0){if(Ie=se.getWireframeAttribute(de),Ie===void 0)return;qe=2}let rt=de.drawRange,ot=de.attributes.position,Ct=rt.start*qe,gt=(rt.start+rt.count)*qe;j!==null&&(Ct=Math.max(Ct,j.start*qe),gt=Math.min(gt,(j.start+j.count)*qe)),Ie!==null?(Ct=Math.max(Ct,0),gt=Math.min(gt,Ie.count)):ot!=null&&(Ct=Math.max(Ct,0),gt=Math.min(gt,ot.count));let Gt=gt-Ct;if(Gt<0||Gt===1/0)return;Je.setup(k,b,Le,de,Ie);let Xt,Rt=ye;if(Ie!==null&&(Xt=me.get(Ie),Rt=Pe,Rt.setIndex(Xt)),k.isMesh)b.wireframe===!0?(J.setLineWidth(b.wireframeLinewidth*dt()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(k.isLine){let mt=b.linewidth;mt===void 0&&(mt=1),J.setLineWidth(mt*dt()),k.isLineSegments?Rt.setMode(V.LINES):k.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else k.isPoints?Rt.setMode(V.POINTS):k.isSprite&&Rt.setMode(V.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))Rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let mt=k._multiDrawStarts,ln=k._multiDrawCounts,Pt=k._multiDrawCount,Rn=Ie?me.get(Ie).bytesPerElement:1,Fn=ke.get(b).currentProgram.getUniforms();for(let Mn=0;Mn<Pt;Mn++)Fn.setValue(V,"_gl_DrawID",Mn),Rt.render(mt[Mn]/Rn,ln[Mn])}else if(k.isInstancedMesh)Rt.renderInstances(Ct,Gt,k.count);else if(de.isInstancedBufferGeometry){let mt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,ln=Math.min(de.instanceCount,mt);Rt.renderInstances(Ct,Gt,ln)}else Rt.render(Ct,Gt)};function St(P,ee,de){P.transparent===!0&&P.side===Nn&&P.forceSinglePass===!1?(P.side=xn,P.needsUpdate=!0,wn(P,ee,de),P.side=xi,P.needsUpdate=!0,wn(P,ee,de),P.side=Nn):wn(P,ee,de)}this.compile=function(P,ee,de=null){de===null&&(de=P),f=bt.get(de),f.init(ee),T.push(f),de.traverseVisible(function(k){k.isLight&&k.layers.test(ee.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),P!==de&&P.traverseVisible(function(k){k.isLight&&k.layers.test(ee.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let b=new Set;return P.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let j=k.material;if(j)if(Array.isArray(j))for(let pe=0;pe<j.length;pe++){let Le=j[pe];St(Le,de,k),b.add(Le)}else St(j,de,k),b.add(j)}),T.pop(),f=null,b},this.compileAsync=function(P,ee,de=null){let b=this.compile(P,ee,de);return new Promise(k=>{function j(){if(b.forEach(function(pe){ke.get(pe).currentProgram.isReady()&&b.delete(pe)}),b.size===0){k(P);return}setTimeout(j,10)}$e.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let nn=null;function Vt(P){nn&&nn(P)}function ds(){qn.stop()}function bi(){qn.start()}let qn=new lp;qn.setAnimationLoop(Vt),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(P){nn=P,K.setAnimationLoop(P),P===null?qn.stop():qn.start()},K.addEventListener("sessionstart",ds),K.addEventListener("sessionend",bi),this.render=function(P,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(ee),ee=K.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,ee,U),f=bt.get(P,T.length),f.init(ee),T.push(f),Ne.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ie.setFromProjectionMatrix(Ne),le=this.localClippingEnabled,oe=Oe.init(this.clippingPlanes,le),x=Fe.get(P,M.length),x.init(),M.push(x),K.enabled===!0&&K.isPresenting===!0){let j=w.xr.getDepthSensingMesh();j!==null&&Kt(j,ee,-1/0,w.sortObjects)}Kt(P,ee,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(Ce,Ae),ve=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ve&&ht.addToRenderList(x,P),this.info.render.frame++,oe===!0&&Oe.beginShadows();let de=f.state.shadowsArray;Qe.render(de,P,ee),oe===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=x.opaque,k=x.transmissive;if(f.setupLights(),ee.isArrayCamera){let j=ee.cameras;if(k.length>0)for(let pe=0,Le=j.length;pe<Le;pe++){let Ie=j[pe];bn(b,k,P,Ie)}ve&&ht.render(P);for(let pe=0,Le=j.length;pe<Le;pe++){let Ie=j[pe];dn(x,P,Ie,Ie.viewport)}}else k.length>0&&bn(b,k,P,ee),ve&&ht.render(P),dn(x,P,ee);U!==null&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),P.isScene===!0&&P.onAfterRender(w,P,ee),Je.resetDefaultState(),E=-1,y=null,T.pop(),T.length>0?(f=T[T.length-1],oe===!0&&Oe.setGlobalState(w.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function Kt(P,ee,de,b){if(P.visible===!1)return;if(P.layers.test(ee.layers)){if(P.isGroup)de=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ee);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ie.intersectsSprite(P)){b&&ue.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ne);let pe=fe.update(P),Le=P.material;Le.visible&&x.push(P,pe,Le,de,ue.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ie.intersectsObject(P))){let pe=fe.update(P),Le=P.material;if(b&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ue.copy(P.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ue.copy(pe.boundingSphere.center)),ue.applyMatrix4(P.matrixWorld).applyMatrix4(Ne)),Array.isArray(Le)){let Ie=pe.groups;for(let qe=0,rt=Ie.length;qe<rt;qe++){let ot=Ie[qe],Ct=Le[ot.materialIndex];Ct&&Ct.visible&&x.push(P,pe,Ct,de,ue.z,ot)}}else Le.visible&&x.push(P,pe,Le,de,ue.z,null)}}let j=P.children;for(let pe=0,Le=j.length;pe<Le;pe++)Kt(j[pe],ee,de,b)}function dn(P,ee,de,b){let k=P.opaque,j=P.transmissive,pe=P.transparent;f.setupLightsView(de),oe===!0&&Oe.setGlobalState(w.clippingPlanes,de),b&&J.viewport(B.copy(b)),k.length>0&&li(k,ee,de),j.length>0&&li(j,ee,de),pe.length>0&&li(pe,ee,de),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function bn(P,ee,de,b){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[b.id]===void 0&&(f.state.transmissionRenderTarget[b.id]=new ki(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?So:rs,minFilter:Qs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));let j=f.state.transmissionRenderTarget[b.id],pe=b.viewport||B;j.setSize(pe.z,pe.w);let Le=w.getRenderTarget();w.setRenderTarget(j),w.getClearColor(Z),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),ve&&ht.render(de);let Ie=w.toneMapping;w.toneMapping=yi;let qe=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),f.setupLightsView(b),oe===!0&&Oe.setGlobalState(w.clippingPlanes,b),li(P,de,b),C.updateMultisampleRenderTarget(j),C.updateRenderTargetMipmap(j),$e.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let ot=0,Ct=ee.length;ot<Ct;ot++){let gt=ee[ot],Gt=gt.object,Xt=gt.geometry,Rt=gt.material,mt=gt.group;if(Rt.side===Nn&&Gt.layers.test(b.layers)){let ln=Rt.side;Rt.side=xn,Rt.needsUpdate=!0,$n(Gt,de,b,Xt,Rt,mt),Rt.side=ln,Rt.needsUpdate=!0,rt=!0}}rt===!0&&(C.updateMultisampleRenderTarget(j),C.updateRenderTargetMipmap(j))}w.setRenderTarget(Le),w.setClearColor(Z,re),qe!==void 0&&(b.viewport=qe),w.toneMapping=Ie}function li(P,ee,de){let b=ee.isScene===!0?ee.overrideMaterial:null;for(let k=0,j=P.length;k<j;k++){let pe=P[k],Le=pe.object,Ie=pe.geometry,qe=b===null?pe.material:b,rt=pe.group;Le.layers.test(de.layers)&&$n(Le,ee,de,Ie,qe,rt)}}function $n(P,ee,de,b,k,j){P.onBeforeRender(w,ee,de,b,k,j),P.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),k.onBeforeRender(w,ee,de,b,P,j),k.transparent===!0&&k.side===Nn&&k.forceSinglePass===!1?(k.side=xn,k.needsUpdate=!0,w.renderBufferDirect(de,ee,b,k,P,j),k.side=xi,k.needsUpdate=!0,w.renderBufferDirect(de,ee,b,k,P,j),k.side=Nn):w.renderBufferDirect(de,ee,b,k,P,j),P.onAfterRender(w,ee,de,b,k,j)}function wn(P,ee,de){ee.isScene!==!0&&(ee=be);let b=ke.get(P),k=f.state.lights,j=f.state.shadowsArray,pe=k.state.version,Le=tt.getParameters(P,k.state,j,ee,de),Ie=tt.getProgramCacheKey(Le),qe=b.programs;b.environment=P.isMeshStandardMaterial?ee.environment:null,b.fog=ee.fog,b.envMap=(P.isMeshStandardMaterial?z:S).get(P.envMap||b.environment),b.envMapRotation=b.environment!==null&&P.envMap===null?ee.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",pt),qe=new Map,b.programs=qe);let rt=qe.get(Ie);if(rt!==void 0){if(b.currentProgram===rt&&b.lightsStateVersion===pe)return Qn(P,Le),rt}else Le.uniforms=tt.getUniforms(P),P.onBeforeCompile(Le,w),rt=tt.acquireProgram(Le,Ie),qe.set(Ie,rt),b.uniforms=Le.uniforms;let ot=b.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ot.clippingPlanes=Oe.uniform),Qn(P,Le),b.needsLights=Ni(P),b.lightsStateVersion=pe,b.needsLights&&(ot.ambientLightColor.value=k.state.ambient,ot.lightProbe.value=k.state.probe,ot.directionalLights.value=k.state.directional,ot.directionalLightShadows.value=k.state.directionalShadow,ot.spotLights.value=k.state.spot,ot.spotLightShadows.value=k.state.spotShadow,ot.rectAreaLights.value=k.state.rectArea,ot.ltc_1.value=k.state.rectAreaLTC1,ot.ltc_2.value=k.state.rectAreaLTC2,ot.pointLights.value=k.state.point,ot.pointLightShadows.value=k.state.pointShadow,ot.hemisphereLights.value=k.state.hemi,ot.directionalShadowMap.value=k.state.directionalShadowMap,ot.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ot.spotShadowMap.value=k.state.spotShadowMap,ot.spotLightMatrix.value=k.state.spotLightMatrix,ot.spotLightMap.value=k.state.spotLightMap,ot.pointShadowMap.value=k.state.pointShadowMap,ot.pointShadowMatrix.value=k.state.pointShadowMatrix),b.currentProgram=rt,b.uniformsList=null,rt}function Yi(P){if(P.uniformsList===null){let ee=P.currentProgram.getUniforms();P.uniformsList=Co.seqWithValue(ee.seq,P.uniforms)}return P.uniformsList}function Qn(P,ee){let de=ke.get(P);de.outputColorSpace=ee.outputColorSpace,de.batching=ee.batching,de.batchingColor=ee.batchingColor,de.instancing=ee.instancing,de.instancingColor=ee.instancingColor,de.instancingMorph=ee.instancingMorph,de.skinning=ee.skinning,de.morphTargets=ee.morphTargets,de.morphNormals=ee.morphNormals,de.morphColors=ee.morphColors,de.morphTargetsCount=ee.morphTargetsCount,de.numClippingPlanes=ee.numClippingPlanes,de.numIntersection=ee.numClipIntersection,de.vertexAlphas=ee.vertexAlphas,de.vertexTangents=ee.vertexTangents,de.toneMapping=ee.toneMapping}function ei(P,ee,de,b,k){ee.isScene!==!0&&(ee=be),C.resetTextureUnits();let j=ee.fog,pe=b.isMeshStandardMaterial?ee.environment:null,Le=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ii,Ie=(b.isMeshStandardMaterial?z:S).get(b.envMap||pe),qe=b.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,rt=!!de.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),ot=!!de.morphAttributes.position,Ct=!!de.morphAttributes.normal,gt=!!de.morphAttributes.color,Gt=yi;b.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Gt=w.toneMapping);let Xt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Rt=Xt!==void 0?Xt.length:0,mt=ke.get(b),ln=f.state.lights;if(oe===!0&&(le===!0||P!==y)){let un=P===y&&b.id===E;Oe.setState(b,P,un)}let Pt=!1;b.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==ln.state.version||mt.outputColorSpace!==Le||k.isBatchedMesh&&mt.batching===!1||!k.isBatchedMesh&&mt.batching===!0||k.isBatchedMesh&&mt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&mt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&mt.instancing===!1||!k.isInstancedMesh&&mt.instancing===!0||k.isSkinnedMesh&&mt.skinning===!1||!k.isSkinnedMesh&&mt.skinning===!0||k.isInstancedMesh&&mt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&mt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&mt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&mt.instancingMorph===!1&&k.morphTexture!==null||mt.envMap!==Ie||b.fog===!0&&mt.fog!==j||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Oe.numPlanes||mt.numIntersection!==Oe.numIntersection)||mt.vertexAlphas!==qe||mt.vertexTangents!==rt||mt.morphTargets!==ot||mt.morphNormals!==Ct||mt.morphColors!==gt||mt.toneMapping!==Gt||mt.morphTargetsCount!==Rt)&&(Pt=!0):(Pt=!0,mt.__version=b.version);let Rn=mt.currentProgram;Pt===!0&&(Rn=wn(b,ee,k));let Fn=!1,Mn=!1,sn=!1,Ut=Rn.getUniforms(),rn=mt.uniforms;if(J.useProgram(Rn.program)&&(Fn=!0,Mn=!0,sn=!0),b.id!==E&&(E=b.id,Mn=!0),Fn||y!==P){J.buffers.depth.getReversed()?(xe.copy(P.projectionMatrix),Nf(xe),Ff(xe),Ut.setValue(V,"projectionMatrix",xe)):Ut.setValue(V,"projectionMatrix",P.projectionMatrix),Ut.setValue(V,"viewMatrix",P.matrixWorldInverse);let pn=Ut.map.cameraPosition;pn!==void 0&&pn.setValue(V,ge.setFromMatrixPosition(P.matrixWorld)),D.logarithmicDepthBuffer&&Ut.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&Ut.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,Mn=!0,sn=!0)}if(k.isSkinnedMesh){Ut.setOptional(V,k,"bindMatrix"),Ut.setOptional(V,k,"bindMatrixInverse");let un=k.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ut.setValue(V,"boneTexture",un.boneTexture,C))}k.isBatchedMesh&&(Ut.setOptional(V,k,"batchingTexture"),Ut.setValue(V,"batchingTexture",k._matricesTexture,C),Ut.setOptional(V,k,"batchingIdTexture"),Ut.setValue(V,"batchingIdTexture",k._indirectTexture,C),Ut.setOptional(V,k,"batchingColorTexture"),k._colorsTexture!==null&&Ut.setValue(V,"batchingColorTexture",k._colorsTexture,C));let on=de.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ae.update(k,de,Rn),(Mn||mt.receiveShadow!==k.receiveShadow)&&(mt.receiveShadow=k.receiveShadow,Ut.setValue(V,"receiveShadow",k.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&(rn.envMap.value=Ie,rn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&ee.environment!==null&&(rn.envMapIntensity.value=ee.environmentIntensity),Mn&&(Ut.setValue(V,"toneMappingExposure",w.toneMappingExposure),mt.needsLights&&Yn(rn,sn),j&&b.fog===!0&&Be.refreshFogUniforms(rn,j),Be.refreshMaterialUniforms(rn,b,ne,he,f.state.transmissionRenderTarget[P.id]),Co.upload(V,Yi(mt),rn,C)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Co.upload(V,Yi(mt),rn,C),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&Ut.setValue(V,"center",k.center),Ut.setValue(V,"modelViewMatrix",k.modelViewMatrix),Ut.setValue(V,"normalMatrix",k.normalMatrix),Ut.setValue(V,"modelMatrix",k.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let un=b.uniformsGroups;for(let pn=0,ti=un.length;pn<ti;pn++){let wi=un[pn];q.update(wi,Rn),q.bind(wi,Rn)}}return Rn}function Yn(P,ee){P.ambientLightColor.needsUpdate=ee,P.lightProbe.needsUpdate=ee,P.directionalLights.needsUpdate=ee,P.directionalLightShadows.needsUpdate=ee,P.pointLights.needsUpdate=ee,P.pointLightShadows.needsUpdate=ee,P.spotLights.needsUpdate=ee,P.spotLightShadows.needsUpdate=ee,P.rectAreaLights.needsUpdate=ee,P.hemisphereLights.needsUpdate=ee}function Ni(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,ee,de){ke.get(P.texture).__webglTexture=ee,ke.get(P.depthTexture).__webglTexture=de;let b=ke.get(P);b.__hasExternalTextures=!0,b.__autoAllocateDepthBuffer=de===void 0,b.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),b.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,ee){let de=ke.get(P);de.__webglFramebuffer=ee,de.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(P,ee=0,de=0){U=P,N=ee,F=de;let b=!0,k=null,j=!1,pe=!1;if(P){let Ie=ke.get(P);if(Ie.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(V.FRAMEBUFFER,null),b=!1;else if(Ie.__webglFramebuffer===void 0)C.setupRenderTarget(P);else if(Ie.__hasExternalTextures)C.rebindTextures(P,ke.get(P.texture).__webglTexture,ke.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ot=P.depthTexture;if(Ie.__boundDepthTexture!==ot){if(ot!==null&&ke.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(P)}}let qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(pe=!0);let rt=ke.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(rt[ee])?k=rt[ee][de]:k=rt[ee],j=!0):P.samples>0&&C.useMultisampledRTT(P)===!1?k=ke.get(P).__webglMultisampledFramebuffer:Array.isArray(rt)?k=rt[de]:k=rt,B.copy(P.viewport),W.copy(P.scissor),X=P.scissorTest}else B.copy(ze).multiplyScalar(ne).floor(),W.copy(Ze).multiplyScalar(ne).floor(),X=ct;if(J.bindFramebuffer(V.FRAMEBUFFER,k)&&b&&J.drawBuffers(P,k),J.viewport(B),J.scissor(W),J.setScissorTest(X),j){let Ie=ke.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie.__webglTexture,de)}else if(pe){let Ie=ke.get(P.texture),qe=ee||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ie.__webglTexture,de||0,qe)}E=-1},this.readRenderTargetPixels=function(P,ee,de,b,k,j,pe){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pe!==void 0&&(Le=Le[pe]),Le){J.bindFramebuffer(V.FRAMEBUFFER,Le);try{let Ie=P.texture,qe=Ie.format,rt=Ie.type;if(!D.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=P.width-b&&de>=0&&de<=P.height-k&&V.readPixels(ee,de,b,k,Xe.convert(qe),Xe.convert(rt),j)}finally{let Ie=U!==null?ke.get(U).__webglFramebuffer:null;J.bindFramebuffer(V.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(P,ee,de,b,k,j,pe){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pe!==void 0&&(Le=Le[pe]),Le){let Ie=P.texture,qe=Ie.format,rt=Ie.type;if(!D.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=P.width-b&&de>=0&&de<=P.height-k){J.bindFramebuffer(V.FRAMEBUFFER,Le);let ot=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ot),V.bufferData(V.PIXEL_PACK_BUFFER,j.byteLength,V.STREAM_READ),V.readPixels(ee,de,b,k,Xe.convert(qe),Xe.convert(rt),0);let Ct=U!==null?ke.get(U).__webglFramebuffer:null;J.bindFramebuffer(V.FRAMEBUFFER,Ct);let gt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Uf(V,gt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ot),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,j),V.deleteBuffer(ot),V.deleteSync(gt),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,ee=null,de=0){P.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,P=arguments[1]);let b=Math.pow(2,-de),k=Math.floor(P.image.width*b),j=Math.floor(P.image.height*b),pe=ee!==null?ee.x:0,Le=ee!==null?ee.y:0;C.setTexture2D(P,0),V.copyTexSubImage2D(V.TEXTURE_2D,de,0,0,pe,Le,k,j),J.unbindTexture()};let Zi=V.createFramebuffer(),Fi=V.createFramebuffer();this.copyTextureToTexture=function(P,ee,de=null,b=null,k=0,j=null){P.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),b=arguments[0]||null,P=arguments[1],ee=arguments[2],j=arguments[3]||0,de=null),j===null&&(k!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=k,k=0):j=0);let pe,Le,Ie,qe,rt,ot,Ct,gt,Gt,Xt=P.isCompressedTexture?P.mipmaps[j]:P.image;if(de!==null)pe=de.max.x-de.min.x,Le=de.max.y-de.min.y,Ie=de.isBox3?de.max.z-de.min.z:1,qe=de.min.x,rt=de.min.y,ot=de.isBox3?de.min.z:0;else{let on=Math.pow(2,-k);pe=Math.floor(Xt.width*on),Le=Math.floor(Xt.height*on),P.isDataArrayTexture?Ie=Xt.depth:P.isData3DTexture?Ie=Math.floor(Xt.depth*on):Ie=1,qe=0,rt=0,ot=0}b!==null?(Ct=b.x,gt=b.y,Gt=b.z):(Ct=0,gt=0,Gt=0);let Rt=Xe.convert(ee.format),mt=Xe.convert(ee.type),ln;ee.isData3DTexture?(C.setTexture3D(ee,0),ln=V.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(C.setTexture2DArray(ee,0),ln=V.TEXTURE_2D_ARRAY):(C.setTexture2D(ee,0),ln=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ee.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ee.unpackAlignment);let Pt=V.getParameter(V.UNPACK_ROW_LENGTH),Rn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Fn=V.getParameter(V.UNPACK_SKIP_PIXELS),Mn=V.getParameter(V.UNPACK_SKIP_ROWS),sn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Xt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Xt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),V.pixelStorei(V.UNPACK_SKIP_ROWS,rt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ot);let Ut=P.isDataArrayTexture||P.isData3DTexture,rn=ee.isDataArrayTexture||ee.isData3DTexture;if(P.isDepthTexture){let on=ke.get(P),un=ke.get(ee),pn=ke.get(on.__renderTarget),ti=ke.get(un.__renderTarget);J.bindFramebuffer(V.READ_FRAMEBUFFER,pn.__webglFramebuffer),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let wi=0;wi<Ie;wi++)Ut&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ke.get(P).__webglTexture,k,ot+wi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ke.get(ee).__webglTexture,j,Gt+wi)),V.blitFramebuffer(qe,rt,pe,Le,Ct,gt,pe,Le,V.DEPTH_BUFFER_BIT,V.NEAREST);J.bindFramebuffer(V.READ_FRAMEBUFFER,null),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(k!==0||P.isRenderTargetTexture||ke.has(P)){let on=ke.get(P),un=ke.get(ee);J.bindFramebuffer(V.READ_FRAMEBUFFER,Zi),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,Fi);for(let pn=0;pn<Ie;pn++)Ut?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,k,ot+pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,k),rn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,un.__webglTexture,j,Gt+pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,un.__webglTexture,j),k!==0?V.blitFramebuffer(qe,rt,pe,Le,Ct,gt,pe,Le,V.COLOR_BUFFER_BIT,V.NEAREST):rn?V.copyTexSubImage3D(ln,j,Ct,gt,Gt+pn,qe,rt,pe,Le):V.copyTexSubImage2D(ln,j,Ct,gt,qe,rt,pe,Le);J.bindFramebuffer(V.READ_FRAMEBUFFER,null),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else rn?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(ln,j,Ct,gt,Gt,pe,Le,Ie,Rt,mt,Xt.data):ee.isCompressedArrayTexture?V.compressedTexSubImage3D(ln,j,Ct,gt,Gt,pe,Le,Ie,Rt,Xt.data):V.texSubImage3D(ln,j,Ct,gt,Gt,pe,Le,Ie,Rt,mt,Xt):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,j,Ct,gt,pe,Le,Rt,mt,Xt.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,j,Ct,gt,Xt.width,Xt.height,Rt,Xt.data):V.texSubImage2D(V.TEXTURE_2D,j,Ct,gt,pe,Le,Rt,mt,Xt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Pt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Rn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Fn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Mn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,sn),j===0&&ee.generateMipmaps&&V.generateMipmap(ln),J.unbindTexture()},this.copyTextureToTexture3D=function(P,ee,de=null,b=null,k=0){return P.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,b=arguments[1]||null,P=arguments[2],ee=arguments[3],k=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,ee,de,b,k)},this.initRenderTarget=function(P){ke.get(P).__webglFramebuffer===void 0&&C.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),J.unbindTexture()},this.resetState=function(){N=0,F=0,U=null,J.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var pp=new fn,oh=new Y,$i=class extends Aa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new $t(e,3)),this.setAttribute("uv",new $t(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Ks(t,6,1);return this.setAttribute("instanceStart",new Xi(i,3,0)),this.setAttribute("instanceEnd",new Xi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new Ks(t,6,1);return this.setAttribute("instanceColorStart",new Xi(i,3,0)),this.setAttribute("instanceColorEnd",new Xi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ma(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),pp.setFromBufferAttribute(t),this.boundingBox.union(pp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)oh.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(oh)),oh.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(oh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Ke.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ft(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ci.line={uniforms:Ba.merge([Ke.common,Ke.fog,Ke.line]),vertexShader:`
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
		`};var ir=class extends ai{constructor(e){super({type:"LineMaterial",uniforms:Ba.clone(ci.line.uniforms),vertexShader:ci.line.vertexShader,fragmentShader:ci.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Zd=new jt,mp=new Y,gp=new Y,Hn=new jt,Vn=new jt,os=new jt,Jd=new Y,jd=new Mt,Gn=new Ca,vp=new Y,ah=new fn,ch=new fi,as=new jt,cs,Dr;function xp(n,e,t){return as.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),as.multiplyScalar(1/as.w),as.x=Dr/t.width,as.y=Dr/t.height,as.applyMatrix4(n.projectionMatrixInverse),as.multiplyScalar(1/as.w),Math.abs(Math.max(as.x,as.y))}function $y(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Gn.start.fromBufferAttribute(s,a),Gn.end.fromBufferAttribute(r,a),Gn.applyMatrix4(t);let d=new Y,u=new Y;cs.distanceSqToSegment(Gn.start,Gn.end,u,d),u.distanceTo(d)<Dr*.5&&e.push({point:u,pointOnLine:d,distance:cs.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Yy(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,d=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),h=-e.near;cs.at(1,os),os.w=1,os.applyMatrix4(e.matrixWorldInverse),os.applyMatrix4(i),os.multiplyScalar(1/os.w),os.x*=r.x/2,os.y*=r.y/2,os.z=0,Jd.copy(os),jd.multiplyMatrices(e.matrixWorldInverse,o);for(let p=0,m=u;p<m;p++){if(Hn.fromBufferAttribute(c,p),Vn.fromBufferAttribute(d,p),Hn.w=1,Vn.w=1,Hn.applyMatrix4(jd),Vn.applyMatrix4(jd),Hn.z>h&&Vn.z>h)continue;if(Hn.z>h){let T=Hn.z-Vn.z,w=(Hn.z-h)/T;Hn.lerp(Vn,w)}else if(Vn.z>h){let T=Vn.z-Hn.z,w=(Vn.z-h)/T;Vn.lerp(Hn,w)}Hn.applyMatrix4(i),Vn.applyMatrix4(i),Hn.multiplyScalar(1/Hn.w),Vn.multiplyScalar(1/Vn.w),Hn.x*=r.x/2,Hn.y*=r.y/2,Vn.x*=r.x/2,Vn.y*=r.y/2,Gn.start.copy(Hn),Gn.start.z=0,Gn.end.copy(Vn),Gn.end.z=0;let _=Gn.closestPointToPointParameter(Jd,!0);Gn.at(_,vp);let x=Ad.lerp(Hn.z,Vn.z,_),f=x>=-1&&x<=1,M=Jd.distanceTo(vp)<Dr*.5;if(f&&M){Gn.start.fromBufferAttribute(c,p),Gn.end.fromBufferAttribute(d,p),Gn.start.applyMatrix4(o),Gn.end.applyMatrix4(o);let T=new Y,w=new Y;cs.distanceSqToSegment(Gn.start,Gn.end,w,T),t.push({point:w,pointOnLine:T,distance:cs.origin.distanceTo(w),object:n,face:null,faceIndex:p,uv:null,uv1:null})}}}var ls=class extends Yt{constructor(e=new $i,t=new ir({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)mp.fromBufferAttribute(t,o),gp.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+mp.distanceTo(gp);let r=new Ks(s,2,1);return e.setAttribute("instanceDistanceStart",new Xi(r,1,0)),e.setAttribute("instanceDistanceEnd",new Xi(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;cs=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;Dr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ch.copy(a.boundingSphere).applyMatrix4(o);let d;if(i)d=Dr*.5;else{let h=Math.max(s.near,ch.distanceToPoint(cs.origin));d=xp(s,h,c.resolution)}if(ch.radius+=d,cs.intersectsSphere(ch)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ah.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=Dr*.5;else{let h=Math.max(s.near,ah.distanceToPoint(cs.origin));u=xp(s,h,c.resolution)}ah.expandByScalar(u),cs.intersectsBox(ah)!==!1&&(i?$y(this,t):Yy(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Zd),this.material.uniforms.resolution.value.set(Zd.z,Zd.w))}};var wp=180/Math.PI,Ur=1e-4,yp=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,Qd=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,Ga=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,_p=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,bp=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function hh(n,e){let t=n.o.clone().sub(e.o),i=new Y().crossVectors(n.d,e.d),s=i.length();return s<Ur?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var Zy=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},lh=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*wp;function eu(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(Qd(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function Mp(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let h=n[3*u],p=n[3*u+1],m=n[3*u+2];for(let l=0;l<i;l+=s){let _=e[3*l]-h,x=e[3*l+1]-p,f=e[3*l+2]-m,M=_*_+x*x+f*f;M<r&&(r=M,o=u,a=l)}}let c=new Y(n[3*o],n[3*o+1],n[3*o+2]),d=new Y(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:d,approx:s>1}}var Jy={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Wa(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=Jy[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function jy(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*wp,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=eu(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function Ky(n,e,t,i){let s=hh(t,i),r=Ga(n),o=Ga(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[d,u]=eu(n,t.d,t.o),[h,p]=eu(e,t.d,t.o),m=Math.max(0,h-u,d-p),l=Math.max(Math.abs(p-d),Math.abs(u-h)),_=[["Centre distance",s]];return m>1e-6&&_.push(["Axial gap",m]),_.unshift(["Minimum distance",Math.hypot(a,m)]),_.push(["Maximum distance",Math.hypot(c,l)]),_}function Qy(n,e){let t=_p(n),i=_p(e),s=yp(n),r=yp(e),o=bp(n),a=bp(e),c=Qd(n),d=Qd(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-Ur?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",lh(t.n,i.n),"\xB0"],...Va(n,e)];let u=t||i,h=t?r||a:s||o,p=t?e:n;if(u&&h){let x=Math.abs(h.d.dot(u.n));if(x<Ur){let f=Math.abs(h.o.clone().sub(u.o).dot(u.n)),M=Ga(p);return M?[["Minimum distance",Math.max(0,f-M)],["Centre distance",f],["Maximum distance",f+M]]:[["Distance",f]]}return x>1-Ur&&p.kind==="edge"&&p.type==="c"?[["Distance",Math.abs(p.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-lh(h.d,u.n),"\xB0"],...Va(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-Ur?Ky(n,e,s,r):[["Angle between axes",lh(s.d,r.d),"\xB0"],["Axis distance",hh(s,r)],...Va(n,e)];let m=x=>x.kind==="point"?x.p:null,l=m(n),_=m(e);if(l&&(r||a)||_&&(s||o)){let x=l||_,f=l?r||a:s||o,M=l?e:n,T=Zy(x,f),w=Ga(M);return w?[["Minimum distance",Math.abs(T-w)],["Distance to axis",T],["Maximum distance",T+w]]:[["Distance",T]]}if(l&&i||_&&t){let x=l||_,f=t||i;return[["Distance",Math.abs(x.clone().sub(f.o).dot(f.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-Ur?[["Distance",hh(o,a)]]:[["Angle",lh(o.d,a.d),"\xB0"],...Va(n,e)];if(o&&r||a&&s){let x=o||a,f=s||r;if(Math.abs(x.d.dot(f.d))>1-Ur){let M=s?n:e,T=hh(x,f);return[["Minimum distance",Math.max(0,T-Ga(M))],["Distance to axis",T]]}}if(c&&d){let x=[["Centre distance",c.distanceTo(d)]],f=d.clone().sub(c);return x.push(["\u0394x",f.x],["\u0394y",f.y],["\u0394z",f.z]),x}return Va(n,e)}function Va(n,e){if(!n.pts||!e.pts)return[];let t=Mp(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function tu(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:jy(n[0])};if(n.length===2){let s=Qy(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=Mp(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function Sp(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,d=e[o+2]*3,u=n[a],h=n[a+1],p=n[a+2],m=n[c],l=n[c+1],_=n[c+2],x=n[d],f=n[d+1],M=n[d+2];t+=(u*(l*M-_*f)-h*(m*M-_*x)+p*(m*f-l*x))/6;let T=m-u,w=l-h,O=_-p,N=x-u,F=f-h,U=M-p;i+=Math.hypot(w*U-O*F,O*N-T*U,T*F-w*N)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}var Po=n=>(n.p.g||"")+"/"+(n.label||n.p.n),ko=n=>(n.p.g?n.p.g+"/":"")+n.p.n,Ep=n=>[ko(n),Po(n).replace(/^\//,"")];function Tp(n){let e={},t={};for(let i of n)e[ko(i)]=(e[ko(i)]||0)+1;for(let i of n){let s=ko(i);t[s]=(t[s]||0)+1,i.label=e[s]>1?`${i.p.n} <${t[s]}>`:i.p.n}}function Ap(n){let e=n.map(t=>{let i=t[0]==="!";return[i,new RegExp("^"+(i?t.slice(1):t).replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$","is")]});return(...t)=>{let i=!1;for(let[s,r]of e)t.some(o=>o&&r.test(o))&&(i=!s);return i}}var ut=Y,Nr=Math.PI,dh=30*Nr/180;function e_(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let d=i[3*c],u=i[3*c+1],h=i[3*c+2],p=Math.imul(Math.imul(Math.imul(d,73856093)^u,19349663)^h,83492791);for(p=(p^p>>>15)&s-1;r[p]>=0;p=p+1&s-1){let m=r[p];if(i[3*m]===d&&i[3*m+1]===u&&i[3*m+2]===h)break}r[p]<0?r[p]=c:a++,o[c]=r[p]}return a?Uint32Array.from(e,c=>o[c]):e}function t_(n,e,t=null,i=null){let s=e_(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),c=new Float32Array(r*3),d=Math.cos(35*Nr/180);for(let U=0;U<r;U++){let E=s[3*U]*3,y=s[3*U+1]*3,B=s[3*U+2]*3,W=n[y]-n[E],X=n[y+1]-n[E+1],Z=n[y+2]-n[E+2],re=n[B]-n[E],$=n[B+1]-n[E+1],he=n[B+2]-n[E+2],ne=X*he-Z*$,Ce=Z*re-W*he,Ae=W*$-X*re,ze=Math.hypot(ne,Ce,Ae)||1;a[3*U]=ne,a[3*U+1]=Ce,a[3*U+2]=Ae,c[3*U]=ne/ze,c[3*U+1]=Ce/ze,c[3*U+2]=Ae/ze}let u=new Uint32Array(o+1);for(let U=0;U<s.length;U++)u[s[U]+1]++;for(let U=0;U<o;U++)u[U+1]+=u[U];let h=u.slice(0,o),p=new Uint32Array(s.length);for(let U=0;U<s.length;U++)p[h[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,l=[0,0,0];t&&t.forEach((U,E)=>{U.v?.length&&m.fill(E,U.t0,U.t0+U.n)});let _=(U,E)=>{let y=c[3*U],B=c[3*U+1],W=c[3*U+2],X=m&&m[U]>=0?t[m[U]]:null,Z=0,re=0,$=0;if(X){let he=X.v,ne=n[3*E]-he[0],Ce=n[3*E+1]-he[1],Ae=n[3*E+2]-he[2];if(X.type==="p")Z=he[3],re=he[4],$=he[5];else if(X.type==="s")Z=ne,re=Ce,$=Ae;else{let ct=ne*he[3]+Ce*he[4]+Ae*he[5];Z=ne-ct*he[3],re=Ce-ct*he[4],$=Ae-ct*he[5];let ie=Math.hypot(Z,re,$);if(ie<.001)Z=re=$=0;else if(X.type==="k"){let oe=Math.sign(ct)*Math.sin(Math.abs(he[6])),le=Math.cos(he[6])/ie;Z=Z*le-oe*he[3],re=re*le-oe*he[4],$=$*le-oe*he[5]}else if(X.type==="t"){let oe=he[6]/ie;Z=ne-Z*oe,re=Ce-re*oe,$=Ae-$*oe}}let ze=Math.hypot(Z,re,$),Ze=ze&&(Z*y+re*B+$*W)/ze;if(Math.abs(Ze)>.5){let ct=Math.sign(Ze)/ze;return l[0]=Z*ct,l[1]=re*ct,l[2]=$*ct,l}}return l[0]=y,l[1]=B,l[2]=W,l},x=U=>{let E=U-U%3,y=s[U]*3,B=s[E+(U+1)%3]*3,W=s[E+(U+2)%3]*3,X=n[B]-n[y],Z=n[B+1]-n[y+1],re=n[B+2]-n[y+2],$=n[W]-n[y],he=n[W+1]-n[y+1],ne=n[W+2]-n[y+2];return Math.atan2(Math.hypot(Z*ne-re*he,re*$-X*ne,X*he-Z*$),X*$+Z*he+re*ne)},f=new Uint32Array(s.length),M=[],T=[],w=new Float32Array(Math.max(9,o*3*1.5)|0),O=new Float32Array(w.length),N=0;for(let U=0;U<o;U++){M.length=0,T.length=0;let E=N;for(let y=u[U];y<u[U+1];y++){let B=p[y],W=B/3|0,X=0;for(;X<M.length;X++){let $=M[X];if(c[3*W]*c[3*$]+c[3*W+1]*c[3*$+1]+c[3*W+2]*c[3*$+2]>=d)break}X===M.length&&(M.push(W),T.push(0,0,0));let Z=x(B),re=_(W,U);T[3*X]+=Z*re[0],T[3*X+1]+=Z*re[1],T[3*X+2]+=Z*re[2],f[B]=E+X}if((N+M.length)*3>w.length){let y=B=>{let W=new Float32Array(B.length*2);return W.set(B),W};w=y(w),O=y(O)}for(let y=0;y<M.length;y++){let B=T[3*y],W=T[3*y+1],X=T[3*y+2],Z=Math.hypot(B,W,X)||1,re=3*N++;w[re]=n[3*U],w[re+1]=n[3*U+1],w[re+2]=n[3*U+2],O[re]=B/Z,O[re+1]=W/Z,O[re+2]=X/Z,i?.push(U)}}let F=new hn;return F.setAttribute("position",new Qt(w.slice(0,3*N),3)),F.setAttribute("normal",new Qt(O.slice(0,3*N),3)),F.setIndex(new Qt(N>65535?f:Uint16Array.from(f),1)),F.computeBoundingSphere(),F}function Xa(n){return new $i().setPositions(n)}var Cp=new $i,qa=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],nu="#b3122e";function Rp(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?Xa(e.edges):null,i=()=>t||(t=(()=>{let r=new hn;return r.setAttribute("position",new Qt(e.pos,3)),r.setIndex(new Qt(e.idx,1)),e.crease=new yr(r,e.res?50:30).attributes.position.array,Xa(e.crease)})()),s=e.res?[]:null;return{geom:t_(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?Xa(e.soft):null}})}function uh(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((h,p)=>t.fill(p,h.t0,h.t0+h.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let h=0;h<e;h++){let p=s[3*h]*3,m=s[3*h+1]*3,l=s[3*h+2]*3,_=i[m]-i[p],x=i[m+1]-i[p+1],f=i[m+2]-i[p+2],M=i[l]-i[p],T=i[l+1]-i[p+1],w=i[l+2]-i[p+2],O=x*w-f*T,N=f*M-_*w,F=_*T-x*M,U=Math.hypot(O,N,F)||1;r[3*h]=O/U,r[3*h+1]=N/U,r[3*h+2]=F/U,o[h]=U/2}let a=new Map;for(let h=0;h<e;h++)for(let p=0;p<3;p++){let m=s[3*h+p],l=s[3*h+(p+1)%3],_=m<l?m*4294967296+l:l*4294967296+m,x=a.get(_);x?x.push(h):a.set(_,[h])}t.fill(-1);let c=[],d=Math.cos(30*Nr/180),u=[];for(let h=0;h<e;h++){if(t[h]>=0)continue;let p=c.length,m=[],l=!0,_=0;for(t[h]=p,u.push(h);u.length;){let f=u.pop();m.push(f),_+=o[f],r[3*f]*r[3*h]+r[3*f+1]*r[3*h+1]+r[3*f+2]*r[3*h+2]<.99995&&(l=!1);for(let M=0;M<3;M++){let T=s[3*f+M],w=s[3*f+(M+1)%3],O=T<w?T*4294967296+w:w*4294967296+T;for(let N of a.get(O))t[N]<0&&r[3*f]*r[3*N]+r[3*f+1]*r[3*N+1]+r[3*f+2]*r[3*N+2]>=d&&(t[N]=p,u.push(N))}}let x=s[3*h]*3;c.push(l?{tris:Uint32Array.from(m),type:"p",size:_,v:[i[x],i[x+1],i[x+2],r[3*h],r[3*h+1],r[3*h+2]]}:{tris:Uint32Array.from(m),type:"o",size:_,v:[]})}return n._faces={list:c,tri:t,cad:!1}}function Ip(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var kp={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},n_=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],i_=n=>kp[n.mat]||kp[(n_.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function fh(n,e={}){Ft.enabled=!1;let t=new Ro({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=Ii,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new $s,r=new Dn(30,1,.1,5e3),o=new As(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*Nr,sun:.72*Nr,fill:.2*Nr},d=new Mr(16777215,7038560,c.hemi),u=new js(16775923,c.sun),h=new js(14674175,c.fill);s.add(d,u,u.target,h,h.target),t.shadowMap.type=bo,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let p=new hi(new ut(0,0,-1),1e9),m=new vn,l=new vn,_=new vn;s.add(m,l,_);let x={value:0},f={value:0},M={value:0},T=v=>{let I=new Ys(Object.assign({metalness:.15,roughness:.42,side:Nn,clippingPlanes:[p],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},v));return I.onBeforeCompile=A=>{Object.assign(A.uniforms,{faceK:x,faceC:f,faceHi:M}),A.vertexShader=`uniform float faceK, faceC, faceHi;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`{ float top = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
        if ( top > 0.8 ) outgoingLight *= ( 0.8 + 0.2 * ( 1.0 - exp( ( 0.8 - top ) * 5.0 ) ) ) / top; }
      #include <opaque_fragment>`)},I},w={lo:{value:0},hi:{value:1},amp:{value:0}},O=new Map;function N(v){if(O.has(v))return O.get(v);let I=T({color:"#ffffff",metalness:0,roughness:.8}),A=I.onBeforeCompile;return O.set(v,I),I.customProgramCacheKey=()=>"cv-result",I.onBeforeCompile=H=>{A(H),Object.assign(H.uniforms,{rLo:w.lo,rHi:w.hi,rLim:{value:v},rAmp:w.amp}),H.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let ce=qa.length-1,Me=Ge=>{let Ve=new wt(Ge);return`vec3(${[Ve.r,Ve.g,Ve.b].map(He=>He.toFixed(5)).join()})`};H.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${Me(qa[0])}; ${qa.slice(1).map((Ge,Ve)=>`c = mix( c, ${Me(Ge)}, clamp( t * ${ce}.0 - ${Ve}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+H.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${Me(nu)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},I}let F=()=>t.getPixelRatio(),U=.06,E={value:0},y={value:0},B={value:0},W=v=>{let I=new ir(Object.assign({side:Nn,color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[p]},v));return I.onBeforeCompile=A=>{Object.assign(A.uniforms,{lineBias:E,lineK:y,lineHi:B}),A.vertexShader=`uniform float lineBias, lineK, lineHi;
`+A.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},I},X=W({transparent:!1}),Z=W({transparent:!1}),re=new Map,$=[X,Z],he=(v,I)=>Object.assign(I,{stencilWrite:!0,stencilRef:v,stencilFuncMask:v,stencilWriteMask:v,stencilFunc:Eo,stencilFail:Ri,stencilZFail:Ri,stencilZPass:tr}),ne=new wt("#4c5c62"),Ce=new Map;function Ae(v){let I=v.toFixed(3),A=Ce.get(I);if(A)return A;let H=ce=>{let Me=T({color:"#ffffff",transparent:!0,...ce}),Ge=Me.onBeforeCompile;return Me.customProgramCacheKey=()=>"cv-glass",Me.onBeforeCompile=Ve=>{Ge(Ve),Object.assign(Ve.uniforms,{gOp:{value:v},gCol:{value:ne}}),Ve.fragmentShader=`uniform float gOp; uniform vec3 gCol;
`+Ve.fragmentShader.replace("#include <opaque_fragment>",`{ float turn = 1.0 - abs( dot( normalize( vViewPosition ), normal ) );
          outgoingLight = gCol; diffuseColor.a = gOp * ( 0.55 + 3.2 * turn * turn * turn ); }
        #include <opaque_fragment>`)},Me};return A={pre:H({colorWrite:!1,depthWrite:!0}),face:he(64,H({depthWrite:!1})),line:he(128,W({color:ne,opacity:Math.min(.75,.1+3.6*v)}))},$.push(A.line),re.set(A.line,.9),A.line.resolution.copy(X.resolution),A.line.linewidth=.9*F(),Ce.set(I,A),A}let ze=T({color:3126106}),Ze=T({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),ct=(v,I)=>new Pi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:vr,side:v,clippingPlanes:[p],stencilFail:I,stencilZFail:I,stencilZPass:I}),ie=ct(xn,Fa),oe=ct(xi,Oa),le=new qi(1,1),xe=W({transparent:!1,depthWrite:!0,clippingPlanes:[]});$.push(xe);let Ne=new ls(new $i,xe),ge=new ls(new $i,Z);for(let v of[Ne,ge])v.renderOrder=1e7,v.frustumCulled=!1,v.visible=!1,s.add(v);let ue=new vn;s.add(ue);let be=(v,I)=>T({color:v,emissive:v,emissiveIntensity:.35,transparent:!0,opacity:I,depthWrite:!1,polygonOffsetUnits:-4}),ve=be(15764480,.85),dt=be(16101441,.45),V=be(16761963,.32),je=W({color:15227148,transparent:!1}),$e=W({color:16097024,transparent:!1});$.push(je,$e);let D={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new ut(1,0,0),at:0,flip:!1,preset:-1},J={target:new ut,dist:100,q:new oi,R:50,C:new ut},De=new fn,ke=new ut,C=[],S=null,z=[],me=null,se=!0,fe=[-1,1],tt=!1,Be={},Fe=(v,I)=>(Be[v]||[]).forEach(A=>A(I)),bt=()=>{se=!0,Fe("change")};function Oe(){let v=getComputedStyle(n),I=(A,H)=>v.getPropertyValue(A).trim()||H;s.background=new wt(e.background||I("--cv-view","#dfe3e8")),X.color.set(I("--cv-edge","#2b3033")),Z.color.set(I("--cv-soft-edge","#9aa3a8")),xe.color.set(I("--cv-cut","#000000")),ne.set(ae(s.background)<.25?"#b4c6cc":"#43535a");for(let A of Ce.values())A.line.color.copy(ne);Pe(),Fe("theme")}let Qe=.42,ht=.27,ae=v=>.2126*v.r+.7152*v.g+.0722*v.b;function ye(v,I){let A=new wt(v),H=ae(A);if(!I||H>=Qe)return A;let ce=ht+H*(Qe-ht)/Qe-H;return A.setRGB(Math.min(1,A.r+ce),Math.min(1,A.g+ce),Math.min(1,A.b+ce))}function Pe(){let v=ae(s.background)<.25;for(let I of z)I.sm.color.copy(ye(I.p.c,v)),I.vc&&(I.vcM.color.copy(ye(I.vc,v&&!D.photo)),D.photo&&I.vcM.color.convertSRGBToLinear()),I.capMat.color.copy(ye(I.vc||I.p.c,v&&!D.photo)).multiplyScalar(.92),D.photo&&I.capMat.color.convertSRGBToLinear();se=!0}let Xe=null;function Je(){let v=new $s,I=new _r(100,32,16),A=I.attributes.position,H=[];for(let Ve=0;Ve<A.count;Ve++){let He=.5+.5*A.getZ(Ve)/100;H.push(.16+.5*He,.17+.5*He,.19+.52*He)}I.setAttribute("color",new $t(H,3)),v.add(new Yt(I,new Pi({vertexColors:!0,side:xn})));let ce=(Ve,He,Ee,We,lt,xt)=>{let st=new Yt(new qi(Ve,He),new Pi({color:new wt(xt,xt,xt),side:Nn}));st.position.set(Ee,We,lt),st.lookAt(0,0,0),v.add(st)};ce(60,40,0,40,70,6),ce(40,30,-70,-30,20,3),ce(40,30,75,-20,10,2.5),ce(80,20,0,60,-60,1.2);let Me=new nr(t),Ge=Me.fromScene(v,.035).texture;return Me.dispose(),Ge}function q(v){let[I,A,H]=i_(v);return new br({color:new wt(I||v.c).convertSRGBToLinear(),metalness:A,roughness:H,clearcoat:A?0:.25,clearcoatRoughness:.4,transparent:v.a<1,opacity:v.a,depthWrite:v.a>=1,side:Nn,clippingPlanes:[p],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Te(v){D.photo=!!v,v&&!Xe&&(Xe=Je()),t.toneMapping=v?wo:yi,t.toneMappingExposure=.85,t.outputColorSpace=v?zn:Ii,t.shadowMap.enabled=v,s.environment=v?Xe:null,u.castShadow=v,u.intensity=v?1.5:c.sun,d.intensity=v?.25:c.hemi,h.intensity=v?0:c.fill;for(let I of z)v&&!I.pm&&(I.pm=q(I.p)),I.base=v?I.pm:I.sm,I.mat!==ze&&(I.mat=I.base),I.mesh.material=I.mat,I.mesh.castShadow=I.mesh.receiveShadow=v&&I.p.a>=1;Pe(),s.traverse(I=>{I.material&&(I.material.needsUpdate=!0)}),Nt(),Re()}let K={l:0,r:0,t:0,b:0};function we(v={}){Object.assign(K,{l:0,r:0,t:0,b:0},v),Re()}function Re(){let v=n.clientWidth||1,I=n.clientHeight||1,A=v/I,H=new ut(0,0,1).applyQuaternion(J.q),ce=J.dist*Math.tan(dh/2),Me=J.R*(1+1.3*D.explode)*(b()||k()?2:1);a=D.ortho?o:r;let Ge=J.target.distanceTo(J.C),Ve=D.ortho?Math.max(J.dist,4*Me+Ge):J.dist;a.position.copy(J.target).addScaledVector(H,Ve),a.quaternion.copy(J.q);let He=Ve+H.dot(new ut().subVectors(J.target,J.C));D.ortho?Object.assign(o,{left:-ce*A,right:ce*A,top:ce,bottom:-ce,near:Math.max(.01,He-3*Me),far:He+4*Me}):Object.assign(r,{aspect:A,near:He>3.2*Me?He-3*Me:Math.max(.05,Math.min(Ve,Math.max(He,0))/300),far:He+4*Me}),K.r||K.l||K.t||K.b?a.setViewOffset(v,I,(K.r-K.l)/2,(K.b-K.t)/2,v,I):a.view&&a.clearViewOffset(),a.updateProjectionMatrix(),a.updateMatrixWorld();let Ee=3*2*Math.tan(dh/2)/I;if(E.value=D.ortho?Ee*J.dist:0,y.value=D.ortho?0:Ee,B.value=Math.min(.004*Me,U),f.value=E.value/3,x.value=y.value/3,M.value=5*B.value,u.position.copy(a.position).addScaledVector(new ut().setFromMatrixColumn(a.matrixWorld,0),-.4*Ve).addScaledVector(new ut().setFromMatrixColumn(a.matrixWorld,1),.6*Ve),u.target.position.copy(J.target),u.target.updateMatrixWorld(),h.position.copy(a.position).addScaledVector(new ut().setFromMatrixColumn(a.matrixWorld,0),.7*Ve).addScaledVector(new ut().setFromMatrixColumn(a.matrixWorld,1),-.3*Ve),h.target.position.copy(J.target),h.target.updateMatrixWorld(),D.photo){let We=u.shadow.camera;We.left=We.bottom=-1.3*Me,We.right=We.top=1.3*Me,We.near=.1,We.far=2*Ve+6*Me,We.updateProjectionMatrix()}bt()}let Ye=()=>2*J.dist*Math.tan(dh/2)/(n.clientHeight||1),pt=v=>new ut().setFromMatrixColumn(a.matrixWorld,v);function Ot(v,I,A){let H=Ye();if(A&&!D.ortho){let ce=new ut().subVectors(A,a.position).dot(pt(2))*-1;ce>0&&(H*=ce/J.dist)}J.target.addScaledVector(pt(0),-v*H).addScaledVector(pt(1),I*H),Re()}function Ht(v,I,A,H){if(H){let xt=Math.min(Math.max(J.dist*v,J.R*.002),J.R*30),st=xt/J.dist;J.target.sub(H).multiplyScalar(st).add(H),J.dist=xt,Re();return}let ce=i.getBoundingClientRect(),Me=ce.left+(ce.width+K.l-K.r)/2,Ge=ce.top+(ce.height+K.t-K.b)/2,Ve=(I??Me)-Me,He=(A??Ge)-Ge,Ee=Math.min(Math.max(J.dist*v,J.R*.01),J.R*30),We=1-Ee/J.dist,lt=Ye();J.target.addScaledVector(pt(0),Ve*lt*We).addScaledVector(pt(1),-He*lt*We),J.dist=Ee,Re()}let St=[new ut(1,0,0),new ut(0,1,0),new ut(0,0,1)],nn=new oi,Vt=new oi;function ds(v,I,A){Vt.copy(J.q).invert(),J.q.multiply(nn.setFromAxisAngle(St[1],v)).multiply(nn.setFromAxisAngle(St[0],I)).normalize(),A&&J.target.sub(A).applyQuaternion(Vt.premultiply(J.q)).add(A),Re()}function bi(v){J.q.multiply(nn.setFromAxisAngle(St[2],v)).normalize(),Re()}function qn(v,I,A){J.q.setFromRotationMatrix(new Mt().makeBasis(v,I,A))}let Kt={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function dn(v,I){let A=new ut(...v).normalize(),H=new ut(...I||(Math.abs(A.z)>.99?[0,A.z>0?1:-1,0]:[0,0,1]));Math.abs(A.z)>.99&&!I&&H.set(0,1,0);let ce=new ut().crossVectors(H,A).normalize();H.crossVectors(A,ce),qn(ce,H,A)}function bn(v,I){if(Array.isArray(v))dn(v);else if(Kt[v])dn(Kt[v]);else return!1;return I?Re():$n(),!0}function li(){let v=new Mt().makeRotationFromQuaternion(J.q),I=(Me,Ge)=>{let Ve=-1;for(let He=0;He<3;He++)He!==Ge&&(Ve<0||Math.abs(Me.getComponent(He))>Math.abs(Me.getComponent(Ve)))&&(Ve=He);return[new ut().setComponent(Ve,Me.getComponent(Ve)<0?-1:1),Ve]},[A,H]=I(new ut().setFromMatrixColumn(v,2),-1),[ce]=I(new ut().setFromMatrixColumn(v,1),H);qn(new ut().crossVectors(ce,A),ce,A),Re()}function $n(v){let I=v?new Set(Ie(v)):null;m.updateMatrixWorld(!0),De.makeEmpty();for(let it of z)it.holder.visible&&(!I||I.has(it.k))&&De.expandByObject(it.mesh);De.isEmpty()&&De.setFromObject(m),De.isEmpty()&&De.set(new ut(-50,-50,-50),new ut(50,50,50)),J.target.copy(De.getCenter(new ut));let A=n.clientHeight||1,H=Math.max(80,(n.clientWidth||1)-K.l-K.r),ce=Math.max(80,A-K.t-K.b),Me=H/ce,Ge=new Mt().makeRotationFromQuaternion(J.q),Ve=new ut().setFromMatrixColumn(Ge,0),He=new ut().setFromMatrixColumn(Ge,1),Ee=new ut().setFromMatrixColumn(Ge,2),We=Math.tan(dh/2)*ce/A,lt=1.08,xt=new ut,st=0;for(let it=0;it<8;it++){xt.set(it&1?De.max.x:De.min.x,it&2?De.max.y:De.min.y,it&4?De.max.z:De.min.z).sub(J.target);let et=Math.max(Math.abs(xt.dot(He)),Math.abs(xt.dot(Ve))/Me)*lt;st=Math.max(st,D.ortho?et/We:et/We+xt.dot(Ee))}J.dist=Math.max(st,.001),Re()}let wn=()=>[Math.max(80,(n.clientWidth||1)-K.l-K.r),Math.max(80,(n.clientHeight||1)-K.t-K.b)],Yi=()=>Math.min(...wn())*Ye();function Qn(v,I){J.target.set(...v),J.dist*=I/Yi(),Re()}let ei=null,Yn=null;function Ni(v=!1){let I=p.normal.clone().negate(),A=new ut,H=new ut;Math.abs(I.z)<.7?(H.set(0,0,1),A.crossVectors(H,I).normalize(),H.crossVectors(I,A)):(H.set(0,1,0),A.crossVectors(H,I).normalize(),H.crossVectors(I,A)),qn(A,H,I),Yn=J.q.clone(),D.ortho=!0,v?$n():Re()}function Zi(v,I,A){if(!I)return A.set(0,0,0);let H=v.p.e;return Array.isArray(H)?A.set(H[0],H[1],H[2]).multiplyScalar(I):A.copy(v.center).sub(ke).multiplyScalar(1.2*I)}function Fi(v,I){for(let Ee of[m,l,_])for(;Ee.children.length;)Ee.remove(Ee.children[0]);let A=new Map(z.map(Ee=>[Ee.p.n,Ee.on]));z=[],Ut=[],me=null,Wt=[],kn=null,Sn();let H=Rp(v),ce={};C=[];let Me=new Map;for(let Ee of v.bodies||[]){let We=Ee.joint||null,lt={n:Ee.n,N:null,parent:Me.get(Ee.parent)||null,joint:We,q:We?We.home??0:0,M:new Mt,kids:[]};We&&(lt.o=new ut(...We.o),lt.d=new ut(...We.d).normalize()),C.push(lt),Me.set(Ee.n,lt),lt.parent?.kids.push(lt)}mt(!1),v.parts.forEach((Ee,We)=>{let lt=Ee.c+"|"+Ee.a,xt=ce[lt]||(ce[lt]=T({color:Ee.c,transparent:Ee.a<1,opacity:Ee.a,depthWrite:Ee.a>=1})),st=new vn,it=new vn,et=H[Ee.m],yt=v.meshes[Ee.m].pos;if(Ee.x){it.matrixAutoUpdate=!1,it.matrix.set(...Ee.x);let en=yt,si=Ee.x;yt=new Float32Array(en.length);for(let Ai=0;Ai<en.length;Ai+=3){let g=en[Ai],R=en[Ai+1],L=en[Ai+2];yt[Ai]=si[0]*g+si[1]*R+si[2]*L+si[3],yt[Ai+1]=si[4]*g+si[5]*R+si[6]*L+si[7],yt[Ai+2]=si[8]*g+si[9]*R+si[10]*L+si[11]}}let Lt=D.photo?q(Ee):null,cn=Lt||xt,vt=new Yt(et.geom,cn);vt.renderOrder=Ee.a<1?2:0,vt.castShadow=vt.receiveShadow=D.photo&&Ee.a>=1;let zt=new ls(Cp,X),qt=et.soft?new ls(et.soft,Z):null;zt.frustumCulled=!1,zt.renderOrder=1,qt&&(qt.frustumCulled=!1,qt.renderOrder=1);let Pn=new Yt(et.geom,ie),ii=new Yt(et.geom,oe),Ei=(Ee.t?We+v.parts.length:We)*3;Pn.renderOrder=Ei+1,ii.renderOrder=Ei+2;let gs=new Pi({color:Ee.c,transparent:Ee.a<1,opacity:Ee.a<1?.3:1,depthWrite:Ee.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Eo,stencilFail:tr,stencilZFail:tr,stencilZPass:tr,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Nn,toneMapped:!1}),Ti=new Yt(le,gs);Ti.renderOrder=Ei+3,Ti.onAfterRender=en=>en.clearStencil(),Ti.frustumCulled=!1,it.add(vt,zt,Pn,ii),qt&&it.add(qt),st.add(it),m.add(st),l.add(Ti);let ts=new ut(1/0,1/0,1/0),ns=new ut(-1/0,-1/0,-1/0);for(let en=0;en<yt.length;en+=3)ts.min(new ut(yt[en],yt[en+1],yt[en+2])),ns.max(new ut(yt[en],yt[en+1],yt[en+2]));z.push({k:We,p:Ee,g:et,holder:st,inner:it,mesh:vt,line:zt,soft:qt,sb:Pn,sf:ii,cap:Ti,capMat:gs,mat:cn,base:cn,sm:xt,pm:Lt,world:yt,idx:v.meshes[Ee.m].idx,src:v.meshes[Ee.m],center:ts.clone().add(ns).multiplyScalar(.5),lo:ts,hi:ns,off:new ut,on:I&&A.has(Ee.n)?A.get(Ee.n):Ee.o!==0})});for(let Ee of z)Ee.body=Me.get(Ee.p.k)||null,Ee.holder.matrixAutoUpdate=!1;let Ge=new Set(z.map(Ee=>Ee.p.g+`
`+(Ee.body?.n??"")));for(let Ee of z){let We=Ee.body?.parent;Ee.listedWith=We&&Ee.p.g&&Ge.has(Ee.p.g+`
`+We.n)?We:Ee.body}Tp(z),Pe(),de(),m.updateMatrixWorld(!0);let Ve=new fn;for(let Ee of z)Ve.expandByPoint(Ee.lo),Ve.expandByPoint(Ee.hi);Ve.isEmpty()&&Ve.set(new ut(-1,-1,-1),new ut(1,1,1)),Ve.getCenter(ke);let He=Ve.getSize(new ut).length()||100;J.C.copy(ke),J.R=He/2,le.dispose(),le=new qi(He*3,He*3);for(let Ee of z)Ee.cap.geometry=le;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[v.units]||1),S=v,D.result=v.results?.length?Math.min(I&&D.result>=0?D.result:0,v.results.length-1):-1,D.result>=0&&or(D.result),v._tris=v.parts.reduce((Ee,We)=>Ee+(v.meshes[We.m]?.idx.length||0)/3,0),I?Nt():(ei=null,D.axis="off",D.preset=-1,D.explode=0,Nt(),bn("iso")),Fe("load",v)}let P=new Mt,ee=new Mt;function de(){for(let v of C){if(v.M.copy(v.parent?v.parent.M:P.identity()),!v.joint){v.N&&v.M.multiply(v.N);continue}let I=v.q-(v.joint.home??0);v.joint.type==="slide"?v.M.multiply(ee.makeTranslation(v.d.x*I,v.d.y*I,v.d.z*I)):v.M.multiply(ee.makeTranslation(v.o.x,v.o.y,v.o.z)).multiply(P.makeRotationAxis(v.d,I*Math.PI/180)).multiply(ee.makeTranslation(-v.o.x,-v.o.y,-v.o.z)),v.N&&v.M.multiply(v.N)}}let b=()=>C.some(v=>v.joint&&v.q!==(v.joint.home??0)),k=()=>C.some(v=>v.N);function j(v,I){let A=typeof v=="number"?C.filter(ce=>ce.joint)[v]:C.find(ce=>ce.n===v||ce.joint?.n===v);if(!A?.joint)return!1;let H=A.joint;return A.q=Math.min(H.hi??1/0,Math.max(H.lo??-1/0,+I||0)),de(),Nt(),Re(),Fe("pose",A),!0}let pe=!1;function Le(v){let I=b();for(let A of C)A.joint&&v[A.n]!==void 0&&(A.q=Math.min(A.joint.hi??1/0,Math.max(A.joint.lo??-1/0,+v[A.n]||0)));pe=!0;try{de(),Nt(),I!==b()&&Re()}finally{pe=!1}Fe("pose",null)}function Ie(v){if(v==null)return[];let I=[].concat(v),A=I.filter(Ge=>typeof Ge=="number"),H=I.filter(Ge=>typeof Ge=="string"),ce=H.length?Ap(H):null,Me=new Set(A);return z.filter(Ge=>Me.has(Ge.k)||ce&&ce(...Ep(Ge))).map(Ge=>Ge.k)}function qe(v,I=.08,A){let H=new Set(Ie(v));for(let ce of Ie(A))H.delete(ce);for(let ce of z)ce.gh=H.has(ce.k)?Math.max(.005,+I||.08):0;return Nt(),Sn(),[...H]}function rt(){if(z.some(v=>v.gh)){for(let v of z)v.gh=0;Nt(),Sn()}}function ot(v,{bare:I=[]}={}){let A=new Set(Ie(I)),H=new Map;for(let[ce,Me]of Object.entries(v||{}))for(let Ge of Ie(/^\d+$/.test(ce)?+ce:ce))H.set(Ge,Me);for(let ce of z)ce.vc=H.get(ce.k)||"",ce.noLine=!!(ce.vc&&A.has(ce.k)),ce.vc&&!ce.vcM&&(ce.vcM=T({color:ce.vc,metalness:.05,roughness:.6}));Pe(),Nt()}function Ct(v){let I=k();for(let H of C){let ce=v?.[H.n];H.N=ce?ce.isMatrix4?ce.clone():new Mt().set(...ce):null}let A=pe;pe=!0;try{de(),Nt(),I!==k()&&Re()}finally{pe=A}}let gt=new Map,Gt=new vn;s.add(Gt);function Xt(v,{on:I,keep:A=!1}={}){let H=typeof I=="string"?C.find(Me=>Me.n===I):null,ce=Gt;return typeof I=="string"&&!H&&console.warn(`cadview: addLayer: no body "${I}"`),typeof I=="number"&&z[I]?ce=z[I].inner:H&&(ce=new vn,ce.matrixAutoUpdate=!1,ce.matrix.copy(H.M),Gt.add(ce)),ce.add(v),gt.set(v,{body:H,holder:ce}),se=!0,()=>{gt.delete(v)&&(ce.remove(v),H&&Gt.remove(ce),se=!0,A||v.traverse(Me=>{Me.geometry&&!z.some(Ge=>Ge.g.geom===Me.geometry)&&Me.geometry.dispose(),[].concat(Me.material||[]).forEach(Ge=>Ge.dispose())}))}}function Rt(){for(let v of[...gt.keys()]){let{body:I,holder:A}=gt.get(v);A.remove(v),I&&Gt.remove(A),gt.delete(v)}se=!0}function mt(v=!0){if(Rt(),!!v){for(let I of C)I.N=null;for(let I of z)I.vc="";Pe(),de(),Nt(),Re()}}function ln(v){let I=z.map(ce=>ce.vc),A=C.map(ce=>ce.N),H=[...gt.keys()].map(ce=>[ce,ce.visible]);for(let ce of z)ce.vc="";for(let ce of C)ce.N=null;for(let[ce]of H)ce.visible=!1;Pe(),de();try{return v()}finally{z.forEach((ce,Me)=>{ce.vc=I[Me]}),C.forEach((ce,Me)=>{ce.N=A[Me]});for(let[ce,Me]of H)ce.visible=Me;Pe(),de(),Nt()}}let Pt=new Set,Rn=0,Fn=0;function Mn(v){Pt.add(v);let I=A=>{if(Fn=0,tt||!Pt.size)return;let H=Math.min(.1,Math.max(0,(A-Rn)/1e3)),ce=pe;Rn=A,pe=!0;try{for(let Me of[...Pt])Me(H)===!0&&(se=!0)}finally{pe=ce}Fn=requestAnimationFrame(I)};return Fn||(Rn=performance.now(),Fn=requestAnimationFrame(I)),()=>Pt.delete(v)}let sn=v=>!!v&&!!v.on!==D.under,Ut=[],rn=new Map,on=v=>sn(v)&&!v.see&&!v.vg&&!v.gh;function un(v){let I=rn.get(v.mat);return I||(I=v.mat.clone(),Object.assign(I,{transparent:!0,opacity:.07,depthWrite:!1}),rn.set(v.mat,I)),I}function pn(v,I,A=!1){if(A){let H=Ut.pop();if(!H)return!1;H.vg=!1}else{let H=In(v,I);if(!H)return!1;H.it.vg=!0,Ut.push(H.it)}return Nt(),Sn(),ar(Bo(v,I)),!0}function ti(){if(Ut.length){for(let v of Ut)v.vg=!1;Ut=[];for(let v of rn.values())v.dispose();rn.clear(),Nt(),Sn()}}function wi(v){return v.seeM&&v.seeFor===v.mat||(v.seeM?.dispose(),v.seeFor=v.mat,v.seeM=v.mat.clone(),Object.assign(v.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),v.seeM}let zr=v=>{let I=S.results[D.result];return I.limits?.[v.p.m]??I.limit??1e30},us=v=>D.result>=0&&!!v.src.res?.[D.result];function or(v){let I=S?.results?.[v];if(D.result=I?v:-1,I){w.lo.value=I.lo,w.hi.value=I.hi;let A=new Set;for(let H of z){let ce=H.src.res?.[v],Me=H.g;if(!ce||A.has(Me))continue;A.add(Me);let Ge=Me.geom.getAttribute("rv")||Me.geom.setAttribute("rv",new Qt(new Float32Array(Me.from.length),1)).getAttribute("rv");for(let Ee=0;Ee<Me.from.length;Ee++)Ge.array[Ee]=ce[Me.from[Ee]];Ge.needsUpdate=!0;let Ve=Me.geom.getAttribute("rd")||Me.geom.setAttribute("rd",new Qt(new Float32Array(3*Me.from.length),3)).getAttribute("rd"),He=H.src.mov?.[v];for(let Ee=0;Ee<Me.from.length;Ee++)for(let We=0;We<3;We++)Ve.array[3*Ee+We]=He?He[3*Me.from[Ee]+We]:0;Ve.needsUpdate=!0}}return I?.bends||(D.bend=!1),w.amp.value=D.bend?I.amp||1:0,Nt(),D.result}function Is(v){return D.bend=!!v,or(D.result),D.bend}function Mh(v,I){if(D.result<0)return null;let A=In(v,I);if(!A||!us(A.it)||!A.h.face||D.axis!=="off"&&A.h.face.normal.clone().transformDirection(A.it.mesh.matrixWorld).dot(On.ray.direction)>0)return null;let H=A.it.g.geom,ce=H.getAttribute("position"),Me=H.getAttribute("rv"),Ge=A.h.face,Ve=A.it.mesh.worldToLocal(A.h.point.clone()),He=new ut,Ee=[Ge.a,Ge.b,Ge.c].map(We=>new ut().fromBufferAttribute(ce,We));return vi.getBarycoord(Ve,...Ee,He)?He.x*Me.getX(Ge.a)+He.y*Me.getX(Ge.b)+He.z*Me.getX(Ge.c):null}function Nt(){let v=D.axis!=="off";D.under&&z.every(A=>A.on)&&(D.under=!1,Fe("side","empty"));for(let A of z){Zi(A,D.explode,A.off),A.holder.matrix.makeTranslation(A.off.x,A.off.y,A.off.z),A.body&&A.holder.matrix.premultiply(A.body.M),A.holder.matrixWorldNeedsUpdate=!0,A.holder.visible=sn(A);let H=A.gh&&!A.vg?Ae(A.gh):null;A.mesh.material=A.vg?un(A):H?H.face:A.see?wi(A):A.vc?A.vcM:us(A)?N(zr(A)):A.mat,H&&!A.gp&&(A.gp=new Yt(A.g.geom,H.pre),A.gp.renderOrder=20,A.inner.add(A.gp)),A.gp&&(A.gp.visible=!!H,H&&(A.gp.material=H.pre)),A.mesh.renderOrder=H?21:A.p.a<1?2:0,A.line.material=H?H.line:X,A.line.renderOrder=H?22:1,A.line.visible=H?!D.photo:D.edges&&!D.photo&&A.p.a>=1&&!A.see&&!A.vg&&!(A.vc&&A.noLine)&&!(D.bend&&us(A)),A.line.visible&&A.line.geometry===Cp&&(A.line.geometry=A.g.edgesOf()),A.soft&&(A.soft.visible=A.line.visible&&D.tangent&&!H),A.sb.visible=A.sf.visible=v&&on(A),A.cap.visible=v&&on(A)}for(let{body:A,holder:H}of gt.values())A&&(H.matrix.copy(A.M),H.matrixWorldNeedsUpdate=!0);(Wt.some(A=>!sn(z[A.k]))||kn&&!sn(z[kn.k]))&&(Wt=Wt.filter(A=>sn(z[A.k])),kn&&!sn(z[kn.k])&&(kn=null),Sn(),Fe("selection",Wt));let I=new Map(z.map(A=>[A.p.n,sn(A)]));for(let A of _.children)A.visible=I.has(A.userData.n)?I.get(A.userData.n):!D.under;if(!v)p.normal.set(0,0,-1),p.constant=1e9,Ne.visible=ge.visible=!1;else{m.updateMatrixWorld(!0);let A=new fn().setFromObject(m),H=D.normal,ce=1/0,Me=-1/0;for(let We=0;We<8;We++){let lt=H.x*(We&1?A.max.x:A.min.x)+H.y*(We&2?A.max.y:A.min.y)+H.z*(We&4?A.max.z:A.min.z);ce=Math.min(ce,lt),Me=Math.max(Me,lt)}fe=[ce-.5,Me+.5];let Ge=Math.min(Math.max(D.at,fe[0]),fe[1]),Ve=D.flip?-1:1;p.normal.copy(H).multiplyScalar(Ve),p.constant=-Ve*Ge;let He=H.clone().multiplyScalar(Ge),Ee=He.clone().add(p.normal);for(let We of z)We.cap.position.copy(He),We.cap.lookAt(Ee);cancelAnimationFrame(Hr),Hr=requestAnimationFrame(()=>ks(Ge))}bt()}let Hr=0,Vr=new Float32Array(0),Sh=new Mt,Ji=new ut;function ks(v){let I=(A,H)=>{A.geometry.dispose(),A.geometry=Xa(H.slice()),A.visible=D.axis!=="off"&&H.length>0};Vr=ji(v,A=>sn(A)&&!A.gh),I(Ne,Vr),I(ge,z.some(A=>A.gh)?ji(v,A=>sn(A)&&A.gh):new Float32Array(0)),se=!0}function ji(v,I){let A=D.normal,H=new Float32Array(65536),ce=0,Me=(He,Ee,We,lt,xt,st)=>{let it=lt/(lt-xt);H[ce++]=He[Ee]+(He[We]-He[Ee])*it+st.x,H[ce++]=He[Ee+1]+(He[We+1]-He[Ee+1])*it+st.y,H[ce++]=He[Ee+2]+(He[We+2]-He[Ee+2])*it+st.z},Ge=new Mt,Ve=new ut;for(let He of z){if(!I(He))continue;let Ee=He.holder.matrix;Ge.copy(Ee).invert(),Ve.copy(A).transformDirection(Ge);let We=Ve.x,lt=Ve.y,xt=Ve.z,st=new ut().setFromMatrixPosition(Ee),it=ce,et=He.world,yt=He.idx,Lt={x:0,y:0,z:0},cn=v-A.dot(st);for(let vt=0;vt<yt.length;vt+=3){let zt=yt[vt]*3,qt=yt[vt+1]*3,Pn=yt[vt+2]*3,ii=et[zt]*We+et[zt+1]*lt+et[zt+2]*xt-cn,Ei=et[qt]*We+et[qt+1]*lt+et[qt+2]*xt-cn,gs=et[Pn]*We+et[Pn+1]*lt+et[Pn+2]*xt-cn,Ti=ii>0,ts=Ei>0,ns=gs>0;if(!(Ti===ts&&ts===ns)){if(ce+9>H.length){let en=new Float32Array(H.length*2);en.set(H),H=en}Ti!==ts&&Me(et,zt,qt,ii,Ei,Lt),ts!==ns&&Me(et,qt,Pn,Ei,gs,Lt),ns!==Ti&&Me(et,Pn,zt,gs,ii,Lt)}}if(!Ee.equals(Sh))for(let vt=it;vt<ce;vt+=3)Ji.set(H[vt],H[vt+1],H[vt+2]).applyMatrix4(Ee),H[vt]=Ji.x,H[vt+1]=Ji.y,H[vt+2]=Ji.z}return H.subarray(0,ce)}function Ps(v){if(!v||v.axis==="off"){let I=ei,A=D.axis!=="off"&&I&&Yn&&J.q.angleTo(Yn)<.001;ei=null,D.axis="off",D.preset=-1,A&&(J.q.copy(I.q),J.target.copy(I.t),J.dist=I.d,D.ortho=I.o),Nt(),A&&Re();return}D.axis==="off"&&(ei={q:J.q.clone(),t:J.target.clone(),d:J.dist,o:D.ortho},Yn=null),v.normal?(D.normal.set(...v.normal).normalize(),D.axis="n"):(D.axis=v.axis,D.normal.copy(St["xyz".indexOf(v.axis)])),D.at=v.at??0,D.preset=v.preset??-1,D.flip=v.flip??D.normal.z>.9,Nt(),v.face!==!1&&Ni(!0)}function Eh(v){let I=S?.views?.[v];if(!I)return!1;let A=S.out===-1?-1:1;if(I.normal)Ps({normal:I.normal,at:I.at||0,flip:I.flip,preset:v});else if(I.k==="c")Ps({normal:[0,0,1],at:I.z,flip:A>=0,preset:v});else{let H=(I.deg??90)*Nr/180;Ps({normal:[Math.sin(H),-Math.cos(H),0],at:0,flip:A<=0,preset:v})}return!0}let On=new Sr;function In(v,I,A=!1){let H=i.getBoundingClientRect();On.setFromCamera({x:(v-H.left)/H.width*2-1,y:-(I-H.top)/H.height*2+1},a);let ce=z.filter(He=>on(He)||A&&He.vg),Me=On.intersectObjects(ce.map(He=>He.mesh),!1).filter(He=>p.distanceToPoint(He.point)>=-1e-6),Ge=He=>ce.find(Ee=>Ee.mesh===He.object),Ve=Me.find(He=>Ge(He).p.a>=1)||Me[0];return Ve?{h:Ve,it:Ge(Ve)}:null}function Th(v){typeof v=="string"&&(v=z.find(I=>I.p.n===v)||null),typeof v=="number"&&(v=z[v]||null),pi(v?[{k:v.k,kind:"part"}]:[])}let Wt=[],kn=null,Mi=[],Fo=(v,I)=>v&&I&&v.k===I.k&&v.kind===I.kind&&v.i===I.i&&(v.kind!=="point"||v.p.every((A,H)=>Math.abs(A-I.p[H])<1e-6)),Gr=v=>{if(v._segs)return v._segs;let I=v.edges||v.crease||new Float32Array(0),A=v.soft||new Float32Array(0),H=new Float32Array(I.length+A.length);return H.set(I),H.set(A,I.length),v._segs=H},Wr=(v,I)=>{let A=v.edgeInfo;if(!A)return-1;let H=0,ce=A.length-1;for(;H<ce;){let Me=H+ce+1>>1;A[Me].t0<=I?H=Me:ce=Me-1}return H},Oo=new Mt,ni=new ut,Ls=new ut;function Bo(v,I){let A=In(v,I);if(!A)return null;let H=A.it,ce=H.src,Me=i.getBoundingClientRect(),Ge=v-Me.left,Ve=I-Me.top,He=A.h.face&&A.h.face.normal.clone().transformDirection(H.mesh.matrixWorld).dot(On.ray.direction)>0;if(D.axis!=="off"&&He)return{k:H.k,kind:"part",cut:!0};let Ee=Gr(ce),We=H.mesh.matrixWorld,lt=A.h.distance+.01*J.R;Oo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(We);let xt=(vt,zt)=>(ni.set(Ee[vt],Ee[vt+1],Ee[vt+2]).applyMatrix4(Oo),zt[0]=(ni.x+1)/2*Me.width,zt[1]=(1-ni.y)/2*Me.height,ni.z<=1),st=vt=>(Ls.set(Ee[vt],Ee[vt+1],Ee[vt+2]).applyMatrix4(We),Ls.distanceTo(On.ray.origin)<=lt&&p.distanceToPoint(Ls)>=-1e-6),it={d:5,s:-1,end:null},et=[0,0],yt=[0,0],Lt=D.tangent?Ee.length:(ce.edges||ce.crease||Ee).length;if(ce.edgeInfo){for(let vt of ce.edgeInfo)for(let zt of[vt.t0*6,(vt.t0+vt.n)*6-3]){if(zt>=Lt||!xt(zt,et))continue;let qt=Math.hypot(et[0]-Ge,et[1]-Ve);qt<7&&(!it.end||qt<it.dEnd)&&st(zt)&&(Ls.set(Ee[zt],Ee[zt+1],Ee[zt+2]).applyMatrix4(We),it.end=Ls.toArray().map(Pn=>+Pn.toFixed(5)),it.dEnd=qt)}if(it.end)return{k:H.k,kind:"point",p:it.end};for(let vt=0;vt<Lt;vt+=6){if(!xt(vt,et)||!xt(vt+3,yt))continue;let zt=yt[0]-et[0],qt=yt[1]-et[1],Pn=zt*zt+qt*qt,ii=Pn?Math.max(0,Math.min(1,((Ge-et[0])*zt+(Ve-et[1])*qt)/Pn)):0,Ei=Math.hypot(et[0]+ii*zt-Ge,et[1]+ii*qt-Ve);Ei<it.d&&(st(vt)||st(vt+3))&&(it={d:Ei,s:vt/6})}if(it.s>=0)return{k:H.k,kind:"edge",i:Wr(ce,it.s)}}let cn=uh(ce);return{k:H.k,kind:"face",i:cn.tri[A.h.faceIndex]}}function Xr(v){let I=z[v.k];if(!I)return null;let A=I.src,H=I.mesh.matrixWorld,ce=I.p.n,Me=(st,it=0)=>new ut(st[it],st[it+1],st[it+2]).applyMatrix4(H),Ge=(st,it)=>new ut(st[it],st[it+1],st[it+2]).transformDirection(H),Ve=(st,it)=>{let et=new Float32Array(it.length*3);return it.forEach((yt,Lt)=>{ni.set(st[3*yt],st[3*yt+1],st[3*yt+2]).applyMatrix4(H),et[3*Lt]=ni.x,et[3*Lt+1]=ni.y,et[3*Lt+2]=ni.z}),et};if(v.kind==="point")return{kind:"point",name:ce,p:new ut(...v.p)};if(v.kind==="part"){let st=A.pos,it=new Float32Array(st.length);for(let et=0;et<st.length;et+=3)ni.set(st[et],st[et+1],st[et+2]).applyMatrix4(H),it[et]=ni.x,it[et+1]=ni.y,it[et+2]=ni.z;return{kind:"part",name:ce,...Sp(it,A.idx),pts:it}}if(v.kind==="face"){let st=uh(A).list[v.i];if(!st)return null;let it=new Set;Ip(st,Lt=>{it.add(A.idx[3*Lt]),it.add(A.idx[3*Lt+1]),it.add(A.idx[3*Lt+2])});let et=st.v,yt={kind:"face",name:ce,type:st.type,area:st.size,pts:Ve(A.pos,[...it])};return st.type==="p"?Object.assign(yt,{o:Me(et),n:Ge(et,3)}):st.type==="c"?Object.assign(yt,{o:Me(et),d:Ge(et,3),r:et[6],inner:!!et[7]}):st.type==="k"?Object.assign(yt,{o:Me(et),d:Ge(et,3),half:et[6],inner:!!et[7]}):st.type==="s"?Object.assign(yt,{o:Me(et),r:et[3],inner:!!et[4]}):st.type==="t"&&Object.assign(yt,{o:Me(et),d:Ge(et,3),R:et[6],r:et[7]}),yt}let He=A.edgeInfo?.[v.i];if(!He)return null;let Ee=Gr(A),We=[];for(let st=He.t0;st<He.t0+He.n;st++)We.push(2*st,2*st+1);let lt=He.v,xt={kind:"edge",name:ce,type:He.type,length:He.size,pts:Ve(Ee,We)};return He.type==="l"?Object.assign(xt,{a:Me(lt),b:Me(lt,3)}):He.type==="c"&&Object.assign(xt,{o:Me(lt),d:Ge(lt,3),r:lt[6]}),xt}function an(v,I){let A=z[v.k];if(!sn(A)||A.vg||A.gh)return null;if(v.kind==="part"){let H=new Yt(A.g.geom,I?dt:ve);return H.renderOrder=5,[A,H]}if(v.kind==="face"){let H=uh(A.src).list[v.i];if(!H)return null;let ce=A.g.geom,Me=ce.index.array,Ge=H.tris?H.tris.length:H.n,Ve=new Uint32Array(Ge*3),He=0;Ip(H,lt=>{Ve[He++]=Me[3*lt],Ve[He++]=Me[3*lt+1],Ve[He++]=Me[3*lt+2]});let Ee=new hn;Ee.setAttribute("position",ce.attributes.position),Ee.setAttribute("normal",ce.attributes.normal),Ee.setIndex(new Qt(Ve,1));let We=new Yt(Ee,I?dt:ve);return We.renderOrder=5,We.userData.own=!0,[A,We]}if(v.kind==="edge"){let H=A.src.edgeInfo?.[v.i];if(!H)return null;let ce=new ls(Xa(Gr(A.src).slice(H.t0*6,(H.t0+H.n)*6)),I?$e:je);return ce.renderOrder=6,ce.frustumCulled=!1,ce.userData.own=!0,[A,ce]}return null}function Sn(){for(let I of Mi)if(I.parent?.remove(I),I.userData.own){let A=I.geometry;A.index&&(A.deleteAttribute("position"),A.deleteAttribute("normal")),A.dispose()}Mi.length=0;let v=new Set(Wt.filter(I=>I.kind!=="part").map(I=>I.k));for(let I of Wt)I.kind==="part"&&v.delete(I.k);for(let I of v){let A=z[I];if(sn(A)&&!A.vg&&!A.gh&&!us(A)){let H=new Yt(A.g.geom,V);H.renderOrder=4,A.inner.add(H),Mi.push(H)}}for(let[I,A]of[...Wt.map(H=>[H,!1]),...kn&&!(kn.kind==="face"&&us(z[kn.k]))&&!Wt.some(H=>Fo(H,kn))?[[kn,!0]]:[]]){let H=an(I,A);H&&(H[0].inner.add(H[1]),Mi.push(H[1]))}me=Wt.length===1&&Wt[0].kind==="part"?z[Wt[0].k]:null,se=!0}function pi(v){Wt=v.filter(A=>z[A.k]),Sn(),Fe("selection",Wt);let I=Wt.length?z[Wt[Wt.length-1].k]:null;Fe("select",I?{name:I.p.n,group:I.p.g,index:I.k}:null)}function Ja(v){if(!v)return;let I=Wt.findIndex(A=>Fo(A,v));pi(I>=0?Wt.filter((A,H)=>H!==I):[...Wt,v])}function ar(v){Fo(v,kn)||!v&&!kn||(kn=v,Sn(),Fe("hover",v))}let zo=v=>{let I=i.getBoundingClientRect(),A=v.clone().project(a);return[(A.x+1)/2*I.width,(1-A.y)/2*I.height]};function ja(v,I,A){let H=i.getBoundingClientRect(),ce=v-H.left,Me=I-H.top,Ge=In(v,I),Ve=null,He=!1,Ee=!1;if(D.axis!=="off"&&Ge){let We=On.ray.intersectPlane(p,new ut);We&&We.distanceTo(On.ray.origin)<Ge.h.distance-1e-6&&Ge.h.face.normal.clone().transformDirection(Ge.h.object.matrixWorld).dot(On.ray.direction)>0&&(Ve=We,He=!0)}if(!Ve&&Ge&&(Ve=Ge.h.point.clone()),!Ve)return null;if(!A){let We=10,lt=null,xt=12*Ye(),st=yt=>{let[Lt,cn]=zo(yt),vt=Math.hypot(Lt-ce,cn-Me);vt<We&&(We=vt,lt=yt)};if(Ge&&!He){let yt=Ge.h.object.geometry.attributes.position,Lt=Ge.h.face;for(let cn of[Lt.a,Lt.b,Lt.c])st(new ut().fromBufferAttribute(yt,cn).applyMatrix4(Ge.h.object.matrixWorld))}let it=Ne.visible&&Vr.length?Vr:null,et=(yt,Lt)=>yt.set(it[3*Lt],it[3*Lt+1],it[3*Lt+2]);if(it)for(let yt=0;yt<it.length/3;yt++){let Lt=et(new ut,yt);Lt.distanceTo(Ve)<xt&&st(Lt)}if(!lt&&it){let yt=xt,Lt=new ut,cn=new ut,vt=new ut,zt=new ut;for(let qt=0;qt+1<it.length/3;qt+=2){et(Lt,qt),et(cn,qt+1),zt.subVectors(cn,Lt);let Pn=Math.max(0,Math.min(1,zt.lengthSq()?vt.subVectors(Ve,Lt).dot(zt)/zt.lengthSq():0));vt.copy(Lt).addScaledVector(zt,Pn);let ii=vt.distanceTo(Ve);ii<yt&&(yt=ii,lt=vt.clone())}}lt&&(Ve=lt.clone(),Ee=!0)}return{p:Ve,part:Ge?Ge.it.p.n:"",onCut:He,snapped:Ee}}function Ka(v){for(;_.children.length;)_.remove(_.children[0]);for(let lt of z)lt.mat=lt.base,lt.mesh.material=lt.base;if(!v)return Nt(),null;let I=lt=>lt.h||JSON.stringify([lt.m,lt.x,lt.c]),A=lt=>{let xt={};return lt.map(st=>{let it=st.g+"/"+st.n;return xt[it]=(xt[it]||0)+1,[it+"#"+xt[it],st]})},H=A(S.parts),ce=A(v.parts),Me=new Map(H.map(([lt,xt])=>[xt,lt])),Ge=new Map(ce),Ve=new Map(H),He=0,Ee=0;for(let lt of z){let xt=Ge.get(Me.get(lt.p));(!xt||I(xt)!==I(lt.p)||!lt.p.h&&v.meshes[xt.m]?.pos.length!==S.meshes[lt.p.m].pos.length)&&(lt.mat=ze,lt.mesh.material=ze,He++)}let We=Rp(v);for(let[lt,xt]of ce){let st=Ve.get(lt);if(st&&I(st)===I(xt)&&(xt.h||v.meshes[xt.m].pos.length===S.meshes[st.m].pos.length))continue;Ee++;let it=new vn,et=new vn;xt.x&&(et.matrixAutoUpdate=!1,et.matrix.set(...xt.x));let yt=new Yt(We[xt.m].geom,Ze);yt.renderOrder=3,et.add(yt),it.add(et),it.userData.n=xt.n,_.add(it)}return Nt(),{added:He,removed:Ee}}let Qa=(v,I)=>{let A=i.getBoundingClientRect(),H=Math.max(28,.08*Math.min(A.width,A.height));return v-A.left<H||A.right-v<H||I-A.top<H||A.bottom-I<H},qr=(v,I)=>{let A=i.getBoundingClientRect();return Math.atan2(I-A.top-A.height/2,v-A.left-A.width/2)},Ds=v=>Math.atan2(Math.sin(v),Math.cos(v)),Us=(v,I)=>{let A=Vo()?null:In(v,I);return A?A.h.point.clone():null},En=null,fs=null,cr=!1,Bt=null,ps=null;function Ah(v,I){let A=i.getBoundingClientRect(),H=Math.abs(I.x-v.x),ce=Math.abs(I.y-v.y);if(H<6||ce<6)return;let Me=(v.x+I.x)/2,Ge=(v.y+I.y)/2,Ve=Us(Me,Ge);Ot(A.left+A.width/2-Me,A.top+A.height/2-Ge,Ve),Ht(Math.max(H/A.width,ce/A.height),A.left+A.width/2,A.top+A.height/2,Ve&&Ve.clone())}let mn=new Map,Bn=null,Ns=0,Fs=0,Ho=0,ms=0,Os=null,$r=0,Vo=()=>(S?._tris||0)>(e.hoverLimit??1e7);function Ch(v,I){Os=[v,I],!($r||e.hover===!1)&&($r=requestAnimationFrame(()=>{$r=0,!(!Os||mn.size||Vo())&&ar(Bo(...Os))}))}let Ki=e.rim!==!1;i.addEventListener("contextmenu",v=>v.preventDefault()),i.addEventListener("pointerdown",v=>{v.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(v.pointerId)}catch{}if(mn.set(v.pointerId,{x:v.clientX,y:v.clientY}),Ns=0,ms=v.button,mn.size===1&&cr&&v.button===0){Bn="box",Bt={x:v.clientX,y:v.clientY},ps=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(ps);return}if(mn.size===1&&(Bn=v.button===1||v.shiftKey||v.button===2&&(v.ctrlKey||v.metaKey)?"pan":v.altKey||Ki&&Qa(v.clientX,v.clientY)?"roll":"orbit"),mn.size===1)Bn!=="roll"&&(En=Us(v.clientX,v.clientY));else{Bn="pinch";let I=[...mn.values()];Fs=Math.hypot(I[0].x-I[1].x,I[0].y-I[1].y),Ho=Math.atan2(I[1].y-I[0].y,I[1].x-I[0].x)}n.classList.toggle("cv-rolling",Bn==="roll")}),i.addEventListener("mousedown",v=>{v.button===1&&v.preventDefault()});let ec=(v,I)=>{Zn={x:v,y:I}},Zn=null,Qi=null,Go=null,Wo=0;window.addEventListener("keydown",lr),window.addEventListener("keyup",lr),window.addEventListener("blur",ti);function lr(v){v.key==="Alt"&&(Zn&&v.preventDefault(),v.type==="keyup"&&ti())}i.addEventListener("pointermove",v=>{ec(v.clientX,v.clientY),Ut.length&&!mn.size&&(v.altKey?Wo||(Wo=requestAnimationFrame(()=>{Wo=0,Zn&&Ut.length&&!In(Zn.x,Zn.y,!0)&&ti()})):ti());let I=mn.get(v.pointerId);if(!I){mn.size||(Ki&&n.classList.toggle("cv-rim",Qa(v.clientX,v.clientY)),v.pointerType==="mouse"&&Ch(v.clientX,v.clientY));return}let A=v.clientX-I.x,H=v.clientY-I.y,ce=qr(I.x,I.y);if(I.x=v.clientX,I.y=v.clientY,Ns+=Math.abs(A)+Math.abs(H),Bn==="box"){let Me=n.getBoundingClientRect();Object.assign(ps.style,{left:Math.min(Bt.x,I.x)-Me.left+"px",top:Math.min(Bt.y,I.y)-Me.top+"px",width:Math.abs(I.x-Bt.x)+"px",height:Math.abs(I.y-Bt.y)+"px"})}else if(Bn==="orbit")ds(-A*.0075,-H*.0075,En);else if(Bn==="roll")bi(Ds(qr(I.x,I.y)-ce));else if(Bn==="pan")Ot(A,H,En);else if(Bn==="pinch"&&mn.size>=2){let Me=[...mn.values()],Ge=Math.hypot(Me[0].x-Me[1].x,Me[0].y-Me[1].y),Ve=Math.atan2(Me[1].y-Me[0].y,Me[1].x-Me[0].x);bi(Ds(Ve-Ho)),Ho=Ve,Ot(A/2,H/2),Fs>0&&Ge>0&&Ht(Fs/Ge,(Me[0].x+Me[1].x)/2,(Me[0].y+Me[1].y)/2),Fs=Ge}}),i.addEventListener("pointerleave",()=>{mn.size||n.classList.remove("cv-rim"),Os=null,Zn=null,ti(),ar(null)});let Xo=v=>{if(!mn.has(v.pointerId))return;if(Bn==="box"){let A=mn.get(v.pointerId);mn.delete(v.pointerId);try{i.releasePointerCapture(v.pointerId)}catch{}ps?.remove(),ps=null,Bn=null,nc.zoomBox(!1),v.type==="pointerup"&&Ah(Bt,A);return}let I=mn.size===1&&Ns<6&&v.type==="pointerup";mn.delete(v.pointerId);try{i.releasePointerCapture(v.pointerId)}catch{}Bn=mn.size===1?"orbit":null,En=null,n.classList.remove("cv-rolling"),I&&ms===1?Qi&&v.timeStamp-Qi.t<450&&Math.hypot(v.clientX-Qi.x,v.clientY-Qi.y)<8?(Qi=null,$n()):Qi={x:v.clientX,y:v.clientY,t:v.timeStamp}:Qi=null,I&&ms===2?Fe("menu",{x:v.clientX,y:v.clientY}):I&&ms===0&&Fe("tap",{x:v.clientX,y:v.clientY,shift:v.shiftKey,ctrl:v.ctrlKey||v.metaKey})};i.addEventListener("pointerup",Xo),i.addEventListener("pointercancel",Xo),i.addEventListener("lostpointercapture",Xo),i.addEventListener("wheel",v=>{if(v.altKey&&!v.ctrlKey&&!v.metaKey){v.preventDefault();let A=v.deltaY||v.deltaX;if(!A)return;let H=Go;if(!H||v.timeStamp-H.t>150||Math.sign(A)!==H.s)Go={t:v.timeStamp,s:Math.sign(A),sum:0,last:v.timeStamp};else{if(H.t=v.timeStamp,H.sum+=Math.abs(A)*(v.deltaMode===1?16:1),H.sum<60||v.timeStamp-H.last<90)return;H.sum=0,H.last=v.timeStamp}pn(v.clientX,v.clientY,A>0);return}if(e.wheel==="ctrl"&&!v.ctrlKey&&!v.metaKey&&!document.fullscreenElement?.contains(n))return;v.preventDefault();let I=v.deltaY*(v.deltaMode===1?16:v.deltaMode===2?120:1);(!fs||Math.hypot(v.clientX-fs.x,v.clientY-fs.y)>3||v.timeStamp-fs.t>400)&&(fs={x:v.clientX,y:v.clientY,p:Us(v.clientX,v.clientY)}),fs.t=v.timeStamp,Ht(Math.exp(Math.max(-150,Math.min(150,I))*(v.ctrlKey?.012:.0016)),v.clientX,v.clientY,fs.p)},{passive:!1}),i.addEventListener("dblclick",()=>{D.axis!=="off"&&(D.flip=!D.flip,Nt(),Ni())});for(let[v,I]of[[X,1.1],[Z,1],[xe,1.8],[je,3],[$e,2.5]])re.set(v,I);let qo=()=>{let v=n.clientWidth,I=n.clientHeight;if(!v||!I)return;t.setSize(v,I,!1);let A=t.getDrawingBufferSize(new ft);for(let H of $)H.resolution.copy(A),H.linewidth=(re.get(H)||1)*F();Re()},Tn=new ResizeObserver(qo);Tn.observe(n),function v(){tt||(requestAnimationFrame(v),se&&(se=!1,t.render(s,a),Fe("frame")))}(),qo();let Si=v=>+v.toFixed(4),es=()=>{let v=new Map;for(let I of z)I.gh&&v.set(I.gh,[...v.get(I.gh)||[],I.k]);return v.size?[...v]:void 0};function $o(){return{q:J.q.toArray().map(Si),t:J.target.toArray().map(Si),d:Si(J.dist),o:D.ortho?1:0,e:D.edges?1:0,te:D.tangent?1:0,ph:D.photo?1:0,r:S?.results?.length?D.result:void 0,x:Si(D.explode),s:D.axis==="off"?null:{n:D.normal.toArray().map(Si),at:Si(D.at),f:D.flip?1:0,p:D.preset},hide:z.filter(v=>!v.on).map(v=>v.k),see:z.filter(v=>v.see).map(v=>v.k),gh:es(),pose:b()?Object.fromEntries(C.filter(v=>v.joint).map(v=>[v.n,Si(v.q)])):void 0}}function tc(v){if(v){if(v.s!==void 0&&(ei=null),v.q&&J.q.fromArray(v.q).normalize(),v.t&&J.target.fromArray(v.t),v.d&&(J.dist=v.d),v.o!==void 0&&(D.ortho=!!v.o),v.e!==void 0&&(D.edges=!!v.e),v.te!==void 0&&(D.tangent=!!v.te),v.x!==void 0&&(D.explode=v.x),v.hide){let I=new Set(v.hide);for(let A of z)A.on=!I.has(A.k)}if(v.see){let I=new Set(v.see);for(let A of z)A.see=I.has(A.k)}for(let I of z)I.gh=0;for(let[I,A]of v.gh||[])for(let H of A)z[H]&&(z[H].gh=I);for(let I of C)I.joint&&(I.q=v.pose?.[I.n]??I.joint.home??0);de(),v.r!==void 0&&v.r!==D.result&&or(v.r),v.s?(D.normal.fromArray(v.s.n),D.axis="n",D.at=v.s.at,D.flip=!!v.s.f,D.preset=v.s.p??-1):v.s===null&&(D.axis="off"),v.ph!==void 0&&!!v.ph!==D.photo&&Te(!!v.ph),Nt(),Re()}}let nc={THREE:Kd,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return S},get items(){return z},state:D,cam:J,clip:p,cutLines:Ne,cutFaint:ge,get cutRange(){return fe},edgeMat:X,load(v,I={}){Fi(v,!!I.keepView)},view:bn,fit:$n,snap:li,turn:ds,roll:bi,pan:Ot,zoom:Ht,faceCut:Ni,section:Ps,preset:Eh,place:Re,tint:Pe,get beforeCut(){return ei},set beforeCut(v){ei=v},setExplode(v){D.explode=+v||0,Nt(),Re()},setEdges(v){D.edges=!!v,Nt()},setTangent(v){D.tangent=!!v,Nt()},setPhoto:Te,setOrtho(v){D.ortho=!!v,Re()},setCut(v){D.at=v,D.preset=-1,Nt()},flipCut(){D.flip=!D.flip,Nt()},show(v,I=!0){let A=new Set([].concat(v));for(let H of z)(A.has(H.p.n)||A.has(H.k))&&(H.on=I);Nt()},showAll(){for(let v of z)v.on=!0;Nt()},setSeeThrough(v,I){for(let A of[].concat(v))z[A]&&(z[A].see=!!I);Nt()},clearSeeThrough(){for(let v of z)v.see=!1;Nt()},get zoomBoxArmed(){return cr},emit:Fe,get hovered(){return kn},get bodies(){return C},get joints(){return C.filter(v=>v.joint).map(v=>({n:v.joint.n||v.n,body:v.n,q:v.q,lo:v.joint.lo??-180,hi:v.joint.hi??180,home:v.joint.home??0,type:v.joint.type||"turn"}))},match:Ie,pathOf:ko,ghost:qe,unghost:rt,setPartColor:ot,setBodyNudge:Ct,addLayer:Xt,clearModuleLook:mt,plainly:ln,onFrame:Mn,setInset:we,get inset(){return{...K}},get layers(){return[...gt.keys()]},standard:T,lookFrom:dn,freeSize:wn,spanNow:Yi,frameAt:Qn,setPose:Le,get moving(){return pe},setJoint:j,resetPose(){for(let v of C)v.joint&&(v.q=v.joint.home??0);de(),Nt(),Re(),Fe("pose",null)},zoomBox(v=!0){cr=!!v,n.classList.toggle("cv-boxing",cr)},only(v){let I=new Set([].concat(v));for(let A of z)A.on=I.has(A.p.n)||I.has(A.k);Nt()},refresh:Nt,shown:sn,get under(){return D.under},setUnder(v){return v&&z.every(I=>I.on)?!1:(!!v!==D.under&&(ti(),D.under=!!v,Nt(),Fe("side",D.under?"under":"up")),!0)},ghostStep(v){return Zn?pn(Zn.x,Zn.y,v):!1},clearGhosts:ti,get ghosts(){return Ut.map(v=>v.k)},setResult:or,setBend:Is,valueAt:Mh,limitOf:zr,resultOn:us,select:Th,hitAt:In,pointAt:ja,pickAt:Bo,toScreen:zo,perPixel:Ye,compare:Ka,getState:$o,setState:tc,theme:Oe,get picked(){return me},get selection(){return Wt},setSelection:pi,toggle:Ja,hover:ar,entity:Xr,marks:Mi,facesOf:uh,clearSelection(){pi([])},on(v,I){return(Be[v]||(Be[v]=[])).push(I),()=>{Be[v]=Be[v].filter(A=>A!==I)}},redraw(){se=!0},renderNow(){t.render(s,a)},dispose(){tt=!0,window.removeEventListener("keydown",lr),window.removeEventListener("keyup",lr),window.removeEventListener("blur",ti),Tn.disconnect(),t.dispose(),i.remove()}};return nc}var s_=2*Math.PI;function r_(n,e,t=0){if(n.q){let r=n.q.length,o=(e%1+1)%1*r,a=Math.floor(o)%r;return n.q[a]+(n.q[(a+1)%r]-n.q[a])*(o-Math.floor(o))}let i=Math.sin(s_*(n.x||1)*e+(n.ph||0)*Math.PI/180),s=n.k?Math.tanh(n.k*i)/Math.tanh(n.k):i;return(n.c??t)+(n.a||0)*s}function o_(n,e,t={}){return Object.fromEntries(Object.entries(n.joints||{}).map(([i,s])=>[i,r_(s,e,t[i])]))}var iu=[.25,.5,1,2];function Pp({v:n,view:e,host:t,el:i,btn:s,ibtn:r,press:o,compact:a}){let c=[],d=null,u=null,h=!1,p=0,m=1,l=0,_={},x=!1,f=s("","Play or pause. Paused, the pose stays: turn it, cut it, measure it",{class:"cv-playbtn","data-key":"Shift+Space","aria-pressed":"false",onclick:()=>re()}),M=i("i",{"aria-hidden":"true"}),T=i("span");f.append(M,T);let w=i("select",{"aria-label":"Motion",hidden:!0,onchange:()=>{y(c[+w.value]),u!==null&&B(u)}}),O=i("input",{type:"range",min:0,max:1,step:.001,value:0,"aria-label":"Where in the cycle","data-tip":"Where in the cycle: drag to look at one moment",oninput:()=>{Z(),B(+O.value)}}),N=s("1\xD7","Speed: click for the next one",{class:"cv-rate",onclick:()=>{m=iu[(iu.indexOf(m)+1)%iu.length],E()}}),F=r("undo","Back to rest: every joint as in the file",{label:"Back to rest",onclick:()=>{Z(),u=null,n.resetPose(),E()}}),U=i("div",{class:"cv-play",role:"group","aria-label":"Motion",hidden:!0},f,...a?[]:[w,O,N,F]);e.append(U);function E(){let $=!!c.length;U.hidden=!$,t.classList.toggle("cv-hasplay",$),$&&(o(f,h),f.classList.toggle("on",h),T.textContent=c.length>1&&!a?h?"Pause":"Play":d.n,f.setAttribute("aria-label",(h?"Pause: ":"Play: ")+d.n),d.note&&(f.dataset.tip=d.note),O.value=u??0,N.textContent=m+"\xD7",F.disabled=u===null)}function y($){d=$,_=Object.fromEntries(n.joints.map(he=>[he.body,he.home])),w.value=c.indexOf($),E()}function B($){u=($%1+1)%1,x=!0,n.setPose(o_(d,u,_)),x=!1,O.value=u,F.disabled=!1}function W($){if(!h)return;l=requestAnimationFrame(W);let he=Math.min(100,$-p)/1e3;p=$,B(u+he*(d.hz||.5)*m)}function X(){!d||h||(h=!0,u??(u=0),p=performance.now(),l=requestAnimationFrame(W),E())}function Z(){h&&(h=!1,cancelAnimationFrame(l),n.refresh(),E())}function re(){h?Z():X()}return n.on("pose",()=>{x||(Z(),u=null,E())}),{load($,he){let ne=new Set(n.joints.map(Ze=>Ze.body)),Ce=d?.n,Ae=h,ze=u;if(c=(he||$.motions||[]).filter(Ze=>{let ct=Object.keys(Ze.joints||{}).filter(ie=>!ne.has(ie));return ct.length&&console.warn(`cadview: motion "${Ze.n}" names joints this model does not have: ${ct.join(", ")}`),Object.keys(Ze.joints||{}).some(ie=>ne.has(ie))}),h=!1,cancelAnimationFrame(l),u=null,d=null,w.textContent="",w.hidden=c.length<2,c.forEach((Ze,ct)=>w.append(i("option",{value:ct,text:Ze.n}))),c.length){let Ze=c.find(ct=>ct.n===Ce);y(Ze||c[0]),Ze&&ze!==null&&(B(ze),Ae&&X())}E()},toggle:re,start:X,stop:Z,play($){Z(),y($),X()},get playing(){return h},get motions(){return c},get at(){return u},seek($){Z(),d&&(B($),E())}}}async function $a(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=n.host.clientWidth||800,d=n.host.clientHeight||600,u=e.scale||2,h=Math.round((e.width||c)*u),p=Math.round((e.height||d)*u),m=Math.min(1,a/h,a/p,Math.sqrt(4e7/(h*p)));if(m<1){if(e.ortho)throw new Error(`${h} x ${p} px is more than this browser renders (${a} px a side)`);h=Math.floor(h*m),p=Math.floor(p*m),u*=m}let l=e.ink??Math.max(1,.9*u),_=Math.cos((e.crease??28)*Math.PI/180),x=e.background??"#ffffff",f=x==="transparent",M=n.camera,T={l:M.left,r:M.right,t:M.top,b:M.bottom,a:M.aspect};if(e.ortho){let ae=t.Vector3,ye=e.ortho,Pe=new ae(...ye.center),Xe=new ae(...ye.look).normalize(),Je=new ae(...ye.up).normalize(),q=h/2/ye.pxPerUnit,Te=p/2/ye.pxPerUnit,K=new t.Box3;for(let pt of n.items)pt.holder.visible&&K.expandByObject(pt.holder);let we=K.isEmpty()?1e3:K.getSize(new ae).length()+Pe.distanceTo(K.getCenter(new ae)),Re=2*we+10;M=new t.OrthographicCamera(-q,q,Te,-Te,.1,2*Re+2*we),M.position.copy(Pe).addScaledVector(Xe,-Re),M.up.copy(Je),M.lookAt(Pe),M.updateProjectionMatrix(),M.updateMatrixWorld();let Ye=s.children.find(pt=>pt.isDirectionalLight);Ye&&(Ye.position.copy(M.position).addScaledVector(new ae().setFromMatrixColumn(M.matrixWorld,0),-.4*Re).addScaledVector(new ae().setFromMatrixColumn(M.matrixWorld,1),.6*Re),Ye.target.position.copy(Pe),Ye.target.updateMatrixWorld())}else{if(M.isOrthographicCamera){let ae=(M.top-M.bottom)/2;M.left=-ae*h/p,M.right=ae*h/p}else M.aspect=h/p;M.updateProjectionMatrix()}let w=n.items,O=[],N=[];M.view?.enabled&&M.clearViewOffset();let F=ae=>{ae&&ae.visible&&(ae.visible=!1,O.push(ae))};for(let ae of w){if(ae.gh)for(let ye of[ae.line,ae.gp])ye?.visible&&(ye.visible=!1,N.push(ye));else F(ae.line);F(ae.soft)}for(let ae of n.layers||[])ae.visible&&(ae.visible=!1,N.push(ae));for(let ae of n.marks||[])F(ae);F(n.cutLines),F(n.cutFaint);let U=s.background,E=i.toneMapping,y=i.outputColorSpace,B=new t.WebGLRenderTarget(h,p,{stencilBuffer:!0,depthBuffer:!0}),W=(ae,ye,Pe)=>{let Xe=w.map(K=>K.mesh.material),Je=w.map(K=>K.cap.material),q=w.map(K=>K.mesh.visible);w.forEach((K,we)=>{let Re=ae(K,we);Re?K.mesh.material=Re:K.mesh.visible=!1,K.cap.material=ye(K,we)}),s.background=new t.Color(Pe),i.toneMapping=t.NoToneMapping,i.setRenderTarget(B),i.clear(),i.render(s,M);let Te=new Uint8Array(h*p*4);return i.readRenderTargetPixels(B,0,0,h,p,Te),i.setRenderTarget(null),w.forEach((K,we)=>{K.mesh.material=Xe[we],K.cap.material=Je[we],K.mesh.visible=q[we]}),Te},X={clippingPlanes:[n.clip],side:t.DoubleSide},Z=(ae,ye)=>{let Pe=ae.capMat.clone();return Pe.color=new t.Color(ye),Pe.transparent=!1,Pe.opacity=1,Pe.toneMapped=!1,Pe},re=[],$=ae=>(re.push(ae),ae),he={},Ce=performance.now(),Ae=ae=>{let ye=performance.now();he[ae]=Math.round(ye-Ce),Ce=ye},ze=W((ae,ye)=>ae.p.a<1||ae.gh||ae.noLine?null:$(new t.MeshBasicMaterial({color:ye+1,toneMapped:!1,...X})),(ae,ye)=>$(Z(ae,8388608|ye+1)),0),Ze=n.clip.normal.clone().transformDirection(M.matrixWorldInverse),ct=new t.Color(Ze.x*.5+.5,Ze.y*.5+.5,Ze.z*.5+.5),ie=W(ae=>ae.p.a<1||ae.gh||ae.noLine?null:$(new t.MeshNormalMaterial(X)),ae=>$(Z(ae,ct)),0);B.dispose();let oe=null;try{let ae=new t.WebGLRenderTarget(h,p,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),ye=Te=>{let K=Te.capMat,we=new t.MeshDepthMaterial({side:t.DoubleSide});for(let Re of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])we[Re]=K[Re];return $(we)},Pe=w.map(Te=>Te.mesh.material),Xe=w.map(Te=>Te.cap.material),Je=w.map(Te=>Te.mesh.visible);w.forEach(Te=>{Te.p.a<1||Te.see||Te.gh||Te.noLine?Te.mesh.visible=!1:Te.mesh.material=$(new t.MeshDepthMaterial(X)),Te.cap.material=ye(Te)}),s.background=new t.Color(0),i.setRenderTarget(ae),i.clear(),i.render(s,M);let q=new Float32Array(h*p*4);i.readRenderTargetPixels(ae,0,0,h,p,q),i.setRenderTarget(null),w.forEach((Te,K)=>{Te.mesh.material=Pe[K],Te.cap.material=Xe[K],Te.mesh.visible=Je[K]}),ae.dispose(),oe=q}catch{oe=null}Ae("id, normal and depth passes");for(let ae of N)ae.visible=!0;let le=document.createElement("canvas");le.width=h,le.height=p;let xe=le.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(f?"#ffffff":x),n.tint?.(),i.toneMapping=E,r==="lines")xe.fillStyle=f?"#ffffff":x,xe.fillRect(0,0,h,p);else{let ae=w.map(Je=>Je.mesh.material),ye=w.map(Je=>Je.cap.material);r==="light"&&w.forEach(Je=>{if(Je.gh)return;let q=new t.Color(Je.vc||Je.p.c).lerp(new t.Color(1,1,1),Je.vc?.15:.72);Je.mesh.material=$(new t.MeshStandardMaterial({color:q,roughness:.9,metalness:0,transparent:Je.p.a<1||!!Je.see,opacity:Je.see?.15:Je.p.a,depthWrite:Je.p.a>=1&&!Je.see,...X,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),Je.cap.material=$(Z(Je,"#ffffff"))});let Pe=i.getPixelRatio(),Xe=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(h,p,!1),i.render(s,M),xe.drawImage(i.domElement,0,0),i.setPixelRatio(Pe),i.setSize(Xe.x,Xe.y,!1),w.forEach((Je,q)=>{Je.mesh.material=ae[q],Je.cap.material=ye[q]})}for(let ae of re)ae.dispose();s.background=U,n.tint?.(),i.toneMapping=E,i.outputColorSpace=y;for(let ae of O)ae.visible=!0;e.ortho||(Object.assign(M,{left:T.l,right:T.r,top:T.t,bottom:T.b}),T.a&&(M.aspect=T.a),M.updateProjectionMatrix()),n.place(),n.redraw(),Ae("shading");let Ne=xe.getImageData(0,0,h,p),ge=Ne.data,ue=h*p,be=new Int32Array(ue),ve=new Float32Array(ue),dt=new Float32Array(ue),V=new Float32Array(ue);for(let ae=0;ae<p;ae++)for(let ye=0;ye<h;ye++){let Pe=((p-1-ae)*h+ye)*4,Xe=ae*h+ye;be[Xe]=ze[Pe]<<16|ze[Pe+1]<<8|ze[Pe+2],ve[Xe]=ie[Pe]/127.5-1,dt[Xe]=ie[Pe+1]/127.5-1,V[Xe]=ie[Pe+2]/127.5-1}a_(be,h,p);let je=new Uint8Array(ue),$e=(ae,ye)=>be[ae]!==be[ye]||be[ae]&&ve[ae]*ve[ye]+dt[ae]*dt[ye]+V[ae]*V[ye]<_,D=null,J=0;if(oe){D=new Float32Array(ue);let ae=M.near,ye=M.far,Pe=M.isOrthographicCamera;for(let Xe=0;Xe<p;Xe++)for(let Je=0;Je<h;Je++){let q=1-oe[((p-1-Xe)*h+Je)*4];D[Xe*h+Je]=Pe?ae+q*(ye-ae):ae*ye/(ye-q*(ye-ae))}J=(e.stepPx??1)*(Pe?(M.top-M.bottom)/p:2*Math.tan(M.fov*Math.PI/360)/p)}let De=(ae,ye,Pe,Xe)=>{if(!D||!be[ae]||!be[ye]||!be[Pe]||!be[Xe])return;let Je=M.isOrthographicCamera?J:J*D[ye],q=D[ye]-D[ae],Te=D[Pe]-D[ye],K=D[Xe]-D[Pe];Math.abs(Te)>Je&&Math.abs(Te-q)>Je&&Math.abs(Te-K)>Je&&(je[Te>0?ye:Pe]=1)};for(let ae=0;ae<p;ae++)for(let ye=0;ye<h;ye++){let Pe=ae*h+ye;ye+1<h&&$e(Pe,Pe+1)&&(je[Pe]=1),ae+1<p&&$e(Pe,Pe+h)&&(je[Pe]=1),ye>0&&ye+2<h&&De(Pe-1,Pe,Pe+1,Pe+2),ae>0&&ae+2<p&&De(Pe-h,Pe,Pe+h,Pe+2*h)}let ke=l_(je,h,p,l),C=e.hatch??r!=="shaded",S=Math.max(5,7*u),z=Math.max(.6,.45*u),me=c_(e.inkColor||"#1a1a1a"),se=r==="shaded"?.6:1;for(let ae=0;ae<ue;ae++){let ye=ae*4,Pe=ke[ae]/255*se,Xe=be[ae];if(C&&Xe&8388608){let Je=Xe&65535,q=ae%h,Te=ae/h|0,K=(Je%2?q+Te:q-Te+1e6)+Je*2.3*u,we=Math.abs((K%S+S)%S-S/2);Pe=Math.max(Pe,Math.min(1,Math.max(0,z-(S/2-we)+.5))*.55)}if(Pe>0)for(let Je=0;Je<3;Je++)ge[ye+Je]=ge[ye+Je]*(1-Pe)+me[Je]*Pe;f&&(ge[ye+3]=Xe||ke[ae]?255:0)}xe.putImageData(Ne,0,0),Ae("ink");let fe=M.isOrthographicCamera,tt=fe?p/(M.top-M.bottom):null;M.updateMatrixWorld();let Be=ae=>new t.Vector3().setFromMatrixColumn(M.matrixWorld,ae).normalize(),Fe=Be(2).negate(),bt=M.position.clone(),Oe=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||bt;bt.addScaledVector(Fe,Oe.clone().sub(bt).dot(Fe));let Qe={right:Be(0).toArray(),up:Be(1).toArray(),look:Fe.toArray(),centre:bt.toArray()};(e.scaleBar??!0)&&fe&&h_(xe,h,p,tt,u,n.model?.units||"mm"),e.label&&(xe.font=`${Math.round(12*u)}px system-ui, sans-serif`,xe.fillStyle="#333",xe.fillText(e.label,14*u,22*u));let ht=await new Promise(ae=>le.toBlob(ae,"image/png"));return Ae("png"),{blob:ht,width:h,height:p,pxPerUnit:tt,frame:Qe,canvas:le,ids:e.ids?be:void 0,timing:he}}function a_(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=n[a],d=n[a-1],u=n[a+1],h=n[a-e],p=n[a+e];if(!((d===c)+(u===c)+(h===c)+(p===c)>1)){for(let m of[d,u,h,p])if(m!==c&&(d===m)+(u===m)+(h===m)+(p===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function c_(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function l_(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let d=-1e9,u=c*e;for(let h=0;h<e;h++)n[u+h]?d=h:h-d<=s&&(a[u+h]=1);d=1e9;for(let h=e-1;h>=0;h--)n[u+h]?(d=h,a[u+h]=1):d-h<=s&&(a[u+h]=1)}for(let c=0;c<e;c++){let d=-1e9;for(let u=0;u<t;u++){let h=u*e+c;a[h]&&(d=u),u-d<=s&&(r[h]=255)}d=1e9;for(let u=t-1;u>=0;u--){let h=u*e+c;a[h]&&(d=u),d-u<=s&&(r[h]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let d=a*e+c;if(r[d]){o[d]=255;continue}let u=r[d-1]+r[d+1]+r[d-e]+r[d+e]+(r[d-e-1]+r[d-e+1]+r[d+e-1]+r[d+e+1])/2;o[d]=Math.min(255,u/4)}return o}function h_(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,d=c*i,u=16*s,h=t-16*s,p=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(u,h-p,d,p);for(let m of[0,.5,1])n.fillRect(u+m*d-(m===1?p:0),h-(m===.5?4:7)*s,p,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+c.toPrecision(3)} ${r}`,u,h-9*s)}var Ya=new TextDecoder;async function su(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Lo(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:d,value:u}=await r.read();if(d)break;s.push(u),o+=u.length,e(o,i)}let a=new Uint8Array(o),c=0;for(let d of s)a.set(d,c),c+=d.length;return a.buffer}async function ph(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await su(n),t=new Uint8Array(n));let i=Ya.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:d_(n)};if(Up(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:Dp(n,e)};let s=Ya.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(Ya.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:u_(r)}}if(/^solid/i.test(i))return{kind:"model",model:Dp(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function d_(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(Ya.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(c,d)=>c?new d(n,s+c[0],c[1]/d.BYTES_PER_ELEMENT):null,o=(c,d)=>{let u=new Float32Array(c.length),h=[0,1,2].map(p=>(d[p+3]-d[p])/65535);for(let p=0;p<c.length;p+=3)for(let m=0;m<3;m++)u[p+m]=d[m]+c[p+m]*h[m];return u},a=i.meshes.map(c=>{let d=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:d instanceof Uint32Array?d.slice():Uint32Array.from(d),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?Lp(c.f):null,edgeInfo:c.g?Lp(c.g):null}});return(i.results||[]).forEach((c,d)=>{var u,h;for(let[p,[m,l,_,x]]of Object.entries(c.f||{}))((u=a[p]).res||(u.res=[]))[d]=Float32Array.from(r([m,l],Uint16Array),f=>_+f/65535*(x-_));for(let[p,[m,l,_]]of Object.entries(c.d||{}))((h=a[p]).mov||(h.mov=[]))[d]=Float32Array.from(r([m,l],Int16Array),x=>x/32767*_)}),ru(i,a)}function Lp(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function u_(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return ru({...n,parts:i},t)}function ru(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],motions:n.motions||[],presets:n.presets||null,studies:n.studies||null,wiring:n.wiring||null,results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function Up(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function Dp(n,e){let t;if(Up(n)){let a=new DataView(n),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let d=0;d<c;d++)for(let u=0;u<9;u++)t[d*9+u]=a.getFloat32(84+d*50+12+u*4,!0)}else{let a=[...Ya.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],d=i.get(c);d===void 0&&(d=s.length/3,i.set(c,d),s.push(t[a],t[a+1],t[a+2])),r[a/3]=d}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return ru({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var f_="rgba(255,255,255,0.82)";function ou(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function Np(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function Fp(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function au(n,e,t){let[i,s,r,o]=ou(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");Fp(c,e,i,s),c.clip();for(let d of n)c.drawImage(d,-i,-s);if(t){let d=c.getImageData(0,0,a.width,a.height),u=d.data;for(let h=0;h<u.length;h+=4)u[h]>244&&u[h+1]>244&&u[h+2]>244&&(u[h+3]=0);c.putImageData(d,0,0)}return{c:a,bx:i,by:s}}function mh(n,e,t){let{c:i,bx:s,by:r}=au([n.canvas],e.poly,t);n.save(),Fp(n,e.poly),t?(n.fillStyle=f_,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function Bp(n){if(n){let e=p_(n);if(await e.ping())return e}return cu()}function p_(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var m_="cadview-sketches",Op=null;function g_(){return Op||(Op=new Promise((n,e)=>{let t=indexedDB.open(m_,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),Op}async function hs(n,e,t){let i=await g_();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Do=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function cu(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await hs("files","readonly",s=>Do(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await hs(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await hs("pics","readonly",o=>Do(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return hs("files","readonly",i=>Do(i.get(t.view+"/picture")))},async file(t,i,s){let r=await hs("files","readonly",o=>Do(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await hs(["files","pics"],"readwrite",(c,d)=>{if(c.put(a,n(t,i,s)),s==="png"){let u=d.get(t.view);u.onsuccess=()=>{let h=u.result;h&&(h.ink||(h.ink={}),h.ink[i]=/ink=1/.test(o),h.edited||(h.edited={}),h.edited[i]=/edited=1/.test(o),h.t=Date.now(),d.put(h))}}})},async del(t,i){await hs("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await hs("pics","readonly",s=>Do(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>v_(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await hs("pics","readonly",r=>Do(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),d=await t.importShot({...r.req,taken:r.taken},c),u=await t.sheet(d.set,d.view);for(let h of o){let p=await this.file(a,h,"under");p&&await t.save(u,h,"under",p),await t.save(u,h,"png",await this.file(a,h,"png"),`?ink=1&edited=${r.edited?.[h]?1:0}`);let m=await this.file(a,h,"json");m&&await t.save(u,h,"json",m)}s++}await hs(["pics","files"],"readwrite",(c,d)=>{c.delete(r.id),d.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function v_(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),d=c.getContext("2d");return d.drawImage(a,0,0),o&&d.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var gh={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},zp=[.3,.6,1.2],Hp=5,Vp=.45,x_=1200,y_="http://www.w3.org/2000/svg",__={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Gp={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},At=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},Wn=(n,e,t={})=>At("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),sr=(n,e,t={})=>Wn("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Gp[n]}</svg>`,...t}),b_=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),lu=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],vh=n=>new Promise(e=>n.toBlob(e,"image/png"));function Wp(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,d=null,u=!1,h=!1,p=!1,m=[],l=b=>{let k=URL.createObjectURL(b);return m.push(k),k},_=async b=>b?b_(l(b)):null,x=Object.keys(gh).map(b=>Wn("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[b],{class:"cv-sk-ink","data-ink":b,onclick:()=>$n(b)})),f=[0,1,2].map(b=>Wn("",["Fine (1)","Medium (2)","Bold (3)"][b],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][b]}px"></i>`,onclick:()=>{s.size=b,bn()}})),M={erase:sr("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,wn(!1)}}),lasso:Wn("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Gp.lasso}</svg><span>Lasso</span>`,onclick:()=>wn(!s.select)}),undo:sr("undo","Undo (Cmd+Z)",{onclick:()=>z()}),redo:sr("redo","Redo (Shift+Cmd+Z)",{onclick:()=>me()}),zout:sr("zout","Zoom out (\u2212)",{onclick:()=>be(1/1.5)}),zpct:At("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:sr("zin","Zoom in (+)",{onclick:()=>be(1.5)}),fit:sr("fit","Fit (0, or a middle click)",{onclick:()=>{ge(),le=!1}}),fade:sr("fade","Fade the picture under the ink (F)",{onclick:()=>{y.classList.toggle("cv-sk-faded"),M.fade.setAttribute("aria-pressed",String(y.classList.contains("cv-sk-faded")))}}),prev:Wn("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Re(-1)}),which:At("span",{class:"cv-sk-which"}),next:Wn("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Re(1)}),add:Wn("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Ye()}),del:sr("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>pt()}),list:Wn("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>St()}),copy:Wn("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>Vt()}),down:Wn("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>ds()}),send:Wn("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>Kt(ne,M.send)}),help:Wn("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>Kt(Ce,M.help)}),done:Wn("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Fi()})},T=At("span",{class:"cv-sk-status",role:"status"}),w=At("span",{class:"cv-sk-where"}),O=At("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),N=At("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Ot(r.set,N.value)}),F=(...b)=>At("div",{class:"cv-sk-grp"},...b),U=At("div",{class:"cv-sk-bar"},F(...x),F(M.erase,M.lasso),F(...f),F(M.undo,M.redo),F(M.zout,M.zpct,M.zin,M.fit,M.fade),F(N,M.prev,M.which,M.next,M.add,M.del),At("div",{class:"cv-sk-gap"}),w,O,M.list,M.copy,M.down,M.send,M.help,T,M.done),E=At("img",{alt:"",draggable:"false"}),y=At("div",{class:"cv-sk-stage"},E),B=At("div",{class:"cv-sk-cursor"}),W=At("div",{class:"cv-sk-board"},y,B),X=At("div",{class:"cv-sk-hint"}),Z=At("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),re=At("select",{"aria-label":"Who gets it"}),$=At("span",{class:"cv-sk-msg"}),he=Wn("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>qn()}),ne=At("div",{class:"cv-sk-panel",hidden:!0},At("b",{text:"Send to agent"}),At("label",{},At("span",{text:"To"}),re),Z,At("div",{class:"cv-sk-row"},$,Wn("Cancel","Close this",{onclick:()=>Kt(ne,M.send,!1)}),he)),Ce=At("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Ae=At("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),ze=[...n.classList].filter(b=>b==="cv-dark"||b==="cv-light").join(" "),Ze=At("div",{class:`cv cv-sk ${ze}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,W,X,ne,Ce,Ae),ct=()=>{let b=document.fullscreenElement||document.body;Ze.parentNode!==b&&b.append(Ze)};ct(),e.tips?.(Ze),document.addEventListener("fullscreenchange",ct);function ie(){let b=U.getBoundingClientRect(),k=b.width&&document.elementFromPoint(b.left+Math.min(40,b.width/2),b.top+b.height/2);return k&&!Ze.contains(k)&&(console.error("cadview sketch: toolbar covered by",k),Ze.parentNode.append(Ze),Ze.style.zIndex="2147483647"),!k||Ze.contains(k)}let oe=()=>W.getBoundingClientRect(),le=!1;function xe(){y.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),M.zpct.textContent=Math.round(a.s*100)+"%",li()}let Ne=()=>{let b=oe();return Math.min((b.width-24)/r.width_px,(b.height-40)/r.height_px)};function ge(){if(!r)return;let b=oe(),k=Ne();a={s:k,x:(b.width-r.width_px*k)/2,y:(b.height-28-r.height_px*k)/2},xe()}function ue(b,k,j){le=!0;let pe=Math.min(4,Math.max(Ne()*.5,a.s*j)),Le=pe/a.s;a={s:pe,x:b-(b-a.x)*Le,y:k-(k-a.y)*Le},xe()}let be=b=>{let k=oe();ue(k.width/2,k.height/2,b)},ve=b=>{let k=oe();return[b.clientX-k.left,b.clientY-k.top]},dt=b=>{let[k,j]=ve(b);return[(k-a.x)/a.s,(j-a.y)/a.s]};function V(b,k){b.globalCompositeOperation=k.erase?"destination-out":"source-over",b.strokeStyle=b.fillStyle=gh[k.ink]||gh.black,b.lineCap=b.lineJoin="round"}function je(b,k,j){let pe=j===1?k[0]:lu(k[j-2],k[j-1]),Le=k[j-1],Ie=lu(k[j-1],k[j]);b.lineWidth=Math.max(.5,Le[2]),b.beginPath(),b.moveTo(pe[0],pe[1]),b.quadraticCurveTo(Le[0],Le[1],Ie[0],Ie[1]),b.stroke()}function $e(b,k){let j=k.length;if(j===1){b.beginPath(),b.arc(k[0][0],k[0][1],Math.max(.5,k[0][2]/2),0,7),b.fill();return}let pe=lu(k[j-2],k[j-1]),Le=k[j-1];b.lineWidth=Math.max(.5,Le[2]),b.beginPath(),b.moveTo(pe[0],pe[1]),b.lineTo(Le[0],Le[1]),b.stroke()}let D=(b,k,j)=>{b.save(),V(b,k),j(),b.restore()};function J(b,k){if(k.move)return mh(b,k,!1);D(b,k,()=>{for(let j=1;j<k.pts.length;j++)je(b,k.pts,j);$e(b,k.pts)})}function De(b){let k=b.ctx;k.clearRect(0,0,b.canvas.width,b.canvas.height),b.base&&k.drawImage(b.base,0,0),b.strokes.forEach(j=>J(k,j)),(b.uc||b.uEdited||b.strokes.some(j=>j.move))&&Oe(b)}function ke(b){let k=zp[s.size]*(r.px_per_mm||4)*(d&&d.erase?Hp:1);return b.pointerType!=="pen"?k*.7:k*(.2+.8*Math.pow(b.pressure||0,.8))}function C(b){let[k,j]=dt(b),pe=ke(b),Le=d.pts,Ie=d.sm;d.raw=[k,j,Ie?Ie[2]:pe],Ie?(Ie[0]+=(k-Ie[0])*Vp,Ie[1]+=(j-Ie[1])*Vp,Ie[2]+=(pe-Ie[2])*.5):d.sm=[k,j,pe];let qe=d.sm.map(ot=>Math.round(ot*10)/10),rt=Le[Le.length-1];rt&&Math.hypot(qe[0]-rt[0],qe[1]-rt[1])<.6||(Le.push(qe),Le.length>1&&D(o.ctx,d,()=>je(o.ctx,Le,Le.length-1)))}function S(){if(!d)return;let b={ink:d.ink,erase:d.erase,pts:d.pts},k=d.raw;if(d=null,!b.pts.length)return;let j=b.pts[b.pts.length-1];k&&Math.hypot(k[0]-j[0],k[1]-j[1])>=.6&&(b.pts.push(k.map(pe=>Math.round(pe*10)/10)),D(o.ctx,b,()=>je(o.ctx,b.pts,b.pts.length-1))),D(o.ctx,b,()=>$e(o.ctx,b.pts)),o.strokes.push(b),o.redo=[],ye()}function z(){if(!o?.strokes.length)return;Fe();let b=o.strokes.pop();o.uDirty||(o.uDirty=!!b.move),o.redo.push(b),De(o),ye()}function me(){if(!o?.redo.length)return;Fe();let b=o.redo.pop();o.uDirty||(o.uDirty=!!b.move),o.strokes.push(b),De(o),ye()}let se={poly:null,lasso:null,grab:null,float:null},fe=document.createElementNS(y_,"svg");fe.setAttribute("class","cv-sk-sel"),fe.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let tt=b=>b?b.map(k=>k.join(",")).join(" "):"";function Be(){let[b,k,j]=fe.children;k.setAttribute("points",tt(se.poly)),j.setAttribute("points",tt(se.lasso)),b.setAttribute("points",tt(se.grab?.poly)),dn()}function Fe(){se.poly=se.lasso=se.grab=null,se.float?.remove(),se.float=null,Be()}async function bt(b){return b.uc||(b.uc=At("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),b.uBase||(b.uBase=E)),b.uc}async function Oe(b){let k=b.strokes.filter(Le=>Le.move);if(!k.length&&!b.uEdited){b.uc&&(b.uc.remove(),b.uc=null),b===o&&q();return}let j=await bt(b),pe=j.getContext("2d");pe.globalCompositeOperation="source-over",pe.clearRect(0,0,j.width,j.height),pe.drawImage(b.uBase,0,0),k.forEach(Le=>mh(pe,Le,!0)),b===o&&q()}function Qe(b){let[k,j]=dt(b);if(se.poly&&Np(se.poly,k,j)){let pe=au([o.uc||E,o.canvas],se.poly,!0);se.float=pe.c,se.float.className="cv-sk-float",Object.assign(se.float.style,{left:pe.bx+"px",top:pe.by+"px"}),se.grab={x:k,y:j,poly:se.poly,bx:pe.bx,by:pe.by,dx:0,dy:0},q(),Be();return}se.poly=null,se.lasso=[[Math.round(k),Math.round(j)]],Be()}function ht(b){let[k,j]=dt(b);if(se.grab){let pe=se.grab;pe.dx=Math.round(k-pe.x),pe.dy=Math.round(j-pe.y),Object.assign(se.float.style,{left:pe.bx+pe.dx+"px",top:pe.by+pe.dy+"px"})}else if(se.lasso){let pe=se.lasso[se.lasso.length-1];Math.hypot(k-pe[0],j-pe[1])>2/a.s&&se.lasso.push([Math.round(k),Math.round(j)]),Be()}}async function ae(){if(se.grab){let b=se.grab;if(se.grab=null,se.float?.remove(),se.float=null,b.dx||b.dy){let k={move:!0,poly:b.poly,dx:b.dx,dy:b.dy};o.strokes.push(k),o.redo=[],o.uDirty=!0,mh(o.ctx,k,!1),await Oe(o),se.poly=b.poly.map(([j,pe])=>[j+b.dx,pe+b.dy]),ye()}Be()}else if(se.lasso){let b=se.lasso;se.lasso=null;let[,,k,j]=ou(b);se.poly=b.length>3&&k*a.s>8&&j*a.s>8?b:null,Be()}}function ye(){o&&(o.dirty=!0,Xe("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Pe(o),x_),bn())}async function Pe(b){if(clearTimeout(b.timer),!(!b.dirty||b.deleted)){b.dirty=!1,Xe("saving");try{b.uDirty&&b.uc&&await i.save(r,b.n,"under",await vh(b.uc)),b.uDirty=!1;let k=b.history.length+b.strokes.length>0||b.base?1:0;await i.save(r,b.n,"png",await vh(b.canvas),`?ink=${k}&edited=${b.uc?1:0}`),await i.save(r,b.n,"json",new Blob([JSON.stringify({strokes:b.history.concat(b.strokes),resumed_from_png:!!b.base})],{type:"application/json"})),r.sheets.includes(b.n)||r.sheets.push(b.n),e.onSaved?.({set:r.set,view:r.view,n:b.n}),Xe(b.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),we()}catch(k){b.dirty=!0,Xe("not saved, retrying: "+k.message,!0),clearTimeout(b.timer),b.timer=setTimeout(()=>Pe(b),4e3)}}}function Xe(b,k){T.textContent=b,T.classList.toggle("cv-sk-err",!!k)}async function Je(b){let k=At("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),j={n:b,canvas:k,ctx:k.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(b)){try{j.base=await _(await i.file(r,b,"png"))}catch{}try{j.history=JSON.parse(await(await i.file(r,b,"json"))?.text()||"{}").strokes||[]}catch{}if(j.history.some(pe=>pe.move)){j.uEdited=!0;try{j.uBase=await _(await i.file(r,b,"under"))||void 0}catch{}}}return De(j),j}function q(){for(let b of[...y.children])b!==E&&b.remove();E.style.visibility=o.uc?"hidden":"visible",o.uc&&y.append(o.uc),fe.setAttribute("width",r.width_px),fe.setAttribute("height",r.height_px),fe.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),y.append(o.canvas,fe),se.float&&y.append(se.float)}function Te(b){o=b,Fe(),q(),b.T?(a={...b.T},xe()):ge(),we(),bn()}let K=()=>[...new Set([...r.sheets,o.n])].sort((b,k)=>b-k);function we(){if(!o)return;let b=K(),k=b.indexOf(o.n);M.which.textContent=`sheet ${k+1}/${b.length}`,M.prev.disabled=k<=0,M.next.disabled=k>=b.length-1}async function Re(b){let k=K(),j=k[k.indexOf(o.n)+b];if(j===void 0)return;await Pe(o);let pe=o.T,Le=await Je(j);Le.T=pe,Te(Le)}async function Ye(){o.dirty=!0,await Pe(o);let b=await Je(Math.max(0,...r.sheets,o.n)+1);b.T=o.T,Te(b),b.dirty=!0,await Pe(b)}async function pt(){let b=o;if(!confirm(`Delete sheet ${K().indexOf(b.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(b.timer),b.dirty=!1,b.deleted=!0,Fe();try{await i.del(r,b.n)}catch(pe){Xe("not deleted: "+pe.message,!0);return}r.sheets=r.sheets.filter(pe=>pe!==b.n);let k=r.sheets.filter(pe=>pe<b.n).pop()??r.sheets[0]??1,j=await Je(k);j.T=b.T,Te(j),Xe("deleted (kept in deleted/)")}async function Ot(b,k,j,pe){o?.dirty&&await Pe(o),Xe("loading"),r=await i.sheet(b,k),E.src=l(j||await i.underlay(r)),await E.decode().catch(()=>{}),E.width=r.width_px,E.height=r.height_px,y.style.width=r.width_px+"px",y.style.height=r.height_px+"px",N.hidden=!(r.views?.length>1),N.textContent="";for(let Le of r.views||[])N.append(At("option",{value:Le,text:Le,selected:Le===r.view}));w.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),w.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,O.hidden=i.kind!=="browser",o=null,le=!1,Te(await Je(pe??Math.max(1,...r.sheets))),Xe(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(ie)}let Ht=!1;async function St(b=Ae.hidden){if(Ae.hidden=!b,M.list.setAttribute("aria-expanded",String(b)),M.list.setAttribute("aria-pressed",String(b)),!!b){Ae.textContent="Loading\u2026";try{let k=await i.gallery(),j=(e.model||"").toLowerCase(),pe=rt=>!j||[rt.model,rt.version_name].some(ot=>ot&&ot.toLowerCase()===j),Le=Ht?k:k.filter(pe);Ae.textContent="";let Ie=At("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([rt,ot])=>Wn(rt,ot?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Ht===ot),onclick:()=>{Ht=ot,St(!0)}})));Ae.append(At("div",{class:"cv-sk-lhead"},At("b",{text:"Sketches"}),j?Ie:null,At("span",{class:"cv-sk-lnote",text:`${Le.length} kept${i.kind==="browser"?" in this browser":""}`}),Wn("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>St(!1)}))),Le.length||Ae.append(At("p",{text:Ht||!j?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let qe=new Map;for(let rt of Le){let ot=(Ht?(rt.model||rt.set)+" \xB7 ":"")+(rt.version?"v"+rt.version+(rt.version_name?" \xB7 "+rt.version_name:""):rt.version_name||"no version");qe.has(ot)||qe.set(ot,[]),qe.get(ot).push(rt)}for(let[rt,ot]of qe){let Ct=At("div",{class:"cv-sk-cards"});Ae.append(At("h4",{text:rt}),Ct);for(let gt of ot.slice(0,60)){let Gt=At("img",{alt:""}),Xt=new Date(gt.t*1e3);Ct.append(At("button",{type:"button",class:"cv-sk-card","data-tip":`${gt.view}, sheet ${gt.n} \xB7 ${Xt.toLocaleString()}${gt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&gt.set===r.set&&gt.view===r.view&&gt.n===o?.n),onclick:async()=>{St(!1),await Ot(gt.set,gt.view,null,gt.n)}},Gt,At("span",{text:Xt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Xt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(gt.n>1?` \xB7 sheet ${gt.n}`:"")}))),gt.img().then(Rt=>{Gt.src=l(Rt)}).catch(()=>{})}}}catch(k){Ae.textContent="Could not list the sketches: "+k.message}}}function nn(){let b=At("canvas",{width:r.width_px,height:r.height_px}),k=b.getContext("2d");return k.drawImage(o.uc||E,0,0),k.drawImage(o.canvas,0,0),b}async function Vt(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":vh(nn())})]),Xe("copied: paste it anywhere")}catch(b){Xe("not copied ("+b.message+"): use Download",!0)}}async function ds(){let b=At("a",{href:l(await vh(nn())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(b),b.click(),b.remove()}async function bi(){let b=await i.agents().catch(()=>[]);re.textContent="";for(let j of b)re.append(At("option",{value:j.id,text:j.name}));let k=localStorage.getItem("cadview.agent");k&&b.some(j=>j.id===k)&&(re.value=k),he.disabled=!b.length,b.length||($.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function qn(){let b=re.value;localStorage.setItem("cadview.agent",b),he.disabled=!0,$.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Pe(o),await new Promise(j=>setTimeout(j,1800));let k=await i.send({agent:b,set:r.set,view:r.view,n:o.n,note:Z.value});Z.value="",$.textContent=`Sent to ${k.to}.`,Xe(`sent to ${k.to}`),setTimeout(()=>Kt(ne,M.send,!1),1500)}catch(k){$.textContent="Not sent: "+k.message}he.disabled=!1}function Kt(b,k,j=b.hidden){for(let[pe,Le]of[[ne,M.send],[Ce,M.help]])pe.hidden=pe!==b||!j,Le.setAttribute("aria-expanded",String(!pe.hidden));j&&b===ne&&($.textContent="",bi(),Z.focus())}function dn(){let b=s.select?se.grab?"lasso3":se.lasso?"looping":se.poly?"lasso2":"lasso1":"draw";X.textContent=__[b],X.classList.toggle("cv-sk-hl",b!=="draw")}function bn(){x.forEach(b=>b.setAttribute("aria-pressed",String(!s.erase&&!s.select&&b.dataset.ink===s.ink))),f.forEach((b,k)=>b.setAttribute("aria-pressed",String(k===s.size))),M.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),M.lasso.setAttribute("aria-pressed",String(s.select)),W.classList.toggle("cv-sk-selecting",s.select),o&&(M.undo.disabled=!o.strokes.length,M.redo.disabled=!o.redo.length),dn(),li()}function li(){if(!r)return;let b=Math.max(4,zp[s.size]*(r.px_per_mm||4)*(s.erase?Hp:1)*a.s);B.style.width=B.style.height=b+"px",B.style.borderColor=s.erase?"rgba(0,0,0,.6)":gh[s.ink]}let $n=b=>{s.ink=b,s.erase=s.select=!1,Fe(),bn()},wn=b=>{s.select=b,b||Fe(),bn()};W.addEventListener("pointerdown",b=>{if(!(!o||c||d)){b.preventDefault();try{W.setPointerCapture(b.pointerId)}catch{}if(h||b.button===1||b.button===2||b.pointerType==="touch"){let[k,j]=ve(b);c={x:k,y:j,tx:a.x,ty:a.y,s:a.s,zoom:b.button===1&&!h,moved:0},W.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&b.button===0?(u=!0,Qe(b)):(b.button===0||b.button===5)&&(d={ink:s.ink,erase:s.erase||b.button===5||(b.buttons&32)!==0,pts:[],sm:null},C(b))}}),W.addEventListener("pointermove",b=>{let[k,j]=ve(b);if(B.style.display="block",B.style.left=k+"px",B.style.top=j+"px",c){c.moved=Math.max(c.moved,Math.hypot(k-c.x,j-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},ue(c.x,c.y,Math.exp((c.y-j)/150))):(le=!0,a.x=c.tx+k-c.x,a.y=c.ty+j-c.y,xe());return}if(u)return ht(b);if(!d)return;let pe=b.getCoalescedEvents?b.getCoalescedEvents():[];(pe.length?pe:[b]).forEach(C)});let Yi=()=>{c&&(c.zoom&&c.moved<4&&(ge(),le=!1),c=null,W.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,ae()),S()};W.addEventListener("pointerup",Yi),W.addEventListener("pointercancel",Yi),W.addEventListener("pointerleave",()=>{d||(B.style.display="none")}),W.addEventListener("contextmenu",b=>b.preventDefault()),W.addEventListener("wheel",b=>{b.preventDefault();let[k,j]=ve(b);ue(k,j,Math.exp(-b.deltaY*(b.ctrlKey?.01:.0015)))},{passive:!1});let Qn=new ResizeObserver(()=>{Ze.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!le&&ge()});Qn.observe(W),Qn.observe(U);let ei=b=>b.target.closest?.("input, textarea, select, [contenteditable]");function Yn(b){if(ei(b))return;b.stopPropagation();let k=b.metaKey||b.ctrlKey,j=b.key.toLowerCase();if(j===" "){h=!0,W.classList.add("cv-sk-pan"),b.preventDefault();return}if(k&&j==="z"){b.preventDefault(),b.shiftKey?me():z();return}if(k&&j==="y"){b.preventDefault(),me();return}if(k&&j==="s"){b.preventDefault(),o&&(o.dirty=!0,Pe(o));return}if(k)return;let pe={r:()=>$n("red"),u:()=>$n("blue"),g:()=>$n("green"),k:()=>$n("black"),e:()=>M.erase.click(),b:()=>{s.erase=!1,wn(!1)},l:()=>wn(!s.select),1:()=>{s.size=0,bn()},2:()=>{s.size=1,bn()},3:()=>{s.size=2,bn()},0:ge,"=":()=>be(1.5),"+":()=>be(1.5),"-":()=>be(1/1.5),f:()=>M.fade.click(),"[":()=>Re(-1),"]":()=>Re(1),escape:()=>{Ae.hidden?!ne.hidden||!Ce.hidden?Kt(ne,M.send,!1):se.poly||se.lasso?Fe():Fi():St(!1)}};pe[j]&&(b.preventDefault(),pe[j]())}let Ni=b=>{!ei(b)&&b.key===" "&&(h=!1,W.classList.remove("cv-sk-pan"))},Zi=b=>{o?.dirty&&b.preventDefault()};window.addEventListener("keydown",Yn,!0),window.addEventListener("keyup",Ni,!0),window.addEventListener("beforeunload",Zi);async function Fi(){if(!p){if(o?.dirty&&(Xe("saving"),await Pe(o),o.dirty)){Xe("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}p=!0,Qn.disconnect(),window.removeEventListener("keydown",Yn,!0),window.removeEventListener("keyup",Ni,!0),window.removeEventListener("beforeunload",Zi),document.removeEventListener("fullscreenchange",ct),Ze.remove(),setTimeout(()=>m.forEach(b=>URL.revokeObjectURL(b)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}bn(),Xe("loading");async function P(){i=await Bp(e.api||""),i.kind==="server"&&ee(i);let b=e.set,k=e.view;e.shot&&({set:b,view:k}=await i.importShot(e.shot.req,e.shot.blob)),await Ot(b,k,e.shot?.blob)}async function ee(b){try{let k=await cu().syncTo(b);k&&t(`${k} sketch${k>1?"es":""} kept in this browser went to the sketches folder`)}catch(k){console.warn("cadview sketch: browser sketches not moved yet",k)}}let de=P().catch(b=>{Xe("could not open the picture: "+b.message,!0),t?.("Sketch: "+b.message),console.error(b)});return{close:Fi,ready:de,model:e.model,checkOnTop:ie,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(b,k)=>{let j=oe();return[(b-j.left-a.x)/a.s,(k-j.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Pe(o))}}var w_=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],M_=64,S_=260;function Xp(n,e,{onHome:t}={}){let i=n.THREE,s=(w,O,N)=>{let F=document.createElement(w);return O&&(F.className=O),N&&(F.textContent=N),F},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[w,O,N,F]of w_){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",w));for(let E=0;E<3;E++)for(let y=0;y<3;y++){let B=[0,1,2].map(X=>O[X]+(y-1)*N[X]+(1-E)*F[X]),W=s("i","cv-cube-cell"+(y===1&&E===1?" mid":y!==1&&E!==1?" corner":" edge"));W.dataset.dir=B.join(","),W.dataset.tip=y===1&&E===1?`${w} view`:y!==1&&E!==1?"Look from this corner":"Look from between these two faces",U.append(W)}o.append(U),a.push({f:U,n:new i.Vector3(...O),u:new i.Vector3(...N),w:new i.Vector3(...F)})}let c=(w,O,N)=>{let F=s("button","cv-cube-btn "+w);return F.type="button",F.dataset.tip=O,F.setAttribute("aria-label",O.split(":")[0]),F.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${N}</svg>`,F},d=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),h=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,d,u,h),e.append(r);let p=new i.Quaternion,m=new i.Vector3,l=w=>(m.copy(w).applyQuaternion(p),[m.x,-m.y,m.z]);function _(){p.copy(n.cam.q).invert();let w=M_/2;for(let{f:O,n:N,u:F,w:U}of a){let E=l(F),y=l(U).map(W=>-W),B=l(N);O.style.transform=`matrix3d(${E[0]},${E[1]},${E[2]},0,${y[0]},${y[1]},${y[2]},0,${B[0]},${B[1]},${B[2]},0,${B[0]*w},${B[1]*w},${B[2]*w},1)`,O.classList.toggle("back",B[2]<.02)}}let x=0;function f(w,O){let N=n.cam.q.clone(),F=n.cam.target.clone(),U=n.cam.dist;n.view(w);let E=n.cam.q.clone(),y=n.cam.target.clone(),B=n.cam.dist,W=performance.now(),X=++x;n.cam.q.copy(N),n.cam.target.copy(F),n.cam.dist=U,n.place(),function Z(re){if(X!==x)return;let $=Math.min(1,(re-W)/S_),he=$<.5?2*$*$:1-(-2*$+2)**2/2;n.cam.q.slerpQuaternions(N,E,he),n.cam.target.lerpVectors(F,y,he),n.cam.dist=U+(B-U)*he,n.place(),$<1?requestAnimationFrame(Z):O?.()}(W)}let M=null;r.addEventListener("pointerdown",w=>{w.target.closest(".cv-cube-btn")||(w.preventDefault(),w.stopPropagation(),r.setPointerCapture(w.pointerId),M={x:w.clientX,y:w.clientY,moved:0,cell:w.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",w=>{if(!M)return;let O=w.clientX-M.x,N=w.clientY-M.y;M.x=w.clientX,M.y=w.clientY,M.moved+=Math.abs(O)+Math.abs(N),M.moved>3&&(x++,n.turn(-O*.012,-N*.012))});let T=()=>{M&&M.moved<=3&&M.cell&&f(M.cell.dataset.dir.split(",").map(Number)),M=null};return r.addEventListener("pointerup",T),r.addEventListener("pointercancel",()=>{M=null}),r.addEventListener("pointerover",w=>{let O=w.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(N=>N.classList.remove("hot")),O)for(let N of r.querySelectorAll(`[data-dir="${O.dataset.dir}"]`))N.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(w=>w.classList.remove("hot"))),d.onclick=()=>t?t():f([1,-1,1]),u.onclick=()=>{x++,n.roll(Math.PI/2)},h.onclick=()=>{x++,n.roll(-Math.PI/2)},n.on("frame",_),_(),{el:r,go:f,draw:_}}var Uo="cadview.views.",E_=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i;function qp(n){let e="",t=[],i=()=>{try{let u=JSON.parse(localStorage.getItem(Uo+e)||"[]");return Array.isArray(u)?u.filter(h=>h&&h.n&&h.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(Uo+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=n.getState(),h=x=>x.map(f=>Po(n.items[f])),{hide:p,see:m,gh:l,..._}=u;return{..._,hide:h(p),see:h(m),gh:l&&l.map(([x,f])=>[x,h(f)])}}function o(u){let h=new Map(n.items.map(m=>[Po(m),m.k])),p=m=>(m||[]).map(l=>h.get(l)).filter(l=>l!==void 0);n.setState({...u,x:u.x||0,s:u.s||null,hide:p(u.hide),see:p(u.see),gh:(u.gh||[]).map(([m,l])=>[m,p(l)])})}function a(){let u=[],h=n.items.filter(l=>E_.test((l.p.g||"").replace(/[_/]/g," ")+" "+l.p.n.replace(/_/g," "))),p={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(l,_)=>()=>{n.setState({...p,...l}),n.view("iso"),_?.()};return h.length&&h.length<n.items.length&&u.push({n:"Covers off",go:m({hide:h.map(l=>l.k)})}),u.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),u}function c(u,h=132,p=88,m=!0){let l=n.getState(),_=n.beforeCut;try{return u(),d(h,p,m)}finally{n.setState(l),n.beforeCut=_,n.renderNow()}}function d(u=132,h=88,p=!1){n.renderNow();let m=n.canvas,l=document.createElement("canvas");l.width=u*2,l.height=h*2;let _=l.getContext("2d");_.fillStyle=getComputedStyle(n.host).backgroundColor,_.fillRect(0,0,l.width,l.height);let[x,f,M,T]=[0,0,m.width,m.height];if(p){let O=document.createElement("canvas"),N=O.width=160,F=O.height=Math.max(1,Math.round(160*m.height/m.width)),U=O.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,N,F);let E=U.getImageData(0,0,N,F).data,y=N,B=F,W=-1,X=-1;for(let Z=0;Z<F;Z++)for(let re=0;re<N;re++){let $=4*(Z*N+re);Math.abs(E[$]-E[0])+Math.abs(E[$+1]-E[1])+Math.abs(E[$+2]-E[2])+Math.abs(E[$+3]-E[3])>24&&(y=Math.min(y,re),W=Math.max(W,re),B=Math.min(B,Z),X=Math.max(X,Z))}if(W>=y){let Z=m.width/N;[x,f,M,T]=[(y-2)*Z,(B-2)*Z,(W-y+5)*Z,(X-B+5)*Z]}}let w=p?Math.min(l.width/M,l.height/T):Math.max(l.width/M,l.height/T);return _.imageSmoothingQuality="high",_.drawImage(m,x,f,M,T,(l.width-M*w)/2,(l.height-T*w)/2,M*w,T*w),l.toDataURL("image/jpeg",.8)}return{open(u,h){if(u!==e){try{let p=localStorage.getItem(Uo+h);p&&u!==h&&!localStorage.getItem(Uo+u)&&(localStorage.setItem(Uo+u,p),localStorage.removeItem(Uo+h))}catch{}e=u,t=i()}},get list(){return t},suggested:a,picture:c,apply:o,now:r,put:o,add(u){let h={n:u,s:r(),img:d(),at:Date.now()};return t.push(h),s()?h:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(h=>h.n==="View "+u);)u++;return"View "+u},remove(u){let h=t.indexOf(u);return h<0?()=>{}:(t.splice(h,1),s(),()=>{t.splice(h,0,u),s()})}}}var rr="cadview.notes.waiting",hu="cadview.notes.seen",T_="cadview.agent";var Fr=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},xh=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},$p=(n,...e)=>n.append(...e.filter(t=>t||t===0));function Yp({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:c,apply:d,onChange:u}){let h=s.replace(/\/$/,""),p=n.THREE,m=t("div",{class:"cv-notes"}),l=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,l);let _=[],x=[],f=!1,M=!1,T=null,w=null,O=!1,N=0,F=null,U=!1;async function E(D,J){let De=await fetch(h+D,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(J&&D.endsWith("/send")?4e4:6e3),...J?{method:"POST",body:JSON.stringify(J),headers:{"Content-Type":"application/json"}}:{}}),ke=await De.json().catch(()=>({}));if(!De.ok||ke.ok===!1)throw new Error(ke.error||`the sketches server answered ${De.status}`);return ke}let y=()=>Fr(rr,[]).filter(D=>D.model===o().title),B=D=>(D.p.g||"")+"/"+(D.label||D.p.n),W=D=>n.items.find(J=>B(J)===(D.group||"")+"/"+D.part),X=D=>{let J=W(D);return J&&D.at?new p.Vector3(...D.at).applyMatrix4(J.holder.matrix):null},Z=D=>Fr(hu,{})[D.id]||0,re=D=>(D.replies||[]).filter(J=>J.by!=="owner").length,$=D=>D.id&&re(D)>Z(D),he=D=>D.status!=="done"||$(D),ne=()=>_.filter(D=>O||he(D)||D===T);async function Ce(){let D=o().title,J=++N;if(D)try{let De=Fr(rr,[]);if(De.length){await E("/api/notes?model="+encodeURIComponent(D));for(let S of De)await E("/api/notes",S),xh(rr,Fr(rr,[]).filter(z=>z.key!==S.key))}let ke=await E("/api/notes?model="+encodeURIComponent(D));if(!Array.isArray(ke))throw new Error("an older sketches server");if(x.length||(x=await E("/api/agents").catch(()=>[])),J!==N)return;f=!0;let C=JSON.stringify(_);_=ke,T?.id&&(T=_.find(S=>S.id===T.id)||null),JSON.stringify(_)!==C&&(ze(),T&&!l.contains(document.activeElement)?ve():!T&&!w&&(l.hidden=!0))}catch{if(J!==N)return;f=!1,_=y(),ze()}}setInterval(()=>{!document.hidden&&!U&&n.model&&Ce()},15e3);let Ae=0;function ze(){m.textContent="";for(let D of ne())D._pin=t("button",{type:"button",class:"cv-notepin"+(D.status==="done"&&!$(D)?" done":"")+($(D)?" fresh":"")+(D===T?" on":""),"aria-label":`Note ${D.k??""}: ${D.text.slice(0,60)}`,text:D.k??"\u2022",onclick:()=>be(D)}),m.append(D._pin);w&&(w._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(w._pin)),Ze(),F&&je(),u?.()}function Ze(){for(let D of[...ne(),...w?[w]:[]]){let J=D._pin&&X(D);if(!D._pin||(D._pin.hidden=!J||!n.shown(W(D)),D._pin.hidden))continue;let[De,ke]=n.toScreen(J);D._pin.style.transform=`translate(${De}px, ${ke}px) translate(-50%, -50%)`}ie(),clearTimeout(Ae),Ae=setTimeout(ct,180)}function ct(){let D=n.canvas.getBoundingClientRect(),J=n.camera.position;for(let De of ne()){let ke=De._pin&&!De._pin.hidden&&X(De);if(!ke)continue;let[C,S]=n.toScreen(ke),z=n.hitAt(C+D.left,S+D.top);De._pin.classList.toggle("back",!!z&&z.h.point.distanceTo(J)<ke.distanceTo(J)-.02*n.cam.R)}}function ie(){let D=w||T;if(l.hidden||!D)return;let J=e.clientWidth,De=e.clientHeight,ke=l.offsetWidth,C=l.offsetHeight,S=X(D),[z,me]=S?n.toScreen(S):[J-ke-40,140],se=z+22+ke<J-8?z+22:z-22-ke;l.style.left=Math.max(8,Math.min(J-ke-8,se))+"px",l.style.top=Math.max(8,Math.min(De-C-8,me-24))+"px"}function oe(D=!0){M=D,e.classList.toggle("cv-noting",D),D&&r("Click the spot the note is about (Esc to stop)")}function le(D,J){let De=n.pointAt(D,J,!0),ke=n.hitAt(D,J);if(!De||!ke)return r("Click on a part: a note needs a spot (Esc to stop)");oe(!1);let C=ke.it,S=C.holder.matrix.clone().invert(),z=De.onCut?null:ke.h.face.normal.clone().transformDirection(C.mesh.matrixWorld).transformDirection(S),me=o(),se=fe=>fe.toArray().map(tt=>+tt.toFixed(4));T=null,w={part:C.label||C.p.n,group:C.p.g||"",at:se(De.p.clone().applyMatrix4(S)),normal:z&&se(z),face:De.onCut?"on the cut face":a(D,J),units:n.model.units,model:me.title,version:me.version,version_name:me.name,result:n.model.results?.[n.state.result]?.n,view:c()},ze(),ve(),l.querySelector("textarea").focus()}function xe(D){n.renderNow();let J=n.canvas,De=Math.min(1,1400/J.width),ke=document.createElement("canvas");ke.width=J.width*De,ke.height=J.height*De;let C=ke.getContext("2d");C.fillStyle=getComputedStyle(e).backgroundColor,C.fillRect(0,0,ke.width,ke.height),C.drawImage(J,0,0,ke.width,ke.height);let S=X(D),z=S&&n.toScreen(S),me=ke.width/J.clientWidth;if(z)for(let[se,fe]of[["#ffffff",7],["#e5484d",3.5]])C.strokeStyle=se,C.lineWidth=fe*me,C.beginPath(),C.arc(z[0]*me,z[1]*me,15*me,0,7),C.stroke();return ke.toDataURL("image/jpeg",.85).split(",")[1]}let Ne=()=>{let D=localStorage.getItem(T_);return x.find(J=>J.id===D)||x[0]};async function ge(D,J){let{_pin:De,...ke}=w,C={...ke,text:D,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:xe(w)};try{if(!f)throw new Error("offline");let S=await E("/api/notes",C);w=null,l.hidden=!0,await Ce(),J?await ue([S.id]):r(`Note ${S.k} kept. Send it from the Notes menu`)}catch(S){if(f&&S.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(S.message))return r("Not kept: "+S.message);let z={...C,time:new Date().toLocaleString()};if(!xh(rr,[...Fr(rr,[]),z])&&(delete z.picture,!xh(rr,[...Fr(rr,[]),z])))return r("Not kept: this browser has no room");w=null,l.hidden=!0,f=!1,_=y(),ze(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function ue(D){let J=Ne();if(!J)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${J.name}\u2026`);try{let De=await E("/api/notes/send",{ids:D,agent:J.id});r(De.told===!1?`In ${J.name}'s mailbox, but its chat could not be told: ${De.why||"no reason given"}`:`Sent to ${De.to}`)}catch(De){r("Kept, not sent: "+De.message)}U=!1,await Ce()}function be(D,J){if(w=null,T===D&&!J)return T=null,l.hidden=!0,ze();T=D,J&&D.view&&d(D.view),D.id&&xh(hu,{...Fr(hu,{}),[D.id]:re(D)}),ze(),ve()}function ve(){let D=w||T;if(l.hidden=!D,!D)return;l.textContent="";let J=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:V}),De=Ne(),ke=`${D.part}${D.face?", "+D.face:""}`;if(w){let C=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),S=z=>{let me=C.value.trim();if(!me)return C.focus();for(let se of l.querySelectorAll("button"))se.disabled=!0;ge(me,z).finally(()=>{for(let se of l.querySelectorAll("button"))se.disabled=!1})};C.onkeydown=z=>{z.stopPropagation(),z.key==="Escape"?V():z.key==="Enter"&&(z.metaKey||z.ctrlKey)&&S(!0)},$p(l,t("div",{class:"cv-khead"},t("b",{text:"New note"}),J),t("small",{text:ke}),C,t("div",{class:"cv-row"},i(f&&De?`Send to ${De.name}`:"Keep",f&&De?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>S(!0)}),f&&De&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>S(!1)})))}else{let C=(z,me)=>E("/api/notes/change",{id:D.id,do:z,text:me}).then(Ce).then(()=>{ve()}).catch(se=>r("Not changed: "+se.message)),S=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});S.onkeydown=z=>{if(z.stopPropagation(),z.key==="Escape")V();else if(z.key==="Enter"&&S.value.trim()){let me=S.value;S.value="",C("reply",me).then(()=>ue([D.id]))}},$p(l,t("div",{class:"cv-khead"},t("b",{text:D.k?`Note ${D.k}`:"Note, waiting in this browser"}),J),t("small",{text:`${ke} \xB7 ${D.version!=null?"v"+D.version+" \xB7 ":""}${D.time||""}`}),t("p",{text:D.text}),...(D.replies||[]).map(z=>t("div",{class:"cv-reply"+(z.by==="owner"?" mine":"")},t("small",{text:`${z.by==="owner"?"You":z.by} \xB7 ${z.time}`}),t("p",{text:z.text}))),!W(D)&&t("small",{text:"This version has no such part."}),D.id&&t("small",{class:"cv-sent",text:dt(D)}),D.id&&D.sent&&D.status!=="done"&&S,D.id&&t("div",{class:"cv-row"},!D.sent&&De&&i(`Send to ${De.name}`,"Send it now",{class:"cv-primary",onclick:()=>ue([D.id]).then(ve)}),D.view&&i("Go to view","The view it was written in",{onclick:()=>{d(D.view),ve()}}),i(D.status==="done"?"Reopen":"Done",D.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>C(D.status==="done"?"reopen":"done").then(()=>{T?.status==="done"&&(T=null,l.hidden=!0,ze())})}),i("Delete","Take it off the model",{onclick:()=>{let z=D.id;T=null,l.hidden=!0,C("delete").then(()=>r("Note deleted",["Undo",()=>E("/api/notes/change",{id:z,do:"restore"}).then(Ce)]))}})))}ie()}let dt=D=>D.status==="done"?$(D)?"Done, with an answer":"Done":D.id?re(D)?`${re(D)} answer${re(D)>1?"s":""}`:D.sent?D.sent.told===!1?`In ${D.sent.to}'s mailbox`:`Sent to ${D.sent.to}, ${D.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function V(){let D=M||w||T;return M&&oe(!1),w=T=null,l.hidden=!0,ze(),!!D}function je(){F.textContent="";let D=_.filter(he),J=O?_:D,De=D.filter(C=>C.id&&!C.sent),ke=Ne();F.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{$e?.(),oe(!0)}})),J.length||F.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),F.append(t("div",{class:"cv-noterows"},...[...J].reverse().map(C=>t("button",{type:"button",class:"cv-noterow"+($(C)?" fresh":""),onclick:()=>{$e?.(),be(C,!0)}},t("i",{text:C.k??"\u2022",class:C.status==="done"?"done":""}),t("span",{},t("b",{text:C.text}),t("small",{text:`${C.part}${C.version!=null?" \xB7 v"+C.version:""} \xB7 ${dt(C)}${W(C)?"":" \xB7 not in this version"}`})))))),De.length&&ke&&F.append(i(`Send ${De.length} to ${ke.name}`,"Every note not sent yet, together",{onclick:()=>ue(De.map(C=>C.id))})),_.some(C=>C.status==="done")&&F.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:O,onchange:C=>{O=C.target.checked,ze()}}),"Show the ones that are done")),f||F.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let $e=null;return{arm:oe,at:le,load:Ce,cancel:V,place:Ze,get arming(){return M},get busy(){return!!(w||T||M)},get list(){return _},get online(){return f},get count(){return _.filter(he).length},get fresh(){return _.some($)},menu(D,J){F=D,$e=J,je()},forget(){N++,_=[],T=w=null,M=!1,l.hidden=!0,ze(),Ce()}}}var A_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c4 0 3.2-9 6.5-9s2.5 9 6.5 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="1.9" cy="12.5" r="1.5" fill="currentColor"/><circle cx="14.1" cy="12.5" r="1.5" fill="currentColor"/></svg>',C_=/\b(cable|wire|wiring|cord|harness)[ -]*(clamp|clip|grip|tie|saddle|anchor|holder|guide)s?\b|\bstrain[ -]*relief|\bgrommets?\b|\bcable glands?\b/i,R_=/\b(saddles?|clips?|clamps?|ties?|grips?|anchors?)\b/i,Zp=/\b(cables?|cabling|wires?|wiring|harness(es)?|looms?|connectors?|leads)\b/i,I_=/\b(plugs?|connectors?|sockets?|headers?|receptacles?|terminals?|mate)\b/i,Or=[["wires","Wires","#e98a00","#ffab2e"],["plugs","Plugs","#c2378f","#f07cc4"],["clamps","Clamps","#1f6fd6","#5aa2ff"]],_h=n=>(n||"").replace(/_/g," ");function Jp(n,e){let t=e||{},i={wires:new Set,plugs:new Set,clamps:new Set},s=(c,d)=>n.items.filter(u=>c.test(_h(d(u)))).map(u=>u.k),r=c=>c.p.g,o=c=>c.p.n,a=c=>{let d=s(c,r);return d.length?d:s(c,o)};if(i.clamps=new Set(t.clamps?n.match(t.clamps):a(C_)),!t.clamps)for(let c of a(Zp))R_.test(_h(n.items[c].p.n))&&i.clamps.add(c);i.wires=new Set((t.wires?n.match(t.wires):a(Zp)).filter(c=>!i.clamps.has(c))),i.plugs=new Set(t.plugs?n.match(t.plugs):[...i.wires].filter(c=>I_.test(_h(n.items[c].p.n))));for(let c of i.plugs)i.wires.delete(c);return i}var k_=n=>{let e=_h(n).replace(/^[^:]*:\s*/,"").replace(/[\s#<(]*\d+[>)]*$/,"").trim();return e?e[0].toUpperCase()+e.slice(1):n},uu=n=>(n.p.g||"").split("/").filter(Boolean).slice(1).pop()||n.listedWith?.n||"",at=null,Qp={id:"wiring",name:"Wiring",icon:A_,tip:"See through everything but the cables, and follow one wire at a time",needsStudy:!1,available({v:n,config:e}){return Jp(n,e).wires.size>0},css:`.cvm-key { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; } .cv .cvm-key button { display: grid; gap: 4px; justify-items: start; padding: 8px 9px; text-align: left; }
    .cvm-key i { width: 100%; height: 5px; border-radius: 3px; background: var(--k); } .cvm-key small { color: var(--cv-muted); font-size: 11.5px; }
    .cv .cvm-key button[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); } .cv .cvm-key button[aria-pressed="false"] { opacity: .5; }`,open(n,e,t){let{v:i,el:s,btn:r,panel:o,config:a}=n,c=Jp(i,a),d=[...c.wires,...c.plugs,...c.clamps],u=new Set(d),h=new Map;for(let[f]of Or)for(let M of c[f])h.set(M,f);let p=[],m=new Set;for(let f of a?.runs||[]){let M=i.match(f.parts).filter(T=>u.has(T)&&!m.has(T));M.length&&(p.push({n:f.n,ks:M,say:f.say}),M.forEach(T=>m.add(T)))}let l=new Map;for(let f of[...c.wires])if(!m.has(f)){let M=k_(i.items[f].p.n);l.set(M,[...l.get(M)||[],f])}a?.runs||p.push(...[...l].map(([f,M])=>({n:f,ks:M})).sort((f,M)=>M.ks.length-f.ks.length));let _=[...new Set(d.map(f=>uu(i.items[f])).filter(Boolean))],x=i.bodies.map(f=>f.n);_.sort((f,M)=>x.indexOf(f)-x.indexOf(M)),at={ctx:n,sets:c,all:d,kindOf:h,runs:p,places:_,on:new Set(t.show||Or.map(f=>f[0])),run:p.find(f=>f.n===t.run)||null,place:_.includes(t.place)?t.place:"",faint:t.faint??.07,rim:{},hot:null},o.append(at.say=s("p",{class:"cvm-say"}),s("div",{class:"cvm-key",role:"group","aria-label":"Show"},...Or.filter(([f])=>c[f].size).map(([f,M])=>r("",`Show or hide the ${M.toLowerCase()}. Double-click: only these`,{label:M,"data-k":f,onclick:()=>{at.on.has(f)?at.on.delete(f):at.on.add(f),at.on.size||(at.on=new Set(Or.map(T=>T[0]))),Br()},ondblclick:()=>{at.on=new Set([f]),Br()}})))),_.length>1&&o.append(s("h4",{text:"One place"}),at.where=s("div",{class:"cvm-chips"},...["",..._].map(f=>r(f||"All",null,{"data-p":f,onclick:()=>Kp(f)})))),p.length&&o.append(s("h4",{text:"Follow one"}),at.list=s("div",{class:"cvm-list"},...p.slice(0,9).map(f=>r(f.n,null,{onclick:()=>jp(at.run===f?null:f),onpointerenter:()=>yh(f),onpointerleave:()=>yh(null)})))),o.append(s("label",{class:"cv-sl cvm-faint","data-tip":"How much of everything else you see"},"The rest",s("input",{type:"range",min:0,max:.3,step:.01,value:at.faint,"aria-label":"How much of everything else you see",oninput:f=>{at.faint=+f.target.value,Br()}})));for(let f of o.querySelectorAll(".cvm-key button")){let[M,T]=Or.find(w=>w[0]===f.dataset.k);f.textContent="",f.append(s("i"),s("span",{text:T}),s("small",{text:c[M].size}))}n.onTheme(()=>Br()),n.on("hover",f=>{f?u.has(f.k)&&yh(p.find(M=>M.ks.includes(f.k))||null):yh(null)}),t.place?Kp(t.place):Br()},close(){at=null},state(){if(!at)return{};let n={};return at.on.size<Or.length&&(n.show=[...at.on]),at.run&&(n.run=at.run.n),at.place&&(n.place=at.place),at.faint!==.07&&(n.faint=at.faint),n},tap(n){if(!at)return!1;let e=n&&at.runs.find(t=>t.ks.includes(n.k));return n&&!e?(em(n.k),!0):(jp(e&&e!==at.run?e:null,n?.k),!0)},hint(n){if(!at)return"";let e=at.ctx.v.items[n.k],t=at.runs.find(i=>i.ks.includes(n.k));return t?`${t.n} \xB7 click to follow it`:e.label||e.p.n}},du=n=>!at.place||uu(at.ctx.v.items[n])===at.place;function Br(){let{ctx:n,sets:e}=at,{v:t}=n,i=n.theme()==="dark",s=t.THREE,r=t.scene.background,o={},a=[];for(let[h,,p,m]of Or){let l=i?m:p;n.panel.querySelector(`[data-k="${h}"]`)?.style.setProperty("--k",l),n.panel.querySelector(`[data-k="${h}"]`)?.setAttribute("aria-pressed",String(at.on.has(h)));for(let _ of e[h]){if(!at.on.has(h)&&!at.run?.ks.includes(_))continue;a.push(_);let x=at.run&&!at.run.ks.includes(_)||!du(_);o[_]=x?"#"+new s.Color(l).lerp(r,h==="clamps"&&at.run&&du(_)?.55:.78).getHexString():l}}for(let h of at.list?.children||[])h.setAttribute("aria-pressed",String(h.textContent===at.run?.n));for(let h of at.where?.children||[])h.setAttribute("aria-pressed",String(h.dataset.p===at.place));at.say.textContent=at.run?at.run.say||`${at.run.n}: ${at.run.ks.length} ${at.run.ks.length===1?"piece":"pieces"}${at.places.length>1?`, ${new Set(at.run.ks.map(h=>uu(t.items[h]))).size} places`:""}.`:"Click a wire to follow it through the whole model.";let c=new Set(a),d=at.faint<=0,u=new Set(at.all);n.quietly(()=>{for(let h of t.items)u.has(h.k)?h.on=c.has(h.k):d&&!at.hid?(h.was=h.on,h.on=!1):!d&&at.hid&&(h.on=h.was);at.hid=d,t.setPartColor(o,{bare:[...e.wires]}),t.ghost(["*"],at.faint||.01,a)}),tm("body",[...e.wires].filter(h=>c.has(h)),1.4,h=>o[h]),nm(at.run),n.changed()}function jp(n,e){at.run=n,Br(),em(n?e??n.ks[Math.floor(n.ks.length/2)]:void 0,n?.n)}function em(n,e){let{ctx:t}=at,i=n!==void 0&&t.v.items[n];t.pins(i?[{k:n,t:e||i.label||i.p.n}]:[])}function Kp(n){at.place=n,Br();let e=n?at.all.filter(du):null;at.ctx.v.fit(e)}function yh(n){!at||n===at.hot||(at.hot=n,nm(n||at.run))}function tm(n,e,t,i){for(let h of at.rim[n]||[])h();let{ctx:s}=at,{v:r}=s,o=r.THREE,a={value:new o.Vector2},c=new Map,d=(t*r.renderer.getPixelRatio()*2).toFixed(2),u=h=>{if(c.has(h))return c.get(h);let p=new o.MeshBasicMaterial({color:h,side:o.BackSide,clippingPlanes:[r.clip]});return c.set(h,p),p.customProgramCacheKey=()=>"cvm-rim"+d,p.onBeforeCompile=m=>{m.uniforms.size=a,m.vertexShader=`uniform vec2 size;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    { vec2 d = ( projectionMatrix * vec4( normalize( normalMatrix * normal ), 0.0 ) ).xy * size; float l = length( d ); if ( l > 1e-6 ) gl_Position.xy += d / l * ${d} / size * gl_Position.w; }`)},p};at.rim[n]=e.filter(h=>r.items[h].on).map(h=>{let p=new o.Mesh(r.items[h].g.geom,u(i(h)));return p.onBeforeRender=m=>m.getDrawingBufferSize(a.value),s.addLayer(p,{on:h})})}function nm(n){tm("run",n?.ks||[],3,()=>at.ctx.theme()==="dark"?"#ffffff":"#2a1800")}var P_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3v10M2 6c5 0 8 1.5 11.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 4v4M11.8 6.4l1.7 1.8 1.7-1.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',im,Za=!0,sm={id:"structures",name:"Structures",icon:P_,tip:"Where the tip gives way under load, and why",open(n,e,t){im=n,Za=t.on!==!1;let{v:i,el:s,panel:r}=n,o=e.header,a=i.THREE,c=0,d=e.array(o.turn);r.append(s("p",{class:"cvm-say",text:o.say}),s("label",{class:"cvm-check"},s("input",{type:"checkbox",checked:Za,onchange:u=>{Za=u.target.checked,n.changed()}}),`Move (${o.amp} times larger than life)`)),n.onFrame(u=>{if(!Za)return!1;c+=u;let h=o.amp*(.5-.5*Math.cos(c*2)),p={};return o.bodies.forEach((m,l)=>{let[_,x,f,M,T,w,O]=d.subarray(7*l,7*l+7);p[m]=new a.Matrix4().makeTranslation(M,T,w).multiply(new a.Matrix4().makeRotationAxis(new a.Vector3(_,x,f),O*h*Math.PI/180)).multiply(new a.Matrix4().makeTranslation(-M,-T,-w))}),i.setBodyNudge(p),!0})},close(){im=null},state(){return{on:Za}}};var L_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.2 9.4V3.2a1.8 1.8 0 0 1 3.6 0v6.2a3.2 3.2 0 1 1-3.6 0z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><path d="M8 6v5" stroke="currentColor" stroke-width="1.4"/></svg>',rm={id:"thermals",name:"Thermals",icon:L_,tip:"How warm each joint runs, and the air that cools it",open(n,e){let{v:t,el:i,panel:s}=n,r=e.header,o=t.THREE,a=e.array(r.temp);s.append(i("p",{class:"cvm-say",text:r.say}),...r.parts.map((u,h)=>i("div",{class:"cvm-row"},i("span",{text:u.n}),i("b",{text:`${Math.round(a[h])} \xB0C`})))),t.ghost(["*"],.08,r.parts.map(u=>u.part)),t.setPartColor(Object.fromEntries(r.parts.map((u,h)=>[u.part,"#"+new o.Color().setHSL(.6-.6*(a[h]-25)/50,.75,.5).getHexString()])));let c=e.array(r.air),d=new o.Line(new o.BufferGeometry().setAttribute("position",new o.BufferAttribute(c,3)),new o.LineBasicMaterial({color:"#2f7de1"}));n.addLayer(d),n.pins(r.parts.map((u,h)=>({k:t.match(u.part)[0],t:`${Math.round(a[h])} \xB0C`})))},close(){},state(){return{}}};var bh=[Qp,sm,rm];var om={f4:Float32Array,f8:Float64Array,i1:Int8Array,u1:Uint8Array,i2:Int16Array,u2:Uint16Array,i4:Int32Array,u4:Uint32Array};function D_(n,e="study"){let t=new Uint8Array(n),i=new TextDecoder;if(i.decode(t.subarray(0,4))!=="CVS1")throw new Error(`${e}: not a study file (.cvs)`);let s=new DataView(n).getUint32(4,!0),r=JSON.parse(i.decode(t.subarray(8,8+s))),o=8+s+(4-s%4)%4,a=new Map;return{header:r,array(c){if(!Array.isArray(c)||!om[c[2]])throw new Error(`${e}: ${JSON.stringify(c)} is not a reference to an array`);let d=c.slice(0,3).join();if(a.has(d))return a.get(d);let[u,h,p,m,l]=c,_=om[p],x=new _(n.slice(o+u,o+u+h));if(l){let f={u1:255,u2:65535}[p],M=(l[1]-l[0])/f;x=Float32Array.from(x,T=>l[0]+T*M)}return x.shape=m||[x.length],a.set(d,x),x}}}async function am(n,e){let t=await Lo(n,e),i=new Uint8Array(t,0,Math.min(2,t.byteLength));return i[0]===31&&i[1]===139&&(t=await su(t)),D_(t,typeof n=="string"?n.split("/").pop():"study")}function No(n,e,t){let i=t("div",{class:"cv-pins",hidden:!0}),s=[],r=0,o=u=>{let h=n.items[u.k],p=new n.THREE.Vector3;if(u.at)p.fromArray(u.at);else if(h)p.copy(h.center);else return null;let m=u.on&&n.bodies.find(l=>l.n===u.on);return h?p.applyMatrix4(h.holder.matrix):m&&p.applyMatrix4(m.M),p};function a(){if(i.hidden)return;let{l:u,r:h,t:p,b:m}=n.inset,l=e.clientWidth-h,_=e.clientHeight-m,x=[];s.forEach((f,M)=>{let T=i.children[M],w=o(f);if(!T)return;if(!w){T.hidden=!0;return}let[O,N]=n.toScreen(w),F=O<u||N<p||O>l||N>_;if(T.hidden=F,F)return;let U=T.lastChild,E=U.offsetWidth,y=U.offsetHeight,B=O>(l+u)/2?O+46+E<l-8:O-46-E<u+8,W=f.down?-1:1,X=Math.max(p+8,Math.min(_-y-8,N-W*46-y/2));for(;x.some(he=>he.right===B&&Math.abs(he.y-X)<y+6);)X+=y+6;x.push({right:B,y:X});let Z=Math.max(u+6,Math.min(B?O+46:O-46-E,l-E-6)),re=B?Z:Z+E,$=X+y/2;T.firstChild.style.cssText=`left:${O}px;top:${N}px;width:${Math.hypot(re-O,$-N)}px;transform:rotate(${Math.atan2($-N,re-O)}rad)`,U.style.cssText=`left:${Z}px;top:${X}px`})}function c(){clearTimeout(r),r=setTimeout(()=>{if(i.hidden)return;let u=n.canvas.getBoundingClientRect();s.forEach((h,p)=>{let m=o(h);if(!m)return;let l=n.toScreen(m),_=n.hitAt(l[0]+u.left,l[1]+u.top),x=n.camera.position;i.children[p]?.classList.toggle("back",!!_&&_.it.k!==h.k&&_.h.point.distanceTo(x)<m.distanceTo(x)-.03*n.cam.R)})},180)}let d=n.on("change",()=>{a(),c()});return{set(u){s=u||[],i.textContent="";for(let h of s)i.append(t("div",{class:"cv-pin"+(h.c?" "+h.c:"")},t("i"),t("span",{text:h.t})));i.hidden=!s.length,s.length?e.append(i):i.remove(),a(),c()},get list(){return s},place:a,box:i,remove(){d(),clearTimeout(r),i.remove()}}}var U_={measured:"Measured",simulated:"Simulated, not tested",estimated:"Estimated",guess:"A guess"};function cm({v:n,view:e,host:t,el:i,btn:s,source:r,sync:o,quietly:a,say:c,stopMotion:d,views:u,pad:h,leave:p,makeRoom:m,onChange:l}){let _=i("b"),x=i("div",{class:"cvm-body"}),f=i("div",{class:"cvm-foot"}),M=s("","Fold the panel away; the view stays",{class:"cv-x cvm-fold",label:"Fold the panel","aria-expanded":"true",onclick:()=>T(!w.classList.contains("cvm-folded"))}),T=ge=>{w.classList.toggle("cvm-folded",ge),M.setAttribute("aria-expanded",String(!ge)),X()},w=i("aside",{class:"cvm-panel",hidden:!0,"aria-label":"Module"},i("div",{class:"cvm-head"},_,M,s("\u2715","Close: everything back as it was before",{label:"Close the module",class:"cv-x","data-key":"Esc",onclick:()=>p()})),x,f);e.append(w);let O=new Map,N=No(n,e,i),F={},U=null,E=null,y=0,B=new Set,W="";function X(){let ge=!w.hidden,ue=e.clientWidth<700;t.classList.toggle("cv-hasmod",ge),t.classList.toggle("cv-modsheet",ge&&ue);let be=ge&&!ue?w.offsetWidth+10:0,ve=ge&&ue?w.offsetHeight+8:0;t.style.setProperty("--cv-modw",be+"px"),t.style.setProperty("--cv-modh",ve+"px"),h({r:be,mod:ve})}let Z=new ResizeObserver(()=>{X()});Z.observe(e),Z.observe(w);function re(){let ge=n.cam,ue=[ge.target.clone(),ge.dist];n.fit(),ue[1]<.6*ge.dist&&(ge.target.copy(ue[0]),ge.dist=ue[1],n.place())}let $=ge=>{let ue=F[ge]||r().files[ge];if(!ue)return Promise.reject(new Error("this model has no study for it"));if(!O.has(ue)){let be=am(ue);be.catch(()=>O.delete(ue)),O.set(ue,be)}return O.get(ue)};function he(){let ge=r();return ge.doc?bh.filter(ue=>ue.needsStudy===!1?!ue.available||ue.available({v:n,config:ge.config[ue.id]}):ge.files[ue.id]):[]}let ne=()=>getComputedStyle(t).colorScheme==="dark";function Ce(ge){let ue=be=>{let ve=()=>{B.delete(ve),be()};return B.add(ve),ve};return{v:n,el:i,btn:s,panel:x,config:r().config[ge.id]||null,study:$,quietly:a,say:c,sync:o,theme:()=>ne()?"dark":"light",onTheme:be=>ue(n.on("theme",be)),on:(be,ve)=>ue(n.on(be,ve)),addLayer:(be,ve)=>ue(n.addLayer(be,ve)),onFrame:be=>ue(n.onFrame(be)),pins:be=>N.set(be),changedParts:be=>Ae(be.header),changed:()=>l()}}function Ae(ge){let ue=ge?.solved?.parts;if(!ue)return null;let be=new Map(n.items.map(ve=>[Po(ve).replace(/^\//,""),ve.p.h]));return[...be.values()].some(Boolean)?Object.keys(ue).filter(ve=>be.get(ve)!==ue[ve]):null}function ze(ge){if(f.textContent="",!ge)return;let ue=ge.solved||{},be=Ae(ge),ve=be?.length,dt=D=>D.split("/").pop(),V=ve?`Solved on an earlier shape: ${ve===1?`${dt(be[0])} has`:`${ve} of its ${Object.keys(ue.parts).length} parts have`} changed since.`:"";V&&f.append(i("p",{class:"cvm-warn",text:V}));let je=[U_[ge.known]||ge.known,ue.date].filter(Boolean).join(" \xB7 "),$e=[ue.shape&&`Shape: ${ue.shape}`,ue.run&&`Run: ${ue.run}`,ve>1&&`Changed: ${be.slice(0,6).map(dt).join(", ")}${ve>6?", \u2026":""}`,be===null&&"Whether its parts have changed since is not known: the study does not say which they were",...ge.caveats||[]].filter(Boolean);f.append($e.length?i("details",{},i("summary",{text:je||"About these numbers"}),i("ul",{},...$e.map(D=>i("li",{text:D})))):i("small",{text:je}))}async function Ze(ge,ue=null,be=!1){ct=null,m(ge);let ve=bh.find(je=>je.id===ge),dt=++y;if(!ve)return c(`This viewer has no module \u201C${ge}\u201D`),!1;if(!he().includes(ve))return c(`This model has no ${ve.name.toLowerCase()} study`),!1;let V=E||u.now();if(U&&oe(!0),d(),n.under&&n.setUnder(!1),n.state.result>=0&&a(()=>n.setResult(-1)),n.clearSelection(),U=ve,E=V,W="",_.textContent=ve.name,x.textContent="",f.textContent="",w.hidden=!1,T(!1),w.dataset.id=ve.id,w.setAttribute("aria-label",ve.name),ve.css&&!document.getElementById("cvm-"+ve.id)){let je=document.createElement("style");je.id="cvm-"+ve.id,je.textContent=ve.css,document.head.append(je)}X(),be||re(),l();try{let je=null;if(ve.needsStudy!==!1){if(x.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})),je=await $(ve.id),dt!==y)return!1;x.textContent=""}if(ze(je?.header),await ve.open(Ce(ve),je,ue||{}),dt!==y)return!1}catch(je){if(dt!==y)return!1;console.error(je),W=je.message,x.textContent="",x.append(i("p",{class:"cvm-warn",text:`${ve.name} could not be opened: ${je.message}`}))}return a(o),l(),!W}let ct=null;function ie(){U&&(ct={id:U.id,name:U.name,st:Ne()},y++,oe(!0,!1),x.textContent="",x.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})))}function oe(ge,ue=!0){let be=U;if(be){U=null;try{be.close?.()}catch(ve){console.error(ve)}for(let ve of[...B])try{ve()}catch(dt){console.error(dt)}if(n.clearModuleLook(),n.unghost(),N.set([]),ge&&E){let ve=n.getState();a(()=>u.put(ue?E:{...E,q:ve.q,t:ve.t,d:ve.d,o:ve.o})),o()}}}function le(ge=!0){y++,ct=null,U&&(oe(ge),E=null,w.hidden=!0,X(),l())}function xe(){if(!ct)return;let ge=ct;if(ct=null,he().some(ue=>ue.id===ge.id))return Ze(ge.id,ge.st,!0);c(`${ge.name}: this version has no study for it`),E&&a(()=>u.put(E)),E=null,w.hidden=!0,o(),X(),l()}let Ne=()=>{try{return U?.state?.()||{}}catch{return{}}};return{available:he,open:Ze,close:le,setSource(ge){F=ge},hold:ie,resume:xe,fold:T,panel:w,get current(){return U?.id||null},get module(){return U},get failed(){return W},state:Ne,get before(){return E},set before(ge){E=ge},all:bh}}function lm({v:n,view:e,host:t,el:i,btn:s,ibtn:r,modules:o,motion:a,views:c,quietly:d,sync:u,say:h,pad:p,onChange:m}){let l=[],_=null,x=null,f=null,M=No(n,e,i),T=i("small"),w=i("b"),O=i("span",{class:"cv-capsay"}),N=i("small",{class:"cv-capskip",hidden:!0}),F=r("left","The one before",{label:"Previous view",onclick:()=>he(-1)}),U=r("right","The next one",{label:"Next view",onclick:()=>he(1)}),E=i("div",{class:"cv-cap",role:"group","aria-label":"Preset view",hidden:!0},F,i("div",{class:"cv-captext","aria-live":"polite"},i("p",{},w,T),O,N),U,s("\u2715","Close: back to how it was",{label:"Close the preset view",class:"cv-x","data-key":"Esc",onclick:()=>Ce()}));e.append(E),new ResizeObserver(()=>{t.style.setProperty("--cv-caph",E.hidden?"0px":E.offsetHeight+8+"px"),_&&ne()}).observe(E);function B(ie){let oe=[],le=$e=>(ie[$e]||[]).filter(D=>{let J=n.match(D.replace(/^!/,"")).length;return J||oe.push(`${$e}: \u201C${D}\u201D`),J}),xe=new Set(ie.only?n.match(le("only")):n.items.map($e=>$e.k)),Ne=new Set(ie.ghost?n.match(le("ghost")):[]),ge=new Set(ie.hide?n.match(le("hide")):[]);if(ie.only)for(let $e of xe)Ne.delete($e);let ue=n.items.filter($e=>ge.has($e.k)||(ie.only?!xe.has($e.k)&&!Ne.has($e.k):$e.p.o===0&&!Ne.has($e.k))).map($e=>$e.k),be=new Set(ue),ve=Object.fromEntries(n.joints.map($e=>[$e.body,$e.home]));for(let[$e,D]of Object.entries(ie.pose||{})){let J=n.joints.find(De=>De.body===$e||De.n===$e);J?ve[J.body]=Math.max(J.lo,Math.min(J.hi,D)):oe.push(`pose: \u201C${$e}\u201D`)}let dt=[...Ne].filter($e=>!be.has($e)),V=ie.section,je=V&&Math.hypot(...V.normal);return{warn:oe,state:{hide:ue,see:[],gh:dt.length?[[ie.ghostTo??.08,dt]]:[],x:ie.explode||0,o:ie.ortho?1:0,ph:0,r:n.model.results?.length?ie.result??-1:void 0,pose:ve,s:V?{n:V.normal.map($e=>$e/je),at:V.at||0,f:V.flip?1:0,p:-1}:null}}}function W(ie){let{warn:oe,state:le}=B(ie),xe=ie.cam||{};n.setState(le),(ie.color||!ie.module)&&n.setPartColor(ie.color||null);for(let Ne of Object.keys(ie.color||{}))n.match(Ne).length||oe.push(`color: \u201C${Ne}\u201D`);if(n.lookFrom(xe.from||[1,-1,1],xe.up),xe.at)n.frameAt(xe.at,xe.span||2*n.cam.R);else{let Ne=(xe.fit||[]).filter(ge=>{let ue=n.match(ge).length;return ue||oe.push(`cam.fit: \u201C${ge}\u201D`),ue});n.fit(Ne.length?Ne:null),xe.zoom&&(n.cam.dist/=xe.zoom),xe.shift&&n.pan(-xe.shift[0]*n.freeSize()[0],xe.shift[1]*n.freeSize()[1])}return n.place(),oe}let X=[];function Z(ie){for(let le of X.splice(0))le();let oe=n.THREE;for(let le of ie||[]){let xe=le.path.map(V=>new oe.Vector3(...V)),Ne=le.r||.006*n.cam.R,ge=new oe.CatmullRomCurve3(xe,!1,"centripetal"),ue=xe[xe.length-1],be=ue.clone().sub(ge.getPointAt(.97)).normalize(),ve=n.standard({color:le.c||"#1f6fd6",roughness:.7,metalness:0}),dt=new oe.Mesh(new oe.ConeGeometry(2.6*Ne,6.5*Ne,20),ve);dt.position.copy(ue),dt.quaternion.setFromUnitVectors(new oe.Vector3(0,1,0),be),X.push(n.addLayer(new oe.Group().add(new oe.Mesh(new oe.TubeGeometry(ge,40,Ne,10),ve),dt),le.on?{on:le.on}:{}))}}function re(ie){f?.();let oe={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let le=0,xe=()=>{ge(),f=null;for(let ue of["pointerdown","wheel"])n.canvas.removeEventListener(ue,xe,!0)},Ne=ue=>{n.cam.q.slerpQuaternions(ie.q,oe.q,ue),n.cam.target.lerpVectors(ie.t,oe.t,ue),n.cam.dist=Math.exp(Math.log(ie.d)*(1-ue)+Math.log(oe.d)*ue),n.place()},ge=n.onFrame(ue=>{if(le=Math.min(1,le+ue/.55),le>=1)return n.cam.q.copy(oe.q),n.cam.target.copy(oe.t),n.cam.dist=oe.d,n.place(),xe();Ne(le*le*(3-2*le))});Ne(0),f=xe;for(let ue of["pointerdown","wheel"])n.canvas.addEventListener(ue,xe,!0)}async function $(ie,{quick:oe=!1}={}){let le=l.find(ue=>ue.id===ie);if(!le)return h(`This model has no preset view \u201C${ie}\u201D`),!1;a?.stop(),n.under&&n.setUnder(!1),n.clearSelection(),_||(x=o?.before||c.now());let xe={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};o?.current&&o.current!==le.module&&o.close(!1),_=le,E.hidden=!1,t.classList.add("cv-hascap"),w.textContent=le.n,O.textContent=le.say||"",T.textContent=`${l.indexOf(le)+1} of ${l.length}`,F.hidden=U.hidden=T.hidden=l.length<2,t.style.setProperty("--cv-caph",E.offsetHeight+8+"px"),ne();let Ne=d(()=>W(le));if(le.module){if(await o.open(le.module,le.moduleState),_!==le)return!1;t.classList.contains("cv-modsheet")&&o.fold(!0),Ne=d(()=>W(le)),o.before=x}M.set((le.pins||[]).map(ue=>{let be=ue.on?n.match(ue.on)[0]:void 0;return ue.on&&be===void 0&&Ne.push(`pins: \u201C${ue.on}\u201D`),{at:ue.at,k:be,t:ue.t,down:ue.down}}).filter(ue=>ue.at||ue.k!==void 0));let ge=[...new Set(Ne)];if(N.textContent=ge.length?`Skipped, not in this model: ${ge.slice(0,3).join(", ")}${ge.length>3?` and ${ge.length-3} more`:""}`:"",N.hidden=!ge.length,Z(le.arrows),Ne.length&&console.warn(`cadview: preset "${le.id}" names what this model does not have: ${[...new Set(Ne)].join(", ")}`),oe||re(xe),le.motion&&a){let ue=a.motions.find(be=>be.n===le.motion);ue&&a.play(ue)}return u(),m(),!0}let he=ie=>{_&&$(l[(l.indexOf(_)+ie+l.length)%l.length].id)},ne=()=>p({cap:E.hidden?0:E.offsetHeight+14});function Ce(ie=!0){_&&(f?.(),a?.stop(),_=null,E.hidden=!0,t.classList.remove("cv-hascap"),t.style.setProperty("--cv-caph","0px"),M.set([]),Z([]),o?.close(!1),n.setPartColor(null),ne(),ie&&x&&d(()=>c.put(x)),x=null,u(),m())}function Ae(ie){let oe=new Set(ie),le=[],xe={kids:new Map,items:[],path:""};for(let ue of n.items){let be=xe;for(let ve of(ue.p.g||"").split("/").filter(Boolean))be.kids.has(ve)||be.kids.set(ve,{kids:new Map,items:[],path:(be.path?be.path+"/":"")+ve}),be=be.kids.get(ve);be.items.push(ue)}let Ne=ue=>ue.items.every(be=>oe.has(be.k))&&[...ue.kids.values()].every(Ne),ge=ue=>{if(ue.path&&Ne(ue)){le.push(ue.path+"/*");return}for(let ve of ue.kids.values())ge(ve);let be=new Map;for(let ve of ue.items)be.set(ve.p.n,[...be.get(ve.p.n)||[],ve]);for(let ve of be.values()){let dt=ve.filter(V=>oe.has(V.k));if(dt.length===ve.length)le.push(n.pathOf(ve[0]));else for(let V of dt)le.push((V.p.g?V.p.g+"/":"")+(V.label||V.p.n))}};return xe&&Ne(xe)?["*"]:(ge(xe),le)}function ze(ie={}){let oe=n.getState(),le=(je,$e=2)=>+je.toFixed($e),xe=n.THREE,Ne=n.items.filter(je=>je.on),ge=Ne.filter(je=>je.gh||je.see),ue=Ne.filter(je=>!je.gh&&!je.see),be={id:"",n:"",group:"",say:"",...ie};if(be.id||(be.id=(be.n||"view").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"view"),ge.length)be.only=Ae(ue.map(je=>je.k)),be.ghost=ge.length+ue.length===n.items.length?["*"]:Ae(ge.map(je=>je.k)),be.ghostTo=Math.max(...ge.map(je=>je.gh||.08));else if(Ne.length<n.items.length){let je=Ae(Ne.map(D=>D.k)),$e=Ae(n.items.filter(D=>!D.on).map(D=>D.k));$e.length<=je.length?be.hide=$e:be.only=je}let ve=new xe.Vector3(0,0,1).applyQuaternion(n.cam.q),dt=new xe.Vector3(0,1,0).applyQuaternion(n.cam.q);be.cam={from:ve.toArray().map(je=>le(je,3)),up:dt.toArray().map(je=>le(je,3)),at:n.cam.target.toArray().map(je=>le(je,1)),span:le(n.spanNow(),1)},oe.o&&(be.ortho=!0),oe.s&&(be.section={normal:oe.s.n,at:le(oe.s.at),flip:!!oe.s.f}),oe.x&&(be.explode=oe.x);let V=n.joints.filter(je=>Math.abs(je.q-je.home)>.05);if(V.length&&(be.pose=Object.fromEntries(V.map(je=>[je.body,le(je.q,1)]))),o?.current){be.module=o.current;let je=o.state();Object.keys(je).length&&(be.moduleState=je)}return be}let Ze=null;return{set(ie){l=(ie||[]).filter(le=>le&&le.id&&le.n);let oe=Ze;Ze=null,oe&&l.some(le=>le.id===oe)&&$(oe,{quick:!0})},hold:()=>{_&&(Ze=_.id,Ce())},get list(){return l},get active(){return _?.id||null},get module(){return _?.module||null},open:$,close:Ce,step:he,look:W,describe:ze,patternsOf:Ae,pins:M}}var N_=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Q=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},Et=(n,e,t={})=>Q("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),yn=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),_n={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};_n.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';_n.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';_n.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';_n.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';_n.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';_n.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';_n.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';_n.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';_n.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';_n.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';_n.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';_n.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';_n.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';_n.explain='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 11.2C4 10.2 3.2 8.7 3.2 6.9a4.8 4.8 0 0 1 9.6 0c0 1.8-.8 3.3-2.4 4.3v1.3H5.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.3 14.6h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';_n.left='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';_n.right='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';var Xn=(n,e,t={})=>{let i=Et("",e,{class:"cv-ib",...t});return i.innerHTML=_n[n],i},F_=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"],["Shift+Space","play or pause the motion (models that have one)"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],O_=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],B_="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",z_=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],hm={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},H_=15e5;function dm(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=Q("div",{class:"cv-view"}),r=Q("div",{class:"cv-msg hb-loading",role:"status"},Q("span",{class:"cv-spin","aria-hidden":"true"}),Q("span",{text:"Loading\u2026"})),o=Q("div",{class:"cv-rimband","aria-hidden":"true"}),a=g=>{let R=document.createElementNS("http://www.w3.org/2000/svg","svg");return R.setAttribute("class",g),R.setAttribute("aria-hidden","true"),R},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let d=a("cv-mline"),u=Q("div",{class:"cv-mlabel",hidden:!0}),h=Q("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),p=Q("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{p.hidden=!0}}),m=Q("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,d,u,h,m,p);let l=fh(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),_=null,x="",f=null,M=null,T=null,w=!1,O=!1,N=0,F=e.title||"",U=[],E=new Map,y={},B,W,X,Z,re,$,he,ne,Ce,Ae,ze,Ze,ct=null,ie=null,oe=null,le=Q("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),xe=Q("div",{class:"cv-corner"});if(t==="full"){B=Q("h1",{text:F||" "}),W=Q("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),Z=Et("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>xt()}),X=Q("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},Z),he=Et("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),y.parts=Xn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),y.parts.append(Q("span",{text:"Parts"})),ne=Q("div",{class:"cv-stamp",role:"status",hidden:!0}),ct=Q("div",{class:"cv-res",hidden:!0});let g=Q("div",{class:"cv-head",role:"banner"},oe=Q("div",{class:"cv-chip"},y.parts,B,W,X,he),ne,ct);s.append(g),ie=g,Ae=Q("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),ze=Q("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),Ze=Q("div",{class:"cv-nohit",hidden:!0,role:"status"}),y.showAll=Et("Show all","Show every part",{"data-key":"Shift+Y"}),y.expand=Et("Expand","Open every level of the tree (click again to close them)"),y.treeType=Et("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>zo("type")}),y.treeKin=Et("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>zo("kin")});let R=Q("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},y.treeType,y.treeKin);y.treeTitle=Q("b",{text:"Parts"}),y.undoVis=Xn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>Ns(!1)}),y.redoVis=Xn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>Ns(!0)}),Ce=Q("aside",{class:"cv-side","aria-label":"Parts"},Q("div",{class:"cv-sidehead"},y.treeTitle,R,y.undoVis,y.redoVis,y.expand,y.showAll),ze,Ze,Ae),y.modeBox=R,n.append(Q("main",{class:"cv-main"},Ce,s))}else n.append(s);if(i){s.append(le,xe);let g=()=>{if(s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",xe.offsetWidth+"px"),t==="full"){if(s.classList.toggle("cv-stack",s.clientWidth<le.offsetWidth+380),s.style.setProperty("--cv-strip",le.offsetWidth+"px"),oe){oe.classList.remove("cv-rows"),oe.classList.add("cv-natural");let L=te=>te?.offsetWidth?te.offsetWidth+6:0,G=_?6+L(y.parts)+L(B)+L(W)+(_.models.some(te=>te.versions?.length>1)?370:0):0;oe.classList.remove("cv-natural"),oe.classList.toggle("cv-rows",!W.hidden&&G>s.clientWidth-(s.classList.contains("cv-stack")?20:le.offsetWidth+32)),n.style.setProperty("--cv-under",oe.offsetHeight+18+"px")}n.style.setProperty("--cv-top",le.offsetTop+le.offsetHeight+8+"px"),ie&&n.style.setProperty("--cv-head",ie.offsetTop+ie.offsetHeight+8+"px")}S()},R=new ResizeObserver(g);R.observe(s),R.observe(xe),R.observe(le),oe&&R.observe(oe),ie&&R.observe(ie)}let Ne=null;t==="full"&&(Ne=Xp(l,s),y.flip=Xn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>fs()}),y.under=Q("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(y.flip,y.under));let ge=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),ue=0,be=null,ve=null;function dt(g,R,L,G,te=n){if(!g)return;ve=te._tip,ve.textContent="",ve.append(Q("span",{text:g})),R&&ve.append(Q("kbd",{text:R})),ve.hidden=!1;let _e=te.getBoundingClientRect(),Ue=ve.offsetWidth,Se=ve.offsetHeight;ve.style.left=Math.max(4,Math.min(L-_e.left+12,_e.width-Ue-4))+"px",ve.style.top=(G-_e.top+20+Se>_e.height?G-_e.top-Se-10:G-_e.top+20)+"px"}let V=()=>{clearTimeout(ue),ve&&(ve.hidden=!0),be=null};function je(g){g._tip=Q("div",{class:"cv-tip",role:"tooltip",hidden:!0}),g.append(g._tip),g.addEventListener("pointerover",R=>{let L=R.target.closest?.("[data-tip]");!L||L===be||!g.contains(L)||(V(),ge&&(be=L,ue=setTimeout(()=>{be===L&&dt(L.dataset.tip,L.dataset.key,R.clientX,R.clientY,g)},450)))}),g.addEventListener("pointerout",R=>{be&&!be.contains(R.relatedTarget)&&V()}),g.addEventListener("pointerdown",V,!0)}je(n),ve=n._tip;let $e=null;l.canvas.addEventListener("pointermove",g=>{g.buttons||!ge||!i||g.pointerType!=="mouse"||($e=[g.clientX,g.clientY],clearTimeout(ue),be||(ve.hidden=!0),ue=setTimeout(()=>{let R=l.pickAt(...$e);R&&!be&&dt(D(R),"",...$e)},650))}),l.canvas.addEventListener("pointerleave",()=>{be||V()});function D(g){let R=Ie?.module?.hint?.(g);if(R)return R;let L=l.entity(g);if(!L)return"";let G=l.items[g.k],_e=L.kind==="face"&&(L.type==="c"||L.type==="s")||L.kind==="edge"&&L.type==="c"?` \u2300${On(2*L.r)}`:L.kind==="edge"?` ${On(L.length)} ${In()}`:"",Ue=l.selection.some(Dt=>Dt.k===g.k&&Dt.kind===g.kind&&Dt.i===g.i),Se=$e&&l.valueAt(...$e),nt=l.model.results?.[l.state.result];return Se!=null&&nt?`${wn(Se)} ${nt.u} ${nt.q}${nt.limit!==void 0?`, ${Math.round(100*Se/l.limitOf(G))} % of ${nt.limits?"its limit":nt.limitName||"the limit"}`:""} \xB7 ${G.label||G.p.n}`:`${G.label||G.p.n} \xB7 ${g.cut?"cut face":Wa(L)}${_e} \xB7 ${Ue?"click to deselect":"click to select"}`}let J=null,De=null,ke=!1,C=()=>{J&&(J.pop.hidden=!0,yn(J.b,!1),J=null,le.classList.remove("cv-open")),ke=!1};function S(){if(!J)return;let{pop:g,b:R}=J,L=g.style,G=8;le.classList.add("cv-open"),L.left=L.top=L.maxHeight="",L.maxWidth=s.clientWidth-2*G+"px";let te=s.getBoundingClientRect(),_e=g.parentNode.getBoundingClientRect(),Ue=g.offsetHeight,Se=te.bottom-G-(R.getBoundingClientRect().bottom+5),nt=Math.min(Ue,Math.max(Se,Math.min(220,te.height-2*G)));L.maxHeight=nt+"px",L.left=Math.max(te.left+G,Math.min(_e.left,te.right-G-g.offsetWidth))-_e.left+"px",L.top=Math.min(R.getBoundingClientRect().bottom+5,te.bottom-G-nt)-_e.top+"px",z(g)}let z=g=>g.classList.toggle("cv-below",g.scrollHeight-g.clientHeight-g.scrollTop>6),me=()=>{De?.remove(),De=null};function se(g,R,L,G,te="",_e=null){let Ue=Xn(R,null,{class:"cv-ib cv-mb",label:g,"aria-haspopup":"true","aria-pressed":"false"}),Se=Q("div",{class:"cv-pop "+te,hidden:!0,role:te?"dialog":"menu","aria-label":g}),nt=Q("div",{class:"cv-menu"},Ue,Se),Dt=()=>Q("div",{class:"cv-poph"},Q("b",{text:g}),L?Q("kbd",{text:L}):null);Se.append(Dt()),G(Se,Dt),Se.append(Q("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),Se.addEventListener("scroll",()=>z(Se));let _t=0,vs=ic=>{J?.pop!==Se&&(C(),V(),_e?.(),Se.hidden=!1,yn(Ue,!0),J={pop:Se,b:Ue},Ki(),S()),ke=ke||ic};return Ue.onclick=()=>{clearTimeout(_t),J?.pop===Se&&ke?C():vs(!0)},Se.addEventListener("pointerdown",()=>{J?.pop===Se&&(ke=!0)}),nt.addEventListener("pointerenter",ic=>{clearTimeout(_t),ic.pointerType==="mouse"&&!ic.buttons&&!ke&&(_t=setTimeout(()=>{ke||vs(!1)},J?60:140))}),nt.addEventListener("pointerleave",()=>{clearTimeout(_t),_t=setTimeout(()=>{J?.pop===Se&&!ke&&C()},280)}),nt}let fe=(g,R,L,G={})=>Q("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:L,...G},Q("span",{text:g}),R?Q("kbd",{text:R}):null),tt=(g,R,L)=>{let G=fe(g,R,L,{role:"menuitemcheckbox","aria-checked":"false"});return G.prepend(Q("i",{class:"ck","aria-hidden":"true"})),G},Be=null,Fe=null,bt="type",Oe,Qe,ht,ae,ye,Pe,Xe,Je,q,Te,K,we,Re,Ye,pt,Ot,Ht,St,nn,Vt=qp(l),ds=Vt.apply;Vt.apply=g=>{dn?.stop(),(qe?.active||Ie?.current)&&(qe.close(!1),Ie?.close(!1)),ds(g)};let bi=null,qn=null,Kt=t==="full"&&e.sketchpad?Yp({v:l,view:s,el:Q,btn:Et,api:e.sketchpad===!0?"":e.sketchpad,say:(...g)=>an(...g),now:()=>Vt.now(),apply:g=>{l.under&&l.setUnder(!1),Vt.apply(g),En(),Qn()},model:()=>({title:Pt(),version:M?.v??null,name:(f?.versions||[]).find(g=>g.v===M?.v)?.name||""}),what:(g,R)=>{let L=l.pickAt(g,R),G=L&&l.entity(L);return G?Wa(G).toLowerCase()+(G.kind==="face"&&(G.type==="c"||G.type==="s")||G.kind==="edge"&&G.type==="c"?` \u2300${On(2*G.r)}`:""):""},onChange:()=>{if(!bi)return;let g=bi.firstChild,R=g.querySelector("sup");R||g.append(R=Q("sup")),R.textContent=Kt.count||"",R.hidden=!Kt.count,R.classList.toggle("fresh",Kt.fresh)}}):null;t==="full"?(le.append(pt=se("View","cube","Shift+V",g=>{nn=Q("div",{class:"cv-saved"}),g.append(nn,Q("i",{text:"Look from"}),Q("div",{class:"cv-from"},...z_.map(([R,L,G])=>Et(R,null,{"data-tip":R+" view","data-key":G,onclick:()=>{C(),l.section(null),l.view(L)}})))),g.append(Q("hr"),fe("Fit everything","F",()=>{C(),l.fit()}),fe("Look at the selected face","N",()=>{C(),ni()}),fe("Zoom to a box","W",()=>{C(),l.zoomBox(!0)}),fe("Square up","Shift+N",()=>{C(),l.snap()}),Q("hr"),Te=tt("Parallel projection","O",()=>l.setOrtho(!l.state.ortho)))},"",()=>Fn())),le.append(Re=se("Section","cut","Shift+X",g=>{Oe=Q("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let R of["off","x","y","z"])Oe.append(Et(R==="off"?"Off":R.toUpperCase(),R==="off"?"No section":`Section across ${R.toUpperCase()}; press again to flip which side stays`,{"data-key":R==="off"?"Alt+0":"Alt+"+R.toUpperCase(),"data-ax":R,"aria-pressed":"false",onclick:()=>cn(R)}));Qe=Q("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[R,L]=l.cutRange;l.setCut(R+(L-R)*+Qe.value)},ondblclick:()=>l.setCut(0)}),ht=Q("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>l.setCut(+ht.value||0)}),we=fe("Through the selected face","",()=>{C(),Bo()}),ae=Q("div",{class:"cv-presets"}),g.append(Oe,Q("label",{class:"cv-sl"},Qe,ht),Q("div",{class:"cv-row"},Et("Flip","Keep the other side",{onclick:()=>{l.flipCut(),l.faceCut()}}),Et("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>l.faceCut()})),we,ae)})),le.append(Ye=se("Display","look","",g=>{Xe=tt("Edges","E",()=>l.setEdges(!l.state.edges)),Je=tt("Tangent edges","",()=>l.setTangent(!l.state.tangent)),Je.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",q=tt("Photo rendering","G",()=>l.setPhoto(!l.state.photo)),ye=Q("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>l.setExplode(+ye.value)}),Pe=Q("output",{text:"0%"}),K=tt("Show changes","C",()=>et()),K.hidden=!0,g.append(Xe,Je,q,K,Q("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",ye,Pe))})),y.measure=Xn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Wr()}),y.shot=Xn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>ji()}),y.pose=se("Pose","joint","",g=>{Fe=g},"cv-posepop",()=>ar()),y.pose.hidden=!0,y.pose.firstChild.classList.add("cv-named"),y.pose.firstChild.append(Q("span",{text:"Pose"})),y.sketch=Xn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>ks()}),y.explain=se("Explain","explain","",g=>{g.append(Be=Q("div",{class:"cv-explain"}))},"cv-expop",()=>Gt()),y.explain.hidden=!0,y.explain.firstChild.classList.add("cv-named"),y.explain.firstChild.append(Q("span",{text:"Explain"})),le.append(...[y.pose,y.explain,Q("span",{class:"cv-sep"}),y.measure,y.sketch,Kt?bi=se("Notes","note","",g=>{g.append(qn=Q("div",{class:"cv-notelist"}))},"cv-notespop",()=>{Kt.menu(qn,C),Kt.load()}):null,y.shot].filter(Boolean))):t==="min"&&(y.fit=Xn("fit","Back to the starting view",{onclick:()=>{l.section(null),A(e.view||"iso")}}),y.sec=Xn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>l.state.axis==="off"?l.model?.views?.length?l.preset(0):l.section({axis:"x"}):(l.section(null),A(e.view||"iso"))}),y.shot=Xn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>ji()}),le.append(y.fit,y.sec,y.shot));let dn=i?Pp({v:l,view:s,host:n,el:Q,btn:Et,ibtn:Xn,press:yn,compact:t==="min"}):null,bn=()=>getComputedStyle(n).colorScheme==="dark";if(i){let g=()=>{ge=!ge,yn(y.tips,ge),Ki();try{localStorage.setItem("cadview.tips",ge?"1":"0")}catch{}V()},R=G=>{n.classList.toggle("cv-dark",G==="dark"),n.classList.toggle("cv-light",G==="light"),y.theme&&(y.theme.innerHTML=_n[bn()?"sun":"moon"]),l.theme(),Ki()},L=()=>{let G=bn()?"light":"dark";try{localStorage.setItem("cadview.theme",G)}catch{}R(G)};if(t==="full"?(Ot=se("More","more","",G=>{G.append(Ht=tt("Dark","",L),St=tt("Hover tips","",g),Q("hr"),fe("Mouse and keyboard shortcuts","?",()=>{C(),rn()}))}),xe.append(Q("span",{class:"cv-sep"}),Ot)):(y.tips=Xn("tip","Hover tips on / off",{"aria-pressed":String(ge),onclick:g}),y.keys=Xn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>rn()}),y.theme=Xn("moon","Light / dark",{onclick:L}),xe.append(y.theme,y.tips,y.keys)),t==="full"&&document.fullscreenEnabled){let G=()=>!!document.fullscreenElement?.contains(n);y.full=Xn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(G()?document.exitFullscreen():n.requestFullscreen()).catch(te=>an("Full screen was refused: "+te.message))}),document.addEventListener("fullscreenchange",()=>yn(y.full,G())),y.full.append(Q("span",{text:"Full screen"})),xe.append(y.full)}t==="full"&&le.append(xe);try{let G=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>R(G||""))}catch{requestAnimationFrame(()=>R(""))}}document.addEventListener("pointerdown",g=>{J&&!J.pop.parentNode.contains(g.target)&&C(),De&&!De.contains(g.target)&&me()},!0);let li=Q("div",{class:"cv-scale",hidden:!0}),$n=No(l,s,Q);t==="full"&&s.append(li);let wn=g=>(Math.abs(g)>=100?Math.round(g):+g.toPrecision(3)).toString(),Yi={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function Qn(){if(!ct)return;let g=l.model?.results||[],R=l.state.result,L=g[R],G=!!Ie?.current;if(ct.hidden=!g.length||G,li.hidden=!L||G,$n.set([]),n.classList.toggle("cv-hasres",!!L&&!G),!g.length||G||(ct.textContent="",ct.append(Q("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...g.map((_t,vs)=>Et(_t.n,_t.load||null,{"aria-pressed":String(vs===R),"data-s":_t.status,onclick:()=>ei(vs)})),Et("No colours","The parts in their own colours",{"aria-pressed":String(!L),onclick:()=>ei(-1)}))),!L))return;let te=[L.tested?"Tested":"Simulated, not tested",L.shape,L.mesh,L.date].filter(Boolean).join(" \xB7 ");ct.append(Q("div",{class:"cv-verdict",role:"status"},Q("b",{class:"cv-stat","data-s":L.status,text:Yi[L.status]||L.status}),Q("p",{text:L.verdict}),Q("small",{text:te}),L.bends&&Q("label",{class:"cv-bend"},Q("input",{type:"checkbox",checked:l.state.bend,onchange:_t=>{l.setBend(_t.target.checked),Qn()}}),`Show the bending, ${wn(L.amp||1)} times larger than it is`)));let _e=L.limit!==void 0,Ue=_t=>Math.max(0,Math.min(100,(_t-L.lo)/(L.hi-L.lo)*100)),Se=(L.hi-L.lo)/5,nt=[...new Set(Object.values(L.limits||{}))].filter(_t=>_t!==L.limit);li.textContent="",li.append(...[Q("b",{text:`${L.q}, ${L.u}`}),Q("div",{class:"cv-ramp"},Q("i",{style:`background: linear-gradient(90deg, ${qa.join(", ")})`}),_e&&Q("i",{class:"over",style:`background: ${nu}`})),Q("div",{class:"cv-ticks"},...[0,1,2,3,4].map(_t=>Q("span",{style:`left: ${Ue(L.lo+_t*Se)}%`,text:wn(L.lo+_t*Se)})),Q("span",{style:"left: 100%",text:wn(L.hi)})),_e&&Q("small",{text:`Red: past ${wn(L.limit)}${L.limitName?`, ${L.limitName}`:""}${nt.length?` (other metals at their own: ${nt.map(wn).join(", ")})`:""}.${L.reads?" "+L.reads:""}`}),!_e&&L.reads&&Q("small",{text:L.reads})].filter(Boolean));let Dt=l.items.find(_t=>l.resultOn(_t));$n.set((L.pins||[]).map(_t=>({..._t,k:Dt?.k})))}let ei=g=>{l.setResult(g),Qn()};l.on("change",()=>Kt?.place());let Yn={r:0,mod:0,cap:0},Ni=g=>{Object.assign(Yn,g);let R=l.inset,L=Yn.mod+Yn.cap,G=Yn.r||L?le.offsetTop+le.offsetHeight+4:0;(R.r!==Yn.r||R.b!==L||R.t!==G)&&l.setInset({r:Yn.r,b:L,t:G})},Zi=null,Fi=null,P=new Map,ee=null,de=()=>_&&f?(f.versions||[]).find(g=>g.v===M?.v):null;function b(){let g=de()||{},R=_&&f||{},L=_?.base||location.href,G=x||(_?Tn(g.file||R.file||"",L):location.href),te={},_e={};for(let[Se,nt]of[[M?.studies,G],[R.studies,L],[g.studies,L],[e.studies,location.href]])for(let[Dt,_t]of Object.entries(Se||{}))te[Dt]=_t&&Tn(_t,nt);for(let Se of Ie?.all||[])_e[Se.id]=g[Se.id]??R[Se.id]??Zi?.[Se.id]??M?.[Se.id];let Ue=g.presets??R.presets??e.presets??M?.presets;return{doc:M,files:te,config:_e,version:M?.v??g.v,presets:typeof Ue=="string"?Tn(Ue,g.presets||R.presets?L:e.presets?location.href:G):Ue}}let k=g=>{let R=Mn(g);return Bt.last=ps(),R},j={now:()=>Vt.now(),put:g=>Vt.put(g)},pe=()=>{if(!y.explain&&t!=="min")return;let g=Ie?.current||qe?.active;y.explain?.firstChild.classList.toggle("on",!!g),Qi(),en({event:"explain",module:Ie?.current||null,preset:qe?.active||null})},Le=()=>{qe?.active?qe.close():Ie?.close()},Ie=t==="full"?cm({v:l,view:s,host:n,el:Q,btn:Et,source:b,sync:()=>{En(),Qn()},quietly:k,views:j,say:(...g)=>an(...g),stopMotion:()=>dn?.stop(),pad:Ni,leave:Le,makeRoom:g=>{qe.active&&qe.module!==g&&qe.close()},onChange:pe}):null,qe=i?lm({v:l,view:s,host:n,el:Q,btn:Et,ibtn:Xn,modules:Ie,motion:dn,views:j,quietly:k,sync:()=>{En(),Qn()},say:(...g)=>an(...g),pad:Ni,onChange:pe}):null,rt=null;async function ot(){if(!qe)return;let g=b().presets,R=typeof g=="string"?g:M;if(ee=null,R!==Fi){Fi=R;let L=g||[];if(typeof g=="string"){try{let G=await fetch(g,{cache:"no-cache"});if(!G.ok)throw new Error(`${G.status} ${G.statusText}`);L=await G.json()}catch(G){console.warn(`cadview: presets ${g}: ${G.message}`),L=[]}if(R!==Fi)return}Zi=Array.isArray(L)?{presets:L}:L}if(qe.set(Zi?.presets),Ie?.resume(),y.explain&&(y.explain.hidden=!qe.list.length&&!Ie.available().length&&e.mode!=="internal"),rt){let L=rt;rt=null,L.preset?await qe.open(L.preset,{quick:!0}):L.module&&await Ie?.open(L.module,L.state)}en({event:"explain-ready",presets:qe.list.map(({id:L,n:G,group:te,say:_e})=>({id:L,n:G,group:te,say:_e})),modules:Ie?.available().map(L=>L.id)||[]})}let Ct=()=>{let g=new URLSearchParams(e.hash?location.hash.slice(1):""),R=g.get("preset")||e.preset,L=g.get("module")||e.module,G=null;try{G=g.get("ms")?JSON.parse(decodeURIComponent(escape(atob(g.get("ms"))))):null}catch{}return R?{preset:R}:L?{module:L,state:G}:null};rt=Ct(),e.hash&&window.addEventListener("hashchange",()=>{let g=Ct();g?.preset&&g.preset!==qe?.active?qe?.open(g.preset):g?.module&&g.module!==Ie?.current&&Ie?.open(g.module,g.state)});let gt=0;function Gt(){if(!Be||!l.model)return;Be.textContent="";let g=Ie.available(),R=++gt,L=getComputedStyle(s).backgroundColor;ee!==l.model.title+L&&(ee=l.model.title+L,P=new Map),g.length&&Be.append(Q("div",{class:"cv-exmods"},...g.map(Ue=>{let Se=Et("",Ue.tip,{class:"cv-exmod",label:Ue.name,"aria-pressed":String(Ie.current===Ue.id),onclick:()=>{if(C(),Ie.current===Ue.id)return Le();qe.close(),Ie.open(Ue.id)}});return Se.innerHTML=Ue.icon,Se.append(Q("span",{text:Ue.name})),Se})));let G=new Map;for(let Ue of qe.list)G.set(Ue.group||"Views",[...G.get(Ue.group||"Views")||[],Ue]);let te=[];for(let[Ue,Se]of G)Be.append(Q("i",{text:Ue}),Q("div",{class:"cv-svgrid"},...Se.map(nt=>{let Dt=Q("img",{alt:""}),_t=P.get(nt.id);return _t?Dt.src=_t:te.push([nt,Dt]),Q("div",{class:"cv-sv"},Q("button",{type:"button",class:"cv-svb","aria-label":nt.n,"aria-pressed":String(qe.active===nt.id),"data-preset":nt.id,"data-tip":nt.say,onclick:()=>{C(),qe.open(nt.id)}},Dt,Q("span",{text:nt.n})))})));e.mode==="internal"&&Be.append(Q("div",{class:"cv-row cv-exrow"},Et("+ Copy this view as a preset","The camera, section, pose and what is shown, as text to give to an agent or paste in the model's presets file",{class:"cv-svadd",onclick:()=>Xt()}))),!g.length&&!qe.list.length&&Be.prepend(Q("p",{class:"cv-hint",text:"This model has no ready-made views yet."}));let _e=()=>{if(R!==gt||!te.length||Be.parentNode.hidden)return;let[Ue,Se]=te.shift();l.under||Mn(()=>l.plainly(()=>{let nt=l.inset;l.setInset();try{let Dt=Vt.picture(()=>qe.look(Ue),132,88,!1);P.set(Ue.id,Dt),Se.src=Dt}finally{l.setInset(nt)}})),requestAnimationFrame(_e)};requestAnimationFrame(_e)}function Xt(){C();let g=(nt,Dt,_t)=>Q("input",{type:"text",class:"cv-find",placeholder:Dt,"aria-label":nt,maxlength:_t,oninput:Ue,onkeydown:vs=>vs.stopPropagation()}),R=g("Name","Name: How the wires are held",60),L=g("Topic","Topic: Wiring",30),G=g("What to look at","One sentence: what to look at",160),te=Q("textarea",{readonly:!0,rows:9,"aria-label":"The preset",spellcheck:"false"}),_e=qe.describe();function Ue(){te.value=JSON.stringify({...qe.describe({n:R.value.trim(),group:L.value.trim(),say:G.value.trim()}),cam:_e.cam},null,1)}let Se=Q("div",{class:"cv-shot cv-author",role:"dialog","aria-label":"This view as a preset"},Q("div",{class:"cv-khead"},Q("b",{text:"This view as a preset"}),Et("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Se.remove()})),R,L,G,te,Q("div",{class:"cv-row"},Et("Copy","Copy the text",{class:"cv-primary",onclick:()=>{te.select(),navigator.clipboard?.writeText(te.value).then(()=>an("Copied: paste it to the agent, or in the presets file"),()=>{document.execCommand?.("copy"),an("Copied")})}})));s.querySelector(".cv-author")?.remove(),s.append(Se),Ue(),R.focus()}let Rt=new Map,mt=null,ln="",Pt=()=>_&&f?.of||F,Rn=()=>{let g=_&&f?_.base:x;return(g?new URL(g,location.href).pathname+"#":"")+(_&&f?f.of||f.id||f.title:F)};function Fn(){if(!nn||!l.model)return;nn.textContent="",Vt.open(Rn(),_&&f?.of?Rn().replace(/#.*$/,"#")+f.id:F);let g=getComputedStyle(s).backgroundColor;(mt!==l.model||ln!==g)&&(mt=l.model,ln=g,Rt=new Map);let R=Se=>()=>{C(),qe?.close(!1),Ie?.close(!1),l.under&&l.setUnder(!1),Se(),En()},L=(Se,nt,Dt,_t)=>Q("div",{class:"cv-sv"},Q("button",{type:"button",class:"cv-svb","aria-label":Se,onclick:R(Dt)},nt?Q("img",{src:nt,alt:""}):Q("em",{text:"3-D"}),Q("span",{text:Se})),_t&&Et("\u2715","Remove this view",{label:"Remove "+Se,class:"cv-svx",onclick:_t})),G=Q("div",{class:"cv-svgrid"});for(let Se of Vt.suggested())!Rt.has(Se.n)&&!l.under&&Mn(()=>l.plainly(()=>Rt.set(Se.n,Vt.picture(Se.go)))),G.append(L(Se.n,Rt.get(Se.n),Se.go));for(let Se of Vt.list)G.append(L(Se.n,Se.img,()=>Vt.apply(Se.s),()=>{let nt=Vt.remove(Se);Fn(),S(),an(`Removed \u201C${Se.n}\u201D`,["Undo",()=>{nt(),Fn(),S()}])}));let te=Q("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:Vt.nextName()}),_e=Et("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{te.hidden?(te.hidden=!1,_e.textContent="Save",te.focus(),te.select(),S()):Ue()}}),Ue=()=>{let Se=Vt.add(te.value.trim()||Vt.nextName());Fn(),S(),an(Se?`Saved \u201C${Se.n}\u201D in this browser`:"This browser has no room or does not allow saving")};te.onkeydown=Se=>{Se.stopPropagation(),Se.key==="Enter"?Ue():Se.key==="Escape"&&(Fn(),S())},nn.append(G,Q("div",{class:"cv-row cv-svrow"},te,_e))}function Mn(g){let R=Bt.busy,L=Zn;Bt.busy=Zn=!0;try{return g()}finally{Bt.busy=R,Zn=L}}let sn=Q("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},Q("div",{class:"cv-khead"},Q("b",{text:"Mouse and keys"}),Et("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>rn(!1)})),Q("div",{class:"cv-common"},Ut(O_)),Q("div",{class:"cv-allkeys"},Q("p",{text:B_}),...F_.map(([g,R])=>Q("section",{},Q("h3",{text:g}),Ut(R)))),Q("p",{class:"cv-kfoot"},"Same as Onshape, except ",Q("i",{class:"cv-own",text:"*"})," (this viewer only). ",Q("button",{type:"button",class:"cv-link",onclick:g=>{let R=sn.classList.toggle("cv-all");g.target.textContent=R?"Fewer keys":"All keys"}},"All keys")));function Ut(g){return Q("div",{class:"cv-kgrid"},...g.filter(([R])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(R)).flatMap(([R,L,G])=>[Q("kbd",{text:R}),Q("span",{},L,G?null:Q("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(sn);function rn(g=sn.hidden){sn.hidden=!g,yn(y.keys,g)}let on=Q("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),un=(g,R,L)=>Q("div",{class:"cv-seg",role:"radiogroup","aria-label":g},...R.map(([G,te])=>Et(te,`${g}: ${te}`,{"data-v":G,"aria-pressed":G===L?"true":"false",onclick:_e=>{for(let Ue of _e.target.parentNode.children)yn(Ue,Ue===_e.target)}}))),pn=un("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),ti=un("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),wi=un("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),zr=Q("input",{type:"checkbox",checked:!0}),us=Et("Download PNG","Save the picture"),or=Et("Copy","Copy the picture to the clipboard"),Is=Q("div",{class:"cv-note"}),Mh=Et("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>ks()});on.append(Q("div",{class:"cv-khead"},Q("b",{text:"Snapshot"}),Et("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>ji(!1)})),Q("div",{class:"cv-row"},Q("span",{text:"Style"}),pn),Q("div",{class:"cv-row"},Q("span",{text:"Size"}),ti),Q("div",{class:"cv-row"},Q("span",{text:"Background"}),wi),Q("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},zr,Q("span",{text:"Parallel projection, with a scale bar"})),Q("div",{class:"cv-row"},us,or,Mh),Is),s.append(on);let Nt=g=>[...g.children].find(R=>R.getAttribute("aria-pressed")==="true")?.dataset.v;async function Hr(){dn?.stop();let g=l.state.ortho;zr.checked&&!g&&l.setOrtho(!0),Is.textContent="Rendering\u2026";try{let R=await $a(l,{style:Nt(pn),scale:+Nt(ti),background:Nt(wi)});return Is.textContent=`${R.width} \xD7 ${R.height} px`+(R.pxPerUnit?` \xB7 ${R.pxPerUnit.toFixed(2)} px per ${In()}`:""),R}finally{!g&&zr.checked&&l.setOrtho(!1)}}let Vr=()=>`${(F||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;us.onclick=async()=>{let g=await Hr(),R=Q("a",{href:URL.createObjectURL(g.blob),download:Vr()});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),5e3)},or.onclick=async()=>{try{let g=await Hr();await navigator.clipboard.write([new ClipboardItem({"image/png":g.blob})]),Is.textContent+=" \xB7 copied"}catch(g){Is.textContent="Copy is not allowed here: use Download. ("+g.message+")"}};async function Sh(){let g=await Hr(),R=g.frame,L=(_e,Ue)=>_e[0]*Ue[0]+_e[1]*Ue[1]+_e[2]*Ue[2],G=(f?.versions||[]).find(_e=>_e.v===M?.v)?.name||"";return{req:{source:"cadview",name:[F||"model",M?.v?"v"+M.v:""].filter(Boolean).join(" "),view:"cadview",width_px:g.width,height_px:g.height,to_scale:!!g.pxPerUnit,px_per_mm:g.pxPerUnit||null,right:R.right,up:R.up,look:R.look,center_uv_mm:[L(R.centre,R.right),L(R.centre,R.up)],plane_point_mm:R.centre,units:In(),model:Pt()||"",version:M?.v??null,version_name:G,hidden:l.items.filter(_e=>!l.shown(_e)).map(_e=>_e.p.n),section:l.state.axis&&l.state.axis!=="off"?l.state.axis:null},blob:g.blob}}let Ji=null;async function ks(g,R){if(dn?.stop(),Ji||!e.sketchpad)return;let L=null;if(!g){if(!l.model)return;an("Taking the picture for the sketch\u2026");try{L=await Sh()}catch(G){an("Could not take the picture: "+G.message);return}ji(!1)}n.classList.add("cv-sketching"),C?.(),V(),Ji=Wp(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:L,set:g,view:R,model:Pt(),say:an,tips:je,onClose:()=>{Ji=null,Ai.sketch=null,n.classList.remove("cv-sketching")}}),Ai.sketch=Ji}function ji(g=on.hidden){g&&dn?.stop(),on.hidden=!g,yn(y.shot,g),Is.textContent=""}let Ps=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Eh(){let g=l.cam.q.clone().invert(),R=[[1,0,0],[0,1,0],[0,0,1]].map((L,G)=>({v:new l.THREE.Vector3(...L).applyQuaternion(g),k:G})).sort((L,G)=>L.v.z-G.v.z);c.innerHTML=R.map(({v:L,k:G})=>`<line x1="0" y1="0" x2="${(26*L.x).toFixed(1)}" y2="${(-26*L.y).toFixed(1)}" stroke="${Ps[G][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*L.x).toFixed(1)}" y="${(-34*L.y+3.5).toFixed(1)}" fill="${Ps[G][1]}">${Ps[G][0]}</text>`).join("")}let On=g=>(Math.abs(g)<5e-7?0:g).toFixed(Math.abs(g)>=1e3?1:2),In=()=>l.model?.units||"mm",Th=(g,R)=>R==="\xB0"?"\xB0":R==="\xB2"?" "+In()+"\xB2":R==="\xB3"?" "+In()+"\xB3":R===""?/^(x|y|z|Δ)/.test(g)?" "+In():"":" "+In(),Wt=null,kn=([g,R,L])=>Q("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(g)?" key":"")},Q("span",{text:g}),Q("b",{text:typeof R=="number"?On(R)+Th(g,L):R+(L===""?" "+In():"")}));function Mi(){let g=[],R=l.selection;if(Wt=null,O){if(g.push(Q("div",{class:"cv-mh"},Q("b",{text:"Point to point"}),Et("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Wr(!1)}))),U.length||g.push(Q("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((L,G)=>g.push(Q("p",{class:"cv-ent"},Q("b",{text:`P${G+1} `}),`${On(L.p.x)}, ${On(L.p.y)}, ${On(L.p.z)}`,Q("span",{text:(L.onCut?" \xB7 on the cut":"")+(L.part?" \xB7 "+L.part:"")})))),U.length===2){let[L,G]=U.map(_e=>_e.p),te=G.clone().sub(L);Wt=[L,G];for(let _e of[["Distance",te.length()],["\u0394x",te.x,""],["\u0394y",te.y,""],["\u0394z",te.z,""]])g.push(kn(_e))}}else if(R.length){let L=R.map(te=>l.entity(te)),G=tu(L.filter(Boolean));if(Wt=G.line||null,g.push(Q("div",{class:"cv-mh"},Q("b",{text:R.length===1&&L[0]?Wa(L[0])+(R[0].kind==="part"?": "+(l.items[R[0].k].label||""):""):`${R.length} selected`}),Et("Copy","Copy these values",{class:"cv-copy",onclick:Fo}),Et("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>l.clearSelection()}))),!(R.length===1&&R[0].kind==="part")){let te=Q("ul",{class:"cv-sel"});R.forEach((_e,Ue)=>{let Se=l.items[_e.k],nt=L[Ue];!nt||!Se||te.append(Q("li",{onpointerenter:()=>l.hover(_e),onpointerleave:()=>l.hover(null)},Q("span",{text:Wa(nt)}),Q("span",{class:"pn",text:Se.label||Se.p.n}),Et("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>l.toggle(_e)})))}),g.push(te)}for(let te of G.rows)g.push(kn(te));G.rows.length||g.push(Q("p",{class:"cv-hint",text:"Nothing to measure between these."})),R.length===1&&R[0].kind!=="part"&&g.push(Q("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}h.textContent="",h.append(...g),h.hidden=!g.length||t==="none",Gr()}function Fo(){let g=[...h.querySelectorAll(".cv-mr")].map(R=>R.children[0].textContent+"	"+R.children[1].textContent).join(`
`);navigator.clipboard?.writeText(g).catch(()=>{})}function Gr(){let g=s.clientWidth,R=s.clientHeight,L="",G=O?U.map(te=>te.p):l.selection.filter(te=>te.kind==="point").map(te=>new l.THREE.Vector3(...te.p));if(Wt){let[te,_e]=Wt.map(Ue=>l.toScreen(Ue));L+=`<line x1="${te[0]}" y1="${te[1]}" x2="${_e[0]}" y2="${_e[1]}"/>`,u.textContent=On(Wt[0].distanceTo(Wt[1]))+" "+In(),u.style.left=(te[0]+_e[0])/2+"px",u.style.top=(te[1]+_e[1])/2+"px"}u.hidden=!Wt;for(let te of G){let[_e,Ue]=l.toScreen(te);L+=`<circle cx="${_e}" cy="${Ue}" r="4.5"/>`}d.setAttribute("viewBox",`0 0 ${g||1} ${R||1}`),d.innerHTML=L}function Wr(g=!O){g&&dn?.stop(),O=g,yn(y.measure,O),s.classList.toggle("cv-measuring",O),U.length=0,O&&l.clearSelection(),Mi()}l.on("frame",()=>{Eh(),(Wt||U.length||l.selection.some(g=>g.kind==="point"))&&Gr()}),l.on("selection",()=>{Mi(),Fs(),Ki(),en({event:"selection",selection:l.selection})}),l.on("tap",g=>{if(me(),Kt?.arming)return Kt.at(g.x,g.y);if(O){let L=l.pointAt(g.x,g.y,g.shift);if(!L)return;U.length>=2&&(U.length=0),U.push(L),Mi();return}if(t==="none")return;let R=l.pickAt(g.x,g.y);if(!Ie?.module?.tap?.(R,g)){if(!R){l.clearSelection();return}l.toggle(R),Ho(l.items[R.k])}}),l.on("select",g=>{g&&(e.onSelect?.(g),en({event:"select",part:g}))}),l.on("menu",g=>{if(me(),t==="none")return;let R=l.pickAt(g.x,g.y),L=R&&l.items[R.k],G=R&&l.entity(R),te=s.getBoundingClientRect(),_e=l.selection,Ue=new Set(_e.map(nt=>nt.k));L&&Ue.add(L.k);let Se=[];if(L){let nt=Ue.size>1?`${Ue.size} parts`:L.label||L.p.n;Se.push(fe(`${l.under?"Show":"Hide"} ${nt}${l.under?" again":""}`,"Y",()=>{for(let Dt of Ue)l.items[Dt].on=l.under;En(),me()})),Se.push(fe(`Isolate ${nt}`,"Shift+I",()=>{me(),l.setSeeThrough(l.items.filter(Dt=>l.shown(Dt)&&!Ue.has(Dt.k)).map(Dt=>Dt.k),!0)})),Se.push(fe(`Make ${nt} see-through`,"Shift+T",()=>{me(),l.setSeeThrough([...Ue],!0)})),l.under||Se.push(fe(`Show only ${nt}`,"",()=>{for(let Dt of l.items)Dt.on=Ue.has(Dt.k);En(),me(),l.fit()})),Kt&&Se.push(fe("Write a note here","",()=>{me(),Kt.at(g.x,g.y)})),Se.push(fe("Select the whole part","",()=>{l.setSelection([{k:L.k,kind:"part"}]),me()})),G&&G.kind==="face"&&G.type==="p"&&Se.push(fe("Section through this face","",()=>{me(),Ls(G)})),G&&(G.n||G.d)&&Se.push(fe("Look at this face","N",()=>{me(),Oo(G)}))}l.items.some(nt=>nt.see)&&Se.push(fe("Leave isolate / see-through","Esc",()=>{l.clearSeeThrough(),me()})),Se.push(fe("Show all parts","Shift+Y",()=>{ms(),me()})),_e.length&&Se.push(fe("Clear the selection","Space",()=>{l.clearSelection(),me()})),l.state.axis!=="off"&&Se.push(fe("No section","Alt+0",()=>{cn("off"),me()})),De=Q("div",{class:"cv-pop cv-ctx",role:"menu"},...Se),De.style.maxHeight=te.height-10+"px",s.append(De),De.style.left=Math.max(4,Math.min(g.x-te.left,te.width-De.offsetWidth-6))+"px",De.style.top=Math.max(4,Math.min(g.y-te.top,te.height-De.offsetHeight-6))+"px"});function Oo(g,R=!1){let L=g.n||g.d||g.a&&g.b&&g.b.clone().sub(g.a).normalize();if(!L)return!1;let G=R?-1:1;return l.view([G*L.x,G*L.y,G*L.z],!0),!0}function ni(){let g=l.selection[l.selection.length-1]||l.hovered,R=g&&l.entity(g),L=g&&JSON.stringify(g),G=JSON.stringify(l.getState().q),te=!!vt&&vt.key===L&&vt.q===G&&!vt.flip;if(!R||!Oo(R,te))return vt=null,an("Select or point at a flat face, a cylinder or a straight edge, then press N");vt={key:L,q:JSON.stringify(l.getState().q),flip:te}}function Ls(g){l.section({normal:g.n.toArray(),at:g.n.dot(g.o),flip:!0})}function Bo(){let g=l.selection.map(R=>l.entity(R)).find(R=>R&&R.kind==="face"&&R.type==="p");g?Ls(g):an("Select a flat face first")}let Xr=0;function an(g,R){m.textContent=g,R&&m.append(Et(R[0],null,{onclick:()=>{m.hidden=!0,R[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(Xr),Xr=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},R?6e3:2600)}let Sn=[],pi=null;function Ja(g){return bt!=="kin"||!l.bodies.length?(g.p.g||"").split("/").filter(Boolean):[(l.items[g.k].listedWith||l.bodies[0]).n]}function ar(){if(!Fe)return;Fe.textContent="";let g=Q("div",{class:"cv-mh"},Q("b",{text:"Pose"}),Et("Home","Every joint back to the pose in the file",{onclick:()=>{l.resetPose(),ar()}}));Fe.append(g);for(let R of l.joints){let L=R.type==="slide"?In():"\xB0",G=R.type==="slide"?.5:1,te=Q("input",{type:"number",step:G,value:+R.q.toFixed(1),"aria-label":R.n+" "+L,class:"cv-num"}),_e=Q("input",{type:"range",min:R.lo,max:R.hi,step:G,value:R.q,"aria-label":R.n});_e.oninput=()=>{l.setJoint(R.body,+_e.value),te.value=+(+_e.value).toFixed(1)},te.onchange=()=>{l.setJoint(R.body,+te.value),_e.value=te.value},Fe.append(Q("label",{class:"cv-sl cv-joint","data-tip":`${R.body}: ${R.lo} to ${R.hi}${L}`},Q("span",{text:R.n}),_e,te,Q("span",{class:"cv-u",text:L})))}}function zo(g){bt=g,yn(y.treeType,g==="type"),yn(y.treeKin,g==="kin"),l.model&&ja(l.model)}function ja(g){if(y.modeBox){let G=!!l.bodies.length;y.modeBox.hidden=!G,y.treeTitle.hidden=G,!G&&bt==="kin"&&(bt="type",yn(y.treeType,!0),yn(y.treeKin,!1))}y.pose&&(y.pose.hidden=!l.joints.length);for(let G of l.items)G.row=null,G.visBtn=null;if(!Ae)return;if(pi={name:g.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Sn=[pi],bt==="kin")for(let G of l.bodies){if(!l.items.some(_e=>(_e.listedWith||l.bodies[0])===G))continue;let te={name:G.n,kids:new Map,leaves:[],open:!1,up:pi,depth:1};pi.kids.set(G.n,te),Sn.push(te)}for(let G of l.items){let te=pi;for(let _e of Ja(G)){if(!te.kids.has(_e)){let Ue={name:_e,kids:new Map,leaves:[],open:!1,up:te,depth:te.depth+1};te.kids.set(_e,Ue),Sn.push(Ue)}te=te.kids.get(_e)}te.leaves.push(G),G.node=te}let R=G=>G.all=G.leaves.concat(...[...G.kids.values()].map(R));if(R(pi),l.items.length<=60)for(let G of Sn)G.open=!0;Ae.textContent="";let L=Q("ul",{role:"group"});Ae.append(L),Ka(pi,L),ze.hidden=l.items.length<15,ze.value="",Ze&&(Ze.hidden=!0),Ae.hidden=!1,y.expand.hidden=Sn.length<2,y.expand.textContent=Sn.slice(1).every(G=>G.open)?"Collapse":"Expand",Fs()}function Ka(g,R){let L=Et(g.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+g.name,"aria-expanded":String(g.open)}),G=Et("","Show or hide "+g.name,{class:"vis"}),te=Q("span",{class:"nm grp",text:g.name,"data-tip":"Click: select all of it. Double-click: open or close"}),_e=Et("only","Show only "+g.name,{class:"only"}),Ue=Q("div",{class:"row",role:"treeitem"},L,G,te,Q("span",{class:"ct",text:g.all.length}),_e),Se=Q("ul",{role:"group",hidden:!g.open});R.append(Q("li",{},Ue,Se)),Object.assign(g,{row:Ue,vis:G,tw:L,ul:Se,drawn:!1}),g.fill=()=>{if(!g.drawn){g.drawn=!0;for(let nt of g.kids.values())Ka(nt,Se);for(let nt of g.leaves)Qa(nt,Se);Us(),Fs()}},g.open&&g.fill(),L.onclick=()=>Ds(g,!g.open),G.onclick=()=>{let nt=!g.all.every(l.shown);for(let Dt of g.all)Dt.on=nt!==l.under;En()},te.onclick=()=>l.setSelection(g.all.filter(l.shown).map(nt=>({k:nt.k,kind:"part"}))),te.ondblclick=()=>Ds(g,!g.open),_e.onclick=()=>{for(let nt of l.items)nt.on=!1;for(let nt of g.all)nt.on=!0;En(),l.fit()}}function Qa(g,R){let L=Et("","Show or hide this part",{class:"vis"}),G=Q("span",{class:"sw"});G.style.background=g.p.c;let te=Q("span",{class:"nm",text:g.label}),_e=Et("only","Show only this part",{class:"only"}),Ue=Q("div",{class:"row",role:"treeitem"},Q("span",{class:"tw leaf","aria-hidden":"true"}),L,G,te,_e);R.append(Q("li",{},Ue)),g.row=Ue,g.visBtn=L,L.onclick=()=>{g.on=!g.on,En()},te.onclick=Se=>{let nt={k:g.k,kind:"part"};Se.shiftKey||Se.metaKey||Se.ctrlKey?l.toggle(nt):l.setSelection([nt])},_e.onclick=()=>{for(let Se of l.items)Se.on=!1;g.on=!0,En(),l.fit()},Ue.onpointerenter=()=>{l.shown(g)&&l.hover({k:g.k,kind:"part"})},Ue.onpointerleave=()=>l.hover(null),qr(L,l.shown(g))}let qr=(g,R,L)=>{g&&(g.innerHTML=R||L?_n.eye:_n.shut,g.classList.toggle("off",!R),g.classList.toggle("some",!!L&&!R),g.setAttribute("aria-pressed",String(!!R)))};function Ds(g,R){g.open=R,R&&g.fill(),g.ul.hidden=!R,g.tw.textContent=R?"\u25BE":"\u25B8",g.tw.setAttribute("aria-expanded",String(R))}function Us(){for(let g of l.items)qr(g.visBtn,l.shown(g));for(let g of Sn)if(g.vis){let R=g.all.filter(l.shown).length;qr(g.vis,R===g.all.length,R>0)}}function En(){l.refresh(),Us()}function fs(){l.setUnder(!l.under)||an("Nothing is hidden, so there is nothing upside down")}function cr(){if(!y.flip)return;let g=l.under?l.items.filter(R=>!R.on).length:0;yn(y.flip,l.under),n.classList.toggle("cv-isunder",l.under),y.under.hidden=!l.under,y.under.textContent=`Upside down: ${g} hidden ${g===1?"part":"parts"}. Y shows the selected one again.`}l.on("side",g=>{m.hidden=!0,cr(),Us(),g==="empty"&&an("Nothing is hidden any more: back the right way up")});let Bt={undo:[],redo:[],last:"",busy:!1},ps=()=>{let g="";for(let R of l.items)g+=R.on?R.see?"S":"1":R.see?"s":"0";return g};function Ah(){if(Bt.busy||!l.items.length)return;let g=ps();g!==Bt.last&&(Bt.last.length===g.length&&(Bt.undo.push(Bt.last),Bt.undo.length>200&&Bt.undo.shift(),Bt.redo=[]),Bt.last=g,Bn())}function mn(){Bt.undo=[],Bt.redo=[],Bt.last=ps(),Bn()}function Bn(){y.undoVis&&(y.undoVis.disabled=!Bt.undo.length,y.redoVis.disabled=!Bt.redo.length)}function Ns(g){let R=g?Bt.redo:Bt.undo,L=g?Bt.undo:Bt.redo;if(!R.length)return an(g?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");L.push(Bt.last);let G=R.pop();Bt.busy=!0,l.items.forEach((te,_e)=>{te.on=G[_e]==="1"||G[_e]==="S",te.see=G[_e]==="S"||G[_e]==="s"}),l.refresh(),Us(),Bt.busy=!1,Bt.last=G,Bn()}function Fs(){let g=new Set(l.selection.map(R=>R.k));for(let R of l.items)R.row?.classList.toggle("sel",g.has(R.k))}function Ho(g){if(!g?.node||!Ae)return;let R=[];for(let L=g.node;L;L=L.up)R.unshift(L);for(let L of R)L.open||Ds(L,!0);g.row?.scrollIntoView({block:"nearest"})}let ms=()=>{l.showAll(),En()},Os=()=>Sn.slice(1).filter(g=>!ze.value.trim()||g.match),$r=()=>Os().length>0&&Os().every(g=>g.open),Vo=()=>{y.expand.textContent=$r()?"Collapse":"Expand"};function Ch(g){let R=g.trim().toLowerCase().split(/\s+/).filter(Boolean);g=R.join(" ");for(let G of Sn)G.match=!1;for(let G of l.items){let te=(G.label+" "+Ja(G).join(" ")).toLowerCase();if(G.hit=R.every(_e=>te.includes(_e)),G.hit&&g){let _e=[];for(let Ue=G.node;Ue;Ue=Ue.up)_e.unshift(Ue);for(let Ue of _e)Ue.match=!0,Ue.open||Ds(Ue,!0)}}for(let G of l.items)G.row&&(G.row.parentNode.hidden=!G.hit);for(let G of Sn)G.row&&G!==pi&&(G.row.parentNode.hidden=!!g&&!G.match);let L=!!g&&!l.items.some(G=>G.hit);Ze.hidden=!L,Ae.hidden=L,Ze.textContent=`No part matches \u201C${g}\u201D`,Vo()}function Ki(){let g=l.state;yn(y.sec,g.axis!=="off");let R=(L,G)=>L&&L.setAttribute("aria-checked",String(!!G));if(R(Te,g.ortho),R(Xe,g.edges),R(Je,g.tangent),Je&&(Je.disabled=!g.edges),R(q,g.photo),R(K,w),Ht&&(R(Ht,bn()),R(St,ge)),ye&&(ye.value=g.explode,Pe.textContent=Math.round(g.explode*100)+"%"),Oe)for(let L of Oe.children){let G=L.dataset.ax,te=G===g.axis||G==="off"&&g.axis==="off";yn(L,te),G!=="off"&&(L.textContent=(te&&g.flip?"\u2212":"")+G.toUpperCase())}if(ae)for(let L of ae.children)L.classList.toggle("on",+L.dataset.i===g.preset);if(Qe){let L=g.axis!=="off",[G,te]=l.cutRange;Qe.disabled=ht.disabled=!L,L?(Qe.value=(g.at-G)/(te-G),document.activeElement!==ht&&(ht.value=+g.at.toFixed(3))):ht.value=""}we&&(we.disabled=!l.selection.some(L=>L.kind==="face"&&l.entity(L)?.type==="p")),Re?.firstChild.classList.toggle("on",g.axis!=="off"),Ye?.firstChild.classList.toggle("on",g.photo||g.explode>0||w||!g.edges)}l.on("change",()=>{l.moving||(Ki(),Qi(),Ah(),cr())});let ec=0,Zn=!1;function Qi(){!e.hash||Zn||!l.model||rt||(clearTimeout(ec),ec=setTimeout(()=>{let g=l.getState(),R=new URLSearchParams(location.hash.slice(1));R.set("view",btoa(JSON.stringify(g)).replace(/=+$/,""));for(let L of["preset","module","ms"])R.delete(L);if(qe?.active)R.delete("view"),R.set("preset",qe.active);else if(Ie?.current){R.set("module",Ie.current);let L=Ie.state();Object.keys(L).length&&R.set("ms",btoa(unescape(encodeURIComponent(JSON.stringify(L)))))}try{history.replaceState(history.state,"","#"+R.toString())}catch{}},400))}function Go(){try{let g=new URLSearchParams(location.hash.slice(1)).get("view");return g?JSON.parse(atob(g)):null}catch{return null}}let Wo=()=>new URLSearchParams(location.hash.slice(1)).get("m"),lr=g=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=g,r.firstChild.hidden=!0},Xo=(g="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=g},qo=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof es<"u"&&(es.hidden=!0)},Tn=(g,R)=>new URL(g,R||location.href).href,Si=g=>(g/1048576).toFixed(g<10485760?1:0)+" MB",es=Q("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},Q("i"));s.append(es);function $o(g="Loading\u2026",R=null){if(!l.model)return Xo(g);es.hidden=!1,es.dataset.tip=g,es.classList.toggle("cv-indet",R===null),es.firstChild.style.width=R===null?"":Math.max(3,R*100).toFixed(1)+"%"}let tc=(g,R)=>{(g>2e6||l.model)&&$o(R?`Loading ${Si(g)} of ${Si(R)}\u2026`:`Loading ${Si(g)}\u2026`,R?g/R:null)},nc=8e6;async function v(g){let R=E.get(g);R||(R={p:Lo(g,tc).then(te=>ph(te,g))},R.p.catch(()=>E.delete(g))),E.delete(g),E.set(g,R);let L=(await R.p).model;R.m=L,R.tris=L._tris||0;let G=0;for(let[te,_e]of[...E.entries()].reverse())G+=_e.tris||0,G>nc&&_e.m&&_e.m!==L&&_e.m!==M&&E.delete(te);return L}function I(g,R,L){qe?.hold(),Ie?.hold(),M=g;let G=!l.model;l.load(g,{keepView:R}),F=e.title||(_&&f?f.title:"")||g.title||F,B&&(B.textContent=F),t!=="full"&&F&&s.setAttribute("aria-label",F+" (3-D view)"),ja(g),H(g),mn(),Qn(),Kt?.forget(),dn?.load(g,_&&f?f.motions||_.motions:null);let te=g.results?.[0]?.look;if(G){let Ue=e.hash?Go():null;Ue?(Zn=!0,l.setState(Ue),Zn=!1,En()):e.view?A(e.view):te&&l.view(te)}let _e=g._tris||0;ne&&(ne.textContent=[g.v?"v"+g.v:"",g.time,g.note,g.parts.length+(g.parts.length===1?" body":" bodies"),_e>=1e5?(_e/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),B.dataset.tip=ne.textContent,ne.hidden=!0),_e>H_&&t==="full"?(m.textContent="",m.append(Q("b",{text:"Large model"}),`: ${(_e/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${_e>1e7?" Highlighting under the pointer is off at this size.":""} `,Et("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(Xr),Xr=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),w&&it(),Ki(),Mi(),qo(),en({event:"load",title:F,parts:g.parts.length,src:L}),ot(),n.dispatchEvent(new CustomEvent("cadview:load",{bubbles:!0,detail:{id:f?.id||"",title:F,entry:_?f:null}}))}function A(g){/^section-?[xyz]$/.test(g)?l.section({axis:g.slice(-1)}):/^preset-?\d+$/.test(g)?l.preset(+g.replace(/\D/g,"")-1):l.view(g)}function H(g){ae&&(ae.textContent="",g.views?.length&&ae.append(Q("i",{text:"From the file"})),(g.views||[]).forEach((R,L)=>ae.append(fe(R.n||"Section "+(L+1),L<9?String(L+1):"",()=>{C(),l.preset(L)},{"data-i":L}))))}async function ce(g){if(typeof g!="string"||!(e.maxMB>0))return;let R=0;try{R=+(await fetch(g,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!R||R<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(L=>r.lastChild.append(Et(`Load the 3-D model (${Si(R)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:L}))),r.classList.remove("cv-gate"))}async function Me(g,R=!1){let L=++N;try{if(await ce(g),L!==N)return;$o();let G=typeof g=="string"?g:g&&g.name||"",te=await ph(await Lo(g,tc),G);if(L!==N)return;te.kind==="index"?(_={...te.index,base:typeof g=="string"?Tn(g):location.href},Ve(),await He(Wo()||e.model||_.models[0].id)):(_=null,f=null,x=typeof g=="string"?Tn(g):"",W&&(W.hidden=!0,B.hidden=!1),X&&(X.hidden=!0,he.hidden=!0),I(te.model,R,G))}catch(G){L===N&&Ge("This model could not be loaded: "+G.message),console.error(G)}}function Ge(g){l.model?(es.hidden=!0,an(g)):lr(g)}function Ve(){if(W){W.textContent="",W.hidden=_.models.length<2;for(let g of _.models)W.append(Et(g.title||g.id,"Open "+(g.title||g.id),{"data-id":g.id,"aria-pressed":"false",onclick:()=>He(g.id)}))}}async function He(g,R){let L=_.models.find(Se=>Se.id===g)||_.models[0],G=!!f&&f.id===L.id,te=L.versions||[{v:1,file:L.file}],_e=te.find(Se=>Se.v===R)||te[te.length-1],Ue=++N;$o(`Loading v${_e.v}${_e.name?" \xB7 "+_e.name:""}\u2026`);try{let Se=await v(Tn(_e.file,_.base));if(Ue!==N)return;let nt=G?l.selection.map(_t=>({..._t,n:l.items[_t.k]?.p.n})):[];f=L,Se.v=Se.v??_e.v,Se.note=Se.note||_e.note||"",Se.time=Se.time||_e.time||"";let Dt=l.model&&!G?l.cam.R:0;if(I(Se,!!M||!!e.hash&&!!Go()),Dt&&(l.cam.R>2*Dt||l.cam.R<Dt/2)&&(l.section(null),l.view(Se.results?.[0]?.look||"iso")),nt.length&&l.setSelection(nt.filter(_t=>l.items[_t.k]?.p.n===_t.n).map(({n:_t,...vs})=>vs)),Z&&Ee(te,_e.v),W)for(let _t of W.children)yn(_t,_t.dataset.id===L.id);if(W&&B){B.hidden=!W.hidden&&F===(L.title||L.id);for(let _t of W.children)_t.dataset.tip=_t.dataset.id===L.id?B.dataset.tip:"Open "+_t.textContent}if(e.hash&&_.models.length>1&&Wo()!==L.id){let _t=new URLSearchParams(location.hash.slice(1));_t.set("m",L.id),_t.delete("view"),location.hash=_t.toString()}}catch(Se){Ue===N&&Ge("This model could not be loaded: "+Se.message)}}function Ee(g,R){let L=g.find(te=>te.v===R),G=g.length>1&&R===g[g.length-1].v;Z.textContent=`v${R}${L?.name?" \xB7 "+L.name:""}${G?" (newest)":""} \u25BE`,Z.dataset.tip=(L?.note?L.note+" \xB7 ":"")+(L?.time?L.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",X.hidden=g.length<2,he.hidden=g.length<2,K&&(K.hidden=g.length<2),We.hidden||lt()}let We=Q("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function lt(){if(f?.versions){if(f.id==="live"&&yt)try{let g=await fetch(Tn("versions",Tn(yt)),{cache:"no-store"});g.ok&&(f.versions=await g.json())}catch{}We.textContent="";for(let g of[...f.versions].reverse()){let R=Q("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(g.v===M?.v),"data-tip":[g.note,g.time].filter(Boolean).join(" \xB7 "),onclick:()=>{xt(!1),g.v!==M?.v&&He(f.id,g.v)}},g.thumb?Q("img",{src:Tn(g.thumb,_.base),alt:"",loading:"lazy",decoding:"async"}):Q("i",{class:"cv-vnone",text:"v"+g.v}),Q("b",{text:`v${g.v}`}),Q("span",{text:g.name||""}));We.append(R)}}}function xt(g=We.hidden){We.hidden=!g,Z?.setAttribute("aria-expanded",String(g)),yn(Z,g),g&&lt().then(()=>We.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let st=g=>{if(!f?.versions)return;let R=f.versions,L=R.findIndex(G=>G.v===M.v)+g;L>=0&&L<R.length&&He(f.id,R[L].v)};async function it(){if(!w){l.compare(null);return}let g=T;if(f?.versions){let L=f.versions,G=L.findIndex(te=>te.v===M.v);g=G>0?await v(Tn(L[G-1].file,_.base)):null}let R=l.compare(g);ne&&R&&(ne.innerHTML=N_(ne.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${R.added} new or changed (green)</span>, <span class="del">${R.removed} as they were (red)</span>`),ne&&(ne.hidden=!R)}let et=()=>{!he||he.hidden||(w=!w,yn(he,w),it(),Ki())},yt=null;function Lt(g){yt=g;let R=new EventSource(g),L=0;return R.addEventListener("model",async G=>{let te=JSON.parse(G.data);L++;let _e=null;try{let nt=await fetch(Tn("versions",Tn(g)),{cache:"no-store"});nt.ok&&(_e=await nt.json())}catch{}if(Array.isArray(_e)&&_e.length&&t==="full")return E.delete(Tn(te.file,Tn(g))),_={models:[{id:"live",title:e.title||"",versions:_e}],base:Tn(g)},p.hidden=!0,He("live",te.v);let Ue=await v(Tn(te.file));T=M,Ue.v=te.v,Ue.time=te.time,Ue.note=te.note||Ue.note;let Se=l.selection.map(nt=>({...nt,n:l.items[nt.k]?.p.n}));I(Ue,!!l.model),l.setSelection(Se.filter(nt=>l.items[nt.k]?.p.n===nt.n).map(({n:nt,...Dt})=>Dt)),he&&L>1&&(he.hidden=!1,K&&(K.hidden=!1)),p.hidden=!0}),R.addEventListener("log",G=>{let te=JSON.parse(G.data);te.level==="error"&&(p.textContent=te.text,p.hidden=!1,qo())}),R.onerror=()=>{ne&&!ne.textContent.includes("(server stopped?)")&&(ne.textContent+=" (server stopped?)",ne.hidden=!1)},R}if(t==="full"){he.onclick=et,s.append(We),We.addEventListener("wheel",L=>{Math.abs(L.deltaY)>Math.abs(L.deltaX)&&We.scrollWidth>We.clientWidth&&(We.scrollLeft+=L.deltaY,L.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",L=>{!We.hidden&&!We.contains(L.target)&&!Z.contains(L.target)&&xt(!1)},!0),y.showAll.onclick=ms,y.expand.onclick=()=>{let L=!$r();for(let G of Os())Ds(G,L);Vo()},ze.oninput=()=>Ch(ze.value);let g=(L,G)=>{if(Ce.classList.toggle("closed",!L),yn(y.parts,L),y.parts.setAttribute("aria-expanded",String(L)),G)try{localStorage.setItem("cadview.parts",L?"1":"0")}catch{}};y.parts.onclick=()=>g(Ce.classList.contains("closed"),!0);let R=!1;try{R=localStorage.getItem("cadview.parts")==="1"}catch{}g(R&&n.clientWidth>760)}function cn(g){if(g==="off")return l.section(null);g===l.state.axis?(l.flipCut(),l.faceCut()):l.section({axis:g})}let vt=null;function zt(g){if(t==="none"||Ji||/^(INPUT|TEXTAREA|SELECT)$/.test(g.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||g.key===" "&&g.target.tagName==="BUTTON")return;let R=g.key.length===1?g.key.toLowerCase():g.key,L=g.shiftKey,G=g.code,te=g.ctrlKey||g.metaKey,_e={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key],Ue;if(te){if(R==="z"||R==="y")return g.preventDefault(),Ns(R==="y"||L);if(!_e)return;if(L){let Se=s.clientHeight*.1;Ue=()=>l.pan(-_e[0]*Se,-_e[1]*Se)}else{let Se=5*Math.PI/180;Ue=()=>l.turn(_e[0]*Se,_e[1]*Se)}}else if(g.altKey)Ue={KeyX:()=>cn("x"),KeyY:()=>cn("y"),KeyZ:()=>cn("z"),KeyG:()=>l.ghostStep(),Digit0:()=>cn("off")}[G];else if(L&&hm[G])Ue=()=>{l.section(null),l.view(hm[G])};else if(_e){let Se=(L?90:15)*Math.PI/180;Ue=()=>l.turn(_e[0]*Se,_e[1]*Se)}else L?Ue={" ":()=>dn?.toggle(),z:()=>l.zoom(.8),n:()=>l.snap(),y:ms,t:ii,i:Ei,s:()=>ks(),x:()=>gs(Re),v:()=>gs(pt),"?":()=>rn(),"{":()=>st(-1),"}":()=>st(1)}[R]:/^[1-9]$/.test(R)&&l.model?.views?.[+R-1]?Ue=()=>l.preset(+R-1):Ue={f:()=>l.fit(),n:ni,z:()=>l.zoom(1.25),w:()=>{l.zoomBox(!0),an("Drag a box to zoom to (Esc to cancel)")},y:Pn,s:()=>ts(),"[":()=>t==="full"&&Wr()," ":()=>{l.clearSelection(),O&&(U.length=0,Mi())},o:()=>l.setOrtho(!l.state.ortho),e:()=>l.setEdges(!l.state.edges),g:()=>l.setPhoto(!l.state.photo),c:()=>et(),r:()=>ji(),Enter:()=>{on.hidden||ks()},PageUp:()=>st(-1),PageDown:()=>st(1),Escape:()=>{We.hidden?l.zoomBoxArmed?l.zoomBox(!1):De?me():J?C():Kt?.busy?Kt.cancel():sn.hidden?on.hidden?O&&U.length?(U.length=0,Mi()):O?Wr(!1):l.items.some(Se=>Se.see)?l.clearSeeThrough():l.selection.length?l.clearSelection():(qe?.active||Ie?.current)&&Le():ji(!1):rn(!1):xt(!1)},",":()=>l.roll(15*Math.PI/180),".":()=>l.roll(-15*Math.PI/180),"+":()=>l.zoom(.85),"=":()=>l.zoom(.85),"-":()=>l.zoom(1/.85),"?":()=>rn()}[R];Ue&&(g.preventDefault(),Ue())}let qt=()=>new Set(l.selection.map(g=>g.k));function Pn(){let g=qt();if(!g.size)return an("Select a part, face or edge first, then press Y");for(let R of g)l.items[R].on=l.under;En()}function ii(){let g=qt();if(!g.size)return an("Select a part, face or edge first, then press Shift+T");let R=![...g].every(L=>l.items[L].see);l.setSeeThrough([...g],R),l.clearSelection()}function Ei(){if(l.items.some(R=>R.see))return l.clearSeeThrough();let g=qt();if(!g.size)return an("Select a part, face or edge first, then press Shift+I");l.setSeeThrough(l.items.filter(R=>l.shown(R)&&!g.has(R.k)).map(R=>R.k),!0)}function gs(g){if(!g)return;let R=g.firstChild;R.getAttribute("aria-pressed")!=="true"&&R.click()}let Ti=null;s.addEventListener("pointermove",g=>{Ti={x:g.clientX,y:g.clientY}});function ts(){let g=s.getBoundingClientRect();l.emit("menu",Ti||{x:g.left+g.width/2,y:g.top+g.height/2})}window.addEventListener("keydown",zt);let ns=()=>l.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ns),new MutationObserver(ns).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",g=>{g.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",g=>{g.preventDefault(),s.classList.remove("cv-drop");let R=g.dataTransfer.files[0];R&&Me(R)});function en(g){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(g))},"*")}catch{}}let si=()=>tu(l.selection.map(g=>l.entity(g)).filter(Boolean));window.addEventListener("message",async g=>{if(g.source!==window.parent||!g.data||!g.data.cadview)return;let R=g.data.cadview,L=te=>g.source.postMessage({cadview:{id:R.id,result:te}},g.origin==="null"?"*":g.origin),G={view:te=>A(te),section:te=>l.section(te),explode:te=>l.setExplode(te),edges:te=>l.setEdges(te),tangent:te=>l.setTangent(te),photo:te=>l.setPhoto(te),ortho:te=>l.setOrtho(te),only:te=>{l.only(te),En()},showAll:ms,select:te=>l.select(te),getState:()=>l.getState(),setState:te=>l.setState(te),preset:te=>te?qe.open(te):qe.close(),presets:()=>qe.list,module:te=>te?Ie?.open(te.id||te,te.state):Le(),modules:()=>Ie?.available().map(te=>te.id)||[],selection:()=>l.selection,measure:()=>si().rows,snapshot:async te=>{dn?.stop();let _e=await $a(l,te||{});return{width:_e.width,height:_e.height,pxPerUnit:_e.pxPerUnit,png:await _e.blob.arrayBuffer(),ids:_e.ids&&_e.ids.buffer}}};if(G[R.do])try{L(await G[R.do](R.arg))}catch(te){L({error:te.message})}}),l.theme();let Ai={viewer:l,modules:Ie,presets:qe,motion:dn,cube:Ne,undoVis:Ns,open:Me,live:Lt,snapshot:g=>$a(l,g),show:He,toggleShot:ji,applyView:A,measure:si,sketchMode:ks,sketch:null};if(e.src?Me(e.src).then(()=>{e.live&&Lt(e.live)}):e.live?Lt(e.live):e.sketch||lr(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[g,R]=e.sketch.split("/");g&&R&&ks(g,R)}return Ai}var fm=(n,e)=>(fu(),dm(n,e));function W1(n,e={}){return e.bare||console.warn('cadview: createViewer() is the engine alone: no parts list, sections, show/hide or measuring. For a page people use: <cad-view ui="full">, mountApp(), or `python -m cadview page`. Pass { bare: true } if the engine alone is what you want.'),fh(n,e)}function fu(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=pu,document.head.append(n)}var pm="http://127.0.0.1:8779",wh=n=>n!=null&&n!=="0"&&n!=="false";function mm(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:wh(n("edges")),tangent:wh(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:wh(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?pm:n("sketchpad")||void 0,preset:n("preset")||void 0,module:n("module")||void 0,presets:n("presets")||void 0,studies:n("studies")?Object.fromEntries(n("studies").split(",").map(e=>e.split(":",1).concat(e.slice(e.indexOf(":")+1)))):void 0,sketch:n("sketch")||void 0}}function gm(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:pm;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;fu(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=mm(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=fm(this,{...gm(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var um=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;fu();let e=new URLSearchParams(location.search),t=mm(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=fm(n,{...gm(t,!0),hash:!i||wh(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",um):um());export{Lo as bytesOf,W1 as createViewer,fm as mountApp,ph as parse,$a as snapshot};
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

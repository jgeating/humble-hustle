var um=Object.defineProperty;var fm=(n,e)=>{for(var t in e)um(n,t,{get:e[t],enumerable:!0})};var hu=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
.cv .cv-cap .cv-ib { flex: none; background: none; box-shadow: none; } .cv .cv-cap .cv-ib:hover { background: var(--cv-soft); } .cv-cap .cv-x { align-self: start; }
.cv-hascap .cv-play, .cv-hascap .cv-scale, .cv-hascap .cv-underbar, .cv-hascap .cv-banner:not(.brief) { bottom: calc(12px + var(--cv-modh) + var(--cv-caph)); }
.cv-hasmod .cv-play, .cv-hasmod .cv-scale, .cv-hasmod .cv-underbar, .cv-hasmod .cv-banner { left: calc((100% - var(--cv-modw)) / 2); max-width: calc(100% - var(--cv-modw) - 40px); }
.cv-modsheet .cv-cube { display: none; } .cv-modsheet .cvm-panel { left: 8px; right: 8px; bottom: 8px; top: auto; width: auto; height: 40%; max-height: none; } .cv-modsheet .cvm-panel.cvm-folded { height: auto; } .cv-modsheet:not(.cv-hascap) .cv-play { bottom: calc(12px + var(--cv-modh)); } .cv-modsheet .cv-flip, .cv-modsheet .cv-measure, .cv-modsheet .cv-triad { bottom: calc(10px + var(--cv-modh)); }
@media (max-width: 760px) { .cv-cap { max-width: calc(100% - 16px); width: calc(100% - 16px); gap: 2px; padding: 8px 4px; } .cv-capsay { font-size: 14px; } .cv-hascap .cv-flip, .cv-hascap .cv-triad { bottom: calc(14px + var(--cv-modh) + var(--cv-caph)); } .cv-pop.cv-expop { width: min(372px, calc(100vw - 16px)); } }
.cv-author textarea { font: 11.5px/1.45 ui-monospace, Menlo, monospace; color: var(--cv-ink); background: var(--cv-bg); border: 1px solid var(--cv-line); border-radius: 7px; padding: 7px 9px; resize: vertical; } .cv-author { width: min(420px, calc(100% - 20px)); box-sizing: border-box; } .cv-author .cv-find { margin: 0; }
`;var Yd={};fm(Yd,{ACESFilmicToneMapping:()=>_o,AdditiveBlending:()=>Aa,AlwaysStencilFunc:()=>yr,BackSide:()=>vn,Box3:()=>dn,BufferAttribute:()=>Qt,BufferGeometry:()=>cn,CatmullRomCurve3:()=>go,Color:()=>_t,ColorManagement:()=>Ut,ConeGeometry:()=>ya,CylinderGeometry:()=>vo,DataTexture:()=>ho,DecrementWrapStencilOp:()=>Na,DirectionalLight:()=>qs,DoubleSide:()=>Pn,EdgesGeometry:()=>br,Float32BufferAttribute:()=>Wt,FloatType:()=>yi,FrontSide:()=>vi,Group:()=>gn,HemisphereLight:()=>Er,IncrementWrapStencilOp:()=>Ua,InstancedMesh:()=>fa,KeepStencilOp:()=>Ci,Line:()=>po,LineBasicMaterial:()=>fo,LineMaterial:()=>Ks,LineSegments:()=>pa,LineSegments2:()=>ds,LineSegmentsGeometry:()=>Zi,LinearSRGBColorSpace:()=>Ri,Matrix4:()=>wt,Mesh:()=>Xt,MeshBasicMaterial:()=>ki,MeshDepthMaterial:()=>xo,MeshNormalMaterial:()=>wa,MeshPhysicalMaterial:()=>Mr,MeshStandardMaterial:()=>Gs,NoToneMapping:()=>xi,NormalBlending:()=>Ms,NotEqualStencilFunc:()=>Mo,OrthographicCamera:()=>Es,PCFSoftShadowMap:()=>yo,PMREMGenerator:()=>js,PerspectiveCamera:()=>In,Plane:()=>ai,PlaneGeometry:()=>Yi,Points:()=>ma,PointsMaterial:()=>mo,Quaternion:()=>ti,Raycaster:()=>Tr,ReplaceStencilOp:()=>Js,SRGBColorSpace:()=>On,Scene:()=>Vs,ShaderMaterial:()=>ni,SphereGeometry:()=>wr,Triangle:()=>gi,TubeGeometry:()=>_a,Vector2:()=>dt,Vector3:()=>Z,WebGLRenderTarget:()=>Ii,WebGLRenderer:()=>Ao});var dl="171";var Wu=0,rd=1,Xu=2;var od=1,yo=2,os=3,vi=0,vn=1,Pn=2,Ts=0,Ms=1,Aa=2,ad=3,cd=4,qu=5,Hs=100,$u=101,Yu=102,Zu=103,Ju=104,ju=200,Ku=201,Qu=202,ef=203,Lc=204,Dc=205,tf=206,nf=207,sf=208,rf=209,of=210,af=211,cf=212,lf=213,hf=214,ul=0,fl=1,pl=2,vr=3,ml=4,gl=5,vl=6,xl=7,ld=0,df=1,uf=2,xi=0,ff=1,pf=2,mf=3,_o=4,gf=5,vf=6,xf=7;var hd=300,Ar=301,Cr=302,yl=303,_l=304,Ca=306,Uc=1e3,zs=1001,Nc=1002,ci=1003,yf=1004;var Ra=1005;var Wi=1006,bl=1007;var Ys=1008;var as=1009,dd=1010,ud=1011,bo=1012,wl=1013,Zs=1014,yi=1015,wo=1016,Ml=1017,Sl=1018,Rr=1020,fd=35902,pd=1021,md=1022,Di=1023,gd=1024,vd=1025,gr=1026,xr=1027,El=1028,Tl=1029,xd=1030,Al=1031;var Cl=1033,Ia=33776,ka=33777,Pa=33778,La=33779,Rl=35840,Il=35841,kl=35842,Pl=35843,Ll=36196,Dl=37492,Ul=37496,Nl=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,$l=37819,Yl=37820,Zl=37821,Da=36492,Jl=36494,jl=36495,yd=36283,Kl=36284,Ql=36285,eh=36286;var na=2300,Fc=2301,Pc=2302,jh=2400,Kh=2401,Qh=2402;var _f=3200,bf=3201;var th=0,wf=1,As="",On="srgb",Ri="srgb-linear",ia="linear",Yt="srgb";var Ci=7680,Js=7681;var Ua=34055,Na=34056;var Mo=517;var yr=519,Mf=512,Sf=513,Ef=514,_d=515,Tf=516,Af=517,Cf=518,Rf=519,Oc=35044;var bd="300 es",rs=2e3,sa=2001,Ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],du=1234567,ro=Math.PI/180,ao=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function wd(n,e){return(n%e+e)%e}function mm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function gm(n,e,t){return n!==e?(t-n)/(e-n):0}function Qo(n,e,t){return(1-t)*n+t*e}function vm(n,e,t,i){return Qo(n,e,1-Math.exp(-t*i))}function xm(n,e=1){return e-Math.abs(wd(n,e*2)-e)}function ym(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _m(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wm(n,e){return n+Math.random()*(e-n)}function Mm(n){return n*(.5-Math.random())}function Sm(n){n!==void 0&&(du=n);let e=du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Em(n){return n*ro}function Tm(n){return n*ao}function Am(n){return(n&n-1)===0&&n!==0}function Cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Im(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),d=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),m=r((i-e)/2),l=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*d);break;case"YZY":n.set(c*f,a*u,c*h,a*d);break;case"ZXZ":n.set(c*h,c*f,a*u,a*d);break;case"XZX":n.set(a*u,c*l,c*m,a*d);break;case"YXY":n.set(c*m,a*u,c*l,a*d);break;case"ZYZ":n.set(c*l,c*m,a*u,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Md={DEG2RAD:ro,RAD2DEG:ao,generateUUID:bs,clamp:kt,euclideanModulo:wd,mapLinear:mm,inverseLerp:gm,lerp:Qo,damp:vm,pingpong:xm,smoothstep:ym,smootherstep:_m,randInt:bm,randFloat:wm,randFloatSpread:Mm,seededRandom:Sm,degToRad:Em,radToDeg:Tm,isPowerOfTwo:Am,ceilPowerOfTwo:Cm,floorPowerOfTwo:Rm,setQuaternionFromProperEuler:Im,normalize:$t,denormalize:Gi},dt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class n{constructor(e,t,i,s,r,o,a,c,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,d)}set(e,t,i,s,r,o,a,c,d){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],d=i[1],u=i[4],h=i[7],f=i[2],m=i[5],l=i[8],_=s[0],x=s[3],p=s[6],M=s[1],T=s[4],w=s[7],B=s[2],L=s[5],F=s[8];return r[0]=o*_+a*M+c*B,r[3]=o*x+a*T+c*L,r[6]=o*p+a*w+c*F,r[1]=d*_+u*M+h*B,r[4]=d*x+u*T+h*L,r[7]=d*p+u*w+h*F,r[2]=f*_+m*M+l*B,r[5]=f*x+m*T+l*L,r[8]=f*p+m*w+l*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],d=e[7],u=e[8];return t*o*u-t*a*d-i*r*u+i*a*c+s*r*d-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],d=e[7],u=e[8],h=u*o-a*d,f=a*c-u*r,m=d*r-o*c,l=t*h+i*f+s*m;if(l===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/l;return e[0]=h*_,e[1]=(s*d-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(i*c-d*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),d=Math.sin(r);return this.set(i*c,i*d,-i*(c*o+d*a)+o+e,-s*d,s*c,-s*(-d*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new Tt;function Sd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function If(){let n=ra("canvas");return n.style.display="block",n}var uu={};function Ir(n){n in uu||(uu[n]=!0,console.warn(n))}function kf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Pf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var fu=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let n={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Yt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Yt&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?ia:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ri]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),n}var Ut=km();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qr,Bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qr===void 0&&(qr=ra("canvas")),qr.width=e.width,qr.height=e.height;let i=qr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=qr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ws(t[i]/255)*255):t[i]=ws(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pm=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lm=0,li=class n extends Ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zs,s=zs,r=Wi,o=Ys,a=Di,c=as,d=n.DEFAULT_ANISOTROPY,u=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=bs(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uc:e.x=e.x-Math.floor(e.x);break;case zs:e.x=e.x<0?0:1;break;case Nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uc:e.y=e.y-Math.floor(e.y);break;case zs:e.y=e.y<0?0:1;break;case Nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=hd;li.DEFAULT_ANISOTROPY=1;var Zt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,d=c[0],u=c[4],h=c[8],f=c[1],m=c[5],l=c[9],_=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(l-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(l+x)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(d+1)/2,w=(m+1)/2,B=(p+1)/2,L=(u+f)/4,F=(h+_)/4,U=(l+x)/4;return T>w&&T>B?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=L/i,r=F/i):w>B?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=L/s,r=U/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=F/r,s=U/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-l)*(x-l)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(x-l)/M,this.y=(h-_)/M,this.z=(f-u)/M,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends Ss{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new li(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends zc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},aa=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],d=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],m=r[o+1],l=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=l,e[t+3]=_;return}if(h!==_||c!==f||d!==m||u!==l){let x=1-a,p=c*f+d*m+u*l+h*_,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let B=Math.sqrt(T),L=Math.atan2(B,p*M);x=Math.sin(x*L)/B,a=Math.sin(a*L)/B}let w=a*M;if(c=c*x+f*w,d=d*x+m*w,u=u*x+l*w,h=h*x+_*w,x===1-a){let B=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=B,d*=B,u*=B,h*=B}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],d=i[s+2],u=i[s+3],h=r[o],f=r[o+1],m=r[o+2],l=r[o+3];return e[t]=a*l+u*h+c*m-d*f,e[t+1]=c*l+u*f+d*h-a*m,e[t+2]=d*l+u*m+a*f-c*h,e[t+3]=u*l-a*h-c*f-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,d=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),m=c(s/2),l=c(r/2);switch(o){case"XYZ":this._x=f*u*h+d*m*l,this._y=d*m*h-f*u*l,this._z=d*u*l+f*m*h,this._w=d*u*h-f*m*l;break;case"YXZ":this._x=f*u*h+d*m*l,this._y=d*m*h-f*u*l,this._z=d*u*l-f*m*h,this._w=d*u*h+f*m*l;break;case"ZXY":this._x=f*u*h-d*m*l,this._y=d*m*h+f*u*l,this._z=d*u*l+f*m*h,this._w=d*u*h-f*m*l;break;case"ZYX":this._x=f*u*h-d*m*l,this._y=d*m*h+f*u*l,this._z=d*u*l-f*m*h,this._w=d*u*h+f*m*l;break;case"YZX":this._x=f*u*h+d*m*l,this._y=d*m*h+f*u*l,this._z=d*u*l-f*m*h,this._w=d*u*h-f*m*l;break;case"XZY":this._x=f*u*h-d*m*l,this._y=d*m*h-f*u*l,this._z=d*u*l+f*m*h,this._w=d*u*h+f*m*l;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],d=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-d)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+d)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,d=t._z,u=t._w;return this._x=i*u+o*a+s*d-r*c,this._y=s*u+o*c+r*a-i*d,this._z=r*u+o*d+i*c-s*a,this._w=o*u-i*a-s*c-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,a),h=Math.sin((1-t)*u)/d,f=Math.sin(t*u)/d;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,d=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*d+o*h-a*u,this.y=i+c*u+a*d-r*h,this.z=s+c*h+r*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new Z,mu=new ti,dn=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),rc.subVectors(this.max,qo),$r.subVectors(e.a,qo),Yr.subVectors(e.b,qo),Zr.subVectors(e.c,qo),Ds.subVectors(Yr,$r),Us.subVectors(Zr,Yr),ur.subVectors($r,Zr);let t=[0,-Ds.z,Ds.y,0,-Us.z,Us.y,0,-ur.z,ur.y,Ds.z,0,-Ds.x,Us.z,0,-Us.x,ur.z,0,-ur.x,-Ds.y,Ds.x,0,-Us.y,Us.x,0,-ur.y,ur.x,0];return!Ch(t,$r,Yr,Zr,rc)||(t=[1,0,0,0,1,0,0,0,1],!Ch(t,$r,Yr,Zr,rc))?!1:(oc.crossVectors(Ds,Us),t=[oc.x,oc.y,oc.z],Ch(t,$r,Yr,Zr,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gs=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],zi=new Z,sc=new dn,$r=new Z,Yr=new Z,Zr=new Z,Ds=new Z,Us=new Z,ur=new Z,qo=new Z,rc=new Z,oc=new Z,fr=new Z;function Ch(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fr.fromArray(n,r);let a=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),c=e.dot(fr),d=t.dot(fr),u=i.dot(fr);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>a)return!1}return!0}var Dm=new dn,$o=new Z,Rh=new Z,hi=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Dm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Rh)),this.expandByPoint($o.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vs=new Z,Ih=new Z,ac=new Z,Ns=new Z,kh=new Z,cc=new Z,Ph=new Z,_r=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ih.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),Ns.copy(this.origin).sub(Ih);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ac),a=Ns.dot(this.direction),c=-Ns.dot(ac),d=Ns.lengthSq(),u=Math.abs(1-o*o),h,f,m,l;if(u>0)if(h=o*c-a,f=o*a-c,l=r*u,h>=0)if(f>=-l)if(f<=l){let _=1/u;h*=_,f*=_,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+d}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+d;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+d;else f<=-l?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+d):f<=l?(h=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+d):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+d);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ih).addScaledVector(ac,f),m}intersectSphere(e,t){vs.subVectors(e.center,this.origin);let i=vs.dot(this.direction),s=vs.dot(vs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(i=(e.min.x-f.x)*d,s=(e.max.x-f.x)*d):(i=(e.max.x-f.x)*d,s=(e.min.x-f.x)*d),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,i,s,r){kh.subVectors(t,e),cc.subVectors(i,e),Ph.crossVectors(kh,cc);let o=this.direction.dot(Ph),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ns.subVectors(this.origin,e);let c=a*this.direction.dot(cc.crossVectors(Ns,cc));if(c<0)return null;let d=a*this.direction.dot(kh.cross(Ns));if(d<0||c+d>o)return null;let u=-a*Ns.dot(Ph);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class n{constructor(e,t,i,s,r,o,a,c,d,u,h,f,m,l,_,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,d,u,h,f,m,l,_,x)}set(e,t,i,s,r,o,a,c,d,u,h,f,m,l,_,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=l,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),o=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),d=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,m=o*h,l=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=m+l*d,t[5]=f-_*d,t[9]=-a*c,t[2]=_-f*d,t[6]=l+m*d,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,m=c*h,l=d*u,_=d*h;t[0]=f+_*a,t[4]=l*a-m,t[8]=o*d,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-l,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,m=c*h,l=d*u,_=d*h;t[0]=f-_*a,t[4]=-o*h,t[8]=l+m*a,t[1]=m+l*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*d,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,m=o*h,l=a*u,_=a*h;t[0]=c*u,t[4]=l*d-m,t[8]=f*d+_,t[1]=c*h,t[5]=_*d+f,t[9]=m*d-l,t[2]=-d,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*d,l=a*c,_=a*d;t[0]=c*u,t[4]=_-f*h,t[8]=l*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-d*u,t[6]=m*h+l,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*c,m=o*d,l=a*c,_=a*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=f*h+_,t[5]=o*u,t[9]=m*h-l,t[2]=l*h-m,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Nm)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Fs.crossVectors(i,pi),Fs.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Fs.crossVectors(i,pi)),Fs.normalize(),lc.crossVectors(pi,Fs),s[0]=Fs.x,s[4]=lc.x,s[8]=pi.x,s[1]=Fs.y,s[5]=lc.y,s[9]=pi.y,s[2]=Fs.z,s[6]=lc.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],d=i[12],u=i[1],h=i[5],f=i[9],m=i[13],l=i[2],_=i[6],x=i[10],p=i[14],M=i[3],T=i[7],w=i[11],B=i[15],L=s[0],F=s[4],U=s[8],E=s[12],y=s[1],O=s[5],V=s[9],G=s[13],J=s[2],oe=s[6],Y=s[10],de=s[14],se=s[3],xe=s[7],me=s[11],ye=s[15];return r[0]=o*L+a*y+c*J+d*se,r[4]=o*F+a*O+c*oe+d*xe,r[8]=o*U+a*V+c*Y+d*me,r[12]=o*E+a*G+c*de+d*ye,r[1]=u*L+h*y+f*J+m*se,r[5]=u*F+h*O+f*oe+m*xe,r[9]=u*U+h*V+f*Y+m*me,r[13]=u*E+h*G+f*de+m*ye,r[2]=l*L+_*y+x*J+p*se,r[6]=l*F+_*O+x*oe+p*xe,r[10]=l*U+_*V+x*Y+p*me,r[14]=l*E+_*G+x*de+p*ye,r[3]=M*L+T*y+w*J+B*se,r[7]=M*F+T*O+w*oe+B*xe,r[11]=M*U+T*V+w*Y+B*me,r[15]=M*E+T*G+w*de+B*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],d=e[13],u=e[2],h=e[6],f=e[10],m=e[14],l=e[3],_=e[7],x=e[11],p=e[15];return l*(+r*c*h-s*d*h-r*a*f+i*d*f+s*a*m-i*c*m)+_*(+t*c*m-t*d*f+r*o*f-s*o*m+s*d*u-r*c*u)+x*(+t*d*h-t*a*m-r*o*h+i*o*m+r*a*u-i*d*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],d=e[7],u=e[8],h=e[9],f=e[10],m=e[11],l=e[12],_=e[13],x=e[14],p=e[15],M=h*x*d-_*f*d+_*c*m-a*x*m-h*c*p+a*f*p,T=l*f*d-u*x*d-l*c*m+o*x*m+u*c*p-o*f*p,w=u*_*d-l*h*d+l*a*m-o*_*m-u*a*p+o*h*p,B=l*h*c-u*_*c-l*a*f+o*_*f+u*a*x-o*h*x,L=t*M+i*T+s*w+r*B;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=M*F,e[1]=(_*f*r-h*x*r-_*s*m+i*x*m+h*s*p-i*f*p)*F,e[2]=(a*x*r-_*c*r+_*s*d-i*x*d-a*s*p+i*c*p)*F,e[3]=(h*c*r-a*f*r-h*s*d+i*f*d+a*s*m-i*c*m)*F,e[4]=T*F,e[5]=(u*x*r-l*f*r+l*s*m-t*x*m-u*s*p+t*f*p)*F,e[6]=(l*c*r-o*x*r-l*s*d+t*x*d+o*s*p-t*c*p)*F,e[7]=(o*f*r-u*c*r+u*s*d-t*f*d-o*s*m+t*c*m)*F,e[8]=w*F,e[9]=(l*h*r-u*_*r-l*i*m+t*_*m+u*i*p-t*h*p)*F,e[10]=(o*_*r-l*a*r+l*i*d-t*_*d-o*i*p+t*a*p)*F,e[11]=(u*a*r-o*h*r-u*i*d+t*h*d+o*i*m-t*a*m)*F,e[12]=B*F,e[13]=(u*_*s-l*h*s+l*i*f-t*_*f-u*i*x+t*h*x)*F,e[14]=(l*a*s-o*_*s-l*i*c+t*_*c+o*i*x-t*a*x)*F,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,d=r*o,u=r*a;return this.set(d*o+i,d*a-s*c,d*c+s*a,0,d*a+s*c,u*a+i,u*c-s*o,0,d*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,d=r+r,u=o+o,h=a+a,f=r*d,m=r*u,l=r*h,_=o*u,x=o*h,p=a*h,M=c*d,T=c*u,w=c*h,B=i.x,L=i.y,F=i.z;return s[0]=(1-(_+p))*B,s[1]=(m+w)*B,s[2]=(l-T)*B,s[3]=0,s[4]=(m-w)*L,s[5]=(1-(f+p))*L,s[6]=(x+M)*L,s[7]=0,s[8]=(l+T)*F,s[9]=(x-M)*F,s[10]=(1-(f+_))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Jr.set(s[0],s[1],s[2]).length(),o=Jr.set(s[4],s[5],s[6]).length(),a=Jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hi.copy(this);let d=1/r,u=1/o,h=1/a;return Hi.elements[0]*=d,Hi.elements[1]*=d,Hi.elements[2]*=d,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=h,Hi.elements[9]*=h,Hi.elements[10]*=h,t.setFromRotationMatrix(Hi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=rs){let c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),m,l;if(a===rs)m=-(o+r)/(o-r),l=-2*o*r/(o-r);else if(a===sa)m=-o/(o-r),l=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=l,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=rs){let c=this.elements,d=1/(t-e),u=1/(i-s),h=1/(o-r),f=(t+e)*d,m=(i+s)*u,l,_;if(a===rs)l=(o+r)*h,_=-2*h;else if(a===sa)l=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-l,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Jr=new Z,Hi=new wt,Um=new Z(0,0,0),Nm=new Z(1,1,1),Fs=new Z,lc=new Z,pi=new Z,gu=new wt,vu=new ti,Xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],d=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fm=0,xu=new Z,jr=new ti,xs=new wt,hc=new Z,Yo=new Z,Om=new Z,Bm=new ti,yu=new Z(1,0,0),_u=new Z(0,1,0),bu=new Z(0,0,1),wu={type:"added"},zm={type:"removed"},Kr={type:"childadded",child:null},Lh={type:"childremoved",child:null},kn=class n extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Z,t=new Xi,i=new ti,s=new Z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Tt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hc.copy(e):hc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Yo,hc,this.up):xs.lookAt(hc,Yo,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(xs),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zm),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,Bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let h=c[d];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),d=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),l=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),l.length>0&&(i.nodes=l)}return i.object=s,i;function o(a){let c=[];for(let d in a){let u=a[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kn.DEFAULT_UP=new Z(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new Z,ys=new Z,Dh=new Z,_s=new Z,Qr=new Z,eo=new Z,Mu=new Z,Uh=new Z,Nh=new Z,Fh=new Z,Oh=new Zt,Bh=new Zt,zh=new Zt,gi=class n{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vi.subVectors(s,t),ys.subVectors(i,t),Dh.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(ys),c=Vi.dot(Dh),d=ys.dot(ys),u=ys.dot(Dh),h=o*d-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(d*c-a*u)*f,l=(o*u-a*c)*f;return r.set(1-m-l,l,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_s.x),c.addScaledVector(o,_s.y),c.addScaledVector(a,_s.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Oh.setScalar(0),Bh.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(e,t,i,s){return Vi.subVectors(i,t),ys.subVectors(e,t),Vi.cross(ys).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Vi.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,i),eo.subVectors(r,i),Uh.subVectors(e,i);let c=Qr.dot(Uh),d=eo.dot(Uh);if(c<=0&&d<=0)return t.copy(i);Nh.subVectors(e,s);let u=Qr.dot(Nh),h=eo.dot(Nh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Qr,o);Fh.subVectors(e,r);let m=Qr.dot(Fh),l=eo.dot(Fh);if(l>=0&&m<=l)return t.copy(r);let _=m*d-c*l;if(_<=0&&d>=0&&l<=0)return a=d/(d-l),t.copy(i).addScaledVector(eo,a);let x=u*l-m*h;if(x<=0&&h-u>=0&&m-l>=0)return Mu.subVectors(r,s),a=(h-u)/(h-u+(m-l)),t.copy(s).addScaledVector(Mu,a);let p=1/(x+_+f);return o=_*p,a=f*p,t.copy(i).addScaledVector(Qr,o).addScaledVector(eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},dc={h:0,s:0,l:0};function Hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _t=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ut.workingColorSpace){if(e=wd(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Hh(o,r,e+1/3),this.g=Hh(o,r,e),this.b=Hh(o,r,e-1/3)}return Ut.toWorkingColorSpace(this,s),this}setStyle(e,t=On){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return Ut.fromWorkingColorSpace(Jn.copy(this),e),Math.round(kt(Jn.r*255,0,255))*65536+Math.round(kt(Jn.g*255,0,255))*256+Math.round(kt(Jn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,d,u=(a+o)/2;if(a===o)c=0,d=0;else{let h=o-a;switch(d=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=On){Ut.fromWorkingColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(dc);let i=Qo(Os.h,dc.h,t),s=Qo(Os.s,dc.s,t),r=Qo(Os.l,dc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new _t;_t.NAMES=Df;var Hm=0,qi=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Ms,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lc&&(i.blendSrc=this.blendSrc),this.blendDst!==Dc&&(i.blendDst=this.blendDst),this.blendEquation!==Hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ki=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mn=new Z,uc=new dt,Qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oc,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}};var ca=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Wt=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vm=0,Ai=new wt,Vh=new kn,to=new Z,mi=new dn,Zo=new dn,Rn=new Z,cn=class n extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?la:ca)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(mi.min,Zo.min),mi.expandByPoint(Rn),Rn.addVectors(mi.max,Zo.max),mi.expandByPoint(Rn)):(mi.expandByPoint(Zo.min),mi.expandByPoint(Zo.max))}mi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let d=0,u=a.count;d<u;d++)Rn.fromBufferAttribute(a,d),c&&(to.fromBufferAttribute(e,d),Rn.add(to)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new Z,c[U]=new Z;let d=new Z,u=new Z,h=new Z,f=new dt,m=new dt,l=new dt,_=new Z,x=new Z;function p(U,E,y){d.fromBufferAttribute(i,U),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),l.fromBufferAttribute(r,y),u.sub(d),h.sub(d),m.sub(f),l.sub(f);let O=1/(m.x*l.y-l.x*m.y);isFinite(O)&&(_.copy(u).multiplyScalar(l.y).addScaledVector(h,-m.y).multiplyScalar(O),x.copy(h).multiplyScalar(m.x).addScaledVector(u,-l.x).multiplyScalar(O),a[U].add(_),a[E].add(_),a[y].add(_),c[U].add(x),c[E].add(x),c[y].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,E=M.length;U<E;++U){let y=M[U],O=y.start,V=y.count;for(let G=O,J=O+V;G<J;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new Z,w=new Z,B=new Z,L=new Z;function F(U){B.fromBufferAttribute(s,U),L.copy(B);let E=a[U];T.copy(E),T.sub(B.multiplyScalar(B.dot(E))).normalize(),w.crossVectors(L,E);let O=w.dot(c[U])<0?-1:1;o.setXYZW(U,T.x,T.y,T.z,O)}for(let U=0,E=M.length;U<E;++U){let y=M[U],O=y.start,V=y.count;for(let G=O,J=O+V;G<J;G+=3)F(e.getX(G+0)),F(e.getX(G+1)),F(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,d=new Z,u=new Z,h=new Z;if(e)for(let f=0,m=e.count;f<m;f+=3){let l=e.getX(f+0),_=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,l),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,l),c.fromBufferAttribute(i,_),d.fromBufferAttribute(i,x),a.add(u),c.add(u),d.add(u),i.setXYZ(l,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,d.x,d.y,d.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(a,c){let d=a.array,u=a.itemSize,h=a.normalized,f=new d.constructor(c.length*u),m=0,l=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let p=0;p<u;p++)f[l++]=d[m++]}return new Qt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],d=e(c,i);t.setAttribute(a,d)}let r=this.morphAttributes;for(let a in r){let c=[],d=r[a];for(let u=0,h=d.length;u<h;u++){let f=d[u],m=e(f,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let d=o[a];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let d=i[c];e.data.attributes[c]=d.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){let m=d[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let d in s){let u=s[d];this.setAttribute(d,u.clone(t))}let r=e.morphAttributes;for(let d in r){let u=[],h=r[d];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let d=0,u=o.length;d<u;d++){let h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new wt,pr=new _r,fc=new hi,Eu=new Z,pc=new Z,mc=new Z,gc=new Z,Gh=new Z,vc=new Z,Tu=new Z,xc=new Z,Xt=class extends kn{constructor(e=new cn,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){vc.set(0,0,0);for(let c=0,d=r.length;c<d;c++){let u=a[c],h=r[c];u!==0&&(Gh.fromBufferAttribute(h,e),o?vc.addScaledVector(Gh,u):vc.addScaledVector(Gh.sub(t),u))}t.add(vc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(fc.containsPoint(pr.origin)===!1&&(pr.intersectSphere(fc,Eu)===null||pr.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),pr.copy(e.ray).applyMatrix4(Su),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,d=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let l=0,_=f.length;l<_;l++){let x=f[l],p=o[x.materialIndex],M=Math.max(x.start,m.start),T=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,B=T;w<B;w+=3){let L=a.getX(w),F=a.getX(w+1),U=a.getX(w+2);s=yc(this,p,e,i,d,u,h,L,F,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let x=l,p=_;x<p;x+=3){let M=a.getX(x),T=a.getX(x+1),w=a.getX(x+2);s=yc(this,o,e,i,d,u,h,M,T,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let l=0,_=f.length;l<_;l++){let x=f[l],p=o[x.materialIndex],M=Math.max(x.start,m.start),T=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,B=T;w<B;w+=3){let L=w,F=w+1,U=w+2;s=yc(this,p,e,i,d,u,h,L,F,U),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let l=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let x=l,p=_;x<p;x+=3){let M=x,T=x+1,w=x+2;s=yc(this,o,e,i,d,u,h,M,T,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Gm(n,e,t,i,s,r,o,a){let c;if(e.side===vn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vi,a),c===null)return null;xc.copy(a),xc.applyMatrix4(n.matrixWorld);let d=t.ray.origin.distanceTo(xc);return d<t.near||d>t.far?null:{distance:d,point:xc.clone(),object:n}}function yc(n,e,t,i,s,r,o,a,c,d){n.getVertexPosition(a,pc),n.getVertexPosition(c,mc),n.getVertexPosition(d,gc);let u=Gm(n,e,t,i,pc,mc,gc,Tu);if(u){let h=new Z;gi.getBarycoord(Tu,pc,mc,gc,h),s&&(u.uv=gi.getInterpolatedAttribute(s,a,c,d,h,new dt)),r&&(u.uv1=gi.getInterpolatedAttribute(r,a,c,d,h,new dt)),o&&(u.normal=gi.getInterpolatedAttribute(o,a,c,d,h,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:d,normal:new Z,materialIndex:0};gi.getNormal(pc,mc,gc,f.normal),u.face=f,u.barycoord=h}return u}var lo=class n extends cn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],d=[],u=[],h=[],f=0,m=0;l("z","y","x",-1,-1,i,t,e,o,r,0),l("z","y","x",1,-1,i,t,-e,o,r,1),l("x","z","y",1,1,e,i,t,s,o,2),l("x","z","y",1,-1,e,i,-t,s,o,3),l("x","y","z",1,-1,e,t,i,s,r,4),l("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function l(_,x,p,M,T,w,B,L,F,U,E){let y=w/F,O=B/U,V=w/2,G=B/2,J=L/2,oe=F+1,Y=U+1,de=0,se=0,xe=new Z;for(let me=0;me<Y;me++){let ye=me*O-G;for(let Ce=0;Ce<oe;Ce++){let Be=Ce*y-V;xe[_]=Be*M,xe[x]=ye*T,xe[p]=J,d.push(xe.x,xe.y,xe.z),xe[_]=0,xe[x]=0,xe[p]=L>0?1:-1,u.push(xe.x,xe.y,xe.z),h.push(Ce/F),h.push(1-me/U),de+=1}}for(let me=0;me<U;me++)for(let ye=0;ye<F;ye++){let Ce=f+ye+oe*me,Be=f+ye+oe*(me+1),q=f+(ye+1)+oe*(me+1),K=f+(ye+1)+oe*me;c.push(Ce,Be,K),c.push(Be,q,K),se+=6}a.addGroup(m,se,E),m+=se,f+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function kr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=kr(n[t]);for(let s in i)e[s]=i[s]}return e}function Wm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ed(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Fa={clone:kr,merge:jn},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ha=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=rs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bs=new Z,Au=new dt,Cu=new dt,In=class extends ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Cu),t.subVectors(Cu,Au)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/d,s*=o.width/c,i*=o.height/d}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},no=-90,io=1,Vc=class extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(no,io,e,t);s.layers=this.layers,this.add(s);let r=new In(no,io,e,t);r.layers=this.layers,this.add(r);let o=new In(no,io,e,t);o.layers=this.layers,this.add(o);let a=new In(no,io,e,t);a.layers=this.layers,this.add(a);let c=new In(no,io,e,t);c.layers=this.layers,this.add(c);let d=new In(no,io,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let d of t)this.remove(d);if(e===rs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,d,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),l=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,d),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=l,i.texture.needsPMREMUpdate=!0}},da=class extends li{constructor(e,t,i,s,r,o,a,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:Ar,super(e,t,i,s,r,o,a,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gc=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lo(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Ts});r.uniforms.tEquirect.value=t;let o=new Xt(s,r),a=t.minFilter;return t.minFilter===Ys&&(t.minFilter=Wi),new Vc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var Vs=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ei=new Z,$i=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ho=class extends li{constructor(e=null,t=1,i=1,s,r,o,a,c,d=ci,u=ci,h,f){super(null,o,a,c,d,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends Qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new wt,Ru=new wt,_c=[],Iu=new dn,$m=new wt,Jo=new Xt,jo=new hi,fa=class extends Xt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),Iu.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),jo.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),Ru.multiplyMatrices(i,so),Jo.matrixWorld=Ru,Jo.raycast(e,_c);for(let o=0,a=_c.length;o<a;o++){let c=_c[o];c.instanceId=r,c.object=this,t.push(c)}_c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,El,yi));let r=this.morphTexture.source.data.data,o=0;for(let d=0;d<i.length;d++)o+=i[d];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Wh=new Z,Ym=new Z,Zm=new Tt,ai=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Wh.subVectors(i,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(Wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new hi,bc=new Z,uo=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=rs){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],d=s[4],u=s[5],h=s[6],f=s[7],m=s[8],l=s[9],_=s[10],x=s[11],p=s[12],M=s[13],T=s[14],w=s[15];if(i[0].setComponents(c-r,f-d,x-m,w-p).normalize(),i[1].setComponents(c+r,f+d,x+m,w+p).normalize(),i[2].setComponents(c+o,f+u,x+l,w+M).normalize(),i[3].setComponents(c-o,f-u,x-l,w-M).normalize(),i[4].setComponents(c-a,f-h,x-_,w-T).normalize(),t===rs)i[5].setComponents(c+a,f+h,x+_,w+T).normalize();else if(t===sa)i[5].setComponents(a,h,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fo=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xc=new Z,qc=new Z,ku=new wt,Ko=new _r,wc=new hi,Xh=new Z,Pu=new Z,po=class extends kn{constructor(e=new cn,t=new fo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Xc.fromBufferAttribute(t,s-1),qc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Xc.distanceTo(qc);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;ku.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),l=Math.min(u.count,o.start+o.count);for(let _=m,x=l-1;_<x;_+=d){let p=u.getX(_),M=u.getX(_+1),T=Mc(this,e,Ko,c,p,M);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(l-1),x=u.getX(m),p=Mc(this,e,Ko,c,_,x);p&&t.push(p)}}else{let m=Math.max(0,o.start),l=Math.min(f.count,o.start+o.count);for(let _=m,x=l-1;_<x;_+=d){let p=Mc(this,e,Ko,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=Mc(this,e,Ko,c,l-1,m);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Xc.fromBufferAttribute(o,s),qc.fromBufferAttribute(o,r),t.distanceSqToSegment(Xc,qc,Xh,Pu)>i)return;Xh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xh);if(!(c<e.near||c>e.far))return{distance:c,point:Pu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Lu=new Z,Du=new Z,pa=class extends po{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Lu.fromBufferAttribute(t,s),Du.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lu.distanceTo(Du);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mo=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new wt,ed=new _r,Sc=new hi,Ec=new Z,ma=class extends kn{constructor(e=new cn,t=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;Uu.copy(s).invert(),ed.copy(e.ray).applyMatrix4(Uu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=i.index,h=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let l=f,_=m;l<_;l++){let x=d.getX(l);Ec.fromBufferAttribute(h,x),Nu(Ec,x,c,s,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let l=f,_=m;l<_;l++)Ec.fromBufferAttribute(h,l),Nu(Ec,l,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nu(n,e,t,i,s,r,o){let a=ed.distanceSqToPoint(n);if(a<t){let c=new Z;ed.closestPointToPoint(n,c),c.applyMatrix4(i);let d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ga=class extends li{constructor(e,t,i,s,r,o,a,c,d,u=gr){if(u!==gr&&u!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===gr&&(i=Zs),i===void 0&&u===xr&&(i=Rr),super(null,s,r,o,a,c,u,i,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ci,this.minFilter=c!==void 0?c:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,d;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),d=i[s]-o,d<0)a=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,m=(o-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new dt:new Z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new Z,s=[],r=[],o=[],a=new Z,c=new wt;for(let m=0;m<=e;m++){let l=m/e;s[m]=this.getTangentAt(l,new Z)}r[0]=new Z,o[0]=new Z;let d=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=d&&(d=u,i.set(1,0,0)),h<=d&&(d=h,i.set(0,1,0)),f<=d&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let l=Math.acos(kt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,l))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(kt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let l=1;l<=e;l++)r[l].applyMatrix4(c.makeRotationAxis(s[l],m*l)),o[l].crossVectors(s[l],r[l])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},va=class extends Pi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new dt){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,m=d-this.aY;c=f*u-m*h+this.aX,d=f*h+m*u+this.aY}return i.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$c=class extends va{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,d){s(o,a,d*(a-r),d*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,d,u,h){let f=(o-r)/d-(a-r)/(d+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Tc=new Z,qh=new Td,$h=new Td,Yh=new Td,go=class extends Pi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new Z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let d,u;this.closed||a>0?d=s[(a-1)%r]:(Tc.subVectors(s[0],s[1]).add(s[0]),d=Tc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Tc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Tc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,l=Math.pow(d.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),l<1e-4&&(l=_),x<1e-4&&(x=_),qh.initNonuniformCatmullRom(d.x,h.x,f.x,u.x,l,_,x),$h.initNonuniformCatmullRom(d.y,h.y,f.y,u.y,l,_,x),Yh.initNonuniformCatmullRom(d.z,h.z,f.z,u.z,l,_,x)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(d.x,h.x,f.x,u.x,this.tension),$h.initCatmullRom(d.y,h.y,f.y,u.y,this.tension),Yh.initCatmullRom(d.z,h.z,f.z,u.z,this.tension));return i.set(qh.calc(c),$h.calc(c),Yh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Jm(n,e){let t=1-n;return t*t*e}function jm(n,e){return 2*(1-n)*n*e}function Km(n,e){return n*n*e}function ea(n,e,t,i){return Jm(n,e)+jm(n,t)+Km(n,i)}function Qm(n,e){let t=1-n;return t*t*t*e}function eg(n,e){let t=1-n;return 3*t*t*n*e}function tg(n,e){return 3*(1-n)*n*n*e}function ng(n,e){return n*n*n*e}function ta(n,e,t,i,s){return Qm(n,e)+eg(n,t)+tg(n,i)+ng(n,s)}var Yc=class extends Pi{constructor(e=new dt,t=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new dt){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends Pi{constructor(e=new Z,t=new Z,i=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(e,s.x,r.x,o.x,a.x),ta(e,s.y,r.y,o.y,a.y),ta(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Pi{constructor(e=new dt,t=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new dt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new dt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends Pi{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Pi{constructor(e=new dt,t=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new dt){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Pi{constructor(e=new Z,t=new Z,i=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ea(e,s.x,r.x,o.x),ea(e,s.y,r.y,o.y),ea(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new dt){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],d=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Fu(a,c.x,d.x,u.x,h.x),Fu(a,c.y,d.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new dt().fromArray(s))}return this}},ig=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:go,CubicBezierCurve:Yc,CubicBezierCurve3:Zc,EllipseCurve:va,LineCurve:Jc,LineCurve3:jc,QuadraticBezierCurve:Kc,QuadraticBezierCurve3:xa,SplineCurve:Qc});var vo=class n extends cn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let d=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],m=[],l=0,_=[],x=i/2,p=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(m,2));function M(){let w=new Z,B=new Z,L=0,F=(t-e)/i;for(let U=0;U<=r;U++){let E=[],y=U/r,O=y*(t-e)+e;for(let V=0;V<=s;V++){let G=V/s,J=G*c+a,oe=Math.sin(J),Y=Math.cos(J);B.x=O*oe,B.y=-y*i+x,B.z=O*Y,h.push(B.x,B.y,B.z),w.set(oe,F,Y).normalize(),f.push(w.x,w.y,w.z),m.push(G,1-y),E.push(l++)}_.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let y=_[E][U],O=_[E+1][U],V=_[E+1][U+1],G=_[E][U+1];(e>0||E!==0)&&(u.push(y,O,G),L+=3),(t>0||E!==r-1)&&(u.push(O,V,G),L+=3)}d.addGroup(p,L,0),p+=L}function T(w){let B=l,L=new dt,F=new Z,U=0,E=w===!0?e:t,y=w===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,x*y,0),f.push(0,y,0),m.push(.5,.5),l++;let O=l;for(let V=0;V<=s;V++){let J=V/s*c+a,oe=Math.cos(J),Y=Math.sin(J);F.x=E*Y,F.y=x*y,F.z=E*oe,h.push(F.x,F.y,F.z),f.push(0,y,0),L.x=oe*.5+.5,L.y=Y*.5*y+.5,m.push(L.x,L.y),l++}for(let V=0;V<s;V++){let G=B+V,J=O+V;w===!0?u.push(J,J+1,G):u.push(J+1,J,G),U+=3}d.addGroup(p,U,w===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ya=class n extends vo{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ac=new Z,Cc=new Z,Zh=new Z,Rc=new gi,br=class extends cn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ro*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),f={},m=[];for(let l=0;l<c;l+=3){o?(d[0]=o.getX(l),d[1]=o.getX(l+1),d[2]=o.getX(l+2)):(d[0]=l,d[1]=l+1,d[2]=l+2);let{a:_,b:x,c:p}=Rc;if(_.fromBufferAttribute(a,d[0]),x.fromBufferAttribute(a,d[1]),p.fromBufferAttribute(a,d[2]),Rc.getNormal(Zh),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){let T=(M+1)%3,w=h[M],B=h[T],L=Rc[u[M]],F=Rc[u[T]],U=`${w}_${B}`,E=`${B}_${w}`;E in f&&f[E]?(Zh.dot(f[E].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(F.x,F.y,F.z)),f[E]=null):U in f||(f[U]={index0:d[M],index1:d[T],normal:Zh.clone()})}}for(let l in f)if(f[l]){let{index0:_,index1:x}=f[l];Ac.fromBufferAttribute(a,_),Cc.fromBufferAttribute(a,x),m.push(Ac.x,Ac.y,Ac.z),m.push(Cc.x,Cc.y,Cc.z)}this.setAttribute("position",new Wt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Yi=class n extends cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),d=a+1,u=c+1,h=e/a,f=t/c,m=[],l=[],_=[],x=[];for(let p=0;p<u;p++){let M=p*f-o;for(let T=0;T<d;T++){let w=T*h-r;l.push(w,-M,0),_.push(0,0,1),x.push(T/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let T=M+d*p,w=M+d*(p+1),B=M+1+d*(p+1),L=M+1+d*p;m.push(T,w,L),m.push(w,B,L)}this.setIndex(m),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var wr=class n extends cn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),d=0,u=[],h=new Z,f=new Z,m=[],l=[],_=[],x=[];for(let p=0;p<=i;p++){let M=[],T=p/i,w=0;p===0&&o===0?w=.5/t:p===i&&c===Math.PI&&(w=-.5/t);for(let B=0;B<=t;B++){let L=B/t;h.x=-e*Math.cos(s+L*r)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(s+L*r)*Math.sin(o+T*a),l.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),x.push(L+w,1-T),M.push(d++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let T=u[p][M+1],w=u[p][M],B=u[p+1][M],L=u[p+1][M+1];(p!==0||o>0)&&m.push(T,w,L),(p!==i-1||c<Math.PI)&&m.push(w,B,L)}this.setIndex(m),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _a=class n extends cn{constructor(e=new xa(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Z,c=new Z,d=new dt,u=new Z,h=[],f=[],m=[],l=[];_(),this.setIndex(l),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(m,2));function _(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),M(),p()}function x(T){u=e.getPointAt(T/t,u);let w=o.normals[T],B=o.binormals[T];for(let L=0;L<=s;L++){let F=L/s*Math.PI*2,U=Math.sin(F),E=-Math.cos(F);c.x=E*w.x+U*B.x,c.y=E*w.y+U*B.y,c.z=E*w.z+U*B.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=t;T++)for(let w=1;w<=s;w++){let B=(s+1)*(T-1)+(w-1),L=(s+1)*T+(w-1),F=(s+1)*T+w,U=(s+1)*(T-1)+w;l.push(B,L,U),l.push(L,F,U)}}function M(){for(let T=0;T<=t;T++)for(let w=0;w<=s;w++)d.x=T/t,d.y=w/s,m.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ig[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ba=class extends cn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new Z,r=new Z;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let d=0,u=c.length;d<u;++d){let h=c[d],f=h.start,m=h.count;for(let l=f,_=f+m;l<_;l+=3)for(let x=0;x<3;x++){let p=a.getX(l+x),M=a.getX(l+(x+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),Ou(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let d=0;d<3;d++){let u=3*a+d,h=3*a+(d+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Ou(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Wt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ou(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Gs=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mr=class extends Gs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends qi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var xo=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ic(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Sr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends Sr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=e,a=2*t-i;break;case Qh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:o=e,c=2*i-t;break;case Qh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let d=(i-t)*.5,u=this.valueSize;this._weightPrev=d/(t-a),this._weightNext=d/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,d=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,l=(i-t)/(s-t),_=l*l,x=_*l,p=-f*x+2*f*_-f*l,M=(1+f)*x+(-1.5-2*f)*_+(-.5+f)*l+1,T=(-1-m)*x+(1.5+m)*_+.5*l,w=m*x-m*_;for(let B=0;B!==a;++B)r[B]=p*o[u+B]+M*o[d+B]+T*o[c+B]+w*o[h+B];return r}},nl=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,d=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[d+f]*h+o[c+f]*u;return r}},il=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Fc:t=this.InterpolantFactoryMethodLinear;break;case Pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&sg(s))for(let a=0,c=s.length;a!==c;++a){let d=s[a];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,d=e[a],u=e[a+1];if(d!==u&&(a!==1||d!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,m=h+i;for(let l=0;l!==i;++l){let _=t[h+l];if(_!==t[f+l]||_!==t[m+l]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,d=0;d!==i;++d)t[c+d]=t[a+d];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Fc;var Ws=class extends Li{constructor(e,t,i){super(e,t,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=na;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Li{};sl.prototype.ValueTypeName="color";var rl=class extends Li{};rl.prototype.ValueTypeName="number";var ol=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),d=e*a;for(let u=d+a;d!==u;d+=4)ti.slerpFlat(r,0,o,d-a,o,d,c);return r}},Ma=class extends Li{InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Li{constructor(e,t,i){super(e,t,i)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=na;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Li{};al.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){let h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){let m=d[h],l=d[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return l}return null}}},Uf=new cl,ll=class{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends kn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Er=class extends Sa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jh=new wt,Bu=new Z,zu=new Z,td=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Es=class extends ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends td{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ea=class extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hl=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Ad="\\[\\]\\.:\\/",rg=new RegExp("["+Ad+"]","g"),Cd="[^"+Ad+"]",og="[^"+Ad.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",Cd),cg=/(WCOD+)?/.source.replace("WCOD",og),lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),dg=new RegExp("^"+ag+cg+lg+hg+"$"),ug=["material","materials","bones","map"],id=class{constructor(e,t,i){let s=i||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},nn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(e){let t=dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ug.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===d){d=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let o=e[s];if(o===void 0){let d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=id;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var $s=class extends Wc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Hu=new wt,Tr=class{constructor(e,t,i=0,s=1/0){this.ray=new _r(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(e,t=!0,i=[]){return sd(e,this,i,t),i.sort(Vu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)sd(e[s],this,i,t);return i.sort(Vu),i}};function Vu(n,e){return n.distance-e.distance}function sd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)sd(r[o],e,t,!0)}}var Gu=new Z,kc=new Z,Ta=class{constructor(e=new Z,t=new Z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Gu.subVectors(e,this.start),kc.subVectors(this.end,this.start);let i=kc.dot(kc),r=kc.dot(Gu)/i;return t&&(r=kt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Rd(n,e,t,i){let s=fg(i);switch(t){case pd:return n*e;case gd:return n*e;case vd:return n*e*2;case El:return n*e/s.components*s.byteLength;case Tl:return n*e/s.components*s.byteLength;case xd:return n*e*2/s.components*s.byteLength;case Al:return n*e*2/s.components*s.byteLength;case md:return n*e*3/s.components*s.byteLength;case Di:return n*e*4/s.components*s.byteLength;case Cl:return n*e*4/s.components*s.byteLength;case Ia:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case Pl:return Math.max(n,16)*Math.max(e,8)/4;case Rl:case kl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Da:case Jl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yd:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ql:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fg(n){switch(n){case as:case dd:return{byteLength:1,components:1};case bo:case ud:case wo:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Zs:case wl:case yi:return{byteLength:4,components:1};case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);function rp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function pg(n){let e=new WeakMap;function t(a,c){let d=a.array,u=a.usage,h=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,u),a.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,d){let u=c.array,h=c.updateRanges;if(n.bindBuffer(d,a),h.length===0)n.bufferSubData(d,0,u);else{h.sort((m,l)=>m.start-l.start);let f=0;for(let m=1;m<h.length;m++){let l=h[f],_=h[m];_.start<=l.start+l.count+1?l.count=Math.max(l.count,_.start+_.count-l.start):(++f,h[f]=_)}h.length=f+1;for(let m=0,l=h.length;m<l;m++){let _=h[m];n.bufferSubData(d,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let d=e.get(a);if(d===void 0)e.set(a,t(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,a,c),d.version=a.version}}return{get:s,remove:r,update:o}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nv=`#ifdef USE_GRADIENTMAP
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
}`,iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ov=`uniform bool receiveShadow;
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
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uv=`PhysicalMaterial material;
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
#endif`,fv=`struct PhysicalMaterial {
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
}`,pv=`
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
#endif`,mv=`#if defined( RE_IndirectDiffuse )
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sv=`#if defined( USE_POINTS_UV )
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
#endif`,Ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`#ifdef USE_MORPHTARGETS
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
#endif`,kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fv=`#ifdef USE_NORMALMAP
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
#endif`,Ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qv=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:vg,alphamap_pars_fragment:xg,alphatest_fragment:yg,alphatest_pars_fragment:_g,aomap_fragment:bg,aomap_pars_fragment:wg,batching_pars_vertex:Mg,batching_vertex:Sg,begin_vertex:Eg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Cg,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ug,color_pars_vertex:Ng,color_vertex:Fg,common:Og,cube_uv_reflection_fragment:Bg,defaultnormal_vertex:zg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Vg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:$g,envmap_common_pars_fragment:Yg,envmap_pars_fragment:Zg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:av,envmap_vertex:jg,fog_vertex:Kg,fog_pars_vertex:Qg,fog_fragment:ev,fog_pars_fragment:tv,gradientmap_pars_fragment:nv,lightmap_pars_fragment:iv,lights_lambert_fragment:sv,lights_lambert_pars_fragment:rv,lights_pars_begin:ov,lights_toon_fragment:cv,lights_toon_pars_fragment:lv,lights_phong_fragment:hv,lights_phong_pars_fragment:dv,lights_physical_fragment:uv,lights_physical_pars_fragment:fv,lights_fragment_begin:pv,lights_fragment_maps:mv,lights_fragment_end:gv,logdepthbuf_fragment:vv,logdepthbuf_pars_fragment:xv,logdepthbuf_pars_vertex:yv,logdepthbuf_vertex:_v,map_fragment:bv,map_pars_fragment:wv,map_particle_fragment:Mv,map_particle_pars_fragment:Sv,metalnessmap_fragment:Ev,metalnessmap_pars_fragment:Tv,morphinstance_vertex:Av,morphcolor_vertex:Cv,morphnormal_vertex:Rv,morphtarget_pars_vertex:Iv,morphtarget_vertex:kv,normal_fragment_begin:Pv,normal_fragment_maps:Lv,normal_pars_fragment:Dv,normal_pars_vertex:Uv,normal_vertex:Nv,normalmap_pars_fragment:Fv,clearcoat_normal_fragment_begin:Ov,clearcoat_normal_fragment_maps:Bv,clearcoat_pars_fragment:zv,iridescence_pars_fragment:Hv,opaque_fragment:Vv,packing:Gv,premultiplied_alpha_fragment:Wv,project_vertex:Xv,dithering_fragment:qv,dithering_pars_fragment:$v,roughnessmap_fragment:Yv,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:jv,shadowmap_vertex:Kv,shadowmask_pars_fragment:Qv,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ox,tonemapping_pars_fragment:ax,transmission_fragment:cx,transmission_pars_fragment:lx,uv_pars_fragment:hx,uv_pars_vertex:dx,uv_vertex:ux,worldpos_vertex:fx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:vx,cube_vert:xx,cube_frag:yx,depth_vert:_x,depth_frag:bx,distanceRGBA_vert:wx,distanceRGBA_frag:Mx,equirect_vert:Sx,equirect_frag:Ex,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Cx,meshbasic_frag:Rx,meshlambert_vert:Ix,meshlambert_frag:kx,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Ux,meshphong_vert:Nx,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:Hx,points_vert:Vx,points_frag:Gx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:qx,sprite_frag:$x},Ze={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},ii={basic:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new _t(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:jn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:jn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new _t(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:jn([Ze.points,Ze.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:jn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:jn([Ze.common,Ze.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:jn([Ze.sprite,Ze.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:jn([Ze.common,Ze.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:jn([Ze.lights,Ze.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};ii.physical={uniforms:jn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var nh={r:0,b:0,g:0},Pr=new Xi,Yx=new wt;function Zx(n,e,t,i,s,r,o){let a=new _t(0),c=r===!0?0:1,d,u,h=null,f=0,m=null;function l(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function _(T){let w=!1,B=l(T);B===null?p(a,c):B&&B.isColor&&(p(B,1),w=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,w){let B=l(w);B&&(B.isCubeTexture||B.mapping===Ca)?(u===void 0&&(u=new Xt(new lo(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:kr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Pr.copy(w.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Pr)),u.material.toneMapped=Ut.getTransfer(B.colorSpace)!==Yt,(h!==B||f!==B.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=B,f=B.version,m=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(d===void 0&&(d=new Xt(new Yi(2,2),new ni({name:"BackgroundMaterial",uniforms:kr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=B,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Ut.getTransfer(B.colorSpace)!==Yt,B.matrixAutoUpdate===!0&&B.updateMatrix(),d.material.uniforms.uvTransform.value.copy(B.matrix),(h!==B||f!==B.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,h=B,f=B.version,m=n.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null))}function p(T,w){T.getRGB(nh,Ed(n)),i.buffers.color.setClear(nh.r,nh.g,nh.b,w,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:_,addToRenderList:x,dispose:M}}function Jx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(y,O,V,G,J){let oe=!1,Y=h(G,V,O);r!==Y&&(r=Y,d(r.object)),oe=m(y,G,V,J),oe&&l(y,G,V,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,w(y,O,V,G),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return n.createVertexArray()}function d(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,O,V){let G=V.wireframe===!0,J=i[y.id];J===void 0&&(J={},i[y.id]=J);let oe=J[O.id];oe===void 0&&(oe={},J[O.id]=oe);let Y=oe[G];return Y===void 0&&(Y=f(c()),oe[G]=Y),Y}function f(y){let O=[],V=[],G=[];for(let J=0;J<t;J++)O[J]=0,V[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:G,object:y,attributes:{},index:null}}function m(y,O,V,G){let J=r.attributes,oe=O.attributes,Y=0,de=V.getAttributes();for(let se in de)if(de[se].location>=0){let me=J[se],ye=oe[se];if(ye===void 0&&(se==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),se==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),me===void 0||me.attribute!==ye||ye&&me.data!==ye.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function l(y,O,V,G){let J={},oe=O.attributes,Y=0,de=V.getAttributes();for(let se in de)if(de[se].location>=0){let me=oe[se];me===void 0&&(se==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),se==="instanceColor"&&y.instanceColor&&(me=y.instanceColor));let ye={};ye.attribute=me,me&&me.data&&(ye.data=me.data),J[se]=ye,Y++}r.attributes=J,r.attributesNum=Y,r.index=G}function _(){let y=r.newAttributes;for(let O=0,V=y.length;O<V;O++)y[O]=0}function x(y){p(y,0)}function p(y,O){let V=r.newAttributes,G=r.enabledAttributes,J=r.attributeDivisors;V[y]=1,G[y]===0&&(n.enableVertexAttribArray(y),G[y]=1),J[y]!==O&&(n.vertexAttribDivisor(y,O),J[y]=O)}function M(){let y=r.newAttributes,O=r.enabledAttributes;for(let V=0,G=O.length;V<G;V++)O[V]!==y[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function T(y,O,V,G,J,oe,Y){Y===!0?n.vertexAttribIPointer(y,O,V,J,oe):n.vertexAttribPointer(y,O,V,G,J,oe)}function w(y,O,V,G){_();let J=G.attributes,oe=V.getAttributes(),Y=O.defaultAttributeValues;for(let de in oe){let se=oe[de];if(se.location>=0){let xe=J[de];if(xe===void 0&&(de==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),de==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),xe!==void 0){let me=xe.normalized,ye=xe.itemSize,Ce=e.get(xe);if(Ce===void 0)continue;let Be=Ce.buffer,q=Ce.type,K=Ce.bytesPerElement,ce=q===n.INT||q===n.UNSIGNED_INT||xe.gpuType===wl;if(xe.isInterleavedBufferAttribute){let he=xe.data,Xe=he.stride,He=xe.offset;if(he.isInstancedInterleavedBuffer){for(let Re=0;Re<se.locationSize;Re++)p(se.location+Re,he.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Re=0;Re<se.locationSize;Re++)x(se.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Re=0;Re<se.locationSize;Re++)T(se.location+Re,ye/se.locationSize,q,me,Xe*K,(He+ye/se.locationSize*Re)*K,ce)}else{if(xe.isInstancedBufferAttribute){for(let he=0;he<se.locationSize;he++)p(se.location+he,xe.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let he=0;he<se.locationSize;he++)x(se.location+he);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let he=0;he<se.locationSize;he++)T(se.location+he,ye/se.locationSize,q,me,ye*K,ye/se.locationSize*he*K,ce)}}else if(Y!==void 0){let me=Y[de];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(se.location,me);break;case 3:n.vertexAttrib3fv(se.location,me);break;case 4:n.vertexAttrib4fv(se.location,me);break;default:n.vertexAttrib1fv(se.location,me)}}}}M()}function B(){U();for(let y in i){let O=i[y];for(let V in O){let G=O[V];for(let J in G)u(G[J].object),delete G[J];delete O[V]}delete i[y]}}function L(y){if(i[y.id]===void 0)return;let O=i[y.id];for(let V in O){let G=O[V];for(let J in G)u(G[J].object),delete G[J];delete O[V]}delete i[y.id]}function F(y){for(let O in i){let V=i[O];if(V[y.id]===void 0)continue;let G=V[y.id];for(let J in G)u(G[J].object),delete G[J];delete V[y.id]}}function U(){E(),o=!0,r!==s&&(r=s,d(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function jx(n,e,t){let i;function s(d){i=d}function r(d,u){n.drawArrays(i,d,u),t.update(u,i,1)}function o(d,u,h){h!==0&&(n.drawArraysInstanced(i,d,u,h),t.update(u,i,h))}function a(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,h);let m=0;for(let l=0;l<h;l++)m+=u[l];t.update(m,i,1)}function c(d,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<d.length;l++)o(d[l],u[l],f[l]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,u,0,f,0,h);let l=0;for(let _=0;_<h;_++)l+=u[_]*f[_];t.update(l,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Kx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==Di&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let U=F===wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==as&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==yi&&!U)}function c(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=l>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:l,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:B,maxSamples:L}}function Qx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ai,a=new Tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let l=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,p=n.get(h);if(!s||l===null||l.length===0||r&&!x)r?u(null):d();else{let M=r?0:i,T=M*4,w=p.clippingState||null;c.value=w,w=u(l,f,T,m);for(let B=0;B!==T;++B)w[B]=t[B];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,l){let _=h!==null?h.length:0,x=null;if(_!==0){if(x=c.value,l!==!0||x===null){let p=m+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let T=0,w=m;T!==_;++T,w+=4)o.copy(h[T]).applyMatrix4(M,a),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function e0(n){let e=new WeakMap;function t(o,a){return a===yl?o.mapping=Ar:a===_l&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===yl||a===_l)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let d=new Gc(c.height);return d.fromEquirectangularTexture(n,o),e.set(o,d),o.addEventListener("dispose",s),t(d.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Eo=4,Nf=[.125,.215,.35,.446,.526,.582],Ur=20,Id=new Es,Ff=new _t,kd=null,Pd=0,Ld=0,Dd=!1,Dr=(1+Math.sqrt(5))/2,So=1/Dr,Of=[new Z(-Dr,So,0),new Z(Dr,So,0),new Z(-So,0,Dr),new Z(So,0,Dr),new Z(0,Dr,-So),new Z(0,Dr,So),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],js=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){kd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,Pd,Ld),this._renderer.xr.enabled=Dd,e.scissorTest=!1,ih(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wi,minFilter:Wi,generateMipmaps:!1,type:wo,format:Di,colorSpace:Ri,depthBuffer:!1},s=Bf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(r)),this._blurMaterial=n0(r,e,t)}return s}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Id)}_sceneToCubeUV(e,t,i,s){let a=new In(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ff),u.toneMapping=xi,u.autoClear=!1;let m=new ki({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),l=new Xt(new lo,m),_=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,_=!0):(m.color.copy(Ff),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(d[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,d[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,d[p]));let T=this._cubeSize;ih(s,M*T,p>2?T:0,T,T),u.setRenderTarget(s),_&&u.render(l,a),u.render(e,a)}l.geometry.dispose(),l.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ar||e.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ih(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Id)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Of[(s-r-1)%Of.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xt(this._lodPlanes[s],d),f=d.uniforms,m=this._sizeLods[i]-1,l=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ur-1),_=r/l,x=isFinite(r)?1+Math.floor(u*_):Ur;x>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ur}`);let p=[],M=0;for(let F=0;F<Ur;++F){let U=F/_,E=Math.exp(-U*U/2);p.push(E),F===0?M+=E:F<x&&(M+=2*E)}for(let F=0;F<p.length;F++)p[F]=p[F]/M;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=l,f.mipInt.value=T-i;let w=this._sizeLods[s],B=3*w*(s>T-Eo?s-T+Eo:0),L=4*(this._cubeSize-w);ih(t,B,L,3*w,2*w),c.setRenderTarget(t),c.render(h,Id)}};function t0(n){let e=[],t=[],i=[],s=n,r=n-Eo+1+Nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Eo?c=Nf[o-n+Eo-1]:o===0&&(c=0),i.push(c);let d=1/(a-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,l=6,_=3,x=2,p=1,M=new Float32Array(_*l*m),T=new Float32Array(x*l*m),w=new Float32Array(p*l*m);for(let L=0;L<m;L++){let F=L%3*2/3-1,U=L>2?0:-1,E=[F,U,0,F+2/3,U,0,F+2/3,U+1,0,F,U,0,F+2/3,U+1,0,F,U+1,0];M.set(E,_*l*L),T.set(f,x*l*L);let y=[L,L,L,L,L,L];w.set(y,p*l*L)}let B=new cn;B.setAttribute("position",new Qt(M,_)),B.setAttribute("uv",new Qt(T,x)),B.setAttribute("faceIndex",new Qt(w,p)),e.push(B),s>Eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Bf(n,e,t){let i=new Ii(n,e,t);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ih(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function n0(n,e,t){let i=new Float32Array(Ur),s=new Z(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function zf(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Hf(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Wd(){return`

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
	`}function i0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,d=c===yl||c===_l,u=c===Ar||c===Cr;if(d||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new js(n)),h=d?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return d&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new js(n)),h=d?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,d=6;for(let u=0;u<d;u++)a[u]!==void 0&&c++;return c===d}function r(a){let c=a.target;c.removeEventListener("dispose",r);let d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function s0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function r0(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let l in f.attributes)e.remove(f.attributes[l]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function d(h){let f=[],m=h.index,l=h.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let T=0,w=M.length;T<w;T+=3){let B=M[T+0],L=M[T+1],F=M[T+2];f.push(B,L,L,F,F,B)}}else if(l!==void 0){let M=l.array;_=l.version;for(let T=0,w=M.length/3-1;T<w;T+=3){let B=T+0,L=T+1,F=T+2;f.push(B,L,L,F,F,B)}}else return;let x=new(Sd(f)?la:ca)(f,1);x.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,x)}function u(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&d(h)}else d(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function o0(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function d(f,m,l){l!==0&&(n.drawElementsInstanced(i,m,r,f*o,l),t.update(m,i,l))}function u(f,m,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,l);let x=0;for(let p=0;p<l;p++)x+=m[p];t.update(x,i,1)}function h(f,m,l,_){if(l===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)d(f[p]/o,m[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,_,0,l);let p=0;for(let M=0;M<l;M++)p+=m[M]*_[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function a0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function c0(n,e,t){let i=new WeakMap,s=new Zt;function r(o,a,c){let d=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let E=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,l=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;m===!0&&(T=1),l===!0&&(T=2),_===!0&&(T=3);let w=a.attributes.position.count*T,B=1;w>e.maxTextureSize&&(B=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let L=new Float32Array(w*B*4*h),F=new aa(L,w,B,h);F.type=yi,F.needsUpdate=!0;let U=T*4;for(let y=0;y<h;y++){let O=x[y],V=p[y],G=M[y],J=w*B*4*y;for(let oe=0;oe<O.count;oe++){let Y=oe*U;m===!0&&(s.fromBufferAttribute(O,oe),L[J+Y+0]=s.x,L[J+Y+1]=s.y,L[J+Y+2]=s.z,L[J+Y+3]=0),l===!0&&(s.fromBufferAttribute(V,oe),L[J+Y+4]=s.x,L[J+Y+5]=s.y,L[J+Y+6]=s.z,L[J+Y+7]=0),_===!0&&(s.fromBufferAttribute(G,oe),L[J+Y+8]=s.x,L[J+Y+9]=s.y,L[J+Y+10]=s.z,L[J+Y+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:F,size:new dt(w,B)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<d.length;_++)m+=d[_];let l=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",l),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function l0(n,e,t,i){let s=new WeakMap;function r(c){let d=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==d&&(e.update(h),s.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return h}function o(){s=new WeakMap}function a(c){let d=c.target;d.removeEventListener("dispose",a),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}var op=new li,Vf=new ga(1,1),ap=new aa,cp=new Hc,lp=new da,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),$f=new Float32Array(4);function Co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rh(n,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function h0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function f0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function p0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;$f.set(i),n.uniformMatrix2fv(this.addr,!1,$f),En(t,i)}}function m0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),En(t,i)}}function g0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),En(t,i)}}function v0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function x0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function b0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function M0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function S0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function E0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vf.compareFunction=_d,r=Vf):r=op,t.setTexture2D(e||r,s)}function T0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cp,s)}function A0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||lp,s)}function C0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ap,s)}function R0(n){switch(n){case 5126:return h0;case 35664:return d0;case 35665:return u0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return v0;case 35667:case 35671:return x0;case 35668:case 35672:return y0;case 35669:case 35673:return _0;case 5125:return b0;case 36294:return w0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}function I0(n,e){n.uniform1fv(this.addr,e)}function k0(n,e){let t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function P0(n,e){let t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function L0(n,e){let t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function D0(n,e){let t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function U0(n,e){let t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function N0(n,e){let t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function F0(n,e){n.uniform1iv(this.addr,e)}function O0(n,e){n.uniform2iv(this.addr,e)}function B0(n,e){n.uniform3iv(this.addr,e)}function z0(n,e){n.uniform4iv(this.addr,e)}function H0(n,e){n.uniform1uiv(this.addr,e)}function V0(n,e){n.uniform2uiv(this.addr,e)}function G0(n,e){n.uniform3uiv(this.addr,e)}function W0(n,e){n.uniform4uiv(this.addr,e)}function X0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||op,r[o])}function q0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cp,r[o])}function $0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lp,r[o])}function Y0(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ap,r[o])}function Z0(n){switch(n){case 5126:return I0;case 35664:return k0;case 35665:return P0;case 35666:return L0;case 35674:return D0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return H0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return Y0}}var Nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R0(t.type)}},Fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z0(t.type)}},Od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function Yf(n,e){n.seq.push(e),n.map[e.id]=e}function J0(n,e,t){let i=n.name,s=i.length;for(Ud.lastIndex=0;;){let r=Ud.exec(i),o=Ud.lastIndex,a=r[1],c=r[2]==="]",d=r[3];if(c&&(a=a|0),d===void 0||d==="["&&o+2===s){Yf(t,d===void 0?new Nd(a,n,e):new Fd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Od(a),Yf(t,h)),t=h}}}var To=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);J0(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Zf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var j0=37297,K0=0;function Q0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Jf=new Tt;function ey(n){Ut._getMatrix(Jf,Ut.workingColorSpace,n);let e=`mat3( ${Jf.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Q0(n.getShaderSource(e),o)}else return s}function ty(n,e){let t=ey(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ny(n,e){let t;switch(e){case ff:t="Linear";break;case pf:t="Reinhard";break;case mf:t="Cineon";break;case _o:t="ACESFilmic";break;case vf:t="AgX";break;case xf:t="Neutral";break;case gf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new Z;function iy(){Ut.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function ry(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Oa(n){return n!==""}function Kf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(n){return n.replace(ay,ly)}var cy=new Map;function ly(n,e){let t=Pt[e];if(t===void 0){let i=cy.get(e);if(i!==void 0)t=Pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bd(t)}var hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(hy,dy)}function dy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function uy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===od?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===yo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(e="SHADOWMAP_TYPE_VSM"),e}function fy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ar:case Cr:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function py(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Cr:e="ENVMAP_MODE_REFRACTION";break}return e}function my(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ld:e="ENVMAP_BLENDING_MULTIPLY";break;case df:e="ENVMAP_BLENDING_MIX";break;case uf:e="ENVMAP_BLENDING_ADD";break}return e}function gy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function vy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=uy(t),d=fy(t),u=py(t),h=my(t),f=gy(t),m=sy(t),l=ry(r),_=s.createProgram(),x,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Oa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l].filter(Oa).join(`
`),p.length>0&&(p+=`
`)):(x=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),p=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,l,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==xi?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,ty("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),o=Bd(o),o=Kf(o,t),o=Qf(o,t),a=Bd(a),a=Kf(a,t),a=Qf(a,t),o=ep(o),a=ep(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+x+o,w=M+p+a,B=Zf(s,s.VERTEX_SHADER,T),L=Zf(s,s.FRAGMENT_SHADER,w);s.attachShader(_,B),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function F(O){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(B).trim(),J=s.getShaderInfoLog(L).trim(),oe=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(oe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,B,L);else{let de=jf(s,B,"vertex"),se=jf(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+V+`
`+de+`
`+se)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||J==="")&&(Y=!1);Y&&(O.diagnostics={runnable:oe,programLog:V,vertexShader:{log:G,prefix:x},fragmentShader:{log:J,prefix:p}})}s.deleteShader(B),s.deleteShader(L),U=new To(s,_),E=oy(s,_)}let U;this.getUniforms=function(){return U===void 0&&F(this),U};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,j0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=B,this.fragmentShader=L,this}var xy=0,zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hd(e),t.set(e,i)),i}},Hd=class{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}};function yy(n,e,t,i,s,r,o){let a=new co,c=new zd,d=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return d.add(E),E===0?"uv":`uv${E}`}function x(E,y,O,V,G){let J=V.fog,oe=G.geometry,Y=E.isMeshStandardMaterial?V.environment:null,de=(E.isMeshStandardMaterial?t:e).get(E.envMap||Y),se=de&&de.mapping===Ca?de.image.height:null,xe=l[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let me=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ye=me!==void 0?me.length:0,Ce=0;oe.morphAttributes.position!==void 0&&(Ce=1),oe.morphAttributes.normal!==void 0&&(Ce=2),oe.morphAttributes.color!==void 0&&(Ce=3);let Be,q,K,ce;if(xe){let Mt=ii[xe];Be=Mt.vertexShader,q=Mt.fragmentShader}else Be=E.vertexShader,q=E.fragmentShader,c.update(E),K=c.getVertexShaderID(E),ce=c.getFragmentShaderID(E);let he=n.getRenderTarget(),Xe=n.state.buffers.depth.getReversed(),He=G.isInstancedMesh===!0,Re=G.isBatchedMesh===!0,Ve=!!E.map,Je=!!E.matcap,bt=!!de,W=!!E.aoMap,Ht=!!E.lightMap,mt=!!E.bumpMap,N=!!E.normalMap,ee=!!E.displacementMap,De=!!E.emissiveMap,Ie=!!E.metalnessMap,C=!!E.roughnessMap,S=E.anisotropy>0,z=E.clearcoat>0,ve=E.dispersion>0,re=E.iridescence>0,ge=E.sheen>0,et=E.transmission>0,Oe=S&&!!E.anisotropyMap,Ne=z&&!!E.clearcoatMap,yt=z&&!!E.clearcoatNormalMap,Fe=z&&!!E.clearcoatRoughnessMap,Ke=re&&!!E.iridescenceMap,at=re&&!!E.iridescenceThicknessMap,le=ge&&!!E.sheenColorMap,be=ge&&!!E.sheenRoughnessMap,ke=!!E.specularMap,Ge=!!E.specularColorMap,$e=!!E.specularIntensityMap,X=et&&!!E.transmissionMap,Te=et&&!!E.thicknessMap,Q=!!E.gradientMap,Me=!!E.alphaMap,Pe=E.alphaTest>0,qe=!!E.alphaHash,ut=!!E.extensions,Nt=xi;E.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let Vt={shaderID:xe,shaderType:E.type,shaderName:E.name,vertexShader:Be,fragmentShader:q,defines:E.defines,customVertexShaderID:K,customFragmentShaderID:ce,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Re,batchingColor:Re&&G._colorsTexture!==null,instancing:He,instancingColor:He&&G.instanceColor!==null,instancingMorph:He&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ri,alphaToCoverage:!!E.alphaToCoverage,map:Ve,matcap:Je,envMap:bt,envMapMode:bt&&de.mapping,envMapCubeUVHeight:se,aoMap:W,lightMap:Ht,bumpMap:mt,normalMap:N,displacementMap:f&&ee,emissiveMap:De,normalMapObjectSpace:N&&E.normalMapType===wf,normalMapTangentSpace:N&&E.normalMapType===th,metalnessMap:Ie,roughnessMap:C,anisotropy:S,anisotropyMap:Oe,clearcoat:z,clearcoatMap:Ne,clearcoatNormalMap:yt,clearcoatRoughnessMap:Fe,dispersion:ve,iridescence:re,iridescenceMap:Ke,iridescenceThicknessMap:at,sheen:ge,sheenColorMap:le,sheenRoughnessMap:be,specularMap:ke,specularColorMap:Ge,specularIntensityMap:$e,transmission:et,transmissionMap:X,thicknessMap:Te,gradientMap:Q,opaque:E.transparent===!1&&E.blending===Ms&&E.alphaToCoverage===!1,alphaMap:Me,alphaTest:Pe,alphaHash:qe,combine:E.combine,mapUv:Ve&&_(E.map.channel),aoMapUv:W&&_(E.aoMap.channel),lightMapUv:Ht&&_(E.lightMap.channel),bumpMapUv:mt&&_(E.bumpMap.channel),normalMapUv:N&&_(E.normalMap.channel),displacementMapUv:ee&&_(E.displacementMap.channel),emissiveMapUv:De&&_(E.emissiveMap.channel),metalnessMapUv:Ie&&_(E.metalnessMap.channel),roughnessMapUv:C&&_(E.roughnessMap.channel),anisotropyMapUv:Oe&&_(E.anisotropyMap.channel),clearcoatMapUv:Ne&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:le&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(E.sheenRoughnessMap.channel),specularMapUv:ke&&_(E.specularMap.channel),specularColorMapUv:Ge&&_(E.specularColorMap.channel),specularIntensityMapUv:$e&&_(E.specularIntensityMap.channel),transmissionMapUv:X&&_(E.transmissionMap.channel),thicknessMapUv:Te&&_(E.thicknessMap.channel),alphaMapUv:Me&&_(E.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(N||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!oe.attributes.uv&&(Ve||Me),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Xe,skinning:G.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ce,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ve&&E.map.isVideoTexture===!0&&Ut.getTransfer(E.map.colorSpace)===Yt,decodeVideoTextureEmissive:De&&E.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(E.emissiveMap.colorSpace)===Yt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pn,flipSided:E.side===vn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ut&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&E.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Vt.vertexUv1s=d.has(1),Vt.vertexUv2s=d.has(2),Vt.vertexUv3s=d.has(3),d.clear(),Vt}function p(E){let y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(let O in E.defines)y.push(O),y.push(E.defines[O]);return E.isRawShaderMaterial===!1&&(M(y,E),T(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function M(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function T(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function w(E){let y=l[E.type],O;if(y){let V=ii[y];O=Fa.clone(V.uniforms)}else O=E.uniforms;return O}function B(E,y){let O;for(let V=0,G=u.length;V<G;V++){let J=u[V];if(J.cacheKey===y){O=J,++O.usedTimes;break}}return O===void 0&&(O=new vy(n,y,E,r),u.push(O)),O}function L(E){if(--E.usedTimes===0){let y=u.indexOf(E);u[y]=u[u.length-1],u.pop(),E.destroy()}}function F(E){c.remove(E)}function U(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:w,acquireProgram:B,releaseProgram:L,releaseShaderCache:F,programs:u,dispose:U}}function _y(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function by(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,m,l,_,x){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:l,renderOrder:h.renderOrder,z:_,group:x},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=l,p.renderOrder=h.renderOrder,p.z=_,p.group=x),e++,p}function a(h,f,m,l,_,x){let p=o(h,f,m,l,_,x);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(h,f,m,l,_,x){let p=o(h,f,m,l,_,x);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function d(h,f){t.length>1&&t.sort(h||by),i.length>1&&i.sort(f||np),s.length>1&&s.sort(f||np)}function u(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:d}}function wy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ip,n.set(i,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function My(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new _t};break;case"SpotLight":t={position:new Z,direction:new Z,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function Sy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ey=0;function Ty(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ay(n){let e=new My,t=Sy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new Z);let s=new Z,r=new wt,o=new wt;function a(d){let u=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,l=0,_=0,x=0,p=0,M=0,T=0,w=0,B=0,L=0,F=0;d.sort(Ty);for(let E=0,y=d.length;E<y;E++){let O=d[E],V=O.color,G=O.intensity,J=O.distance,oe=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=V.r*G,h+=V.g*G,f+=V.b*G;else if(O.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(O.sh.coefficients[Y],G);F++}else if(O.isDirectionalLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let de=O.shadow,se=t.get(O);se.shadowIntensity=de.intensity,se.shadowBias=de.bias,se.shadowNormalBias=de.normalBias,se.shadowRadius=de.radius,se.shadowMapSize=de.mapSize,i.directionalShadow[m]=se,i.directionalShadowMap[m]=oe,i.directionalShadowMatrix[m]=O.shadow.matrix,M++}i.directional[m]=Y,m++}else if(O.isSpotLight){let Y=e.get(O);Y.position.setFromMatrixPosition(O.matrixWorld),Y.color.copy(V).multiplyScalar(G),Y.distance=J,Y.coneCos=Math.cos(O.angle),Y.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Y.decay=O.decay,i.spot[_]=Y;let de=O.shadow;if(O.map&&(i.spotLightMap[B]=O.map,B++,de.updateMatrices(O),O.castShadow&&L++),i.spotLightMatrix[_]=de.matrix,O.castShadow){let se=t.get(O);se.shadowIntensity=de.intensity,se.shadowBias=de.bias,se.shadowNormalBias=de.normalBias,se.shadowRadius=de.radius,se.shadowMapSize=de.mapSize,i.spotShadow[_]=se,i.spotShadowMap[_]=oe,w++}_++}else if(O.isRectAreaLight){let Y=e.get(O);Y.color.copy(V).multiplyScalar(G),Y.halfWidth.set(O.width*.5,0,0),Y.halfHeight.set(0,O.height*.5,0),i.rectArea[x]=Y,x++}else if(O.isPointLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),Y.distance=O.distance,Y.decay=O.decay,O.castShadow){let de=O.shadow,se=t.get(O);se.shadowIntensity=de.intensity,se.shadowBias=de.bias,se.shadowNormalBias=de.normalBias,se.shadowRadius=de.radius,se.shadowMapSize=de.mapSize,se.shadowCameraNear=de.camera.near,se.shadowCameraFar=de.camera.far,i.pointShadow[l]=se,i.pointShadowMap[l]=oe,i.pointShadowMatrix[l]=O.shadow.matrix,T++}i.point[l]=Y,l++}else if(O.isHemisphereLight){let Y=e.get(O);Y.skyColor.copy(O.color).multiplyScalar(G),Y.groundColor.copy(O.groundColor).multiplyScalar(G),i.hemi[p]=Y,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ze.LTC_FLOAT_1,i.rectAreaLTC2=Ze.LTC_FLOAT_2):(i.rectAreaLTC1=Ze.LTC_HALF_1,i.rectAreaLTC2=Ze.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==m||U.pointLength!==l||U.spotLength!==_||U.rectAreaLength!==x||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==T||U.numSpotShadows!==w||U.numSpotMaps!==B||U.numLightProbes!==F)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=x,i.point.length=l,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=w+B-L,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=F,U.directionalLength=m,U.pointLength=l,U.spotLength=_,U.rectAreaLength=x,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=T,U.numSpotShadows=w,U.numSpotMaps=B,U.numLightProbes=F,i.version=Ey++)}function c(d,u){let h=0,f=0,m=0,l=0,_=0,x=u.matrixWorldInverse;for(let p=0,M=d.length;p<M;p++){let T=d[p];if(T.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),h++}else if(T.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(T.isRectAreaLight){let w=i.rectArea[l];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),l++}else if(T.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:i}}function sp(n){let e=new Ay(n),t=[],i=[];function s(u){d.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sp(n),e.set(s,[a])):r>=o.length?(a=new sp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`;function ky(n,e,t){let i=new uo,s=new dt,r=new dt,o=new Zt,a=new xo({depthPacking:bf}),c=new el,d={},u=t.maxTextureSize,h={[vi]:vn,[vn]:vi,[Pn]:Pn},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Ry,fragmentShader:Iy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let l=new cn;l.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xt(l,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let p=this.type;this.render=function(L,F,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;let E=n.getRenderTarget(),y=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ts),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let G=p!==os&&this.type===os,J=p===os&&this.type!==os;for(let oe=0,Y=L.length;oe<Y;oe++){let de=L[oe],se=de.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let xe=se.getFrameExtents();if(s.multiply(xe),r.copy(se.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xe.x),s.x=r.x*xe.x,se.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xe.y),s.y=r.y*xe.y,se.mapSize.y=r.y)),se.map===null||G===!0||J===!0){let ye=this.type!==os?{minFilter:ci,magFilter:ci}:{};se.map!==null&&se.map.dispose(),se.map=new Ii(s.x,s.y,ye),se.map.texture.name=de.name+".shadowMap",se.camera.updateProjectionMatrix()}n.setRenderTarget(se.map),n.clear();let me=se.getViewportCount();for(let ye=0;ye<me;ye++){let Ce=se.getViewport(ye);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),V.viewport(o),se.updateMatrices(de,ye),i=se.getFrustum(),w(F,U,se.camera,de,this.type)}se.isPointLightShadow!==!0&&this.type===os&&M(se,U),se.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(E,y,O)};function M(L,F){let U=e.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(F,null,U,f,_,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(F,null,U,m,_,null)}function T(L,F,U,E){let y=null,O=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(O!==void 0)y=O;else if(y=U.isPointLight===!0?c:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let V=y.uuid,G=F.uuid,J=d[V];J===void 0&&(J={},d[V]=J);let oe=J[G];oe===void 0&&(oe=y.clone(),J[G]=oe,F.addEventListener("dispose",B)),y=oe}if(y.visible=F.visible,y.wireframe=F.wireframe,E===os?y.side=F.shadowSide!==null?F.shadowSide:F.side:y.side=F.shadowSide!==null?F.shadowSide:h[F.side],y.alphaMap=F.alphaMap,y.alphaTest=F.alphaTest,y.map=F.map,y.clipShadows=F.clipShadows,y.clippingPlanes=F.clippingPlanes,y.clipIntersection=F.clipIntersection,y.displacementMap=F.displacementMap,y.displacementScale=F.displacementScale,y.displacementBias=F.displacementBias,y.wireframeLinewidth=F.wireframeLinewidth,y.linewidth=F.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=n.properties.get(y);V.light=U}return y}function w(L,F,U,E,y){if(L.visible===!1)return;if(L.layers.test(F.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&y===os)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);let G=e.update(L),J=L.material;if(Array.isArray(J)){let oe=G.groups;for(let Y=0,de=oe.length;Y<de;Y++){let se=oe[Y],xe=J[se.materialIndex];if(xe&&xe.visible){let me=T(L,xe,E,y);L.onBeforeShadow(n,L,F,U,G,me,se),n.renderBufferDirect(U,null,G,me,L,se),L.onAfterShadow(n,L,F,U,G,me,se)}}}else if(J.visible){let oe=T(L,J,E,y);L.onBeforeShadow(n,L,F,U,G,oe,null),n.renderBufferDirect(U,null,G,oe,L,null),L.onAfterShadow(n,L,F,U,G,oe,null)}}let V=L.children;for(let G=0,J=V.length;G<J;G++)w(V[G],F,U,E,y)}function B(L){L.target.removeEventListener("dispose",B);for(let U in d){let E=d[U],y=L.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}var Py={[ul]:fl,[pl]:vl,[ml]:xl,[vr]:gl,[fl]:ul,[vl]:pl,[xl]:ml,[gl]:vr};function Ly(n,e){function t(){let X=!1,Te=new Zt,Q=null,Me=new Zt(0,0,0,0);return{setMask:function(Pe){Q!==Pe&&!X&&(n.colorMask(Pe,Pe,Pe,Pe),Q=Pe)},setLocked:function(Pe){X=Pe},setClear:function(Pe,qe,ut,Nt,Vt){Vt===!0&&(Pe*=Nt,qe*=Nt,ut*=Nt),Te.set(Pe,qe,ut,Nt),Me.equals(Te)===!1&&(n.clearColor(Pe,qe,ut,Nt),Me.copy(Te))},reset:function(){X=!1,Q=null,Me.set(-1,0,0,0)}}}function i(){let X=!1,Te=!1,Q=null,Me=null,Pe=null;return{setReversed:function(qe){if(Te!==qe){let ut=e.get("EXT_clip_control");Te?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);let Nt=Pe;Pe=null,this.setClear(Nt)}Te=qe},getReversed:function(){return Te},setTest:function(qe){qe?he(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(qe){Q!==qe&&!X&&(n.depthMask(qe),Q=qe)},setFunc:function(qe){if(Te&&(qe=Py[qe]),Me!==qe){switch(qe){case ul:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=qe}},setLocked:function(qe){X=qe},setClear:function(qe){Pe!==qe&&(Te&&(qe=1-qe),n.clearDepth(qe),Pe=qe)},reset:function(){X=!1,Q=null,Me=null,Pe=null,Te=!1}}}function s(){let X=!1,Te=null,Q=null,Me=null,Pe=null,qe=null,ut=null,Nt=null,Vt=null;return{setTest:function(Mt){X||(Mt?he(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Mt){Te!==Mt&&!X&&(n.stencilMask(Mt),Te=Mt)},setFunc:function(Mt,sn,qt){(Q!==Mt||Me!==sn||Pe!==qt)&&(n.stencilFunc(Mt,sn,qt),Q=Mt,Me=sn,Pe=qt)},setOp:function(Mt,sn,qt){(qe!==Mt||ut!==sn||Nt!==qt)&&(n.stencilOp(Mt,sn,qt),qe=Mt,ut=sn,Nt=qt)},setLocked:function(Mt){X=Mt},setClear:function(Mt){Vt!==Mt&&(n.clearStencil(Mt),Vt=Mt)},reset:function(){X=!1,Te=null,Q=null,Me=null,Pe=null,qe=null,ut=null,Nt=null,Vt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,d=new WeakMap,u={},h={},f=new WeakMap,m=[],l=null,_=!1,x=null,p=null,M=null,T=null,w=null,B=null,L=null,F=new _t(0,0,0),U=0,E=!1,y=null,O=null,V=null,G=null,J=null,oe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,de=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(se)[1]),Y=de>=1):se.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Y=de>=2);let xe=null,me={},ye=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),Be=new Zt().fromArray(ye),q=new Zt().fromArray(Ce);function K(X,Te,Q,Me){let Pe=new Uint8Array(4),qe=n.createTexture();n.bindTexture(X,qe),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ut=0;ut<Q;ut++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(Te+ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return qe}let ce={};ce[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(vr),mt(!1),N(rd),he(n.CULL_FACE),W(Ts);function he(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function Xe(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function He(X,Te){return h[X]!==Te?(n.bindFramebuffer(X,Te),h[X]=Te,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Te),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function Re(X,Te){let Q=m,Me=!1;if(X){Q=f.get(Te),Q===void 0&&(Q=[],f.set(Te,Q));let Pe=X.textures;if(Q.length!==Pe.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let qe=0,ut=Pe.length;qe<ut;qe++)Q[qe]=n.COLOR_ATTACHMENT0+qe;Q.length=Pe.length,Me=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,Me=!0);Me&&n.drawBuffers(Q)}function Ve(X){return l!==X?(n.useProgram(X),l=X,!0):!1}let Je={[Hs]:n.FUNC_ADD,[$u]:n.FUNC_SUBTRACT,[Yu]:n.FUNC_REVERSE_SUBTRACT};Je[Zu]=n.MIN,Je[Ju]=n.MAX;let bt={[ju]:n.ZERO,[Ku]:n.ONE,[Qu]:n.SRC_COLOR,[Lc]:n.SRC_ALPHA,[of]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[Dc]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function W(X,Te,Q,Me,Pe,qe,ut,Nt,Vt,Mt){if(X===Ts){_===!0&&(Xe(n.BLEND),_=!1);return}if(_===!1&&(he(n.BLEND),_=!0),X!==qu){if(X!==x||Mt!==E){if((p!==Hs||w!==Hs)&&(n.blendEquation(n.FUNC_ADD),p=Hs,w=Hs),Mt)switch(X){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Aa:n.blendFunc(n.ONE,n.ONE);break;case ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Aa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,T=null,B=null,L=null,F.set(0,0,0),U=0,x=X,E=Mt}return}Pe=Pe||Te,qe=qe||Q,ut=ut||Me,(Te!==p||Pe!==w)&&(n.blendEquationSeparate(Je[Te],Je[Pe]),p=Te,w=Pe),(Q!==M||Me!==T||qe!==B||ut!==L)&&(n.blendFuncSeparate(bt[Q],bt[Me],bt[qe],bt[ut]),M=Q,T=Me,B=qe,L=ut),(Nt.equals(F)===!1||Vt!==U)&&(n.blendColor(Nt.r,Nt.g,Nt.b,Vt),F.copy(Nt),U=Vt),x=X,E=!1}function Ht(X,Te){X.side===Pn?Xe(n.CULL_FACE):he(n.CULL_FACE);let Q=X.side===vn;Te&&(Q=!Q),mt(Q),X.blending===Ms&&X.transparent===!1?W(Ts):W(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Me=X.stencilWrite;a.setTest(Me),Me&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),De(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(X){y!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),y=X)}function N(X){X!==Wu?(he(n.CULL_FACE),X!==O&&(X===rd?n.cullFace(n.BACK):X===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),O=X}function ee(X){X!==V&&(Y&&n.lineWidth(X),V=X)}function De(X,Te,Q){X?(he(n.POLYGON_OFFSET_FILL),(G!==Te||J!==Q)&&(n.polygonOffset(Te,Q),G=Te,J=Q)):Xe(n.POLYGON_OFFSET_FILL)}function Ie(X){X?he(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function C(X){X===void 0&&(X=n.TEXTURE0+oe-1),xe!==X&&(n.activeTexture(X),xe=X)}function S(X,Te,Q){Q===void 0&&(xe===null?Q=n.TEXTURE0+oe-1:Q=xe);let Me=me[Q];Me===void 0&&(Me={type:void 0,texture:void 0},me[Q]=Me),(Me.type!==X||Me.texture!==Te)&&(xe!==Q&&(n.activeTexture(Q),xe=Q),n.bindTexture(X,Te||ce[X]),Me.type=X,Me.texture=Te)}function z(){let X=me[xe];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ve(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ke(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function le(X){Be.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Be.copy(X))}function be(X){q.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),q.copy(X))}function ke(X,Te){let Q=d.get(Te);Q===void 0&&(Q=new WeakMap,d.set(Te,Q));let Me=Q.get(X);Me===void 0&&(Me=n.getUniformBlockIndex(Te,X.name),Q.set(X,Me))}function Ge(X,Te){let Me=d.get(Te).get(X);c.get(Te)!==Me&&(n.uniformBlockBinding(Te,Me,X.__bindingPointIndex),c.set(Te,Me))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},xe=null,me={},h={},f=new WeakMap,m=[],l=null,_=!1,x=null,p=null,M=null,T=null,w=null,B=null,L=null,F=new _t(0,0,0),U=0,E=!1,y=null,O=null,V=null,G=null,J=null,Be.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Xe,bindFramebuffer:He,drawBuffers:Re,useProgram:Ve,setBlending:W,setMaterial:Ht,setFlipSided:mt,setCullFace:N,setLineWidth:ee,setPolygonOffset:De,setScissorTest:Ie,activeTexture:C,bindTexture:S,unbindTexture:z,compressedTexImage2D:ve,compressedTexImage3D:re,texImage2D:Ke,texImage3D:at,updateUBOMapping:ke,uniformBlockBinding:Ge,texStorage2D:yt,texStorage3D:Fe,texSubImage2D:ge,texSubImage3D:et,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ne,scissor:le,viewport:be,reset:$e}}function Dy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new dt,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(C,S){return m?new OffscreenCanvas(C,S):ra("canvas")}function _(C,S,z){let ve=1,re=Ie(C);if((re.width>z||re.height>z)&&(ve=z/Math.max(re.width,re.height)),ve<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(ve*re.width),et=Math.floor(ve*re.height);h===void 0&&(h=l(ge,et));let Oe=S?l(ge,et):h;return Oe.width=ge,Oe.height=et,Oe.getContext("2d").drawImage(C,0,0,ge,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+et+")."),Oe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function x(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,S,z,ve,re=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge=S;if(S===n.RED&&(z===n.FLOAT&&(ge=n.R32F),z===n.HALF_FLOAT&&(ge=n.R16F),z===n.UNSIGNED_BYTE&&(ge=n.R8)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ge=n.R8UI),z===n.UNSIGNED_SHORT&&(ge=n.R16UI),z===n.UNSIGNED_INT&&(ge=n.R32UI),z===n.BYTE&&(ge=n.R8I),z===n.SHORT&&(ge=n.R16I),z===n.INT&&(ge=n.R32I)),S===n.RG&&(z===n.FLOAT&&(ge=n.RG32F),z===n.HALF_FLOAT&&(ge=n.RG16F),z===n.UNSIGNED_BYTE&&(ge=n.RG8)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ge=n.RG8UI),z===n.UNSIGNED_SHORT&&(ge=n.RG16UI),z===n.UNSIGNED_INT&&(ge=n.RG32UI),z===n.BYTE&&(ge=n.RG8I),z===n.SHORT&&(ge=n.RG16I),z===n.INT&&(ge=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),z===n.UNSIGNED_INT&&(ge=n.RGB32UI),z===n.BYTE&&(ge=n.RGB8I),z===n.SHORT&&(ge=n.RGB16I),z===n.INT&&(ge=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),z===n.UNSIGNED_INT&&(ge=n.RGBA32UI),z===n.BYTE&&(ge=n.RGBA8I),z===n.SHORT&&(ge=n.RGBA16I),z===n.INT&&(ge=n.RGBA32I)),S===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),S===n.RGBA){let et=re?ia:Ut.getTransfer(ve);z===n.FLOAT&&(ge=n.RGBA32F),z===n.HALF_FLOAT&&(ge=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ge=et===Yt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function w(C,S){let z;return C?S===null||S===Zs||S===Rr?z=n.DEPTH24_STENCIL8:S===yi?z=n.DEPTH32F_STENCIL8:S===bo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zs||S===Rr?z=n.DEPTH_COMPONENT24:S===yi?z=n.DEPTH_COMPONENT32F:S===bo&&(z=n.DEPTH_COMPONENT16),z}function B(C,S){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==ci&&C.minFilter!==Wi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){let S=C.target;S.removeEventListener("dispose",L),U(S),S.isVideoTexture&&u.delete(S)}function F(C){let S=C.target;S.removeEventListener("dispose",F),y(S)}function U(C){let S=i.get(C);if(S.__webglInit===void 0)return;let z=C.source,ve=f.get(z);if(ve){let re=ve[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&E(C),Object.keys(ve).length===0&&f.delete(z)}i.remove(C)}function E(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let z=C.source,ve=f.get(z);delete ve[S.__cacheKey],o.memory.textures--}function y(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(S.__webglFramebuffer[ve]))for(let re=0;re<S.__webglFramebuffer[ve].length;re++)n.deleteFramebuffer(S.__webglFramebuffer[ve][re]);else n.deleteFramebuffer(S.__webglFramebuffer[ve]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ve])}else{if(Array.isArray(S.__webglFramebuffer))for(let ve=0;ve<S.__webglFramebuffer.length;ve++)n.deleteFramebuffer(S.__webglFramebuffer[ve]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ve=0;ve<S.__webglColorRenderbuffer.length;ve++)S.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ve]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=C.textures;for(let ve=0,re=z.length;ve<re;ve++){let ge=i.get(z[ve]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(z[ve])}i.remove(C)}let O=0;function V(){O=0}function G(){let C=O;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function J(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function oe(C,S){let z=i.get(C);if(C.isVideoTexture&&ee(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let ve=C.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,C,S);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function Y(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){q(z,C,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function de(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){q(z,C,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function se(C,S){let z=i.get(C);if(C.version>0&&z.__version!==C.version){K(z,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let xe={[Uc]:n.REPEAT,[zs]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},me={[ci]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[Ra]:n.NEAREST_MIPMAP_LINEAR,[Wi]:n.LINEAR,[bl]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},ye={[Mf]:n.NEVER,[Rf]:n.ALWAYS,[Sf]:n.LESS,[_d]:n.LEQUAL,[Ef]:n.EQUAL,[Cf]:n.GEQUAL,[Tf]:n.GREATER,[Af]:n.NOTEQUAL};function Ce(C,S){if(S.type===yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Wi||S.magFilter===bl||S.magFilter===Ra||S.magFilter===Ys||S.minFilter===Wi||S.minFilter===bl||S.minFilter===Ra||S.minFilter===Ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,xe[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,xe[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,xe[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,me[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,me[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ci||S.minFilter!==Ra&&S.minFilter!==Ys||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Be(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L));let ve=S.source,re=f.get(ve);re===void 0&&(re={},f.set(ve,re));let ge=J(S);if(ge!==C.__cacheKey){re[ge]===void 0&&(re[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),re[ge].usedTimes++;let et=re[C.__cacheKey];et!==void 0&&(re[C.__cacheKey].usedTimes--,et.usedTimes===0&&E(S)),C.__cacheKey=ge,C.__webglTexture=re[ge].texture}return z}function q(C,S,z){let ve=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ve=n.TEXTURE_3D);let re=Be(C,S),ge=S.source;t.bindTexture(ve,C.__webglTexture,n.TEXTURE0+z);let et=i.get(ge);if(ge.version!==et.__version||re===!0){t.activeTexture(n.TEXTURE0+z);let Oe=Ut.getPrimaries(Ut.workingColorSpace),Ne=S.colorSpace===As?null:Ut.getPrimaries(S.colorSpace),yt=S.colorSpace===As||Oe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Fe=_(S.image,!1,s.maxTextureSize);Fe=De(S,Fe);let Ke=r.convert(S.format,S.colorSpace),at=r.convert(S.type),le=T(S.internalFormat,Ke,at,S.colorSpace,S.isVideoTexture);Ce(ve,S);let be,ke=S.mipmaps,Ge=S.isVideoTexture!==!0,$e=et.__version===void 0||re===!0,X=ge.dataReady,Te=B(S,Fe);if(S.isDepthTexture)le=w(S.format===xr,S.type),$e&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,le,Fe.width,Fe.height):t.texImage2D(n.TEXTURE_2D,0,le,Fe.width,Fe.height,0,Ke,at,null));else if(S.isDataTexture)if(ke.length>0){Ge&&$e&&t.texStorage2D(n.TEXTURE_2D,Te,le,ke[0].width,ke[0].height);for(let Q=0,Me=ke.length;Q<Me;Q++)be=ke[Q],Ge?X&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,be.width,be.height,Ke,at,be.data):t.texImage2D(n.TEXTURE_2D,Q,le,be.width,be.height,0,Ke,at,be.data);S.generateMipmaps=!1}else Ge?($e&&t.texStorage2D(n.TEXTURE_2D,Te,le,Fe.width,Fe.height),X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe.width,Fe.height,Ke,at,Fe.data)):t.texImage2D(n.TEXTURE_2D,0,le,Fe.width,Fe.height,0,Ke,at,Fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&$e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,le,ke[0].width,ke[0].height,Fe.depth);for(let Q=0,Me=ke.length;Q<Me;Q++)if(be=ke[Q],S.format!==Di)if(Ke!==null)if(Ge){if(X)if(S.layerUpdates.size>0){let Pe=Rd(be.width,be.height,S.format,S.type);for(let qe of S.layerUpdates){let ut=be.data.subarray(qe*Pe/be.data.BYTES_PER_ELEMENT,(qe+1)*Pe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,qe,be.width,be.height,1,Ke,ut)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,be.width,be.height,Fe.depth,Ke,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,le,be.width,be.height,Fe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,be.width,be.height,Fe.depth,Ke,at,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,le,be.width,be.height,Fe.depth,0,Ke,at,be.data)}else{Ge&&$e&&t.texStorage2D(n.TEXTURE_2D,Te,le,ke[0].width,ke[0].height);for(let Q=0,Me=ke.length;Q<Me;Q++)be=ke[Q],S.format!==Di?Ke!==null?Ge?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,be.width,be.height,Ke,be.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?X&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,be.width,be.height,Ke,at,be.data):t.texImage2D(n.TEXTURE_2D,Q,le,be.width,be.height,0,Ke,at,be.data)}else if(S.isDataArrayTexture)if(Ge){if($e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,le,Fe.width,Fe.height,Fe.depth),X)if(S.layerUpdates.size>0){let Q=Rd(Fe.width,Fe.height,S.format,S.type);for(let Me of S.layerUpdates){let Pe=Fe.data.subarray(Me*Q/Fe.data.BYTES_PER_ELEMENT,(Me+1)*Q/Fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,Fe.width,Fe.height,1,Ke,at,Pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Fe.width,Fe.height,Fe.depth,Ke,at,Fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,Fe.width,Fe.height,Fe.depth,0,Ke,at,Fe.data);else if(S.isData3DTexture)Ge?($e&&t.texStorage3D(n.TEXTURE_3D,Te,le,Fe.width,Fe.height,Fe.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Fe.width,Fe.height,Fe.depth,Ke,at,Fe.data)):t.texImage3D(n.TEXTURE_3D,0,le,Fe.width,Fe.height,Fe.depth,0,Ke,at,Fe.data);else if(S.isFramebufferTexture){if($e)if(Ge)t.texStorage2D(n.TEXTURE_2D,Te,le,Fe.width,Fe.height);else{let Q=Fe.width,Me=Fe.height;for(let Pe=0;Pe<Te;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,le,Q,Me,0,Ke,at,null),Q>>=1,Me>>=1}}else if(ke.length>0){if(Ge&&$e){let Q=Ie(ke[0]);t.texStorage2D(n.TEXTURE_2D,Te,le,Q.width,Q.height)}for(let Q=0,Me=ke.length;Q<Me;Q++)be=ke[Q],Ge?X&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ke,at,be):t.texImage2D(n.TEXTURE_2D,Q,le,Ke,at,be);S.generateMipmaps=!1}else if(Ge){if($e){let Q=Ie(Fe);t.texStorage2D(n.TEXTURE_2D,Te,le,Q.width,Q.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ke,at,Fe)}else t.texImage2D(n.TEXTURE_2D,0,le,Ke,at,Fe);x(S)&&p(ve),et.__version=ge.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function K(C,S,z){if(S.image.length!==6)return;let ve=Be(C,S),re=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let ge=i.get(re);if(re.version!==ge.__version||ve===!0){t.activeTexture(n.TEXTURE0+z);let et=Ut.getPrimaries(Ut.workingColorSpace),Oe=S.colorSpace===As?null:Ut.getPrimaries(S.colorSpace),Ne=S.colorSpace===As||et===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,Fe=S.image[0]&&S.image[0].isDataTexture,Ke=[];for(let Me=0;Me<6;Me++)!yt&&!Fe?Ke[Me]=_(S.image[Me],!0,s.maxCubemapSize):Ke[Me]=Fe?S.image[Me].image:S.image[Me],Ke[Me]=De(S,Ke[Me]);let at=Ke[0],le=r.convert(S.format,S.colorSpace),be=r.convert(S.type),ke=T(S.internalFormat,le,be,S.colorSpace),Ge=S.isVideoTexture!==!0,$e=ge.__version===void 0||ve===!0,X=re.dataReady,Te=B(S,at);Ce(n.TEXTURE_CUBE_MAP,S);let Q;if(yt){Ge&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,ke,at.width,at.height);for(let Me=0;Me<6;Me++){Q=Ke[Me].mipmaps;for(let Pe=0;Pe<Q.length;Pe++){let qe=Q[Pe];S.format!==Di?le!==null?Ge?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe,0,0,qe.width,qe.height,le,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe,ke,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe,0,0,qe.width,qe.height,le,be,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe,ke,qe.width,qe.height,0,le,be,qe.data)}}}else{if(Q=S.mipmaps,Ge&&$e){Q.length>0&&Te++;let Me=Ie(Ke[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,ke,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Fe){Ge?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ke[Me].width,Ke[Me].height,le,be,Ke[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ke,Ke[Me].width,Ke[Me].height,0,le,be,Ke[Me].data);for(let Pe=0;Pe<Q.length;Pe++){let ut=Q[Pe].image[Me].image;Ge?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe+1,0,0,ut.width,ut.height,le,be,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe+1,ke,ut.width,ut.height,0,le,be,ut.data)}}else{Ge?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,le,be,Ke[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ke,le,be,Ke[Me]);for(let Pe=0;Pe<Q.length;Pe++){let qe=Q[Pe];Ge?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe+1,0,0,le,be,qe.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe+1,ke,le,be,qe.image[Me])}}}x(S)&&p(n.TEXTURE_CUBE_MAP),ge.__version=re.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ce(C,S,z,ve,re,ge){let et=r.convert(z.format,z.colorSpace),Oe=r.convert(z.type),Ne=T(z.internalFormat,et,Oe,z.colorSpace),yt=i.get(S),Fe=i.get(z);if(Fe.__renderTarget=S,!yt.__hasExternalTextures){let Ke=Math.max(1,S.width>>ge),at=Math.max(1,S.height>>ge);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,Ne,Ke,at,S.depth,0,et,Oe,null):t.texImage2D(re,ge,Ne,Ke,at,0,et,Oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),N(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,re,Fe.__webglTexture,0,mt(S)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,re,Fe.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(C,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let ve=S.depthTexture,re=ve&&ve.isDepthTexture?ve.type:null,ge=w(S.stencilBuffer,re),et=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=mt(S);N(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,ge,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ge,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ge,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,C)}else{let ve=S.textures;for(let re=0;re<ve.length;re++){let ge=ve[re],et=r.convert(ge.format,ge.colorSpace),Oe=r.convert(ge.type),Ne=T(ge.internalFormat,et,Oe,ge.colorSpace),yt=mt(S);z&&N(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Ne,S.width,S.height):N(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,Ne,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ve=i.get(S.depthTexture);ve.__renderTarget=S,(!ve.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),oe(S.depthTexture,0);let re=ve.__webglTexture,ge=mt(S);if(S.depthTexture.format===gr)N(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(S.depthTexture.format===xr)N(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function He(C){let S=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ve=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ve){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ve.removeEventListener("dispose",re)};ve.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ve}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Xe(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ve]),S.__webglDepthbuffer[ve]===void 0)S.__webglDepthbuffer[ve]=n.createRenderbuffer(),he(S.__webglDepthbuffer[ve],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),he(S.__webglDepthbuffer,C,!1);else{let ve=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(C,S,z){let ve=i.get(C);S!==void 0&&ce(ve.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&He(C)}function Ve(C){let S=C.texture,z=i.get(C),ve=i.get(S);C.addEventListener("dispose",F);let re=C.textures,ge=C.isWebGLCubeRenderTarget===!0,et=re.length>1;if(et||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=S.version,o.memory.textures++),ge){z.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[Oe]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)z.__webglFramebuffer[Oe][Ne]=n.createFramebuffer()}else z.__webglFramebuffer[Oe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Oe=0;Oe<S.mipmaps.length;Oe++)z.__webglFramebuffer[Oe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(et)for(let Oe=0,Ne=re.length;Oe<Ne;Oe++){let yt=i.get(re[Oe]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&N(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Oe=0;Oe<re.length;Oe++){let Ne=re[Oe];z.__webglColorRenderbuffer[Oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Oe]);let yt=r.convert(Ne.format,Ne.colorSpace),Fe=r.convert(Ne.type),Ke=T(Ne.internalFormat,yt,Fe,Ne.colorSpace,C.isXRRenderTarget===!0),at=mt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Ke,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,z.__webglColorRenderbuffer[Oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),he(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,S);for(let Oe=0;Oe<6;Oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ce(z.__webglFramebuffer[Oe][Ne],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ne);else ce(z.__webglFramebuffer[Oe],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);x(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(et){for(let Oe=0,Ne=re.length;Oe<Ne;Oe++){let yt=re[Oe],Fe=i.get(yt);t.bindTexture(n.TEXTURE_2D,Fe.__webglTexture),Ce(n.TEXTURE_2D,yt),ce(z.__webglFramebuffer,C,yt,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,0),x(yt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Oe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Oe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Oe,ve.__webglTexture),Ce(Oe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ce(z.__webglFramebuffer[Ne],C,S,n.COLOR_ATTACHMENT0,Oe,Ne);else ce(z.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,Oe,0);x(S)&&p(Oe),t.unbindTexture()}C.depthBuffer&&He(C)}function Je(C){let S=C.textures;for(let z=0,ve=S.length;z<ve;z++){let re=S[z];if(x(re)){let ge=M(C),et=i.get(re).__webglTexture;t.bindTexture(ge,et),p(ge),t.unbindTexture()}}}let bt=[],W=[];function Ht(C){if(C.samples>0){if(N(C)===!1){let S=C.textures,z=C.width,ve=C.height,re=n.COLOR_BUFFER_BIT,ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=i.get(C),Oe=S.length>1;if(Oe)for(let Ne=0;Ne<S.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let Ne=0;Ne<S.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,et.__webglColorRenderbuffer[Ne]);let yt=i.get(S[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,z,ve,0,0,z,ve,re,n.NEAREST),c===!0&&(bt.length=0,W.length=0,bt.push(n.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.resolveDepthBuffer===!1&&(bt.push(ge),W.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Oe)for(let Ne=0;Ne<S.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,et.__webglColorRenderbuffer[Ne]);let yt=i.get(S[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,yt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function mt(C){return Math.min(s.maxSamples,C.samples)}function N(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ee(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function De(C,S){let z=C.colorSpace,ve=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ri&&z!==As&&(Ut.getTransfer(z)===Yt?(ve!==Di||re!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(d.width=C.displayWidth,d.height=C.displayHeight):(d.width=C.width,d.height=C.height),d}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=oe,this.setTexture2DArray=Y,this.setTexture3D=de,this.setTextureCube=se,this.rebindTextures=Re,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=N}function Uy(n,e){function t(i,s=As){let r,o=Ut.getTransfer(s);if(i===as)return n.UNSIGNED_BYTE;if(i===Ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dd)return n.BYTE;if(i===ud)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===Zs)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===wo)return n.HALF_FLOAT;if(i===pd)return n.ALPHA;if(i===md)return n.RGB;if(i===Di)return n.RGBA;if(i===gd)return n.LUMINANCE;if(i===vd)return n.LUMINANCE_ALPHA;if(i===gr)return n.DEPTH_COMPONENT;if(i===xr)return n.DEPTH_STENCIL;if(i===El)return n.RED;if(i===Tl)return n.RED_INTEGER;if(i===xd)return n.RG;if(i===Al)return n.RG_INTEGER;if(i===Cl)return n.RGBA_INTEGER;if(i===Ia||i===ka||i===Pa||i===La)if(o===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Il||i===kl||i===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return o===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Fl||i===Ol||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Da||i===Jl||i===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Da)return o===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yd||i===Kl||i===Ql||i===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ny={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),p=this._getHandJoint(d,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,l=.005;d.inputState.pinching&&f>m+l?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=m-l&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ny)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new li,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ni({vertexShader:Fy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends Ss{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,d=null,u=null,h=null,f=null,m=null,l=null,_=new Vd,x=t.getContextAttributes(),p=null,M=null,T=[],w=[],B=new dt,L=null,F=new In;F.viewport=new Zt;let U=new In;U.viewport=new Zt;let E=[F,U],y=new hl,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=T[q];return K===void 0&&(K=new Ba,T[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=T[q];return K===void 0&&(K=new Ba,T[q]=K),K.getGripSpace()},this.getHand=function(q){let K=T[q];return K===void 0&&(K=new Ba,T[q]=K),K.getHandSpace()};function G(q){let K=w.indexOf(q.inputSource);if(K===-1)return;let ce=T[K];ce!==void 0&&(ce.update(q.inputSource,q.frame,d||o),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function J(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",oe);for(let q=0;q<T.length;q++){let K=w[q];K!==null&&(w[q]=null,T[q].disconnect(K))}O=null,V=null,_.reset(),e.setRenderTarget(p),m=null,f=null,h=null,s=null,M=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(q){d=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return l},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",J),s.addEventListener("inputsourceschange",oe),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ii(m.framebufferWidth,m.framebufferHeight,{format:Di,type:as,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,ce=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?xr:gr,ce=x.stencil?Rr:Zs);let Xe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ii(f.textureWidth,f.textureHeight,{format:Di,type:as,depthTexture:new ga(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(q){for(let K=0;K<q.removed.length;K++){let ce=q.removed[K],he=w.indexOf(ce);he>=0&&(w[he]=null,T[he].disconnect(ce))}for(let K=0;K<q.added.length;K++){let ce=q.added[K],he=w.indexOf(ce);if(he===-1){for(let He=0;He<T.length;He++)if(He>=w.length){w.push(ce),he=He;break}else if(w[He]===null){w[He]=ce,he=He;break}if(he===-1)break}let Xe=T[he];Xe&&Xe.connect(ce)}}let Y=new Z,de=new Z;function se(q,K,ce){Y.setFromMatrixPosition(K.matrixWorld),de.setFromMatrixPosition(ce.matrixWorld);let he=Y.distanceTo(de),Xe=K.projectionMatrix.elements,He=ce.projectionMatrix.elements,Re=Xe[14]/(Xe[10]-1),Ve=Xe[14]/(Xe[10]+1),Je=(Xe[9]+1)/Xe[5],bt=(Xe[9]-1)/Xe[5],W=(Xe[8]-1)/Xe[0],Ht=(He[8]+1)/He[0],mt=Re*W,N=Re*Ht,ee=he/(-W+Ht),De=ee*-W;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(De),q.translateZ(ee),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Xe[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ie=Re+ee,C=Ve+ee,S=mt-De,z=N+(he-De),ve=Je*Ve/C*Ie,re=bt*Ve/C*Ie;q.projectionMatrix.makePerspective(S,z,ve,re,Ie,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function xe(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,ce=q.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),y.near=U.near=F.near=K,y.far=U.far=F.far=ce,(O!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),O=y.near,V=y.far),F.layers.mask=q.layers.mask|2,U.layers.mask=q.layers.mask|4,y.layers.mask=F.layers.mask|U.layers.mask;let he=q.parent,Xe=y.cameras;xe(y,he);for(let He=0;He<Xe.length;He++)xe(Xe[He],he);Xe.length===2?se(y,F,U):y.projectionMatrix.copy(F.projectionMatrix),me(q,y,he)};function me(q,K,ce){ce===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ao*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ye=null;function Ce(q,K){if(u=K.getViewerPose(d||o),l=K,u!==null){let ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let he=!1;ce.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let He=0;He<ce.length;He++){let Re=ce[He],Ve=null;if(m!==null)Ve=m.getViewport(Re);else{let bt=h.getViewSubImage(f,Re);Ve=bt.viewport,He===0&&(e.setRenderTargetTextures(M,bt.colorTexture,f.ignoreDepthValues?void 0:bt.depthStencilTexture),e.setRenderTarget(M))}let Je=E[He];Je===void 0&&(Je=new In,Je.layers.enable(He),Je.viewport=new Zt,E[He]=Je),Je.matrix.fromArray(Re.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Re.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),He===0&&(y.matrix.copy(Je.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(Je)}let Xe=s.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")){let He=h.getDepthInformation(ce[0]);He&&He.isValid&&He.texture&&_.init(e,He,s.renderState)}}for(let ce=0;ce<T.length;ce++){let he=w[ce],Xe=T[ce];he!==null&&Xe!==void 0&&Xe.update(he,K,d||o)}ye&&ye(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),l=null}let Be=new rp;Be.setAnimationLoop(Ce),this.setAnimationLoop=function(q){ye=q},this.dispose=function(){}}},Lr=new Xi,By=new wt;function zy(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Ed(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,T,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&m(x,p,w)):p.isMeshMatcapMaterial?(r(x,p),l(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,M,T):p.isSpriteMaterial?d(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===vn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===vn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=e.get(p),T=M.envMap,w=M.envMapRotation;T&&(x.envMap.value=T,Lr.copy(w),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),x.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(Lr)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,T){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=T*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function d(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function l(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let M=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,T){let w=T.program;i.uniformBlockBinding(M,w)}function d(M,T){let w=s[M.id];w===void 0&&(l(M),w=u(M),s[M.id]=w,M.addEventListener("dispose",x));let B=T.program;i.updateUBOMapping(M,B);let L=e.render.frame;r[M.id]!==L&&(f(M),r[M.id]=L)}function u(M){let T=h();M.__bindingPointIndex=T;let w=n.createBuffer(),B=M.__size,L=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,B,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,w),w}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let T=s[M.id],w=M.uniforms,B=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let L=0,F=w.length;L<F;L++){let U=Array.isArray(w[L])?w[L]:[w[L]];for(let E=0,y=U.length;E<y;E++){let O=U[E];if(m(O,L,E,B)===!0){let V=O.__offset,G=Array.isArray(O.value)?O.value:[O.value],J=0;for(let oe=0;oe<G.length;oe++){let Y=G[oe],de=_(Y);typeof Y=="number"||typeof Y=="boolean"?(O.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,V+J,O.__data)):Y.isMatrix3?(O.__data[0]=Y.elements[0],O.__data[1]=Y.elements[1],O.__data[2]=Y.elements[2],O.__data[3]=0,O.__data[4]=Y.elements[3],O.__data[5]=Y.elements[4],O.__data[6]=Y.elements[5],O.__data[7]=0,O.__data[8]=Y.elements[6],O.__data[9]=Y.elements[7],O.__data[10]=Y.elements[8],O.__data[11]=0):(Y.toArray(O.__data,J),J+=de.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,T,w,B){let L=M.value,F=T+"_"+w;if(B[F]===void 0)return typeof L=="number"||typeof L=="boolean"?B[F]=L:B[F]=L.clone(),!0;{let U=B[F];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return B[F]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function l(M){let T=M.uniforms,w=0,B=16;for(let F=0,U=T.length;F<U;F++){let E=Array.isArray(T[F])?T[F]:[T[F]];for(let y=0,O=E.length;y<O;y++){let V=E[y],G=Array.isArray(V.value)?V.value:[V.value];for(let J=0,oe=G.length;J<oe;J++){let Y=G[J],de=_(Y),se=w%B,xe=se%de.boundary,me=se+xe;w+=xe,me!==0&&B-me<de.storage&&(w+=B-me),V.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=w,w+=de.storage}}}let L=w%B;return L>0&&(w+=B-L),M.__size=w,M.__cache={},this}function _(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function x(M){let T=M.target;T.removeEventListener("dispose",x);let w=o.indexOf(T.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:d,dispose:p}}var Ao=class{constructor(e={}){let{canvas:t=If(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let l=new Uint32Array(4),_=new Int32Array(4),x=null,p=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this.toneMapping=xi,this.toneMappingExposure=1;let w=this,B=!1,L=0,F=0,U=null,E=-1,y=null,O=new Zt,V=new Zt,G=null,J=new _t(0),oe=0,Y=t.width,de=t.height,se=1,xe=null,me=null,ye=new Zt(0,0,Y,de),Ce=new Zt(0,0,Y,de),Be=!1,q=new uo,K=!1,ce=!1,he=new wt,Xe=new wt,He=new Z,Re=new Zt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function bt(){return U===null?se:1}let W=i;function Ht(k,ne){return t.getContext(k,ne)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dl}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",qe,!1),W===null){let ne="webgl2";if(W=Ht(ne,k),W===null)throw Ht(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let mt,N,ee,De,Ie,C,S,z,ve,re,ge,et,Oe,Ne,yt,Fe,Ke,at,le,be,ke,Ge,$e,X;function Te(){mt=new s0(W),mt.init(),Ge=new Uy(W,mt),N=new Kx(W,mt,e,Ge),ee=new Ly(W,mt),N.reverseDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),De=new a0(W),Ie=new _y,C=new Dy(W,mt,ee,Ie,N,Ge,De),S=new e0(w),z=new i0(w),ve=new pg(W),$e=new Jx(W,ve),re=new r0(W,ve,De,$e),ge=new l0(W,re,ve,De),le=new c0(W,N,C),Fe=new Qx(Ie),et=new yy(w,S,z,mt,N,$e,Fe),Oe=new zy(w,Ie),Ne=new wy,yt=new Cy(mt),at=new Zx(w,S,z,ee,ge,m,c),Ke=new ky(w,ge,N),X=new Hy(W,De,N,ee),be=new jx(W,mt,De),ke=new o0(W,mt,De),De.programs=et.programs,w.capabilities=N,w.extensions=mt,w.properties=Ie,w.renderLists=Ne,w.shadowMap=Ke,w.state=ee,w.info=De}Te();let Q=new Gd(w,W);this.xr=Q,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let k=mt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=mt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(k){k!==void 0&&(se=k,this.setSize(Y,de,!1))},this.getSize=function(k){return k.set(Y,de)},this.setSize=function(k,ne,fe=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=k,de=ne,t.width=Math.floor(k*se),t.height=Math.floor(ne*se),fe===!0&&(t.style.width=k+"px",t.style.height=ne+"px"),this.setViewport(0,0,k,ne)},this.getDrawingBufferSize=function(k){return k.set(Y*se,de*se).floor()},this.setDrawingBufferSize=function(k,ne,fe){Y=k,de=ne,se=fe,t.width=Math.floor(k*fe),t.height=Math.floor(ne*fe),this.setViewport(0,0,k,ne)},this.getCurrentViewport=function(k){return k.copy(O)},this.getViewport=function(k){return k.copy(ye)},this.setViewport=function(k,ne,fe,b){k.isVector4?ye.set(k.x,k.y,k.z,k.w):ye.set(k,ne,fe,b),ee.viewport(O.copy(ye).multiplyScalar(se).round())},this.getScissor=function(k){return k.copy(Ce)},this.setScissor=function(k,ne,fe,b){k.isVector4?Ce.set(k.x,k.y,k.z,k.w):Ce.set(k,ne,fe,b),ee.scissor(V.copy(Ce).multiplyScalar(se).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(k){ee.setScissorTest(Be=k)},this.setOpaqueSort=function(k){xe=k},this.setTransparentSort=function(k){me=k},this.getClearColor=function(k){return k.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(k=!0,ne=!0,fe=!0){let b=0;if(k){let P=!1;if(U!==null){let j=U.texture.format;P=j===Cl||j===Al||j===Tl}if(P){let j=U.texture.type,ae=j===as||j===Zs||j===bo||j===Rr||j===Ml||j===Sl,_e=at.getClearColor(),We=at.getClearAlpha(),lt=_e.r,ot=_e.g,nt=_e.b;ae?(l[0]=lt,l[1]=ot,l[2]=nt,l[3]=We,W.clearBufferuiv(W.COLOR,0,l)):(_[0]=lt,_[1]=ot,_[2]=nt,_[3]=We,W.clearBufferiv(W.COLOR,0,_))}else b|=W.COLOR_BUFFER_BIT}ne&&(b|=W.DEPTH_BUFFER_BIT),fe&&(b|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),at.dispose(),Ne.dispose(),yt.dispose(),Ie.dispose(),S.dispose(),z.dispose(),ge.dispose(),$e.dispose(),X.dispose(),et.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",fs),Q.removeEventListener("sessionend",_i),Wn.stop()};function Me(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let k=De.autoReset,ne=Ke.enabled,fe=Ke.autoUpdate,b=Ke.needsUpdate,P=Ke.type;Te(),De.autoReset=k,Ke.enabled=ne,Ke.autoUpdate=fe,Ke.needsUpdate=b,Ke.type=P}function qe(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ut(k){let ne=k.target;ne.removeEventListener("dispose",ut),Nt(ne)}function Nt(k){Vt(k),Ie.remove(k)}function Vt(k){let ne=Ie.get(k).programs;ne!==void 0&&(ne.forEach(function(fe){et.releaseProgram(fe)}),k.isShaderMaterial&&et.releaseShaderCache(k))}this.renderBufferDirect=function(k,ne,fe,b,P,j){ne===null&&(ne=Ve);let ae=P.isMesh&&P.matrixWorld.determinant()<0,_e=Qn(k,ne,fe,b,P);ee.setMaterial(b,ae);let We=fe.index,lt=1;if(b.wireframe===!0){if(We=re.getWireframeAttribute(fe),We===void 0)return;lt=2}let ot=fe.drawRange,nt=fe.attributes.position,It=ot.start*lt,pt=(ot.start+ot.count)*lt;j!==null&&(It=Math.max(It,j.start*lt),pt=Math.min(pt,(j.start+j.count)*lt)),We!==null?(It=Math.max(It,0),pt=Math.min(pt,We.count)):nt!=null&&(It=Math.max(It,0),pt=Math.min(pt,nt.count));let Ft=pt-It;if(Ft<0||Ft===1/0)return;$e.setup(P,b,_e,fe,We);let Gt,Lt=be;if(We!==null&&(Gt=ve.get(We),Lt=ke,Lt.setIndex(Gt)),P.isMesh)b.wireframe===!0?(ee.setLineWidth(b.wireframeLinewidth*bt()),Lt.setMode(W.LINES)):Lt.setMode(W.TRIANGLES);else if(P.isLine){let ht=b.linewidth;ht===void 0&&(ht=1),ee.setLineWidth(ht*bt()),P.isLineSegments?Lt.setMode(W.LINES):P.isLineLoop?Lt.setMode(W.LINE_LOOP):Lt.setMode(W.LINE_STRIP)}else P.isPoints?Lt.setMode(W.POINTS):P.isSprite&&Lt.setMode(W.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)Lt.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let ht=P._multiDrawStarts,an=P._multiDrawCounts,Ct=P._multiDrawCount,wn=We?ve.get(We).bytesPerElement:1,Ln=Ie.get(b).currentProgram.getUniforms();for(let Tn=0;Tn<Ct;Tn++)Ln.setValue(W,"_gl_DrawID",Tn),Lt.render(ht[Tn]/wn,an[Tn])}else if(P.isInstancedMesh)Lt.renderInstances(It,Ft,P.count);else if(fe.isInstancedBufferGeometry){let ht=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,an=Math.min(fe.instanceCount,ht);Lt.renderInstances(It,Ft,an)}else Lt.render(It,Ft)};function Mt(k,ne,fe){k.transparent===!0&&k.side===Pn&&k.forceSinglePass===!1?(k.side=vn,k.needsUpdate=!0,bn(k,ne,fe),k.side=vi,k.needsUpdate=!0,bn(k,ne,fe),k.side=Pn):bn(k,ne,fe)}this.compile=function(k,ne,fe=null){fe===null&&(fe=k),p=yt.get(fe),p.init(ne),T.push(p),fe.traverseVisible(function(P){P.isLight&&P.layers.test(ne.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),k!==fe&&k.traverseVisible(function(P){P.isLight&&P.layers.test(ne.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),p.setupLights();let b=new Set;return k.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let j=P.material;if(j)if(Array.isArray(j))for(let ae=0;ae<j.length;ae++){let _e=j[ae];Mt(_e,fe,P),b.add(_e)}else Mt(j,fe,P),b.add(j)}),T.pop(),p=null,b},this.compileAsync=function(k,ne,fe=null){let b=this.compile(k,ne,fe);return new Promise(P=>{function j(){if(b.forEach(function(ae){Ie.get(ae).currentProgram.isReady()&&b.delete(ae)}),b.size===0){P(k);return}setTimeout(j,10)}mt.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let sn=null;function qt(k){sn&&sn(k)}function fs(){Wn.stop()}function _i(){Wn.start()}let Wn=new rp;Wn.setAnimationLoop(qt),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(k){sn=k,Q.setAnimationLoop(k),k===null?Wn.stop():Wn.start()},Q.addEventListener("sessionstart",fs),Q.addEventListener("sessionend",_i),this.render=function(k,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(ne),ne=Q.getCamera()),k.isScene===!0&&k.onBeforeRender(w,k,ne,U),p=yt.get(k,T.length),p.init(ne),T.push(p),Xe.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),q.setFromProjectionMatrix(Xe),ce=this.localClippingEnabled,K=Fe.init(this.clippingPlanes,ce),x=Ne.get(k,M.length),x.init(),M.push(x),Q.enabled===!0&&Q.isPresenting===!0){let j=w.xr.getDepthSensingMesh();j!==null&&Kt(j,ne,-1/0,w.sortObjects)}Kt(k,ne,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(xe,me),Je=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Je&&at.addToRenderList(x,k),this.info.render.frame++,K===!0&&Fe.beginShadows();let fe=p.state.shadowsArray;Ke.render(fe,k,ne),K===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=x.opaque,P=x.transmissive;if(p.setupLights(),ne.isArrayCamera){let j=ne.cameras;if(P.length>0)for(let ae=0,_e=j.length;ae<_e;ae++){let We=j[ae];_n(b,P,k,We)}Je&&at.render(k);for(let ae=0,_e=j.length;ae<_e;ae++){let We=j[ae];ln(x,k,We,We.viewport)}}else P.length>0&&_n(b,P,k,ne),Je&&at.render(k),ln(x,k,ne);U!==null&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),k.isScene===!0&&k.onAfterRender(w,k,ne),$e.resetDefaultState(),E=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],K===!0&&Fe.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function Kt(k,ne,fe,b){if(k.visible===!1)return;if(k.layers.test(ne.layers)){if(k.isGroup)fe=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ne);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||q.intersectsSprite(k)){b&&Re.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Xe);let ae=ge.update(k),_e=k.material;_e.visible&&x.push(k,ae,_e,fe,Re.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||q.intersectsObject(k))){let ae=ge.update(k),_e=k.material;if(b&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Re.copy(k.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Re.copy(ae.boundingSphere.center)),Re.applyMatrix4(k.matrixWorld).applyMatrix4(Xe)),Array.isArray(_e)){let We=ae.groups;for(let lt=0,ot=We.length;lt<ot;lt++){let nt=We[lt],It=_e[nt.materialIndex];It&&It.visible&&x.push(k,ae,It,fe,Re.z,nt)}}else _e.visible&&x.push(k,ae,_e,fe,Re.z,null)}}let j=k.children;for(let ae=0,_e=j.length;ae<_e;ae++)Kt(j[ae],ne,fe,b)}function ln(k,ne,fe,b){let P=k.opaque,j=k.transmissive,ae=k.transparent;p.setupLightsView(fe),K===!0&&Fe.setGlobalState(w.clippingPlanes,fe),b&&ee.viewport(O.copy(b)),P.length>0&&si(P,ne,fe),j.length>0&&si(j,ne,fe),ae.length>0&&si(ae,ne,fe),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function _n(k,ne,fe,b){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[b.id]===void 0&&(p.state.transmissionRenderTarget[b.id]=new Ii(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?wo:as,minFilter:Ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let j=p.state.transmissionRenderTarget[b.id],ae=b.viewport||O;j.setSize(ae.z,ae.w);let _e=w.getRenderTarget();w.setRenderTarget(j),w.getClearColor(J),oe=w.getClearAlpha(),oe<1&&w.setClearColor(16777215,.5),w.clear(),Je&&at.render(fe);let We=w.toneMapping;w.toneMapping=xi;let lt=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),p.setupLightsView(b),K===!0&&Fe.setGlobalState(w.clippingPlanes,b),si(k,fe,b),C.updateMultisampleRenderTarget(j),C.updateRenderTargetMipmap(j),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let nt=0,It=ne.length;nt<It;nt++){let pt=ne[nt],Ft=pt.object,Gt=pt.geometry,Lt=pt.material,ht=pt.group;if(Lt.side===Pn&&Ft.layers.test(b.layers)){let an=Lt.side;Lt.side=vn,Lt.needsUpdate=!0,Xn(Ft,fe,b,Gt,Lt,ht),Lt.side=an,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(C.updateMultisampleRenderTarget(j),C.updateRenderTargetMipmap(j))}w.setRenderTarget(_e),w.setClearColor(J,oe),lt!==void 0&&(b.viewport=lt),w.toneMapping=We}function si(k,ne,fe){let b=ne.isScene===!0?ne.overrideMaterial:null;for(let P=0,j=k.length;P<j;P++){let ae=k[P],_e=ae.object,We=ae.geometry,lt=b===null?ae.material:b,ot=ae.group;_e.layers.test(fe.layers)&&Xn(_e,ne,fe,We,lt,ot)}}function Xn(k,ne,fe,b,P,j){k.onBeforeRender(w,ne,fe,b,P,j),k.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),P.onBeforeRender(w,ne,fe,b,k,j),P.transparent===!0&&P.side===Pn&&P.forceSinglePass===!1?(P.side=vn,P.needsUpdate=!0,w.renderBufferDirect(fe,ne,b,P,k,j),P.side=vi,P.needsUpdate=!0,w.renderBufferDirect(fe,ne,b,P,k,j),P.side=Pn):w.renderBufferDirect(fe,ne,b,P,k,j),k.onAfterRender(w,ne,fe,b,P,j)}function bn(k,ne,fe){ne.isScene!==!0&&(ne=Ve);let b=Ie.get(k),P=p.state.lights,j=p.state.shadowsArray,ae=P.state.version,_e=et.getParameters(k,P.state,j,ne,fe),We=et.getProgramCacheKey(_e),lt=b.programs;b.environment=k.isMeshStandardMaterial?ne.environment:null,b.fog=ne.fog,b.envMap=(k.isMeshStandardMaterial?z:S).get(k.envMap||b.environment),b.envMapRotation=b.environment!==null&&k.envMap===null?ne.environmentRotation:k.envMapRotation,lt===void 0&&(k.addEventListener("dispose",ut),lt=new Map,b.programs=lt);let ot=lt.get(We);if(ot!==void 0){if(b.currentProgram===ot&&b.lightsStateVersion===ae)return Kn(k,_e),ot}else _e.uniforms=et.getUniforms(k),k.onBeforeCompile(_e,w),ot=et.acquireProgram(_e,We),lt.set(We,ot),b.uniforms=_e.uniforms;let nt=b.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(nt.clippingPlanes=Fe.uniform),Kn(k,_e),b.needsLights=Ui(k),b.lightsStateVersion=ae,b.needsLights&&(nt.ambientLightColor.value=P.state.ambient,nt.lightProbe.value=P.state.probe,nt.directionalLights.value=P.state.directional,nt.directionalLightShadows.value=P.state.directionalShadow,nt.spotLights.value=P.state.spot,nt.spotLightShadows.value=P.state.spotShadow,nt.rectAreaLights.value=P.state.rectArea,nt.ltc_1.value=P.state.rectAreaLTC1,nt.ltc_2.value=P.state.rectAreaLTC2,nt.pointLights.value=P.state.point,nt.pointLightShadows.value=P.state.pointShadow,nt.hemisphereLights.value=P.state.hemi,nt.directionalShadowMap.value=P.state.directionalShadowMap,nt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,nt.spotShadowMap.value=P.state.spotShadowMap,nt.spotLightMatrix.value=P.state.spotLightMatrix,nt.spotLightMap.value=P.state.spotLightMap,nt.pointShadowMap.value=P.state.pointShadowMap,nt.pointShadowMatrix.value=P.state.pointShadowMatrix),b.currentProgram=ot,b.uniformsList=null,ot}function Ji(k){if(k.uniformsList===null){let ne=k.currentProgram.getUniforms();k.uniformsList=To.seqWithValue(ne.seq,k.uniforms)}return k.uniformsList}function Kn(k,ne){let fe=Ie.get(k);fe.outputColorSpace=ne.outputColorSpace,fe.batching=ne.batching,fe.batchingColor=ne.batchingColor,fe.instancing=ne.instancing,fe.instancingColor=ne.instancingColor,fe.instancingMorph=ne.instancingMorph,fe.skinning=ne.skinning,fe.morphTargets=ne.morphTargets,fe.morphNormals=ne.morphNormals,fe.morphColors=ne.morphColors,fe.morphTargetsCount=ne.morphTargetsCount,fe.numClippingPlanes=ne.numClippingPlanes,fe.numIntersection=ne.numClipIntersection,fe.vertexAlphas=ne.vertexAlphas,fe.vertexTangents=ne.vertexTangents,fe.toneMapping=ne.toneMapping}function Qn(k,ne,fe,b,P){ne.isScene!==!0&&(ne=Ve),C.resetTextureUnits();let j=ne.fog,ae=b.isMeshStandardMaterial?ne.environment:null,_e=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ri,We=(b.isMeshStandardMaterial?z:S).get(b.envMap||ae),lt=b.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ot=!!fe.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),nt=!!fe.morphAttributes.position,It=!!fe.morphAttributes.normal,pt=!!fe.morphAttributes.color,Ft=xi;b.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ft=w.toneMapping);let Gt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Lt=Gt!==void 0?Gt.length:0,ht=Ie.get(b),an=p.state.lights;if(K===!0&&(ce===!0||k!==y)){let un=k===y&&b.id===E;Fe.setState(b,k,un)}let Ct=!1;b.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==an.state.version||ht.outputColorSpace!==_e||P.isBatchedMesh&&ht.batching===!1||!P.isBatchedMesh&&ht.batching===!0||P.isBatchedMesh&&ht.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&ht.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&ht.instancing===!1||!P.isInstancedMesh&&ht.instancing===!0||P.isSkinnedMesh&&ht.skinning===!1||!P.isSkinnedMesh&&ht.skinning===!0||P.isInstancedMesh&&ht.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&ht.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&ht.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&ht.instancingMorph===!1&&P.morphTexture!==null||ht.envMap!==We||b.fog===!0&&ht.fog!==j||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Fe.numPlanes||ht.numIntersection!==Fe.numIntersection)||ht.vertexAlphas!==lt||ht.vertexTangents!==ot||ht.morphTargets!==nt||ht.morphNormals!==It||ht.morphColors!==pt||ht.toneMapping!==Ft||ht.morphTargetsCount!==Lt)&&(Ct=!0):(Ct=!0,ht.__version=b.version);let wn=ht.currentProgram;Ct===!0&&(wn=bn(b,ne,P));let Ln=!1,Tn=!1,en=!1,Rt=wn.getUniforms(),hn=ht.uniforms;if(ee.useProgram(wn.program)&&(Ln=!0,Tn=!0,en=!0),b.id!==E&&(E=b.id,Tn=!0),Ln||y!==k){ee.buffers.depth.getReversed()?(he.copy(k.projectionMatrix),Pf(he),Lf(he),Rt.setValue(W,"projectionMatrix",he)):Rt.setValue(W,"projectionMatrix",k.projectionMatrix),Rt.setValue(W,"viewMatrix",k.matrixWorldInverse);let fn=Rt.map.cameraPosition;fn!==void 0&&fn.setValue(W,He.setFromMatrixPosition(k.matrixWorld)),N.logarithmicDepthBuffer&&Rt.setValue(W,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&Rt.setValue(W,"isOrthographic",k.isOrthographicCamera===!0),y!==k&&(y=k,Tn=!0,en=!0)}if(P.isSkinnedMesh){Rt.setOptional(W,P,"bindMatrix"),Rt.setOptional(W,P,"bindMatrixInverse");let un=P.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Rt.setValue(W,"boneTexture",un.boneTexture,C))}P.isBatchedMesh&&(Rt.setOptional(W,P,"batchingTexture"),Rt.setValue(W,"batchingTexture",P._matricesTexture,C),Rt.setOptional(W,P,"batchingIdTexture"),Rt.setValue(W,"batchingIdTexture",P._indirectTexture,C),Rt.setOptional(W,P,"batchingColorTexture"),P._colorsTexture!==null&&Rt.setValue(W,"batchingColorTexture",P._colorsTexture,C));let Mn=fe.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&le.update(P,fe,wn),(Tn||ht.receiveShadow!==P.receiveShadow)&&(ht.receiveShadow=P.receiveShadow,Rt.setValue(W,"receiveShadow",P.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&(hn.envMap.value=We,hn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&ne.environment!==null&&(hn.envMapIntensity.value=ne.environmentIntensity),Tn&&(Rt.setValue(W,"toneMappingExposure",w.toneMappingExposure),ht.needsLights&&qn(hn,en),j&&b.fog===!0&&Oe.refreshFogUniforms(hn,j),Oe.refreshMaterialUniforms(hn,b,se,de,p.state.transmissionRenderTarget[k.id]),To.upload(W,Ji(ht),hn,C)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(To.upload(W,Ji(ht),hn,C),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&Rt.setValue(W,"center",P.center),Rt.setValue(W,"modelViewMatrix",P.modelViewMatrix),Rt.setValue(W,"normalMatrix",P.normalMatrix),Rt.setValue(W,"modelMatrix",P.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let un=b.uniformsGroups;for(let fn=0,$n=un.length;fn<$n;fn++){let bi=un[fn];X.update(bi,wn),X.bind(bi,wn)}}return wn}function qn(k,ne){k.ambientLightColor.needsUpdate=ne,k.lightProbe.needsUpdate=ne,k.directionalLights.needsUpdate=ne,k.directionalLightShadows.needsUpdate=ne,k.pointLights.needsUpdate=ne,k.pointLightShadows.needsUpdate=ne,k.spotLights.needsUpdate=ne,k.spotLightShadows.needsUpdate=ne,k.rectAreaLights.needsUpdate=ne,k.hemisphereLights.needsUpdate=ne}function Ui(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(k,ne,fe){Ie.get(k.texture).__webglTexture=ne,Ie.get(k.depthTexture).__webglTexture=fe;let b=Ie.get(k);b.__hasExternalTextures=!0,b.__autoAllocateDepthBuffer=fe===void 0,b.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),b.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,ne){let fe=Ie.get(k);fe.__webglFramebuffer=ne,fe.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(k,ne=0,fe=0){U=k,L=ne,F=fe;let b=!0,P=null,j=!1,ae=!1;if(k){let We=Ie.get(k);if(We.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(W.FRAMEBUFFER,null),b=!1;else if(We.__webglFramebuffer===void 0)C.setupRenderTarget(k);else if(We.__hasExternalTextures)C.rebindTextures(k,Ie.get(k.texture).__webglTexture,Ie.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let nt=k.depthTexture;if(We.__boundDepthTexture!==nt){if(nt!==null&&Ie.has(nt)&&(k.width!==nt.image.width||k.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(k)}}let lt=k.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(ae=!0);let ot=Ie.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(ot[ne])?P=ot[ne][fe]:P=ot[ne],j=!0):k.samples>0&&C.useMultisampledRTT(k)===!1?P=Ie.get(k).__webglMultisampledFramebuffer:Array.isArray(ot)?P=ot[fe]:P=ot,O.copy(k.viewport),V.copy(k.scissor),G=k.scissorTest}else O.copy(ye).multiplyScalar(se).floor(),V.copy(Ce).multiplyScalar(se).floor(),G=Be;if(ee.bindFramebuffer(W.FRAMEBUFFER,P)&&b&&ee.drawBuffers(k,P),ee.viewport(O),ee.scissor(V),ee.setScissorTest(G),j){let We=Ie.get(k.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+ne,We.__webglTexture,fe)}else if(ae){let We=Ie.get(k.texture),lt=ne||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.__webglTexture,fe||0,lt)}E=-1},this.readRenderTargetPixels=function(k,ne,fe,b,P,j,ae){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ae!==void 0&&(_e=_e[ae]),_e){ee.bindFramebuffer(W.FRAMEBUFFER,_e);try{let We=k.texture,lt=We.format,ot=We.type;if(!N.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!N.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=k.width-b&&fe>=0&&fe<=k.height-P&&W.readPixels(ne,fe,b,P,Ge.convert(lt),Ge.convert(ot),j)}finally{let We=U!==null?Ie.get(U).__webglFramebuffer:null;ee.bindFramebuffer(W.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(k,ne,fe,b,P,j,ae){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ae!==void 0&&(_e=_e[ae]),_e){let We=k.texture,lt=We.format,ot=We.type;if(!N.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ne>=0&&ne<=k.width-b&&fe>=0&&fe<=k.height-P){ee.bindFramebuffer(W.FRAMEBUFFER,_e);let nt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,nt),W.bufferData(W.PIXEL_PACK_BUFFER,j.byteLength,W.STREAM_READ),W.readPixels(ne,fe,b,P,Ge.convert(lt),Ge.convert(ot),0);let It=U!==null?Ie.get(U).__webglFramebuffer:null;ee.bindFramebuffer(W.FRAMEBUFFER,It);let pt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await kf(W,pt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,nt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,j),W.deleteBuffer(nt),W.deleteSync(pt),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,ne=null,fe=0){k.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ne=arguments[0]||null,k=arguments[1]);let b=Math.pow(2,-fe),P=Math.floor(k.image.width*b),j=Math.floor(k.image.height*b),ae=ne!==null?ne.x:0,_e=ne!==null?ne.y:0;C.setTexture2D(k,0),W.copyTexSubImage2D(W.TEXTURE_2D,fe,0,0,ae,_e,P,j),ee.unbindTexture()};let ji=W.createFramebuffer(),Ni=W.createFramebuffer();this.copyTextureToTexture=function(k,ne,fe=null,b=null,P=0,j=null){k.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),b=arguments[0]||null,k=arguments[1],ne=arguments[2],j=arguments[3]||0,fe=null),j===null&&(P!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=P,P=0):j=0);let ae,_e,We,lt,ot,nt,It,pt,Ft,Gt=k.isCompressedTexture?k.mipmaps[j]:k.image;if(fe!==null)ae=fe.max.x-fe.min.x,_e=fe.max.y-fe.min.y,We=fe.isBox3?fe.max.z-fe.min.z:1,lt=fe.min.x,ot=fe.min.y,nt=fe.isBox3?fe.min.z:0;else{let Mn=Math.pow(2,-P);ae=Math.floor(Gt.width*Mn),_e=Math.floor(Gt.height*Mn),k.isDataArrayTexture?We=Gt.depth:k.isData3DTexture?We=Math.floor(Gt.depth*Mn):We=1,lt=0,ot=0,nt=0}b!==null?(It=b.x,pt=b.y,Ft=b.z):(It=0,pt=0,Ft=0);let Lt=Ge.convert(ne.format),ht=Ge.convert(ne.type),an;ne.isData3DTexture?(C.setTexture3D(ne,0),an=W.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(C.setTexture2DArray(ne,0),an=W.TEXTURE_2D_ARRAY):(C.setTexture2D(ne,0),an=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,ne.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,ne.unpackAlignment);let Ct=W.getParameter(W.UNPACK_ROW_LENGTH),wn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Ln=W.getParameter(W.UNPACK_SKIP_PIXELS),Tn=W.getParameter(W.UNPACK_SKIP_ROWS),en=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Gt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Gt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,lt),W.pixelStorei(W.UNPACK_SKIP_ROWS,ot),W.pixelStorei(W.UNPACK_SKIP_IMAGES,nt);let Rt=k.isDataArrayTexture||k.isData3DTexture,hn=ne.isDataArrayTexture||ne.isData3DTexture;if(k.isDepthTexture){let Mn=Ie.get(k),un=Ie.get(ne),fn=Ie.get(Mn.__renderTarget),$n=Ie.get(un.__renderTarget);ee.bindFramebuffer(W.READ_FRAMEBUFFER,fn.__webglFramebuffer),ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let bi=0;bi<We;bi++)Rt&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,P,nt+bi),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(ne).__webglTexture,j,Ft+bi)),W.blitFramebuffer(lt,ot,ae,_e,It,pt,ae,_e,W.DEPTH_BUFFER_BIT,W.NEAREST);ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(P!==0||k.isRenderTargetTexture||Ie.has(k)){let Mn=Ie.get(k),un=Ie.get(ne);ee.bindFramebuffer(W.READ_FRAMEBUFFER,ji),ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ni);for(let fn=0;fn<We;fn++)Rt?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mn.__webglTexture,P,nt+fn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mn.__webglTexture,P),hn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,un.__webglTexture,j,Ft+fn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,un.__webglTexture,j),P!==0?W.blitFramebuffer(lt,ot,ae,_e,It,pt,ae,_e,W.COLOR_BUFFER_BIT,W.NEAREST):hn?W.copyTexSubImage3D(an,j,It,pt,Ft+fn,lt,ot,ae,_e):W.copyTexSubImage2D(an,j,It,pt,lt,ot,ae,_e);ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else hn?k.isDataTexture||k.isData3DTexture?W.texSubImage3D(an,j,It,pt,Ft,ae,_e,We,Lt,ht,Gt.data):ne.isCompressedArrayTexture?W.compressedTexSubImage3D(an,j,It,pt,Ft,ae,_e,We,Lt,Gt.data):W.texSubImage3D(an,j,It,pt,Ft,ae,_e,We,Lt,ht,Gt):k.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,j,It,pt,ae,_e,Lt,ht,Gt.data):k.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,j,It,pt,Gt.width,Gt.height,Lt,Gt.data):W.texSubImage2D(W.TEXTURE_2D,j,It,pt,ae,_e,Lt,ht,Gt);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ct),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,wn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ln),W.pixelStorei(W.UNPACK_SKIP_ROWS,Tn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,en),j===0&&ne.generateMipmaps&&W.generateMipmap(an),ee.unbindTexture()},this.copyTextureToTexture3D=function(k,ne,fe=null,b=null,P=0){return k.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,b=arguments[1]||null,k=arguments[2],ne=arguments[3],P=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,ne,fe,b,P)},this.initRenderTarget=function(k){Ie.get(k).__webglFramebuffer===void 0&&C.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?C.setTextureCube(k,0):k.isData3DTexture?C.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?C.setTexture2DArray(k,0):C.setTexture2D(k,0),ee.unbindTexture()},this.resetState=function(){L=0,F=0,U=null,ee.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var hp=new dn,oh=new Z,Zi=class extends Ea{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Wt(e,3)),this.setAttribute("uv",new Wt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new $s(t,6,1);return this.setAttribute("instanceStart",new $i(i,3,0)),this.setAttribute("instanceEnd",new $i(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new $s(t,6,1);return this.setAttribute("instanceColorStart",new $i(i,3,0)),this.setAttribute("instanceColorEnd",new $i(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ba(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),hp.setFromBufferAttribute(t),this.boundingBox.union(hp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)oh.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(oh)),oh.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(oh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Ze.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new dt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ii.line={uniforms:Fa.merge([Ze.common,Ze.fog,Ze.line]),vertexShader:`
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
		`};var Ks=class extends ni{constructor(e){super({type:"LineMaterial",uniforms:Fa.clone(ii.line.uniforms),vertexShader:ii.line.vertexShader,fragmentShader:ii.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Xd=new Zt,dp=new Z,up=new Z,Bn=new Zt,zn=new Zt,cs=new Zt,qd=new Z,$d=new wt,Hn=new Ta,fp=new Z,ah=new dn,ch=new hi,ls=new Zt,hs,Nr;function pp(n,e,t){return ls.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),ls.multiplyScalar(1/ls.w),ls.x=Nr/t.width,ls.y=Nr/t.height,ls.applyMatrix4(n.projectionMatrixInverse),ls.multiplyScalar(1/ls.w),Math.abs(Math.max(ls.x,ls.y))}function Vy(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,c=o;a<c;a++){Hn.start.fromBufferAttribute(s,a),Hn.end.fromBufferAttribute(r,a),Hn.applyMatrix4(t);let d=new Z,u=new Z;hs.distanceSqToSegment(Hn.start,Hn.end,u,d),u.distanceTo(d)<Nr*.5&&e.push({point:u,pointOnLine:d,distance:hs.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Gy(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,c=a.attributes.instanceStart,d=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count),h=-e.near;hs.at(1,cs),cs.w=1,cs.applyMatrix4(e.matrixWorldInverse),cs.applyMatrix4(i),cs.multiplyScalar(1/cs.w),cs.x*=r.x/2,cs.y*=r.y/2,cs.z=0,qd.copy(cs),$d.multiplyMatrices(e.matrixWorldInverse,o);for(let f=0,m=u;f<m;f++){if(Bn.fromBufferAttribute(c,f),zn.fromBufferAttribute(d,f),Bn.w=1,zn.w=1,Bn.applyMatrix4($d),zn.applyMatrix4($d),Bn.z>h&&zn.z>h)continue;if(Bn.z>h){let T=Bn.z-zn.z,w=(Bn.z-h)/T;Bn.lerp(zn,w)}else if(zn.z>h){let T=zn.z-Bn.z,w=(zn.z-h)/T;zn.lerp(Bn,w)}Bn.applyMatrix4(i),zn.applyMatrix4(i),Bn.multiplyScalar(1/Bn.w),zn.multiplyScalar(1/zn.w),Bn.x*=r.x/2,Bn.y*=r.y/2,zn.x*=r.x/2,zn.y*=r.y/2,Hn.start.copy(Bn),Hn.start.z=0,Hn.end.copy(zn),Hn.end.z=0;let _=Hn.closestPointToPointParameter(qd,!0);Hn.at(_,fp);let x=Md.lerp(Bn.z,zn.z,_),p=x>=-1&&x<=1,M=qd.distanceTo(fp)<Nr*.5;if(p&&M){Hn.start.fromBufferAttribute(c,f),Hn.end.fromBufferAttribute(d,f),Hn.start.applyMatrix4(o),Hn.end.applyMatrix4(o);let T=new Z,w=new Z;hs.distanceSqToSegment(Hn.start,Hn.end,w,T),t.push({point:w,pointOnLine:T,distance:hs.origin.distanceTo(w),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var ds=class extends Xt{constructor(e=new Zi,t=new Ks({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)dp.fromBufferAttribute(t,o),up.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+dp.distanceTo(up);let r=new $s(s,2,1);return e.setAttribute("instanceDistanceStart",new $i(r,1,0)),e.setAttribute("instanceDistanceEnd",new $i(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;hs=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;Nr=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ch.copy(a.boundingSphere).applyMatrix4(o);let d;if(i)d=Nr*.5;else{let h=Math.max(s.near,ch.distanceToPoint(hs.origin));d=pp(s,h,c.resolution)}if(ch.radius+=d,hs.intersectsSphere(ch)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ah.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=Nr*.5;else{let h=Math.max(s.near,ah.distanceToPoint(hs.origin));u=pp(s,h,c.resolution)}ah.expandByScalar(u),hs.intersectsBox(ah)!==!1&&(i?Vy(this,t):Gy(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Xd),this.material.uniforms.resolution.value.set(Xd.z,Xd.w))}};var xp=180/Math.PI,Fr=1e-4,mp=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,Zd=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,Ha=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,gp=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,vp=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function hh(n,e){let t=n.o.clone().sub(e.o),i=new Z().crossVectors(n.d,e.d),s=i.length();return s<Fr?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var Wy=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},lh=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*xp;function Jd(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(Zd(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function yp(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let h=n[3*u],f=n[3*u+1],m=n[3*u+2];for(let l=0;l<i;l+=s){let _=e[3*l]-h,x=e[3*l+1]-f,p=e[3*l+2]-m,M=_*_+x*x+p*p;M<r&&(r=M,o=u,a=l)}}let c=new Z(n[3*o],n[3*o+1],n[3*o+2]),d=new Z(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:c,q:d,approx:s>1}}var Xy={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Va(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=Xy[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function qy(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*xp,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=Jd(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function $y(n,e,t,i){let s=hh(t,i),r=Ha(n),o=Ha(e),a,c=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[d,u]=Jd(n,t.d,t.o),[h,f]=Jd(e,t.d,t.o),m=Math.max(0,h-u,d-f),l=Math.max(Math.abs(f-d),Math.abs(u-h)),_=[["Centre distance",s]];return m>1e-6&&_.push(["Axial gap",m]),_.unshift(["Minimum distance",Math.hypot(a,m)]),_.push(["Maximum distance",Math.hypot(c,l)]),_}function Yy(n,e){let t=gp(n),i=gp(e),s=mp(n),r=mp(e),o=vp(n),a=vp(e),c=Zd(n),d=Zd(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-Fr?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",lh(t.n,i.n),"\xB0"],...za(n,e)];let u=t||i,h=t?r||a:s||o,f=t?e:n;if(u&&h){let x=Math.abs(h.d.dot(u.n));if(x<Fr){let p=Math.abs(h.o.clone().sub(u.o).dot(u.n)),M=Ha(f);return M?[["Minimum distance",Math.max(0,p-M)],["Centre distance",p],["Maximum distance",p+M]]:[["Distance",p]]}return x>1-Fr&&f.kind==="edge"&&f.type==="c"?[["Distance",Math.abs(f.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-lh(h.d,u.n),"\xB0"],...za(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-Fr?$y(n,e,s,r):[["Angle between axes",lh(s.d,r.d),"\xB0"],["Axis distance",hh(s,r)],...za(n,e)];let m=x=>x.kind==="point"?x.p:null,l=m(n),_=m(e);if(l&&(r||a)||_&&(s||o)){let x=l||_,p=l?r||a:s||o,M=l?e:n,T=Wy(x,p),w=Ha(M);return w?[["Minimum distance",Math.abs(T-w)],["Distance to axis",T],["Maximum distance",T+w]]:[["Distance",T]]}if(l&&i||_&&t){let x=l||_,p=t||i;return[["Distance",Math.abs(x.clone().sub(p.o).dot(p.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-Fr?[["Distance",hh(o,a)]]:[["Angle",lh(o.d,a.d),"\xB0"],...za(n,e)];if(o&&r||a&&s){let x=o||a,p=s||r;if(Math.abs(x.d.dot(p.d))>1-Fr){let M=s?n:e,T=hh(x,p);return[["Minimum distance",Math.max(0,T-Ha(M))],["Distance to axis",T]]}}if(c&&d){let x=[["Centre distance",c.distanceTo(d)]],p=d.clone().sub(c);return x.push(["\u0394x",p.x],["\u0394y",p.y],["\u0394z",p.z]),x}return za(n,e)}function za(n,e){if(!n.pts||!e.pts)return[];let t=yp(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function jd(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:qy(n[0])};if(n.length===2){let s=Yy(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let c=a.p.clone().sub(o.p);return{rows:[["Distance",c.length()],["\u0394x",c.x],["\u0394y",c.y],["\u0394z",c.z]],line:r}}if(s.some(c=>/^Minimum/.test(c[0]))&&o.pts&&a.pts){let c=yp(o.pts,a.pts);c.d>1e-6&&(r=[c.p,c.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function _p(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,d=e[o+2]*3,u=n[a],h=n[a+1],f=n[a+2],m=n[c],l=n[c+1],_=n[c+2],x=n[d],p=n[d+1],M=n[d+2];t+=(u*(l*M-_*p)-h*(m*M-_*x)+f*(m*p-l*x))/6;let T=m-u,w=l-h,B=_-f,L=x-u,F=p-h,U=M-f;i+=Math.hypot(w*U-B*F,B*L-T*U,T*F-w*L)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}function bp(n){let e=n.map(t=>{let i=t[0]==="!";return[i,new RegExp("^"+(i?t.slice(1):t).replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$","is")]});return(...t)=>{let i=!1;for(let[s,r]of e)t.some(o=>o&&r.test(o))&&(i=!s);return i}}var ct=Z,Or=Math.PI,dh=30*Or/180;function Zy(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let c=0;c<t;c++){let d=i[3*c],u=i[3*c+1],h=i[3*c+2],f=Math.imul(Math.imul(Math.imul(d,73856093)^u,19349663)^h,83492791);for(f=(f^f>>>15)&s-1;r[f]>=0;f=f+1&s-1){let m=r[f];if(i[3*m]===d&&i[3*m+1]===u&&i[3*m+2]===h)break}r[f]<0?r[f]=c:a++,o[c]=r[f]}return a?Uint32Array.from(e,c=>o[c]):e}function Jy(n,e,t=null,i=null){let s=Zy(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),c=new Float32Array(r*3),d=Math.cos(35*Or/180);for(let U=0;U<r;U++){let E=s[3*U]*3,y=s[3*U+1]*3,O=s[3*U+2]*3,V=n[y]-n[E],G=n[y+1]-n[E+1],J=n[y+2]-n[E+2],oe=n[O]-n[E],Y=n[O+1]-n[E+1],de=n[O+2]-n[E+2],se=G*de-J*Y,xe=J*oe-V*de,me=V*Y-G*oe,ye=Math.hypot(se,xe,me)||1;a[3*U]=se,a[3*U+1]=xe,a[3*U+2]=me,c[3*U]=se/ye,c[3*U+1]=xe/ye,c[3*U+2]=me/ye}let u=new Uint32Array(o+1);for(let U=0;U<s.length;U++)u[s[U]+1]++;for(let U=0;U<o;U++)u[U+1]+=u[U];let h=u.slice(0,o),f=new Uint32Array(s.length);for(let U=0;U<s.length;U++)f[h[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,l=[0,0,0];t&&t.forEach((U,E)=>{U.v?.length&&m.fill(E,U.t0,U.t0+U.n)});let _=(U,E)=>{let y=c[3*U],O=c[3*U+1],V=c[3*U+2],G=m&&m[U]>=0?t[m[U]]:null,J=0,oe=0,Y=0;if(G){let de=G.v,se=n[3*E]-de[0],xe=n[3*E+1]-de[1],me=n[3*E+2]-de[2];if(G.type==="p")J=de[3],oe=de[4],Y=de[5];else if(G.type==="s")J=se,oe=xe,Y=me;else{let Be=se*de[3]+xe*de[4]+me*de[5];J=se-Be*de[3],oe=xe-Be*de[4],Y=me-Be*de[5];let q=Math.hypot(J,oe,Y);if(q<.001)J=oe=Y=0;else if(G.type==="k"){let K=Math.sign(Be)*Math.sin(Math.abs(de[6])),ce=Math.cos(de[6])/q;J=J*ce-K*de[3],oe=oe*ce-K*de[4],Y=Y*ce-K*de[5]}else if(G.type==="t"){let K=de[6]/q;J=se-J*K,oe=xe-oe*K,Y=me-Y*K}}let ye=Math.hypot(J,oe,Y),Ce=ye&&(J*y+oe*O+Y*V)/ye;if(Math.abs(Ce)>.5){let Be=Math.sign(Ce)/ye;return l[0]=J*Be,l[1]=oe*Be,l[2]=Y*Be,l}}return l[0]=y,l[1]=O,l[2]=V,l},x=U=>{let E=U-U%3,y=s[U]*3,O=s[E+(U+1)%3]*3,V=s[E+(U+2)%3]*3,G=n[O]-n[y],J=n[O+1]-n[y+1],oe=n[O+2]-n[y+2],Y=n[V]-n[y],de=n[V+1]-n[y+1],se=n[V+2]-n[y+2];return Math.atan2(Math.hypot(J*se-oe*de,oe*Y-G*se,G*de-J*Y),G*Y+J*de+oe*se)},p=new Uint32Array(s.length),M=[],T=[],w=new Float32Array(Math.max(9,o*3*1.5)|0),B=new Float32Array(w.length),L=0;for(let U=0;U<o;U++){M.length=0,T.length=0;let E=L;for(let y=u[U];y<u[U+1];y++){let O=f[y],V=O/3|0,G=0;for(;G<M.length;G++){let Y=M[G];if(c[3*V]*c[3*Y]+c[3*V+1]*c[3*Y+1]+c[3*V+2]*c[3*Y+2]>=d)break}G===M.length&&(M.push(V),T.push(0,0,0));let J=x(O),oe=_(V,U);T[3*G]+=J*oe[0],T[3*G+1]+=J*oe[1],T[3*G+2]+=J*oe[2],p[O]=E+G}if((L+M.length)*3>w.length){let y=O=>{let V=new Float32Array(O.length*2);return V.set(O),V};w=y(w),B=y(B)}for(let y=0;y<M.length;y++){let O=T[3*y],V=T[3*y+1],G=T[3*y+2],J=Math.hypot(O,V,G)||1,oe=3*L++;w[oe]=n[3*U],w[oe+1]=n[3*U+1],w[oe+2]=n[3*U+2],B[oe]=O/J,B[oe+1]=V/J,B[oe+2]=G/J,i?.push(U)}}let F=new cn;return F.setAttribute("position",new Qt(w.slice(0,3*L),3)),F.setAttribute("normal",new Qt(B.slice(0,3*L),3)),F.setIndex(new Qt(L>65535?p:Uint16Array.from(p),1)),F.computeBoundingSphere(),F}function Ga(n){return new Zi().setPositions(n)}var wp=new Zi,Wa=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],Kd="#b3122e";function Mp(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?Ga(e.edges):null,i=()=>t||(t=(()=>{let r=new cn;return r.setAttribute("position",new Qt(e.pos,3)),r.setIndex(new Qt(e.idx,1)),e.crease=new br(r,e.res?50:30).attributes.position.array,Ga(e.crease)})()),s=e.res?[]:null;return{geom:Jy(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?Ga(e.soft):null}})}function uh(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((h,f)=>t.fill(f,h.t0,h.t0+h.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let h=0;h<e;h++){let f=s[3*h]*3,m=s[3*h+1]*3,l=s[3*h+2]*3,_=i[m]-i[f],x=i[m+1]-i[f+1],p=i[m+2]-i[f+2],M=i[l]-i[f],T=i[l+1]-i[f+1],w=i[l+2]-i[f+2],B=x*w-p*T,L=p*M-_*w,F=_*T-x*M,U=Math.hypot(B,L,F)||1;r[3*h]=B/U,r[3*h+1]=L/U,r[3*h+2]=F/U,o[h]=U/2}let a=new Map;for(let h=0;h<e;h++)for(let f=0;f<3;f++){let m=s[3*h+f],l=s[3*h+(f+1)%3],_=m<l?m*4294967296+l:l*4294967296+m,x=a.get(_);x?x.push(h):a.set(_,[h])}t.fill(-1);let c=[],d=Math.cos(30*Or/180),u=[];for(let h=0;h<e;h++){if(t[h]>=0)continue;let f=c.length,m=[],l=!0,_=0;for(t[h]=f,u.push(h);u.length;){let p=u.pop();m.push(p),_+=o[p],r[3*p]*r[3*h]+r[3*p+1]*r[3*h+1]+r[3*p+2]*r[3*h+2]<.99995&&(l=!1);for(let M=0;M<3;M++){let T=s[3*p+M],w=s[3*p+(M+1)%3],B=T<w?T*4294967296+w:w*4294967296+T;for(let L of a.get(B))t[L]<0&&r[3*p]*r[3*L]+r[3*p+1]*r[3*L+1]+r[3*p+2]*r[3*L+2]>=d&&(t[L]=f,u.push(L))}}let x=s[3*h]*3;c.push(l?{tris:Uint32Array.from(m),type:"p",size:_,v:[i[x],i[x+1],i[x+2],r[3*h],r[3*h+1],r[3*h+2]]}:{tris:Uint32Array.from(m),type:"o",size:_,v:[]})}return n._faces={list:c,tri:t,cad:!1}}function Sp(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var Ep={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},jy=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],Ky=n=>Ep[n.mat]||Ep[(jy.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function fh(n,e={}){Ut.enabled=!1;let t=new Ao({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=Ri,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new Vs,r=new In(30,1,.1,5e3),o=new Es(-1,1,1,-1,.1,5e3),a=r,c={hemi:.52*Or,sun:.72*Or,fill:.2*Or},d=new Er(16777215,7038560,c.hemi),u=new qs(16775923,c.sun),h=new qs(14674175,c.fill);s.add(d,u,u.target,h,h.target),t.shadowMap.type=yo,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let f=new ai(new ct(0,0,-1),1e9),m=new gn,l=new gn,_=new gn;s.add(m,l,_);let x={value:0},p={value:0},M={value:0},T=v=>{let I=new Gs(Object.assign({metalness:.15,roughness:.42,side:Pn,clippingPlanes:[f],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},v));return I.onBeforeCompile=A=>{Object.assign(A.uniforms,{faceK:x,faceC:p,faceHi:M}),A.vertexShader=`uniform float faceK, faceC, faceHi;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`{ float top = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
        if ( top > 0.8 ) outgoingLight *= ( 0.8 + 0.2 * ( 1.0 - exp( ( 0.8 - top ) * 5.0 ) ) ) / top; }
      #include <opaque_fragment>`)},I},w={lo:{value:0},hi:{value:1},amp:{value:0}},B=new Map;function L(v){if(B.has(v))return B.get(v);let I=T({color:"#ffffff",metalness:0,roughness:.8}),A=I.onBeforeCompile;return B.set(v,I),I.customProgramCacheKey=()=>"cv-result",I.onBeforeCompile=H=>{A(H),Object.assign(H.uniforms,{rLo:w.lo,rHi:w.hi,rLim:{value:v},rAmp:w.amp}),H.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let pe=Wa.length-1,Se=Ue=>{let ze=new _t(Ue);return`vec3(${[ze.r,ze.g,ze.b].map(Le=>Le.toFixed(5)).join()})`};H.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${Se(Wa[0])}; ${Wa.slice(1).map((Ue,ze)=>`c = mix( c, ${Se(Ue)}, clamp( t * ${pe}.0 - ${ze}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+H.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${Se(Kd)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},I}let F=()=>t.getPixelRatio(),U=.06,E={value:0},y={value:0},O={value:0},V=v=>{let I=new Ks(Object.assign({side:Pn,color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[f]},v));return I.onBeforeCompile=A=>{Object.assign(A.uniforms,{lineBias:E,lineK:y,lineHi:O}),A.vertexShader=`uniform float lineBias, lineK, lineHi;
`+A.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},I},G=V({transparent:!1}),J=V({transparent:!1}),oe=new Map,Y=[G,J],de=(v,I)=>Object.assign(I,{stencilWrite:!0,stencilRef:v,stencilFuncMask:v,stencilWriteMask:v,stencilFunc:Mo,stencilFail:Ci,stencilZFail:Ci,stencilZPass:Js}),se=new _t("#4c5c62"),xe=new Map;function me(v){let I=v.toFixed(3),A=xe.get(I);if(A)return A;let H=pe=>{let Se=T({color:"#ffffff",transparent:!0,...pe}),Ue=Se.onBeforeCompile;return Se.customProgramCacheKey=()=>"cv-glass",Se.onBeforeCompile=ze=>{Ue(ze),Object.assign(ze.uniforms,{gOp:{value:v},gCol:{value:se}}),ze.fragmentShader=`uniform float gOp; uniform vec3 gCol;
`+ze.fragmentShader.replace("#include <opaque_fragment>",`{ float turn = 1.0 - abs( dot( normalize( vViewPosition ), normal ) );
          outgoingLight = gCol; diffuseColor.a = gOp * ( 0.55 + 3.2 * turn * turn * turn ); }
        #include <opaque_fragment>`)},Se};return A={pre:H({colorWrite:!1,depthWrite:!0}),face:de(64,H({depthWrite:!1})),line:de(128,V({color:se,opacity:Math.min(.75,.1+3.6*v)}))},Y.push(A.line),oe.set(A.line,.9),A.line.resolution.copy(G.resolution),A.line.linewidth=.9*F(),xe.set(I,A),A}let ye=T({color:3126106}),Ce=T({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),Be=(v,I)=>new ki({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:yr,side:v,clippingPlanes:[f],stencilFail:I,stencilZFail:I,stencilZPass:I}),q=Be(vn,Ua),K=Be(vi,Na),ce=new Yi(1,1),he=V({transparent:!1,depthWrite:!0,clippingPlanes:[]});Y.push(he);let Xe=new ds(new Zi,he),He=new ds(new Zi,J);for(let v of[Xe,He])v.renderOrder=1e7,v.frustumCulled=!1,v.visible=!1,s.add(v);let Re=new gn;s.add(Re);let Ve=(v,I)=>T({color:v,emissive:v,emissiveIntensity:.35,transparent:!0,opacity:I,depthWrite:!1,polygonOffsetUnits:-4}),Je=Ve(15764480,.85),bt=Ve(16101441,.45),W=Ve(16761963,.32),Ht=V({color:15227148,transparent:!1}),mt=V({color:16097024,transparent:!1});Y.push(Ht,mt);let N={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new ct(1,0,0),at:0,flip:!1,preset:-1},ee={target:new ct,dist:100,q:new ti,R:50,C:new ct},De=new dn,Ie=new ct,C=[],S=null,z=[],ve=null,re=!0,ge=[-1,1],et=!1,Oe={},Ne=(v,I)=>(Oe[v]||[]).forEach(A=>A(I)),yt=()=>{re=!0,Ne("change")};function Fe(){let v=getComputedStyle(n),I=(A,H)=>v.getPropertyValue(A).trim()||H;s.background=new _t(e.background||I("--cv-view","#dfe3e8")),G.color.set(I("--cv-edge","#2b3033")),J.color.set(I("--cv-soft-edge","#9aa3a8")),he.color.set(I("--cv-cut","#000000")),se.set(le(s.background)<.25?"#b4c6cc":"#43535a");for(let A of xe.values())A.line.color.copy(se);ke(),Ne("theme")}let Ke=.42,at=.27,le=v=>.2126*v.r+.7152*v.g+.0722*v.b;function be(v,I){let A=new _t(v),H=le(A);if(!I||H>=Ke)return A;let pe=at+H*(Ke-at)/Ke-H;return A.setRGB(Math.min(1,A.r+pe),Math.min(1,A.g+pe),Math.min(1,A.b+pe))}function ke(){let v=le(s.background)<.25;for(let I of z)I.sm.color.copy(be(I.p.c,v)),I.vc&&I.vcM.color.copy(be(I.vc,v)),I.capMat.color.copy(be(I.vc||I.p.c,v&&!N.photo)).multiplyScalar(.92),N.photo&&I.capMat.color.convertSRGBToLinear();re=!0}let Ge=null;function $e(){let v=new Vs,I=new wr(100,32,16),A=I.attributes.position,H=[];for(let ze=0;ze<A.count;ze++){let Le=.5+.5*A.getZ(ze)/100;H.push(.16+.5*Le,.17+.5*Le,.19+.52*Le)}I.setAttribute("color",new Wt(H,3)),v.add(new Xt(I,new ki({vertexColors:!0,side:vn})));let pe=(ze,Le,Ee,Ye,it,vt)=>{let st=new Xt(new Yi(ze,Le),new ki({color:new _t(vt,vt,vt),side:Pn}));st.position.set(Ee,Ye,it),st.lookAt(0,0,0),v.add(st)};pe(60,40,0,40,70,6),pe(40,30,-70,-30,20,3),pe(40,30,75,-20,10,2.5),pe(80,20,0,60,-60,1.2);let Se=new js(t),Ue=Se.fromScene(v,.035).texture;return Se.dispose(),Ue}function X(v){let[I,A,H]=Ky(v);return new Mr({color:new _t(I||v.c).convertSRGBToLinear(),metalness:A,roughness:H,clearcoat:A?0:.25,clearcoatRoughness:.4,transparent:v.a<1,opacity:v.a,depthWrite:v.a>=1,side:Pn,clippingPlanes:[f],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Te(v){N.photo=!!v,v&&!Ge&&(Ge=$e()),t.toneMapping=v?_o:xi,t.toneMappingExposure=.85,t.outputColorSpace=v?On:Ri,t.shadowMap.enabled=v,s.environment=v?Ge:null,u.castShadow=v,u.intensity=v?1.5:c.sun,d.intensity=v?.25:c.hemi,h.intensity=v?0:c.fill;for(let I of z)v&&!I.pm&&(I.pm=X(I.p)),I.base=v?I.pm:I.sm,I.mat!==ye&&(I.mat=I.base),I.mesh.material=I.mat,I.mesh.castShadow=I.mesh.receiveShadow=v&&I.p.a>=1;ke(),s.traverse(I=>{I.material&&(I.material.needsUpdate=!0)}),Ot(),Pe()}let Q={l:0,r:0,t:0,b:0};function Me(v={}){Object.assign(Q,{l:0,r:0,t:0,b:0},v),Pe()}function Pe(){let v=n.clientWidth||1,I=n.clientHeight||1,A=v/I,H=new ct(0,0,1).applyQuaternion(ee.q),pe=ee.dist*Math.tan(dh/2),Se=ee.R*(1+1.3*N.explode)*(b()?2:1);a=N.ortho?o:r;let Ue=ee.target.distanceTo(ee.C),ze=N.ortho?Math.max(ee.dist,4*Se+Ue):ee.dist;a.position.copy(ee.target).addScaledVector(H,ze),a.quaternion.copy(ee.q);let Le=ze+H.dot(new ct().subVectors(ee.target,ee.C));N.ortho?Object.assign(o,{left:-pe*A,right:pe*A,top:pe,bottom:-pe,near:Math.max(.01,Le-3*Se),far:Le+4*Se}):Object.assign(r,{aspect:A,near:Le>3.2*Se?Le-3*Se:Math.max(.05,Math.min(ze,Math.max(Le,0))/300),far:Le+4*Se}),Q.r||Q.l||Q.t||Q.b?a.setViewOffset(v,I,(Q.r-Q.l)/2,(Q.b-Q.t)/2,v,I):a.view&&a.clearViewOffset(),a.updateProjectionMatrix(),a.updateMatrixWorld();let Ee=3*2*Math.tan(dh/2)/I;if(E.value=N.ortho?Ee*ee.dist:0,y.value=N.ortho?0:Ee,O.value=Math.min(.004*Se,U),p.value=E.value/3,x.value=y.value/3,M.value=5*O.value,u.position.copy(a.position).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,0),-.4*ze).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,1),.6*ze),u.target.position.copy(ee.target),u.target.updateMatrixWorld(),h.position.copy(a.position).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,0),.7*ze).addScaledVector(new ct().setFromMatrixColumn(a.matrixWorld,1),-.3*ze),h.target.position.copy(ee.target),h.target.updateMatrixWorld(),N.photo){let Ye=u.shadow.camera;Ye.left=Ye.bottom=-1.3*Se,Ye.right=Ye.top=1.3*Se,Ye.near=.1,Ye.far=2*ze+6*Se,Ye.updateProjectionMatrix()}yt()}let qe=()=>2*ee.dist*Math.tan(dh/2)/(n.clientHeight||1),ut=v=>new ct().setFromMatrixColumn(a.matrixWorld,v);function Nt(v,I,A){let H=qe();if(A&&!N.ortho){let pe=new ct().subVectors(A,a.position).dot(ut(2))*-1;pe>0&&(H*=pe/ee.dist)}ee.target.addScaledVector(ut(0),-v*H).addScaledVector(ut(1),I*H),Pe()}function Vt(v,I,A,H){if(H){let vt=Math.min(Math.max(ee.dist*v,ee.R*.002),ee.R*30),st=vt/ee.dist;ee.target.sub(H).multiplyScalar(st).add(H),ee.dist=vt,Pe();return}let pe=i.getBoundingClientRect(),Se=pe.left+(pe.width+Q.l-Q.r)/2,Ue=pe.top+(pe.height+Q.t-Q.b)/2,ze=(I??Se)-Se,Le=(A??Ue)-Ue,Ee=Math.min(Math.max(ee.dist*v,ee.R*.01),ee.R*30),Ye=1-Ee/ee.dist,it=qe();ee.target.addScaledVector(ut(0),ze*it*Ye).addScaledVector(ut(1),-Le*it*Ye),ee.dist=Ee,Pe()}let Mt=[new ct(1,0,0),new ct(0,1,0),new ct(0,0,1)],sn=new ti,qt=new ti;function fs(v,I,A){qt.copy(ee.q).invert(),ee.q.multiply(sn.setFromAxisAngle(Mt[1],v)).multiply(sn.setFromAxisAngle(Mt[0],I)).normalize(),A&&ee.target.sub(A).applyQuaternion(qt.premultiply(ee.q)).add(A),Pe()}function _i(v){ee.q.multiply(sn.setFromAxisAngle(Mt[2],v)).normalize(),Pe()}function Wn(v,I,A){ee.q.setFromRotationMatrix(new wt().makeBasis(v,I,A))}let Kt={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function ln(v,I){let A=new ct(...v).normalize(),H=new ct(...I||(Math.abs(A.z)>.99?[0,A.z>0?1:-1,0]:[0,0,1]));Math.abs(A.z)>.99&&!I&&H.set(0,1,0);let pe=new ct().crossVectors(H,A).normalize();H.crossVectors(A,pe),Wn(pe,H,A)}function _n(v,I){if(Array.isArray(v))ln(v);else if(Kt[v])ln(Kt[v]);else return!1;return I?Pe():Xn(),!0}function si(){let v=new wt().makeRotationFromQuaternion(ee.q),I=(Se,Ue)=>{let ze=-1;for(let Le=0;Le<3;Le++)Le!==Ue&&(ze<0||Math.abs(Se.getComponent(Le))>Math.abs(Se.getComponent(ze)))&&(ze=Le);return[new ct().setComponent(ze,Se.getComponent(ze)<0?-1:1),ze]},[A,H]=I(new ct().setFromMatrixColumn(v,2),-1),[pe]=I(new ct().setFromMatrixColumn(v,1),H);Wn(new ct().crossVectors(pe,A),pe,A),Pe()}function Xn(v){let I=v?new Set(We(v)):null;m.updateMatrixWorld(!0),De.makeEmpty();for(let tt of z)tt.holder.visible&&(!I||I.has(tt.k))&&De.expandByObject(tt.mesh);De.isEmpty()&&De.setFromObject(m),De.isEmpty()&&De.set(new ct(-50,-50,-50),new ct(50,50,50)),ee.target.copy(De.getCenter(new ct));let A=n.clientHeight||1,H=Math.max(80,(n.clientWidth||1)-Q.l-Q.r),pe=Math.max(80,A-Q.t-Q.b),Se=H/pe,Ue=new wt().makeRotationFromQuaternion(ee.q),ze=new ct().setFromMatrixColumn(Ue,0),Le=new ct().setFromMatrixColumn(Ue,1),Ee=new ct().setFromMatrixColumn(Ue,2),Ye=Math.tan(dh/2)*pe/A,it=1.08,vt=new ct,st=0;for(let tt=0;tt<8;tt++){vt.set(tt&1?De.max.x:De.min.x,tt&2?De.max.y:De.min.y,tt&4?De.max.z:De.min.z).sub(ee.target);let Qe=Math.max(Math.abs(vt.dot(Le)),Math.abs(vt.dot(ze))/Se)*it;st=Math.max(st,N.ortho?Qe/Ye:Qe/Ye+vt.dot(Ee))}ee.dist=Math.max(st,.001),Pe()}let bn=()=>[Math.max(80,(n.clientWidth||1)-Q.l-Q.r),Math.max(80,(n.clientHeight||1)-Q.t-Q.b)],Ji=()=>Math.min(...bn())*qe();function Kn(v,I){ee.target.set(...v),ee.dist*=I/Ji(),Pe()}let Qn=null,qn=null;function Ui(v=!1){let I=f.normal.clone().negate(),A=new ct,H=new ct;Math.abs(I.z)<.7?(H.set(0,0,1),A.crossVectors(H,I).normalize(),H.crossVectors(I,A)):(H.set(0,1,0),A.crossVectors(H,I).normalize(),H.crossVectors(I,A)),Wn(A,H,I),qn=ee.q.clone(),N.ortho=!0,v?Xn():Pe()}function ji(v,I,A){if(!I)return A.set(0,0,0);let H=v.p.e;return Array.isArray(H)?A.set(H[0],H[1],H[2]).multiplyScalar(I):A.copy(v.center).sub(Ie).multiplyScalar(1.2*I)}function Ni(v,I){for(let Ee of[m,l,_])for(;Ee.children.length;)Ee.remove(Ee.children[0]);let A=new Map(z.map(Ee=>[Ee.p.n,Ee.on]));z=[],Rt=[],ve=null,Jt=[],Un=null,Fi();let H=Mp(v),pe={};C=[];let Se=new Map;for(let Ee of v.bodies||[]){let Ye=Ee.joint||null,it={n:Ee.n,N:null,parent:Se.get(Ee.parent)||null,joint:Ye,q:Ye?Ye.home??0:0,M:new wt,kids:[]};Ye&&(it.o=new ct(...Ye.o),it.d=new ct(...Ye.d).normalize()),C.push(it),Se.set(Ee.n,it),it.parent?.kids.push(it)}ht(!1),v.parts.forEach((Ee,Ye)=>{let it=Ee.c+"|"+Ee.a,vt=pe[it]||(pe[it]=T({color:Ee.c,transparent:Ee.a<1,opacity:Ee.a,depthWrite:Ee.a>=1})),st=new gn,tt=new gn,Qe=H[Ee.m],ft=v.meshes[Ee.m].pos;if(Ee.x){tt.matrixAutoUpdate=!1,tt.matrix.set(...Ee.x);let on=ft,g=Ee.x;ft=new Float32Array(on.length);for(let R=0;R<on.length;R+=3){let D=on[R],$=on[R+1],ie=on[R+2];ft[R]=g[0]*D+g[1]*$+g[2]*ie+g[3],ft[R+1]=g[4]*D+g[5]*$+g[6]*ie+g[7],ft[R+2]=g[8]*D+g[9]*$+g[10]*ie+g[11]}}let Et=N.photo?X(Ee):null,An=Et||vt,xt=new Xt(Qe.geom,An);xt.renderOrder=Ee.a<1?2:0,xt.castShadow=xt.receiveShadow=N.photo&&Ee.a>=1;let zt=new ds(wp,G),jt=Qe.soft?new ds(Qe.soft,J):null;zt.frustumCulled=!1,zt.renderOrder=1,jt&&(jt.frustumCulled=!1,jt.renderOrder=1);let Cn=new Xt(Qe.geom,q),Yn=new Xt(Qe.geom,K),fi=(Ee.t?Ye+v.parts.length:Ye)*3;Cn.renderOrder=fi+1,Yn.renderOrder=fi+2;let Ls=new ki({color:Ee.c,transparent:Ee.a<1,opacity:Ee.a<1?.3:1,depthWrite:Ee.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Mo,stencilFail:Js,stencilZFail:Js,stencilZPass:Js,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Pn,toneMapped:!1}),Ti=new Xt(ce,Ls);Ti.renderOrder=fi+3,Ti.onAfterRender=on=>on.clearStencil(),Ti.frustumCulled=!1,tt.add(xt,zt,Cn,Yn),jt&&tt.add(jt),st.add(tt),m.add(st),l.add(Ti);let oi=new ct(1/0,1/0,1/0),ss=new ct(-1/0,-1/0,-1/0);for(let on=0;on<ft.length;on+=3)oi.min(new ct(ft[on],ft[on+1],ft[on+2])),ss.max(new ct(ft[on],ft[on+1],ft[on+2]));z.push({k:Ye,p:Ee,g:Qe,holder:st,inner:tt,mesh:xt,line:zt,soft:jt,sb:Cn,sf:Yn,cap:Ti,capMat:Ls,mat:An,base:An,sm:vt,pm:Et,world:ft,idx:v.meshes[Ee.m].idx,src:v.meshes[Ee.m],center:oi.clone().add(ss).multiplyScalar(.5),lo:oi,hi:ss,off:new ct,on:I&&A.has(Ee.n)?A.get(Ee.n):Ee.o!==0})});for(let Ee of z)Ee.body=Se.get(Ee.p.k)||null,Ee.holder.matrixAutoUpdate=!1;let Ue=new Set(z.map(Ee=>Ee.p.g+`
`+(Ee.body?.n??"")));for(let Ee of z){let Ye=Ee.body?.parent;Ee.listedWith=Ye&&Ee.p.g&&Ue.has(Ee.p.g+`
`+Ye.n)?Ye:Ee.body}ke(),fe(),m.updateMatrixWorld(!0);let ze=new dn;for(let Ee of z)ze.expandByPoint(Ee.lo),ze.expandByPoint(Ee.hi);ze.isEmpty()&&ze.set(new ct(-1,-1,-1),new ct(1,1,1)),ze.getCenter(Ie);let Le=ze.getSize(new ct).length()||100;ee.C.copy(Ie),ee.R=Le/2,ce.dispose(),ce=new Yi(Le*3,Le*3);for(let Ee of z)Ee.cap.geometry=ce;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[v.units]||1),S=v,N.result=v.results?.length?Math.min(I&&N.result>=0?N.result:0,v.results.length-1):-1,N.result>=0&&Vr(N.result),v._tris=v.parts.reduce((Ee,Ye)=>Ee+(v.meshes[Ye.m]?.idx.length||0)/3,0),I?Ot():(Qn=null,N.axis="off",N.preset=-1,N.explode=0,Ot(),_n("iso")),Ne("load",v)}let k=new wt,ne=new wt;function fe(){for(let v of C){if(v.M.copy(v.parent?v.parent.M:k.identity()),!v.joint){v.N&&v.M.multiply(v.N);continue}let I=v.q-(v.joint.home??0);v.joint.type==="slide"?v.M.multiply(ne.makeTranslation(v.d.x*I,v.d.y*I,v.d.z*I)):v.M.multiply(ne.makeTranslation(v.o.x,v.o.y,v.o.z)).multiply(k.makeRotationAxis(v.d,I*Math.PI/180)).multiply(ne.makeTranslation(-v.o.x,-v.o.y,-v.o.z)),v.N&&v.M.multiply(v.N)}}let b=()=>C.some(v=>v.joint&&v.q!==(v.joint.home??0));function P(v,I){let A=typeof v=="number"?C.filter(pe=>pe.joint)[v]:C.find(pe=>pe.n===v||pe.joint?.n===v);if(!A?.joint)return!1;let H=A.joint;return A.q=Math.min(H.hi??1/0,Math.max(H.lo??-1/0,+I||0)),fe(),Ot(),Pe(),Ne("pose",A),!0}let j=!1;function ae(v){let I=b();for(let A of C)A.joint&&v[A.n]!==void 0&&(A.q=Math.min(A.joint.hi??1/0,Math.max(A.joint.lo??-1/0,+v[A.n]||0)));j=!0;try{fe(),Ot(),I!==b()&&Pe()}finally{j=!1}Ne("pose",null)}let _e=v=>(v.p.g?v.p.g+"/":"")+v.p.n;function We(v){if(v==null)return[];let I=[].concat(v),A=I.filter(Ue=>typeof Ue=="number"),H=I.filter(Ue=>typeof Ue=="string"),pe=H.length?bp(H):null,Se=new Set(A);return z.filter(Ue=>Se.has(Ue.k)||pe&&pe(_e(Ue),Ue.label?(Ue.p.g?Ue.p.g+"/":"")+Ue.label:"")).map(Ue=>Ue.k)}function lt(v,I=.08,A){let H=new Set(We(v));for(let pe of We(A))H.delete(pe);for(let pe of z)pe.gh=H.has(pe.k)?Math.max(.005,+I||.08):0;return Ot(),Fi(),[...H]}function ot(){if(z.some(v=>v.gh)){for(let v of z)v.gh=0;Ot(),Fi()}}function nt(v,{bare:I=[]}={}){let A=new Set(We(I)),H=new Map;for(let[pe,Se]of Object.entries(v||{}))for(let Ue of We(/^\d+$/.test(pe)?+pe:pe))H.set(Ue,Se);for(let pe of z)pe.vc=H.get(pe.k)||"",pe.noLine=!!(pe.vc&&A.has(pe.k)),pe.vc&&!pe.vcM&&(pe.vcM=T({color:pe.vc,metalness:.05,roughness:.6}));ke(),Ot()}function It(v){for(let A of C){let H=v?.[A.n];A.N=H?H.isMatrix4?H.clone():new wt().set(...H):null}let I=j;j=!0;try{fe(),Ot()}finally{j=I}}let pt=new Map,Ft=new gn;s.add(Ft);function Gt(v,{on:I,keep:A=!1}={}){let H=typeof I=="string"?C.find(Se=>Se.n===I):null,pe=Ft;return typeof I=="string"&&!H&&console.warn(`cadview: addLayer: no body "${I}"`),typeof I=="number"&&z[I]?pe=z[I].inner:H&&(pe=new gn,pe.matrixAutoUpdate=!1,pe.matrix.copy(H.M),Ft.add(pe)),pe.add(v),pt.set(v,{body:H,holder:pe}),re=!0,()=>{pt.delete(v)&&(pe.remove(v),H&&Ft.remove(pe),re=!0,A||v.traverse(Se=>{Se.geometry&&!z.some(Ue=>Ue.g.geom===Se.geometry)&&Se.geometry.dispose(),[].concat(Se.material||[]).forEach(Ue=>Ue.dispose())}))}}function Lt(){for(let v of[...pt.keys()]){let{body:I,holder:A}=pt.get(v);A.remove(v),I&&Ft.remove(A),pt.delete(v)}re=!0}function ht(v=!0){if(Lt(),!!v){for(let I of C)I.N=null;for(let I of z)I.vc="";ke(),fe(),Ot()}}function an(v){let I=z.map(pe=>pe.vc),A=C.map(pe=>pe.N),H=[...pt.keys()].map(pe=>[pe,pe.visible]);for(let pe of z)pe.vc="";for(let pe of C)pe.N=null;for(let[pe]of H)pe.visible=!1;ke(),fe();try{return v()}finally{z.forEach((pe,Se)=>{pe.vc=I[Se]}),C.forEach((pe,Se)=>{pe.N=A[Se]});for(let[pe,Se]of H)pe.visible=Se;ke(),fe(),Ot()}}let Ct=new Set,wn=0,Ln=0;function Tn(v){Ct.add(v);let I=A=>{if(Ln=0,et||!Ct.size)return;let H=Math.min(.1,Math.max(0,(A-wn)/1e3));wn=A;for(let pe of[...Ct])pe(H)===!0&&(re=!0);Ln=requestAnimationFrame(I)};return Ln||(wn=performance.now(),Ln=requestAnimationFrame(I)),()=>Ct.delete(v)}let en=v=>!!v&&!!v.on!==N.under,Rt=[],hn=new Map,Mn=v=>en(v)&&!v.see&&!v.vg&&!v.gh;function un(v){let I=hn.get(v.mat);return I||(I=v.mat.clone(),Object.assign(I,{transparent:!0,opacity:.07,depthWrite:!1}),hn.set(v.mat,I)),I}function fn(v,I,A=!1){if(A){let H=Rt.pop();if(!H)return!1;H.vg=!1}else{let H=Dn(v,I);if(!H)return!1;H.it.vg=!0,Rt.push(H.it)}return Ot(),Fi(),nr(tn(v,I)),!0}function $n(){if(Rt.length){for(let v of Rt)v.vg=!1;Rt=[];for(let v of hn.values())v.dispose();hn.clear(),Ot(),Fi()}}function bi(v){return v.seeM&&v.seeFor===v.mat||(v.seeM?.dispose(),v.seeFor=v.mat,v.seeM=v.mat.clone(),Object.assign(v.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),v.seeM}let Lo=v=>{let I=S.results[N.result];return I.limits?.[v.p.m]??I.limit??1e30},di=v=>N.result>=0&&!!v.src.res?.[N.result];function Vr(v){let I=S?.results?.[v];if(N.result=I?v:-1,I){w.lo.value=I.lo,w.hi.value=I.hi;let A=new Set;for(let H of z){let pe=H.src.res?.[v],Se=H.g;if(!pe||A.has(Se))continue;A.add(Se);let Ue=Se.geom.getAttribute("rv")||Se.geom.setAttribute("rv",new Qt(new Float32Array(Se.from.length),1)).getAttribute("rv");for(let Ee=0;Ee<Se.from.length;Ee++)Ue.array[Ee]=pe[Se.from[Ee]];Ue.needsUpdate=!0;let ze=Se.geom.getAttribute("rd")||Se.geom.setAttribute("rd",new Qt(new Float32Array(3*Se.from.length),3)).getAttribute("rd"),Le=H.src.mov?.[v];for(let Ee=0;Ee<Se.from.length;Ee++)for(let Ye=0;Ye<3;Ye++)ze.array[3*Ee+Ye]=Le?Le[3*Se.from[Ee]+Ye]:0;ze.needsUpdate=!0}}return I?.bends||(N.bend=!1),w.amp.value=N.bend?I.amp||1:0,Ot(),N.result}function Do(v){return N.bend=!!v,Vr(N.result),N.bend}function Uo(v,I){if(N.result<0)return null;let A=Dn(v,I);if(!A||!di(A.it)||!A.h.face||N.axis!=="off"&&A.h.face.normal.clone().transformDirection(A.it.mesh.matrixWorld).dot(Qi.ray.direction)>0)return null;let H=A.it.g.geom,pe=H.getAttribute("position"),Se=H.getAttribute("rv"),Ue=A.h.face,ze=A.it.mesh.worldToLocal(A.h.point.clone()),Le=new ct,Ee=[Ue.a,Ue.b,Ue.c].map(Ye=>new ct().fromBufferAttribute(pe,Ye));return gi.getBarycoord(ze,...Ee,Le)?Le.x*Se.getX(Ue.a)+Le.y*Se.getX(Ue.b)+Le.z*Se.getX(Ue.c):null}function Ot(){let v=N.axis!=="off";N.under&&z.every(A=>A.on)&&(N.under=!1,Ne("side","empty"));for(let A of z){ji(A,N.explode,A.off),A.holder.matrix.makeTranslation(A.off.x,A.off.y,A.off.z),A.body&&A.holder.matrix.premultiply(A.body.M),A.holder.matrixWorldNeedsUpdate=!0,A.holder.visible=en(A);let H=A.gh&&!A.vg?me(A.gh):null;A.mesh.material=A.vg?un(A):H?H.face:A.see?bi(A):A.vc?A.vcM:di(A)?L(Lo(A)):A.mat,H&&!A.gp&&(A.gp=new Xt(A.g.geom,H.pre),A.gp.renderOrder=20,A.inner.add(A.gp)),A.gp&&(A.gp.visible=!!H,H&&(A.gp.material=H.pre)),A.mesh.renderOrder=H?21:A.p.a<1?2:0,A.line.material=H?H.line:G,A.line.renderOrder=H?22:1,A.line.visible=H?!N.photo:N.edges&&!N.photo&&A.p.a>=1&&!A.see&&!A.vg&&!(A.vc&&A.noLine)&&!(N.bend&&di(A)),A.line.visible&&A.line.geometry===wp&&(A.line.geometry=A.g.edgesOf()),A.soft&&(A.soft.visible=A.line.visible&&N.tangent&&!H),A.sb.visible=A.sf.visible=v&&Mn(A),A.cap.visible=v&&Mn(A)}for(let{body:A,holder:H}of pt.values())A&&(H.matrix.copy(A.M),H.matrixWorldNeedsUpdate=!0);(Jt.some(A=>!en(z[A.k]))||Un&&!en(z[Un.k]))&&(Jt=Jt.filter(A=>en(z[A.k])),Un&&!en(z[Un.k])&&(Un=null),Fi(),Ne("selection",Jt));let I=new Map(z.map(A=>[A.p.n,en(A)]));for(let A of _.children)A.visible=I.has(A.userData.n)?I.get(A.userData.n):!N.under;if(!v)f.normal.set(0,0,-1),f.constant=1e9,Xe.visible=He.visible=!1;else{m.updateMatrixWorld(!0);let A=new dn().setFromObject(m),H=N.normal,pe=1/0,Se=-1/0;for(let Ye=0;Ye<8;Ye++){let it=H.x*(Ye&1?A.max.x:A.min.x)+H.y*(Ye&2?A.max.y:A.min.y)+H.z*(Ye&4?A.max.z:A.min.z);pe=Math.min(pe,it),Se=Math.max(Se,it)}ge=[pe-.5,Se+.5];let Ue=Math.min(Math.max(N.at,ge[0]),ge[1]),ze=N.flip?-1:1;f.normal.copy(H).multiplyScalar(ze),f.constant=-ze*Ue;let Le=H.clone().multiplyScalar(Ue),Ee=Le.clone().add(f.normal);for(let Ye of z)Ye.cap.position.copy(Le),Ye.cap.lookAt(Ee);cancelAnimationFrame(Ya),Ya=requestAnimationFrame(()=>No(Ue))}yt()}let Ya=0,Ki=new Float32Array(0),Cs=new wt,wi=new ct;function No(v){let I=(A,H)=>{A.geometry.dispose(),A.geometry=Ga(H.slice()),A.visible=N.axis!=="off"&&H.length>0};Ki=Za(v,A=>en(A)&&!A.gh),I(Xe,Ki),I(He,z.some(A=>A.gh)?Za(v,A=>en(A)&&A.gh):new Float32Array(0)),re=!0}function Za(v,I){let A=N.normal,H=new Float32Array(65536),pe=0,Se=(Le,Ee,Ye,it,vt,st)=>{let tt=it/(it-vt);H[pe++]=Le[Ee]+(Le[Ye]-Le[Ee])*tt+st.x,H[pe++]=Le[Ee+1]+(Le[Ye+1]-Le[Ee+1])*tt+st.y,H[pe++]=Le[Ee+2]+(Le[Ye+2]-Le[Ee+2])*tt+st.z},Ue=new wt,ze=new ct;for(let Le of z){if(!I(Le))continue;let Ee=Le.holder.matrix;Ue.copy(Ee).invert(),ze.copy(A).transformDirection(Ue);let Ye=ze.x,it=ze.y,vt=ze.z,st=new ct().setFromMatrixPosition(Ee),tt=pe,Qe=Le.world,ft=Le.idx,Et={x:0,y:0,z:0},An=v-A.dot(st);for(let xt=0;xt<ft.length;xt+=3){let zt=ft[xt]*3,jt=ft[xt+1]*3,Cn=ft[xt+2]*3,Yn=Qe[zt]*Ye+Qe[zt+1]*it+Qe[zt+2]*vt-An,fi=Qe[jt]*Ye+Qe[jt+1]*it+Qe[jt+2]*vt-An,Ls=Qe[Cn]*Ye+Qe[Cn+1]*it+Qe[Cn+2]*vt-An,Ti=Yn>0,oi=fi>0,ss=Ls>0;if(!(Ti===oi&&oi===ss)){if(pe+9>H.length){let on=new Float32Array(H.length*2);on.set(H),H=on}Ti!==oi&&Se(Qe,zt,jt,Yn,fi,Et),oi!==ss&&Se(Qe,jt,Cn,fi,Ls,Et),ss!==Ti&&Se(Qe,Cn,zt,Ls,Yn,Et)}}if(!Ee.equals(Cs))for(let xt=tt;xt<pe;xt+=3)wi.set(H[xt],H[xt+1],H[xt+2]).applyMatrix4(Ee),H[xt]=wi.x,H[xt+1]=wi.y,H[xt+2]=wi.z}return H.subarray(0,pe)}function ui(v){if(!v||v.axis==="off"){let I=Qn,A=N.axis!=="off"&&I&&qn&&ee.q.angleTo(qn)<.001;Qn=null,N.axis="off",N.preset=-1,A&&(ee.q.copy(I.q),ee.target.copy(I.t),ee.dist=I.d,N.ortho=I.o),Ot(),A&&Pe();return}N.axis==="off"&&(Qn={q:ee.q.clone(),t:ee.target.clone(),d:ee.dist,o:N.ortho},qn=null),v.normal?(N.normal.set(...v.normal).normalize(),N.axis="n"):(N.axis=v.axis,N.normal.copy(Mt["xyz".indexOf(v.axis)])),N.at=v.at??0,N.preset=v.preset??-1,N.flip=v.flip??N.normal.z>.9,Ot(),v.face!==!1&&Ui(!0)}function Mi(v){let I=S?.views?.[v];if(!I)return!1;let A=S.out===-1?-1:1;if(I.normal)ui({normal:I.normal,at:I.at||0,flip:I.flip,preset:v});else if(I.k==="c")ui({normal:[0,0,1],at:I.z,flip:A>=0,preset:v});else{let H=(I.deg??90)*Or/180;ui({normal:[Math.sin(H),-Math.cos(H),0],at:0,flip:A<=0,preset:v})}return!0}let Qi=new Tr;function Dn(v,I,A=!1){let H=i.getBoundingClientRect();Qi.setFromCamera({x:(v-H.left)/H.width*2-1,y:-(I-H.top)/H.height*2+1},a);let pe=z.filter(Le=>Mn(Le)||A&&Le.vg),Se=Qi.intersectObjects(pe.map(Le=>Le.mesh),!1).filter(Le=>f.distanceToPoint(Le.point)>=-1e-6),Ue=Le=>pe.find(Ee=>Ee.mesh===Le.object),ze=Se.find(Le=>Ue(Le).p.a>=1)||Se[0];return ze?{h:ze,it:Ue(ze)}:null}function Ja(v){typeof v=="string"&&(v=z.find(I=>I.p.n===v)||null),typeof v=="number"&&(v=z[v]||null),tr(v?[{k:v.k,kind:"part"}]:[])}let Jt=[],Un=null,Rs=[],Is=(v,I)=>v&&I&&v.k===I.k&&v.kind===I.kind&&v.i===I.i&&(v.kind!=="point"||v.p.every((A,H)=>Math.abs(A-I.p[H])<1e-6)),Gr=v=>{if(v._segs)return v._segs;let I=v.edges||v.crease||new Float32Array(0),A=v.soft||new Float32Array(0),H=new Float32Array(I.length+A.length);return H.set(I),H.set(A,I.length),v._segs=H},ja=(v,I)=>{let A=v.edgeInfo;if(!A)return-1;let H=0,pe=A.length-1;for(;H<pe;){let Se=H+pe+1>>1;A[Se].t0<=I?H=Se:pe=Se-1}return H},Fo=new wt,ri=new ct,es=new ct;function tn(v,I){let A=Dn(v,I);if(!A)return null;let H=A.it,pe=H.src,Se=i.getBoundingClientRect(),Ue=v-Se.left,ze=I-Se.top,Le=A.h.face&&A.h.face.normal.clone().transformDirection(H.mesh.matrixWorld).dot(Qi.ray.direction)>0;if(N.axis!=="off"&&Le)return{k:H.k,kind:"part",cut:!0};let Ee=Gr(pe),Ye=H.mesh.matrixWorld,it=A.h.distance+.01*ee.R;Fo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Ye);let vt=(xt,zt)=>(ri.set(Ee[xt],Ee[xt+1],Ee[xt+2]).applyMatrix4(Fo),zt[0]=(ri.x+1)/2*Se.width,zt[1]=(1-ri.y)/2*Se.height,ri.z<=1),st=xt=>(es.set(Ee[xt],Ee[xt+1],Ee[xt+2]).applyMatrix4(Ye),es.distanceTo(Qi.ray.origin)<=it&&f.distanceToPoint(es)>=-1e-6),tt={d:5,s:-1,end:null},Qe=[0,0],ft=[0,0],Et=N.tangent?Ee.length:(pe.edges||pe.crease||Ee).length;if(pe.edgeInfo){for(let xt of pe.edgeInfo)for(let zt of[xt.t0*6,(xt.t0+xt.n)*6-3]){if(zt>=Et||!vt(zt,Qe))continue;let jt=Math.hypot(Qe[0]-Ue,Qe[1]-ze);jt<7&&(!tt.end||jt<tt.dEnd)&&st(zt)&&(es.set(Ee[zt],Ee[zt+1],Ee[zt+2]).applyMatrix4(Ye),tt.end=es.toArray().map(Cn=>+Cn.toFixed(5)),tt.dEnd=jt)}if(tt.end)return{k:H.k,kind:"point",p:tt.end};for(let xt=0;xt<Et;xt+=6){if(!vt(xt,Qe)||!vt(xt+3,ft))continue;let zt=ft[0]-Qe[0],jt=ft[1]-Qe[1],Cn=zt*zt+jt*jt,Yn=Cn?Math.max(0,Math.min(1,((Ue-Qe[0])*zt+(ze-Qe[1])*jt)/Cn)):0,fi=Math.hypot(Qe[0]+Yn*zt-Ue,Qe[1]+Yn*jt-ze);fi<tt.d&&(st(xt)||st(xt+3))&&(tt={d:fi,s:xt/6})}if(tt.s>=0)return{k:H.k,kind:"edge",i:ja(pe,tt.s)}}let An=uh(pe);return{k:H.k,kind:"face",i:An.tri[A.h.faceIndex]}}function Si(v){let I=z[v.k];if(!I)return null;let A=I.src,H=I.mesh.matrixWorld,pe=I.p.n,Se=(st,tt=0)=>new ct(st[tt],st[tt+1],st[tt+2]).applyMatrix4(H),Ue=(st,tt)=>new ct(st[tt],st[tt+1],st[tt+2]).transformDirection(H),ze=(st,tt)=>{let Qe=new Float32Array(tt.length*3);return tt.forEach((ft,Et)=>{ri.set(st[3*ft],st[3*ft+1],st[3*ft+2]).applyMatrix4(H),Qe[3*Et]=ri.x,Qe[3*Et+1]=ri.y,Qe[3*Et+2]=ri.z}),Qe};if(v.kind==="point")return{kind:"point",name:pe,p:new ct(...v.p)};if(v.kind==="part"){let st=A.pos,tt=new Float32Array(st.length);for(let Qe=0;Qe<st.length;Qe+=3)ri.set(st[Qe],st[Qe+1],st[Qe+2]).applyMatrix4(H),tt[Qe]=ri.x,tt[Qe+1]=ri.y,tt[Qe+2]=ri.z;return{kind:"part",name:pe,..._p(tt,A.idx),pts:tt}}if(v.kind==="face"){let st=uh(A).list[v.i];if(!st)return null;let tt=new Set;Sp(st,Et=>{tt.add(A.idx[3*Et]),tt.add(A.idx[3*Et+1]),tt.add(A.idx[3*Et+2])});let Qe=st.v,ft={kind:"face",name:pe,type:st.type,area:st.size,pts:ze(A.pos,[...tt])};return st.type==="p"?Object.assign(ft,{o:Se(Qe),n:Ue(Qe,3)}):st.type==="c"?Object.assign(ft,{o:Se(Qe),d:Ue(Qe,3),r:Qe[6],inner:!!Qe[7]}):st.type==="k"?Object.assign(ft,{o:Se(Qe),d:Ue(Qe,3),half:Qe[6],inner:!!Qe[7]}):st.type==="s"?Object.assign(ft,{o:Se(Qe),r:Qe[3],inner:!!Qe[4]}):st.type==="t"&&Object.assign(ft,{o:Se(Qe),d:Ue(Qe,3),R:Qe[6],r:Qe[7]}),ft}let Le=A.edgeInfo?.[v.i];if(!Le)return null;let Ee=Gr(A),Ye=[];for(let st=Le.t0;st<Le.t0+Le.n;st++)Ye.push(2*st,2*st+1);let it=Le.v,vt={kind:"edge",name:pe,type:Le.type,length:Le.size,pts:ze(Ee,Ye)};return Le.type==="l"?Object.assign(vt,{a:Se(it),b:Se(it,3)}):Le.type==="c"&&Object.assign(vt,{o:Se(it),d:Ue(it,3),r:it[6]}),vt}function ts(v,I){let A=z[v.k];if(!en(A)||A.vg||A.gh)return null;if(v.kind==="part"){let H=new Xt(A.g.geom,I?bt:Je);return H.renderOrder=5,[A,H]}if(v.kind==="face"){let H=uh(A.src).list[v.i];if(!H)return null;let pe=A.g.geom,Se=pe.index.array,Ue=H.tris?H.tris.length:H.n,ze=new Uint32Array(Ue*3),Le=0;Sp(H,it=>{ze[Le++]=Se[3*it],ze[Le++]=Se[3*it+1],ze[Le++]=Se[3*it+2]});let Ee=new cn;Ee.setAttribute("position",pe.attributes.position),Ee.setAttribute("normal",pe.attributes.normal),Ee.setIndex(new Qt(ze,1));let Ye=new Xt(Ee,I?bt:Je);return Ye.renderOrder=5,Ye.userData.own=!0,[A,Ye]}if(v.kind==="edge"){let H=A.src.edgeInfo?.[v.i];if(!H)return null;let pe=new ds(Ga(Gr(A.src).slice(H.t0*6,(H.t0+H.n)*6)),I?mt:Ht);return pe.renderOrder=6,pe.frustumCulled=!1,pe.userData.own=!0,[A,pe]}return null}function Fi(){for(let I of Rs)if(I.parent?.remove(I),I.userData.own){let A=I.geometry;A.index&&(A.deleteAttribute("position"),A.deleteAttribute("normal")),A.dispose()}Rs.length=0;let v=new Set(Jt.filter(I=>I.kind!=="part").map(I=>I.k));for(let I of Jt)I.kind==="part"&&v.delete(I.k);for(let I of v){let A=z[I];if(en(A)&&!A.vg&&!A.gh&&!di(A)){let H=new Xt(A.g.geom,W);H.renderOrder=4,A.inner.add(H),Rs.push(H)}}for(let[I,A]of[...Jt.map(H=>[H,!1]),...Un&&!(Un.kind==="face"&&di(z[Un.k]))&&!Jt.some(H=>Is(H,Un))?[[Un,!0]]:[]]){let H=ts(I,A);H&&(H[0].inner.add(H[1]),Rs.push(H[1]))}ve=Jt.length===1&&Jt[0].kind==="part"?z[Jt[0].k]:null,re=!0}function tr(v){Jt=v.filter(A=>z[A.k]),Fi(),Ne("selection",Jt);let I=Jt.length?z[Jt[Jt.length-1].k]:null;Ne("select",I?{name:I.p.n,group:I.p.g,index:I.k}:null)}function Ka(v){if(!v)return;let I=Jt.findIndex(A=>Is(A,v));tr(I>=0?Jt.filter((A,H)=>H!==I):[...Jt,v])}function nr(v){Is(v,Un)||!v&&!Un||(Un=v,Fi(),Ne("hover",v))}let Oo=v=>{let I=i.getBoundingClientRect(),A=v.clone().project(a);return[(A.x+1)/2*I.width,(1-A.y)/2*I.height]};function Mh(v,I,A){let H=i.getBoundingClientRect(),pe=v-H.left,Se=I-H.top,Ue=Dn(v,I),ze=null,Le=!1,Ee=!1;if(N.axis!=="off"&&Ue){let Ye=Qi.ray.intersectPlane(f,new ct);Ye&&Ye.distanceTo(Qi.ray.origin)<Ue.h.distance-1e-6&&Ue.h.face.normal.clone().transformDirection(Ue.h.object.matrixWorld).dot(Qi.ray.direction)>0&&(ze=Ye,Le=!0)}if(!ze&&Ue&&(ze=Ue.h.point.clone()),!ze)return null;if(!A){let Ye=10,it=null,vt=12*qe(),st=ft=>{let[Et,An]=Oo(ft),xt=Math.hypot(Et-pe,An-Se);xt<Ye&&(Ye=xt,it=ft)};if(Ue&&!Le){let ft=Ue.h.object.geometry.attributes.position,Et=Ue.h.face;for(let An of[Et.a,Et.b,Et.c])st(new ct().fromBufferAttribute(ft,An).applyMatrix4(Ue.h.object.matrixWorld))}let tt=Xe.visible&&Ki.length?Ki:null,Qe=(ft,Et)=>ft.set(tt[3*Et],tt[3*Et+1],tt[3*Et+2]);if(tt)for(let ft=0;ft<tt.length/3;ft++){let Et=Qe(new ct,ft);Et.distanceTo(ze)<vt&&st(Et)}if(!it&&tt){let ft=vt,Et=new ct,An=new ct,xt=new ct,zt=new ct;for(let jt=0;jt+1<tt.length/3;jt+=2){Qe(Et,jt),Qe(An,jt+1),zt.subVectors(An,Et);let Cn=Math.max(0,Math.min(1,zt.lengthSq()?xt.subVectors(ze,Et).dot(zt)/zt.lengthSq():0));xt.copy(Et).addScaledVector(zt,Cn);let Yn=xt.distanceTo(ze);Yn<ft&&(ft=Yn,it=xt.clone())}}it&&(ze=it.clone(),Ee=!0)}return{p:ze,part:Ue?Ue.it.p.n:"",onCut:Le,snapped:Ee}}function Bo(v){for(;_.children.length;)_.remove(_.children[0]);for(let it of z)it.mat=it.base,it.mesh.material=it.base;if(!v)return re=!0,null;let I=it=>it.h||JSON.stringify([it.m,it.x,it.c]),A=it=>{let vt={};return it.map(st=>{let tt=st.g+"/"+st.n;return vt[tt]=(vt[tt]||0)+1,[tt+"#"+vt[tt],st]})},H=A(S.parts),pe=A(v.parts),Se=new Map(H.map(([it,vt])=>[vt,it])),Ue=new Map(pe),ze=new Map(H),Le=0,Ee=0;for(let it of z){let vt=Ue.get(Se.get(it.p));(!vt||I(vt)!==I(it.p)||!it.p.h&&v.meshes[vt.m]?.pos.length!==S.meshes[it.p.m].pos.length)&&(it.mat=ye,it.mesh.material=ye,Le++)}let Ye=Mp(v);for(let[it,vt]of pe){let st=ze.get(it);if(st&&I(st)===I(vt)&&(vt.h||v.meshes[vt.m].pos.length===S.meshes[st.m].pos.length))continue;Ee++;let tt=new gn,Qe=new gn;vt.x&&(Qe.matrixAutoUpdate=!1,Qe.matrix.set(...vt.x));let ft=new Xt(Ye[vt.m].geom,Ce);ft.renderOrder=3,Qe.add(ft),tt.add(Qe),tt.userData.n=vt.n,_.add(tt)}return Ot(),{added:Le,removed:Ee}}let ks=(v,I)=>{let A=i.getBoundingClientRect(),H=Math.max(28,.08*Math.min(A.width,A.height));return v-A.left<H||A.right-v<H||I-A.top<H||A.bottom-I<H},ir=(v,I)=>{let A=i.getBoundingClientRect();return Math.atan2(I-A.top-A.height/2,v-A.left-A.width/2)},Nn=v=>Math.atan2(Math.sin(v),Math.cos(v)),zo=(v,I)=>{let A=ns()?null:Dn(v,I);return A?A.h.point.clone():null},sr=null,Bt=null,rr=!1,Ps=null,or=null;function Ho(v,I){let A=i.getBoundingClientRect(),H=Math.abs(I.x-v.x),pe=Math.abs(I.y-v.y);if(H<6||pe<6)return;let Se=(v.x+I.x)/2,Ue=(v.y+I.y)/2,ze=zo(Se,Ue);Nt(A.left+A.width/2-Se,A.top+A.height/2-Ue,ze),Vt(Math.max(H/A.width,pe/A.height),A.left+A.width/2,A.top+A.height/2,ze&&ze.clone())}let rn=new Map,Fn=null,Vo=0,ps=0,ar=0,cr=0,lr=null,Go=0,ns=()=>(S?._tris||0)>(e.hoverLimit??1e7);function Qa(v,I){lr=[v,I],!(Go||e.hover===!1)&&(Go=requestAnimationFrame(()=>{Go=0,!(!lr||rn.size||ns())&&nr(tn(...lr))}))}let ms=e.rim!==!1;i.addEventListener("contextmenu",v=>v.preventDefault()),i.addEventListener("pointerdown",v=>{v.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(v.pointerId)}catch{}if(rn.set(v.pointerId,{x:v.clientX,y:v.clientY}),Vo=0,cr=v.button,rn.size===1&&rr&&v.button===0){Fn="box",Ps={x:v.clientX,y:v.clientY},or=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(or);return}if(rn.size===1&&(Fn=v.button===1||v.shiftKey||v.button===2&&(v.ctrlKey||v.metaKey)?"pan":v.altKey||ms&&ks(v.clientX,v.clientY)?"roll":"orbit"),rn.size===1)Fn!=="roll"&&(sr=zo(v.clientX,v.clientY));else{Fn="pinch";let I=[...rn.values()];ps=Math.hypot(I[0].x-I[1].x,I[0].y-I[1].y),ar=Math.atan2(I[1].y-I[0].y,I[1].x-I[0].x)}n.classList.toggle("cv-rolling",Fn==="roll")}),i.addEventListener("mousedown",v=>{v.button===1&&v.preventDefault()});let ec=(v,I)=>{Ei={x:v,y:I}},Ei=null,is=null,Wo=null,tc=0;window.addEventListener("keydown",hr),window.addEventListener("keyup",hr),window.addEventListener("blur",$n);function hr(v){v.key==="Alt"&&(Ei&&v.preventDefault(),v.type==="keyup"&&$n())}i.addEventListener("pointermove",v=>{ec(v.clientX,v.clientY),Rt.length&&!rn.size&&(v.altKey?tc||(tc=requestAnimationFrame(()=>{tc=0,Ei&&Rt.length&&!Dn(Ei.x,Ei.y,!0)&&$n()})):$n());let I=rn.get(v.pointerId);if(!I){rn.size||(ms&&n.classList.toggle("cv-rim",ks(v.clientX,v.clientY)),v.pointerType==="mouse"&&Qa(v.clientX,v.clientY));return}let A=v.clientX-I.x,H=v.clientY-I.y,pe=ir(I.x,I.y);if(I.x=v.clientX,I.y=v.clientY,Vo+=Math.abs(A)+Math.abs(H),Fn==="box"){let Se=n.getBoundingClientRect();Object.assign(or.style,{left:Math.min(Ps.x,I.x)-Se.left+"px",top:Math.min(Ps.y,I.y)-Se.top+"px",width:Math.abs(I.x-Ps.x)+"px",height:Math.abs(I.y-Ps.y)+"px"})}else if(Fn==="orbit")fs(-A*.0075,-H*.0075,sr);else if(Fn==="roll")_i(Nn(ir(I.x,I.y)-pe));else if(Fn==="pan")Nt(A,H,sr);else if(Fn==="pinch"&&rn.size>=2){let Se=[...rn.values()],Ue=Math.hypot(Se[0].x-Se[1].x,Se[0].y-Se[1].y),ze=Math.atan2(Se[1].y-Se[0].y,Se[1].x-Se[0].x);_i(Nn(ze-ar)),ar=ze,Nt(A/2,H/2),ps>0&&Ue>0&&Vt(ps/Ue,(Se[0].x+Se[1].x)/2,(Se[0].y+Se[1].y)/2),ps=Ue}}),i.addEventListener("pointerleave",()=>{rn.size||n.classList.remove("cv-rim"),lr=null,Ei=null,$n(),nr(null)});let pn=v=>{if(!rn.has(v.pointerId))return;if(Fn==="box"){let A=rn.get(v.pointerId);rn.delete(v.pointerId);try{i.releasePointerCapture(v.pointerId)}catch{}or?.remove(),or=null,Fn=null,Wr.zoomBox(!1),v.type==="pointerup"&&Ho(Ps,A);return}let I=rn.size===1&&Vo<6&&v.type==="pointerup";rn.delete(v.pointerId);try{i.releasePointerCapture(v.pointerId)}catch{}Fn=rn.size===1?"orbit":null,sr=null,n.classList.remove("cv-rolling"),I&&cr===1?is&&v.timeStamp-is.t<450&&Math.hypot(v.clientX-is.x,v.clientY-is.y)<8?(is=null,Xn()):is={x:v.clientX,y:v.clientY,t:v.timeStamp}:is=null,I&&cr===2?Ne("menu",{x:v.clientX,y:v.clientY}):I&&cr===0&&Ne("tap",{x:v.clientX,y:v.clientY,shift:v.shiftKey,ctrl:v.ctrlKey||v.metaKey})};i.addEventListener("pointerup",pn),i.addEventListener("pointercancel",pn),i.addEventListener("lostpointercapture",pn),i.addEventListener("wheel",v=>{if(v.altKey&&!v.ctrlKey&&!v.metaKey){v.preventDefault();let A=v.deltaY||v.deltaX;if(!A)return;let H=Wo;if(!H||v.timeStamp-H.t>150||Math.sign(A)!==H.s)Wo={t:v.timeStamp,s:Math.sign(A),sum:0,last:v.timeStamp};else{if(H.t=v.timeStamp,H.sum+=Math.abs(A)*(v.deltaMode===1?16:1),H.sum<60||v.timeStamp-H.last<90)return;H.sum=0,H.last=v.timeStamp}fn(v.clientX,v.clientY,A>0);return}if(e.wheel==="ctrl"&&!v.ctrlKey&&!v.metaKey&&!document.fullscreenElement?.contains(n))return;v.preventDefault();let I=v.deltaY*(v.deltaMode===1?16:v.deltaMode===2?120:1);(!Bt||Math.hypot(v.clientX-Bt.x,v.clientY-Bt.y)>3||v.timeStamp-Bt.t>400)&&(Bt={x:v.clientX,y:v.clientY,p:zo(v.clientX,v.clientY)}),Bt.t=v.timeStamp,Vt(Math.exp(Math.max(-150,Math.min(150,I))*(v.ctrlKey?.012:.0016)),v.clientX,v.clientY,Bt.p)},{passive:!1}),i.addEventListener("dblclick",()=>{N.axis!=="off"&&(N.flip=!N.flip,Ot(),Ui())});for(let[v,I]of[[G,1.1],[J,1],[he,1.8],[Ht,3],[mt,2.5]])oe.set(v,I);let dr=()=>{let v=n.clientWidth,I=n.clientHeight;if(!v||!I)return;t.setSize(v,I,!1);let A=t.getDrawingBufferSize(new dt);for(let H of Y)H.resolution.copy(A),H.linewidth=(oe.get(H)||1)*F();Pe()},Oi=new ResizeObserver(dr);Oi.observe(n),function v(){et||(requestAnimationFrame(v),re&&(re=!1,t.render(s,a),Ne("frame")))}(),dr();let Bi=v=>+v.toFixed(4),nc=()=>{let v=new Map;for(let I of z)I.gh&&v.set(I.gh,[...v.get(I.gh)||[],I.k]);return v.size?[...v]:void 0};function Sh(){return{q:ee.q.toArray().map(Bi),t:ee.target.toArray().map(Bi),d:Bi(ee.dist),o:N.ortho?1:0,e:N.edges?1:0,te:N.tangent?1:0,ph:N.photo?1:0,r:S?.results?.length?N.result:void 0,x:Bi(N.explode),s:N.axis==="off"?null:{n:N.normal.toArray().map(Bi),at:Bi(N.at),f:N.flip?1:0,p:N.preset},hide:z.filter(v=>!v.on).map(v=>v.k),see:z.filter(v=>v.see).map(v=>v.k),gh:nc(),pose:b()?Object.fromEntries(C.filter(v=>v.joint).map(v=>[v.n,Bi(v.q)])):void 0}}function Xo(v){if(v){if(v.s!==void 0&&(Qn=null),v.q&&ee.q.fromArray(v.q).normalize(),v.t&&ee.target.fromArray(v.t),v.d&&(ee.dist=v.d),v.o!==void 0&&(N.ortho=!!v.o),v.e!==void 0&&(N.edges=!!v.e),v.te!==void 0&&(N.tangent=!!v.te),v.x!==void 0&&(N.explode=v.x),v.hide){let I=new Set(v.hide);for(let A of z)A.on=!I.has(A.k)}if(v.see){let I=new Set(v.see);for(let A of z)A.see=I.has(A.k)}for(let I of z)I.gh=0;for(let[I,A]of v.gh||[])for(let H of A)z[H]&&(z[H].gh=I);for(let I of C)I.joint&&(I.q=v.pose?.[I.n]??I.joint.home??0);fe(),v.r!==void 0&&v.r!==N.result&&Vr(v.r),v.s?(N.normal.fromArray(v.s.n),N.axis="n",N.at=v.s.at,N.flip=!!v.s.f,N.preset=v.s.p??-1):v.s===null&&(N.axis="off"),v.ph!==void 0&&!!v.ph!==N.photo&&Te(!!v.ph),Ot(),Pe()}}let Wr={THREE:Yd,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return S},get items(){return z},state:N,cam:ee,clip:f,cutLines:Xe,cutFaint:He,get cutRange(){return ge},edgeMat:G,load(v,I={}){Ni(v,!!I.keepView)},view:_n,fit:Xn,snap:si,turn:fs,roll:_i,pan:Nt,zoom:Vt,faceCut:Ui,section:ui,preset:Mi,place:Pe,tint:ke,get beforeCut(){return Qn},set beforeCut(v){Qn=v},setExplode(v){N.explode=+v||0,Ot(),Pe()},setEdges(v){N.edges=!!v,Ot()},setTangent(v){N.tangent=!!v,Ot()},setPhoto:Te,setOrtho(v){N.ortho=!!v,Pe()},setCut(v){N.at=v,N.preset=-1,Ot()},flipCut(){N.flip=!N.flip,Ot()},show(v,I=!0){let A=new Set([].concat(v));for(let H of z)(A.has(H.p.n)||A.has(H.k))&&(H.on=I);Ot()},showAll(){for(let v of z)v.on=!0;Ot()},setSeeThrough(v,I){for(let A of[].concat(v))z[A]&&(z[A].see=!!I);Ot()},clearSeeThrough(){for(let v of z)v.see=!1;Ot()},get zoomBoxArmed(){return rr},emit:Ne,get hovered(){return Un},get bodies(){return C},get joints(){return C.filter(v=>v.joint).map(v=>({n:v.joint.n||v.n,body:v.n,q:v.q,lo:v.joint.lo??-180,hi:v.joint.hi??180,home:v.joint.home??0,type:v.joint.type||"turn"}))},match:We,pathOf:_e,ghost:lt,unghost:ot,setPartColor:nt,setBodyNudge:It,addLayer:Gt,clearModuleLook:ht,plainly:an,onFrame:Tn,setInset:Me,get inset(){return{...Q}},get layers(){return[...pt.keys()]},standard:T,lookFrom:ln,freeSize:bn,spanNow:Ji,frameAt:Kn,setPose:ae,get moving(){return j},setJoint:P,resetPose(){for(let v of C)v.joint&&(v.q=v.joint.home??0);fe(),Ot(),Pe(),Ne("pose",null)},zoomBox(v=!0){rr=!!v,n.classList.toggle("cv-boxing",rr)},only(v){let I=new Set([].concat(v));for(let A of z)A.on=I.has(A.p.n)||I.has(A.k);Ot()},refresh:Ot,shown:en,get under(){return N.under},setUnder(v){return v&&z.every(I=>I.on)?!1:(!!v!==N.under&&($n(),N.under=!!v,Ot(),Ne("side",N.under?"under":"up")),!0)},ghostStep(v){return Ei?fn(Ei.x,Ei.y,v):!1},clearGhosts:$n,get ghosts(){return Rt.map(v=>v.k)},setResult:Vr,setBend:Do,valueAt:Uo,limitOf:Lo,resultOn:di,select:Ja,hitAt:Dn,pointAt:Mh,pickAt:tn,toScreen:Oo,perPixel:qe,compare:Bo,getState:Sh,setState:Xo,theme:Fe,get picked(){return ve},get selection(){return Jt},setSelection:tr,toggle:Ka,hover:nr,entity:Si,marks:Rs,facesOf:uh,clearSelection(){tr([])},on(v,I){return(Oe[v]||(Oe[v]=[])).push(I),()=>{Oe[v]=Oe[v].filter(A=>A!==I)}},redraw(){re=!0},renderNow(){t.render(s,a)},dispose(){et=!0,window.removeEventListener("keydown",hr),window.removeEventListener("keyup",hr),window.removeEventListener("blur",$n),Oi.disconnect(),t.dispose(),i.remove()}};return Wr}var Qy=2*Math.PI;function e_(n,e,t=0){if(n.q){let r=n.q.length,o=(e%1+1)%1*r,a=Math.floor(o)%r;return n.q[a]+(n.q[(a+1)%r]-n.q[a])*(o-Math.floor(o))}let i=Math.sin(Qy*(n.x||1)*e+(n.ph||0)*Math.PI/180),s=n.k?Math.tanh(n.k*i)/Math.tanh(n.k):i;return(n.c??t)+(n.a||0)*s}function t_(n,e,t={}){return Object.fromEntries(Object.entries(n.joints||{}).map(([i,s])=>[i,e_(s,e,t[i])]))}var Qd=[.25,.5,1,2];function Tp({v:n,view:e,host:t,el:i,btn:s,ibtn:r,press:o,compact:a}){let c=[],d=null,u=null,h=!1,f=0,m=1,l=0,_={},x=!1,p=s("","Play or pause. Paused, the pose stays: turn it, cut it, measure it",{class:"cv-playbtn","data-key":"Shift+Space","aria-pressed":"false",onclick:()=>oe()}),M=i("i",{"aria-hidden":"true"}),T=i("span");p.append(M,T);let w=i("select",{"aria-label":"Motion",hidden:!0,onchange:()=>{y(c[+w.value]),u!==null&&O(u)}}),B=i("input",{type:"range",min:0,max:1,step:.001,value:0,"aria-label":"Where in the cycle","data-tip":"Where in the cycle: drag to look at one moment",oninput:()=>{J(),O(+B.value)}}),L=s("1\xD7","Speed: click for the next one",{class:"cv-rate",onclick:()=>{m=Qd[(Qd.indexOf(m)+1)%Qd.length],E()}}),F=r("undo","Back to rest: every joint as in the file",{label:"Back to rest",onclick:()=>{J(),u=null,n.resetPose(),E()}}),U=i("div",{class:"cv-play",role:"group","aria-label":"Motion",hidden:!0},p,...a?[]:[w,B,L,F]);e.append(U);function E(){let Y=!!c.length;U.hidden=!Y,t.classList.toggle("cv-hasplay",Y),Y&&(o(p,h),p.classList.toggle("on",h),T.textContent=c.length>1&&!a?h?"Pause":"Play":d.n,p.setAttribute("aria-label",(h?"Pause: ":"Play: ")+d.n),d.note&&(p.dataset.tip=d.note),B.value=u??0,L.textContent=m+"\xD7",F.disabled=u===null)}function y(Y){d=Y,_=Object.fromEntries(n.joints.map(de=>[de.body,de.home])),w.value=c.indexOf(Y),E()}function O(Y){u=(Y%1+1)%1,x=!0,n.setPose(t_(d,u,_)),x=!1,B.value=u,F.disabled=!1}function V(Y){if(!h)return;l=requestAnimationFrame(V);let de=Math.min(100,Y-f)/1e3;f=Y,O(u+de*(d.hz||.5)*m)}function G(){!d||h||(h=!0,u??(u=0),f=performance.now(),l=requestAnimationFrame(V),E())}function J(){h&&(h=!1,cancelAnimationFrame(l),n.refresh(),E())}function oe(){h?J():G()}return n.on("pose",()=>{x||(J(),u=null,E())}),{load(Y,de){let se=new Set(n.joints.map(Ce=>Ce.body)),xe=d?.n,me=h,ye=u;if(c=(de||Y.motions||[]).filter(Ce=>{let Be=Object.keys(Ce.joints||{}).filter(q=>!se.has(q));return Be.length&&console.warn(`cadview: motion "${Ce.n}" names joints this model does not have: ${Be.join(", ")}`),Object.keys(Ce.joints||{}).some(q=>se.has(q))}),h=!1,cancelAnimationFrame(l),u=null,d=null,w.textContent="",w.hidden=c.length<2,c.forEach((Ce,Be)=>w.append(i("option",{value:Be,text:Ce.n}))),c.length){let Ce=c.find(Be=>Be.n===xe);y(Ce||c[0]),Ce&&ye!==null&&(O(ye),me&&G())}E()},toggle:oe,start:G,stop:J,play(Y){J(),y(Y),G()},get playing(){return h},get motions(){return c},get at(){return u},seek(Y){J(),d&&(O(Y),E())}}}async function Xa(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),c=n.host.clientWidth||800,d=n.host.clientHeight||600,u=e.scale||2,h=Math.round((e.width||c)*u),f=Math.round((e.height||d)*u),m=Math.min(1,a/h,a/f,Math.sqrt(4e7/(h*f)));if(m<1){if(e.ortho)throw new Error(`${h} x ${f} px is more than this browser renders (${a} px a side)`);h=Math.floor(h*m),f=Math.floor(f*m),u*=m}let l=e.ink??Math.max(1,.9*u),_=Math.cos((e.crease??28)*Math.PI/180),x=e.background??"#ffffff",p=x==="transparent",M=n.camera,T={l:M.left,r:M.right,t:M.top,b:M.bottom,a:M.aspect};if(e.ortho){let le=t.Vector3,be=e.ortho,ke=new le(...be.center),Ge=new le(...be.look).normalize(),$e=new le(...be.up).normalize(),X=h/2/be.pxPerUnit,Te=f/2/be.pxPerUnit,Q=new t.Box3;for(let ut of n.items)ut.holder.visible&&Q.expandByObject(ut.holder);let Me=Q.isEmpty()?1e3:Q.getSize(new le).length()+ke.distanceTo(Q.getCenter(new le)),Pe=2*Me+10;M=new t.OrthographicCamera(-X,X,Te,-Te,.1,2*Pe+2*Me),M.position.copy(ke).addScaledVector(Ge,-Pe),M.up.copy($e),M.lookAt(ke),M.updateProjectionMatrix(),M.updateMatrixWorld();let qe=s.children.find(ut=>ut.isDirectionalLight);qe&&(qe.position.copy(M.position).addScaledVector(new le().setFromMatrixColumn(M.matrixWorld,0),-.4*Pe).addScaledVector(new le().setFromMatrixColumn(M.matrixWorld,1),.6*Pe),qe.target.position.copy(ke),qe.target.updateMatrixWorld())}else{if(M.isOrthographicCamera){let le=(M.top-M.bottom)/2;M.left=-le*h/f,M.right=le*h/f}else M.aspect=h/f;M.updateProjectionMatrix()}let w=n.items,B=[],L=[];M.view?.enabled&&M.clearViewOffset();let F=le=>{le&&le.visible&&(le.visible=!1,B.push(le))};for(let le of w){if(le.gh)for(let be of[le.line,le.gp])be?.visible&&(be.visible=!1,L.push(be));else F(le.line);F(le.soft)}for(let le of n.layers||[])le.visible&&(le.visible=!1,L.push(le));for(let le of n.marks||[])F(le);F(n.cutLines),F(n.cutFaint);let U=s.background,E=i.toneMapping,y=i.outputColorSpace,O=new t.WebGLRenderTarget(h,f,{stencilBuffer:!0,depthBuffer:!0}),V=(le,be,ke)=>{let Ge=w.map(Q=>Q.mesh.material),$e=w.map(Q=>Q.cap.material),X=w.map(Q=>Q.mesh.visible);w.forEach((Q,Me)=>{let Pe=le(Q,Me);Pe?Q.mesh.material=Pe:Q.mesh.visible=!1,Q.cap.material=be(Q,Me)}),s.background=new t.Color(ke),i.toneMapping=t.NoToneMapping,i.setRenderTarget(O),i.clear(),i.render(s,M);let Te=new Uint8Array(h*f*4);return i.readRenderTargetPixels(O,0,0,h,f,Te),i.setRenderTarget(null),w.forEach((Q,Me)=>{Q.mesh.material=Ge[Me],Q.cap.material=$e[Me],Q.mesh.visible=X[Me]}),Te},G={clippingPlanes:[n.clip],side:t.DoubleSide},J=(le,be)=>{let ke=le.capMat.clone();return ke.color=new t.Color(be),ke.transparent=!1,ke.opacity=1,ke.toneMapped=!1,ke},oe=[],Y=le=>(oe.push(le),le),de={},xe=performance.now(),me=le=>{let be=performance.now();de[le]=Math.round(be-xe),xe=be},ye=V((le,be)=>le.p.a<1||le.gh||le.noLine?null:Y(new t.MeshBasicMaterial({color:be+1,toneMapped:!1,...G})),(le,be)=>Y(J(le,8388608|be+1)),0),Ce=n.clip.normal.clone().transformDirection(M.matrixWorldInverse),Be=new t.Color(Ce.x*.5+.5,Ce.y*.5+.5,Ce.z*.5+.5),q=V(le=>le.p.a<1||le.gh||le.noLine?null:Y(new t.MeshNormalMaterial(G)),le=>Y(J(le,Be)),0);O.dispose();let K=null;try{let le=new t.WebGLRenderTarget(h,f,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),be=Te=>{let Q=Te.capMat,Me=new t.MeshDepthMaterial({side:t.DoubleSide});for(let Pe of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])Me[Pe]=Q[Pe];return Y(Me)},ke=w.map(Te=>Te.mesh.material),Ge=w.map(Te=>Te.cap.material),$e=w.map(Te=>Te.mesh.visible);w.forEach(Te=>{Te.p.a<1||Te.see||Te.gh||Te.noLine?Te.mesh.visible=!1:Te.mesh.material=Y(new t.MeshDepthMaterial(G)),Te.cap.material=be(Te)}),s.background=new t.Color(0),i.setRenderTarget(le),i.clear(),i.render(s,M);let X=new Float32Array(h*f*4);i.readRenderTargetPixels(le,0,0,h,f,X),i.setRenderTarget(null),w.forEach((Te,Q)=>{Te.mesh.material=ke[Q],Te.cap.material=Ge[Q],Te.mesh.visible=$e[Q]}),le.dispose(),K=X}catch{K=null}me("id, normal and depth passes");for(let le of L)le.visible=!0;let ce=document.createElement("canvas");ce.width=h,ce.height=f;let he=ce.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(p?"#ffffff":x),n.tint?.(),i.toneMapping=E,r==="lines")he.fillStyle=p?"#ffffff":x,he.fillRect(0,0,h,f);else{let le=w.map($e=>$e.mesh.material),be=w.map($e=>$e.cap.material);r==="light"&&w.forEach($e=>{if($e.gh)return;let X=new t.Color($e.vc||$e.p.c).lerp(new t.Color(1,1,1),$e.vc?.15:.72);$e.mesh.material=Y(new t.MeshStandardMaterial({color:X,roughness:.9,metalness:0,transparent:$e.p.a<1||!!$e.see,opacity:$e.see?.15:$e.p.a,depthWrite:$e.p.a>=1&&!$e.see,...G,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),$e.cap.material=Y(J($e,"#ffffff"))});let ke=i.getPixelRatio(),Ge=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(h,f,!1),i.render(s,M),he.drawImage(i.domElement,0,0),i.setPixelRatio(ke),i.setSize(Ge.x,Ge.y,!1),w.forEach(($e,X)=>{$e.mesh.material=le[X],$e.cap.material=be[X]})}for(let le of oe)le.dispose();s.background=U,n.tint?.(),i.toneMapping=E,i.outputColorSpace=y;for(let le of B)le.visible=!0;e.ortho||(Object.assign(M,{left:T.l,right:T.r,top:T.t,bottom:T.b}),T.a&&(M.aspect=T.a),M.updateProjectionMatrix()),n.place(),n.redraw(),me("shading");let Xe=he.getImageData(0,0,h,f),He=Xe.data,Re=h*f,Ve=new Int32Array(Re),Je=new Float32Array(Re),bt=new Float32Array(Re),W=new Float32Array(Re);for(let le=0;le<f;le++)for(let be=0;be<h;be++){let ke=((f-1-le)*h+be)*4,Ge=le*h+be;Ve[Ge]=ye[ke]<<16|ye[ke+1]<<8|ye[ke+2],Je[Ge]=q[ke]/127.5-1,bt[Ge]=q[ke+1]/127.5-1,W[Ge]=q[ke+2]/127.5-1}n_(Ve,h,f);let Ht=new Uint8Array(Re),mt=(le,be)=>Ve[le]!==Ve[be]||Ve[le]&&Je[le]*Je[be]+bt[le]*bt[be]+W[le]*W[be]<_,N=null,ee=0;if(K){N=new Float32Array(Re);let le=M.near,be=M.far,ke=M.isOrthographicCamera;for(let Ge=0;Ge<f;Ge++)for(let $e=0;$e<h;$e++){let X=1-K[((f-1-Ge)*h+$e)*4];N[Ge*h+$e]=ke?le+X*(be-le):le*be/(be-X*(be-le))}ee=(e.stepPx??1)*(ke?(M.top-M.bottom)/f:2*Math.tan(M.fov*Math.PI/360)/f)}let De=(le,be,ke,Ge)=>{if(!N||!Ve[le]||!Ve[be]||!Ve[ke]||!Ve[Ge])return;let $e=M.isOrthographicCamera?ee:ee*N[be],X=N[be]-N[le],Te=N[ke]-N[be],Q=N[Ge]-N[ke];Math.abs(Te)>$e&&Math.abs(Te-X)>$e&&Math.abs(Te-Q)>$e&&(Ht[Te>0?be:ke]=1)};for(let le=0;le<f;le++)for(let be=0;be<h;be++){let ke=le*h+be;be+1<h&&mt(ke,ke+1)&&(Ht[ke]=1),le+1<f&&mt(ke,ke+h)&&(Ht[ke]=1),be>0&&be+2<h&&De(ke-1,ke,ke+1,ke+2),le>0&&le+2<f&&De(ke-h,ke,ke+h,ke+2*h)}let Ie=s_(Ht,h,f,l),C=e.hatch??r!=="shaded",S=Math.max(5,7*u),z=Math.max(.6,.45*u),ve=i_(e.inkColor||"#1a1a1a"),re=r==="shaded"?.6:1;for(let le=0;le<Re;le++){let be=le*4,ke=Ie[le]/255*re,Ge=Ve[le];if(C&&Ge&8388608){let $e=Ge&65535,X=le%h,Te=le/h|0,Q=($e%2?X+Te:X-Te+1e6)+$e*2.3*u,Me=Math.abs((Q%S+S)%S-S/2);ke=Math.max(ke,Math.min(1,Math.max(0,z-(S/2-Me)+.5))*.55)}if(ke>0)for(let $e=0;$e<3;$e++)He[be+$e]=He[be+$e]*(1-ke)+ve[$e]*ke;p&&(He[be+3]=Ge||Ie[le]?255:0)}he.putImageData(Xe,0,0),me("ink");let ge=M.isOrthographicCamera,et=ge?f/(M.top-M.bottom):null;M.updateMatrixWorld();let Oe=le=>new t.Vector3().setFromMatrixColumn(M.matrixWorld,le).normalize(),Ne=Oe(2).negate(),yt=M.position.clone(),Fe=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||yt;yt.addScaledVector(Ne,Fe.clone().sub(yt).dot(Ne));let Ke={right:Oe(0).toArray(),up:Oe(1).toArray(),look:Ne.toArray(),centre:yt.toArray()};(e.scaleBar??!0)&&ge&&r_(he,h,f,et,u,n.model?.units||"mm"),e.label&&(he.font=`${Math.round(12*u)}px system-ui, sans-serif`,he.fillStyle="#333",he.fillText(e.label,14*u,22*u));let at=await new Promise(le=>ce.toBlob(le,"image/png"));return me("png"),{blob:at,width:h,height:f,pxPerUnit:et,frame:Ke,canvas:ce,ids:e.ids?Ve:void 0,timing:de}}function n_(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,c=n[a],d=n[a-1],u=n[a+1],h=n[a-e],f=n[a+e];if(!((d===c)+(u===c)+(h===c)+(f===c)>1)){for(let m of[d,u,h,f])if(m!==c&&(d===m)+(u===m)+(h===m)+(f===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function i_(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function s_(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let c=0;c<t;c++){let d=-1e9,u=c*e;for(let h=0;h<e;h++)n[u+h]?d=h:h-d<=s&&(a[u+h]=1);d=1e9;for(let h=e-1;h>=0;h--)n[u+h]?(d=h,a[u+h]=1):d-h<=s&&(a[u+h]=1)}for(let c=0;c<e;c++){let d=-1e9;for(let u=0;u<t;u++){let h=u*e+c;a[h]&&(d=u),u-d<=s&&(r[h]=255)}d=1e9;for(let u=t-1;u>=0;u--){let h=u*e+c;a[h]&&(d=u),d-u<=s&&(r[h]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let c=1;c<e-1;c++){let d=a*e+c;if(r[d]){o[d]=255;continue}let u=r[d-1]+r[d+1]+r[d-e]+r[d+e]+(r[d-e-1]+r[d-e+1]+r[d+e-1]+r[d+e+1])/2;o[d]=Math.min(255,u/4)}return o}function r_(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),c=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,d=c*i,u=16*s,h=t-16*s,f=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(u,h-f,d,f);for(let m of[0,.5,1])n.fillRect(u+m*d-(m===1?f:0),h-(m===.5?4:7)*s,f,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+c.toPrecision(3)} ${r}`,u,h-9*s)}var qa=new TextDecoder;async function eu(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Ro(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:d,value:u}=await r.read();if(d)break;s.push(u),o+=u.length,e(o,i)}let a=new Uint8Array(o),c=0;for(let d of s)a.set(d,c),c+=d.length;return a.buffer}async function ph(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await eu(n),t=new Uint8Array(n));let i=qa.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:o_(n)};if(Rp(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:Cp(n,e)};let s=qa.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(qa.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:a_(r)}}if(/^solid/i.test(i))return{kind:"model",model:Cp(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function o_(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(qa.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(c,d)=>c?new d(n,s+c[0],c[1]/d.BYTES_PER_ELEMENT):null,o=(c,d)=>{let u=new Float32Array(c.length),h=[0,1,2].map(f=>(d[f+3]-d[f])/65535);for(let f=0;f<c.length;f+=3)for(let m=0;m<3;m++)u[f+m]=d[m]+c[f+m]*h[m];return u},a=i.meshes.map(c=>{let d=r(c.i,c.w===2?Uint16Array:Uint32Array);return{pos:o(r(c.p,Uint16Array),c.bb),idx:d instanceof Uint32Array?d.slice():Uint32Array.from(d),edges:c.e?o(r(c.e,Uint16Array),c.bb):null,soft:c.s?o(r(c.s,Uint16Array),c.bb):null,faces:c.f?Ap(c.f):null,edgeInfo:c.g?Ap(c.g):null}});return(i.results||[]).forEach((c,d)=>{var u,h;for(let[f,[m,l,_,x]]of Object.entries(c.f||{}))((u=a[f]).res||(u.res=[]))[d]=Float32Array.from(r([m,l],Uint16Array),p=>_+p/65535*(x-_));for(let[f,[m,l,_]]of Object.entries(c.d||{}))((h=a[f]).mov||(h.mov=[]))[d]=Float32Array.from(r([m,l],Int16Array),x=>x/32767*_)}),tu(i,a)}function Ap(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function a_(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return tu({...n,parts:i},t)}function tu(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],motions:n.motions||[],presets:n.presets||null,studies:n.studies||null,wiring:n.wiring||null,results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function Rp(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function Cp(n,e){let t;if(Rp(n)){let a=new DataView(n),c=a.getUint32(80,!0);t=new Float32Array(c*9);for(let d=0;d<c;d++)for(let u=0;u<9;u++)t[d*9+u]=a.getFloat32(84+d*50+12+u*4,!0)}else{let a=[...qa.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(c=>[+c[1],+c[2],+c[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let c=t[a]+","+t[a+1]+","+t[a+2],d=i.get(c);d===void 0&&(d=s.length/3,i.set(c,d),s.push(t[a],t[a+1],t[a+2])),r[a/3]=d}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return tu({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var c_="rgba(255,255,255,0.82)";function nu(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function Ip(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function kp(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function iu(n,e,t){let[i,s,r,o]=nu(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let c=a.getContext("2d");kp(c,e,i,s),c.clip();for(let d of n)c.drawImage(d,-i,-s);if(t){let d=c.getImageData(0,0,a.width,a.height),u=d.data;for(let h=0;h<u.length;h+=4)u[h]>244&&u[h+1]>244&&u[h+2]>244&&(u[h+3]=0);c.putImageData(d,0,0)}return{c:a,bx:i,by:s}}function mh(n,e,t){let{c:i,bx:s,by:r}=iu([n.canvas],e.poly,t);n.save(),kp(n,e.poly),t?(n.fillStyle=c_,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function Lp(n){if(n){let e=l_(n);if(await e.ping())return e}return su()}function l_(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),c=await a.json().catch(()=>({}));if(!a.ok||c.ok===!1)throw new Error(c.error||`${a.status}`);return c},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,c=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${c}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var h_="cadview-sketches",Pp=null;function d_(){return Pp||(Pp=new Promise((n,e)=>{let t=indexedDB.open(h_,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),Pp}async function us(n,e,t){let i=await d_();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(c=>o.objectStore(c)))).then(c=>{a=c}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Io=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function su(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await us("files","readonly",s=>Io(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await us(["pics","files"],"readwrite",(a,c)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),c.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await us("pics","readonly",o=>Io(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return us("files","readonly",i=>Io(i.get(t.view+"/picture")))},async file(t,i,s){let r=await us("files","readonly",o=>Io(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await us(["files","pics"],"readwrite",(c,d)=>{if(c.put(a,n(t,i,s)),s==="png"){let u=d.get(t.view);u.onsuccess=()=>{let h=u.result;h&&(h.ink||(h.ink={}),h.ink[i]=/ink=1/.test(o),h.edited||(h.edited={}),h.edited[i]=/edited=1/.test(o),h.t=Date.now(),d.put(h))}}})},async del(t,i){await us("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await us("pics","readonly",s=>Io(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>u_(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await us("pics","readonly",r=>Io(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(c=>r.ink?.[c]),a={view:r.id};if(o.length){let c=await this.underlay(a),d=await t.importShot({...r.req,taken:r.taken},c),u=await t.sheet(d.set,d.view);for(let h of o){let f=await this.file(a,h,"under");f&&await t.save(u,h,"under",f),await t.save(u,h,"png",await this.file(a,h,"png"),`?ink=1&edited=${r.edited?.[h]?1:0}`);let m=await this.file(a,h,"json");m&&await t.save(u,h,"json",m)}s++}await us(["pics","files"],"readwrite",(c,d)=>{c.delete(r.id),d.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function u_(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),c=new OffscreenCanvas(a.width,a.height),d=c.getContext("2d");return d.drawImage(a,0,0),o&&d.drawImage(await createImageBitmap(o),0,0),c.convertToBlob({type:"image/jpeg",quality:.8})}var gh={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},Dp=[.3,.6,1.2],Up=5,Np=.45,f_=1200,p_="http://www.w3.org/2000/svg",m_={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Fp={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},At=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},Vn=(n,e,t={})=>At("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),Qs=(n,e,t={})=>Vn("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Fp[n]}</svg>`,...t}),g_=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),ru=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],vh=n=>new Promise(e=>n.toBlob(e,"image/png"));function Op(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},c=null,d=null,u=!1,h=!1,f=!1,m=[],l=b=>{let P=URL.createObjectURL(b);return m.push(P),P},_=async b=>b?g_(l(b)):null,x=Object.keys(gh).map(b=>Vn("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[b],{class:"cv-sk-ink","data-ink":b,onclick:()=>Xn(b)})),p=[0,1,2].map(b=>Vn("",["Fine (1)","Medium (2)","Bold (3)"][b],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][b]}px"></i>`,onclick:()=>{s.size=b,_n()}})),M={erase:Qs("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,bn(!1)}}),lasso:Vn("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Fp.lasso}</svg><span>Lasso</span>`,onclick:()=>bn(!s.select)}),undo:Qs("undo","Undo (Cmd+Z)",{onclick:()=>z()}),redo:Qs("redo","Redo (Shift+Cmd+Z)",{onclick:()=>ve()}),zout:Qs("zout","Zoom out (\u2212)",{onclick:()=>Ve(1/1.5)}),zpct:At("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:Qs("zin","Zoom in (+)",{onclick:()=>Ve(1.5)}),fit:Qs("fit","Fit (0, or a middle click)",{onclick:()=>{He(),ce=!1}}),fade:Qs("fade","Fade the picture under the ink (F)",{onclick:()=>{y.classList.toggle("cv-sk-faded"),M.fade.setAttribute("aria-pressed",String(y.classList.contains("cv-sk-faded")))}}),prev:Vn("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>Pe(-1)}),which:At("span",{class:"cv-sk-which"}),next:Vn("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>Pe(1)}),add:Vn("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>qe()}),del:Qs("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>ut()}),list:Vn("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>Mt()}),copy:Vn("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>qt()}),down:Vn("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>fs()}),send:Vn("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>Kt(se,M.send)}),help:Vn("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>Kt(xe,M.help)}),done:Vn("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Ni()})},T=At("span",{class:"cv-sk-status",role:"status"}),w=At("span",{class:"cv-sk-where"}),B=At("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),L=At("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Nt(r.set,L.value)}),F=(...b)=>At("div",{class:"cv-sk-grp"},...b),U=At("div",{class:"cv-sk-bar"},F(...x),F(M.erase,M.lasso),F(...p),F(M.undo,M.redo),F(M.zout,M.zpct,M.zin,M.fit,M.fade),F(L,M.prev,M.which,M.next,M.add,M.del),At("div",{class:"cv-sk-gap"}),w,B,M.list,M.copy,M.down,M.send,M.help,T,M.done),E=At("img",{alt:"",draggable:"false"}),y=At("div",{class:"cv-sk-stage"},E),O=At("div",{class:"cv-sk-cursor"}),V=At("div",{class:"cv-sk-board"},y,O),G=At("div",{class:"cv-sk-hint"}),J=At("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),oe=At("select",{"aria-label":"Who gets it"}),Y=At("span",{class:"cv-sk-msg"}),de=Vn("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>Wn()}),se=At("div",{class:"cv-sk-panel",hidden:!0},At("b",{text:"Send to agent"}),At("label",{},At("span",{text:"To"}),oe),J,At("div",{class:"cv-sk-row"},Y,Vn("Cancel","Close this",{onclick:()=>Kt(se,M.send,!1)}),de)),xe=At("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),me=At("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),ye=[...n.classList].filter(b=>b==="cv-dark"||b==="cv-light").join(" "),Ce=At("div",{class:`cv cv-sk ${ye}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,V,G,se,xe,me),Be=()=>{let b=document.fullscreenElement||document.body;Ce.parentNode!==b&&b.append(Ce)};Be(),e.tips?.(Ce),document.addEventListener("fullscreenchange",Be);function q(){let b=U.getBoundingClientRect(),P=b.width&&document.elementFromPoint(b.left+Math.min(40,b.width/2),b.top+b.height/2);return P&&!Ce.contains(P)&&(console.error("cadview sketch: toolbar covered by",P),Ce.parentNode.append(Ce),Ce.style.zIndex="2147483647"),!P||Ce.contains(P)}let K=()=>V.getBoundingClientRect(),ce=!1;function he(){y.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),M.zpct.textContent=Math.round(a.s*100)+"%",si()}let Xe=()=>{let b=K();return Math.min((b.width-24)/r.width_px,(b.height-40)/r.height_px)};function He(){if(!r)return;let b=K(),P=Xe();a={s:P,x:(b.width-r.width_px*P)/2,y:(b.height-28-r.height_px*P)/2},he()}function Re(b,P,j){ce=!0;let ae=Math.min(4,Math.max(Xe()*.5,a.s*j)),_e=ae/a.s;a={s:ae,x:b-(b-a.x)*_e,y:P-(P-a.y)*_e},he()}let Ve=b=>{let P=K();Re(P.width/2,P.height/2,b)},Je=b=>{let P=K();return[b.clientX-P.left,b.clientY-P.top]},bt=b=>{let[P,j]=Je(b);return[(P-a.x)/a.s,(j-a.y)/a.s]};function W(b,P){b.globalCompositeOperation=P.erase?"destination-out":"source-over",b.strokeStyle=b.fillStyle=gh[P.ink]||gh.black,b.lineCap=b.lineJoin="round"}function Ht(b,P,j){let ae=j===1?P[0]:ru(P[j-2],P[j-1]),_e=P[j-1],We=ru(P[j-1],P[j]);b.lineWidth=Math.max(.5,_e[2]),b.beginPath(),b.moveTo(ae[0],ae[1]),b.quadraticCurveTo(_e[0],_e[1],We[0],We[1]),b.stroke()}function mt(b,P){let j=P.length;if(j===1){b.beginPath(),b.arc(P[0][0],P[0][1],Math.max(.5,P[0][2]/2),0,7),b.fill();return}let ae=ru(P[j-2],P[j-1]),_e=P[j-1];b.lineWidth=Math.max(.5,_e[2]),b.beginPath(),b.moveTo(ae[0],ae[1]),b.lineTo(_e[0],_e[1]),b.stroke()}let N=(b,P,j)=>{b.save(),W(b,P),j(),b.restore()};function ee(b,P){if(P.move)return mh(b,P,!1);N(b,P,()=>{for(let j=1;j<P.pts.length;j++)Ht(b,P.pts,j);mt(b,P.pts)})}function De(b){let P=b.ctx;P.clearRect(0,0,b.canvas.width,b.canvas.height),b.base&&P.drawImage(b.base,0,0),b.strokes.forEach(j=>ee(P,j)),(b.uc||b.uEdited||b.strokes.some(j=>j.move))&&Fe(b)}function Ie(b){let P=Dp[s.size]*(r.px_per_mm||4)*(d&&d.erase?Up:1);return b.pointerType!=="pen"?P*.7:P*(.2+.8*Math.pow(b.pressure||0,.8))}function C(b){let[P,j]=bt(b),ae=Ie(b),_e=d.pts,We=d.sm;d.raw=[P,j,We?We[2]:ae],We?(We[0]+=(P-We[0])*Np,We[1]+=(j-We[1])*Np,We[2]+=(ae-We[2])*.5):d.sm=[P,j,ae];let lt=d.sm.map(nt=>Math.round(nt*10)/10),ot=_e[_e.length-1];ot&&Math.hypot(lt[0]-ot[0],lt[1]-ot[1])<.6||(_e.push(lt),_e.length>1&&N(o.ctx,d,()=>Ht(o.ctx,_e,_e.length-1)))}function S(){if(!d)return;let b={ink:d.ink,erase:d.erase,pts:d.pts},P=d.raw;if(d=null,!b.pts.length)return;let j=b.pts[b.pts.length-1];P&&Math.hypot(P[0]-j[0],P[1]-j[1])>=.6&&(b.pts.push(P.map(ae=>Math.round(ae*10)/10)),N(o.ctx,b,()=>Ht(o.ctx,b.pts,b.pts.length-1))),N(o.ctx,b,()=>mt(o.ctx,b.pts)),o.strokes.push(b),o.redo=[],be()}function z(){if(!o?.strokes.length)return;Ne();let b=o.strokes.pop();o.uDirty||(o.uDirty=!!b.move),o.redo.push(b),De(o),be()}function ve(){if(!o?.redo.length)return;Ne();let b=o.redo.pop();o.uDirty||(o.uDirty=!!b.move),o.strokes.push(b),De(o),be()}let re={poly:null,lasso:null,grab:null,float:null},ge=document.createElementNS(p_,"svg");ge.setAttribute("class","cv-sk-sel"),ge.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let et=b=>b?b.map(P=>P.join(",")).join(" "):"";function Oe(){let[b,P,j]=ge.children;P.setAttribute("points",et(re.poly)),j.setAttribute("points",et(re.lasso)),b.setAttribute("points",et(re.grab?.poly)),ln()}function Ne(){re.poly=re.lasso=re.grab=null,re.float?.remove(),re.float=null,Oe()}async function yt(b){return b.uc||(b.uc=At("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),b.uBase||(b.uBase=E)),b.uc}async function Fe(b){let P=b.strokes.filter(_e=>_e.move);if(!P.length&&!b.uEdited){b.uc&&(b.uc.remove(),b.uc=null),b===o&&X();return}let j=await yt(b),ae=j.getContext("2d");ae.globalCompositeOperation="source-over",ae.clearRect(0,0,j.width,j.height),ae.drawImage(b.uBase,0,0),P.forEach(_e=>mh(ae,_e,!0)),b===o&&X()}function Ke(b){let[P,j]=bt(b);if(re.poly&&Ip(re.poly,P,j)){let ae=iu([o.uc||E,o.canvas],re.poly,!0);re.float=ae.c,re.float.className="cv-sk-float",Object.assign(re.float.style,{left:ae.bx+"px",top:ae.by+"px"}),re.grab={x:P,y:j,poly:re.poly,bx:ae.bx,by:ae.by,dx:0,dy:0},X(),Oe();return}re.poly=null,re.lasso=[[Math.round(P),Math.round(j)]],Oe()}function at(b){let[P,j]=bt(b);if(re.grab){let ae=re.grab;ae.dx=Math.round(P-ae.x),ae.dy=Math.round(j-ae.y),Object.assign(re.float.style,{left:ae.bx+ae.dx+"px",top:ae.by+ae.dy+"px"})}else if(re.lasso){let ae=re.lasso[re.lasso.length-1];Math.hypot(P-ae[0],j-ae[1])>2/a.s&&re.lasso.push([Math.round(P),Math.round(j)]),Oe()}}async function le(){if(re.grab){let b=re.grab;if(re.grab=null,re.float?.remove(),re.float=null,b.dx||b.dy){let P={move:!0,poly:b.poly,dx:b.dx,dy:b.dy};o.strokes.push(P),o.redo=[],o.uDirty=!0,mh(o.ctx,P,!1),await Fe(o),re.poly=b.poly.map(([j,ae])=>[j+b.dx,ae+b.dy]),be()}Oe()}else if(re.lasso){let b=re.lasso;re.lasso=null;let[,,P,j]=nu(b);re.poly=b.length>3&&P*a.s>8&&j*a.s>8?b:null,Oe()}}function be(){o&&(o.dirty=!0,Ge("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>ke(o),f_),_n())}async function ke(b){if(clearTimeout(b.timer),!(!b.dirty||b.deleted)){b.dirty=!1,Ge("saving");try{b.uDirty&&b.uc&&await i.save(r,b.n,"under",await vh(b.uc)),b.uDirty=!1;let P=b.history.length+b.strokes.length>0||b.base?1:0;await i.save(r,b.n,"png",await vh(b.canvas),`?ink=${P}&edited=${b.uc?1:0}`),await i.save(r,b.n,"json",new Blob([JSON.stringify({strokes:b.history.concat(b.strokes),resumed_from_png:!!b.base})],{type:"application/json"})),r.sheets.includes(b.n)||r.sheets.push(b.n),e.onSaved?.({set:r.set,view:r.view,n:b.n}),Ge(b.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),Me()}catch(P){b.dirty=!0,Ge("not saved, retrying: "+P.message,!0),clearTimeout(b.timer),b.timer=setTimeout(()=>ke(b),4e3)}}}function Ge(b,P){T.textContent=b,T.classList.toggle("cv-sk-err",!!P)}async function $e(b){let P=At("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),j={n:b,canvas:P,ctx:P.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(b)){try{j.base=await _(await i.file(r,b,"png"))}catch{}try{j.history=JSON.parse(await(await i.file(r,b,"json"))?.text()||"{}").strokes||[]}catch{}if(j.history.some(ae=>ae.move)){j.uEdited=!0;try{j.uBase=await _(await i.file(r,b,"under"))||void 0}catch{}}}return De(j),j}function X(){for(let b of[...y.children])b!==E&&b.remove();E.style.visibility=o.uc?"hidden":"visible",o.uc&&y.append(o.uc),ge.setAttribute("width",r.width_px),ge.setAttribute("height",r.height_px),ge.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),y.append(o.canvas,ge),re.float&&y.append(re.float)}function Te(b){o=b,Ne(),X(),b.T?(a={...b.T},he()):He(),Me(),_n()}let Q=()=>[...new Set([...r.sheets,o.n])].sort((b,P)=>b-P);function Me(){if(!o)return;let b=Q(),P=b.indexOf(o.n);M.which.textContent=`sheet ${P+1}/${b.length}`,M.prev.disabled=P<=0,M.next.disabled=P>=b.length-1}async function Pe(b){let P=Q(),j=P[P.indexOf(o.n)+b];if(j===void 0)return;await ke(o);let ae=o.T,_e=await $e(j);_e.T=ae,Te(_e)}async function qe(){o.dirty=!0,await ke(o);let b=await $e(Math.max(0,...r.sheets,o.n)+1);b.T=o.T,Te(b),b.dirty=!0,await ke(b)}async function ut(){let b=o;if(!confirm(`Delete sheet ${Q().indexOf(b.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(b.timer),b.dirty=!1,b.deleted=!0,Ne();try{await i.del(r,b.n)}catch(ae){Ge("not deleted: "+ae.message,!0);return}r.sheets=r.sheets.filter(ae=>ae!==b.n);let P=r.sheets.filter(ae=>ae<b.n).pop()??r.sheets[0]??1,j=await $e(P);j.T=b.T,Te(j),Ge("deleted (kept in deleted/)")}async function Nt(b,P,j,ae){o?.dirty&&await ke(o),Ge("loading"),r=await i.sheet(b,P),E.src=l(j||await i.underlay(r)),await E.decode().catch(()=>{}),E.width=r.width_px,E.height=r.height_px,y.style.width=r.width_px+"px",y.style.height=r.height_px+"px",L.hidden=!(r.views?.length>1),L.textContent="";for(let _e of r.views||[])L.append(At("option",{value:_e,text:_e,selected:_e===r.view}));w.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),w.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,B.hidden=i.kind!=="browser",o=null,ce=!1,Te(await $e(ae??Math.max(1,...r.sheets))),Ge(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(q)}let Vt=!1;async function Mt(b=me.hidden){if(me.hidden=!b,M.list.setAttribute("aria-expanded",String(b)),M.list.setAttribute("aria-pressed",String(b)),!!b){me.textContent="Loading\u2026";try{let P=await i.gallery(),j=(e.model||"").toLowerCase(),ae=ot=>!j||[ot.model,ot.version_name].some(nt=>nt&&nt.toLowerCase()===j),_e=Vt?P:P.filter(ae);me.textContent="";let We=At("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([ot,nt])=>Vn(ot,nt?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Vt===nt),onclick:()=>{Vt=nt,Mt(!0)}})));me.append(At("div",{class:"cv-sk-lhead"},At("b",{text:"Sketches"}),j?We:null,At("span",{class:"cv-sk-lnote",text:`${_e.length} kept${i.kind==="browser"?" in this browser":""}`}),Vn("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>Mt(!1)}))),_e.length||me.append(At("p",{text:Vt||!j?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let lt=new Map;for(let ot of _e){let nt=(Vt?(ot.model||ot.set)+" \xB7 ":"")+(ot.version?"v"+ot.version+(ot.version_name?" \xB7 "+ot.version_name:""):ot.version_name||"no version");lt.has(nt)||lt.set(nt,[]),lt.get(nt).push(ot)}for(let[ot,nt]of lt){let It=At("div",{class:"cv-sk-cards"});me.append(At("h4",{text:ot}),It);for(let pt of nt.slice(0,60)){let Ft=At("img",{alt:""}),Gt=new Date(pt.t*1e3);It.append(At("button",{type:"button",class:"cv-sk-card","data-tip":`${pt.view}, sheet ${pt.n} \xB7 ${Gt.toLocaleString()}${pt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&pt.set===r.set&&pt.view===r.view&&pt.n===o?.n),onclick:async()=>{Mt(!1),await Nt(pt.set,pt.view,null,pt.n)}},Ft,At("span",{text:Gt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Gt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(pt.n>1?` \xB7 sheet ${pt.n}`:"")}))),pt.img().then(Lt=>{Ft.src=l(Lt)}).catch(()=>{})}}}catch(P){me.textContent="Could not list the sketches: "+P.message}}}function sn(){let b=At("canvas",{width:r.width_px,height:r.height_px}),P=b.getContext("2d");return P.drawImage(o.uc||E,0,0),P.drawImage(o.canvas,0,0),b}async function qt(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":vh(sn())})]),Ge("copied: paste it anywhere")}catch(b){Ge("not copied ("+b.message+"): use Download",!0)}}async function fs(){let b=At("a",{href:l(await vh(sn())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(b),b.click(),b.remove()}async function _i(){let b=await i.agents().catch(()=>[]);oe.textContent="";for(let j of b)oe.append(At("option",{value:j.id,text:j.name}));let P=localStorage.getItem("cadview.agent");P&&b.some(j=>j.id===P)&&(oe.value=P),de.disabled=!b.length,b.length||(Y.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function Wn(){let b=oe.value;localStorage.setItem("cadview.agent",b),de.disabled=!0,Y.textContent="Saving the sheet\u2026";try{o.dirty=!0,await ke(o),await new Promise(j=>setTimeout(j,1800));let P=await i.send({agent:b,set:r.set,view:r.view,n:o.n,note:J.value});J.value="",Y.textContent=`Sent to ${P.to}.`,Ge(`sent to ${P.to}`),setTimeout(()=>Kt(se,M.send,!1),1500)}catch(P){Y.textContent="Not sent: "+P.message}de.disabled=!1}function Kt(b,P,j=b.hidden){for(let[ae,_e]of[[se,M.send],[xe,M.help]])ae.hidden=ae!==b||!j,_e.setAttribute("aria-expanded",String(!ae.hidden));j&&b===se&&(Y.textContent="",_i(),J.focus())}function ln(){let b=s.select?re.grab?"lasso3":re.lasso?"looping":re.poly?"lasso2":"lasso1":"draw";G.textContent=m_[b],G.classList.toggle("cv-sk-hl",b!=="draw")}function _n(){x.forEach(b=>b.setAttribute("aria-pressed",String(!s.erase&&!s.select&&b.dataset.ink===s.ink))),p.forEach((b,P)=>b.setAttribute("aria-pressed",String(P===s.size))),M.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),M.lasso.setAttribute("aria-pressed",String(s.select)),V.classList.toggle("cv-sk-selecting",s.select),o&&(M.undo.disabled=!o.strokes.length,M.redo.disabled=!o.redo.length),ln(),si()}function si(){if(!r)return;let b=Math.max(4,Dp[s.size]*(r.px_per_mm||4)*(s.erase?Up:1)*a.s);O.style.width=O.style.height=b+"px",O.style.borderColor=s.erase?"rgba(0,0,0,.6)":gh[s.ink]}let Xn=b=>{s.ink=b,s.erase=s.select=!1,Ne(),_n()},bn=b=>{s.select=b,b||Ne(),_n()};V.addEventListener("pointerdown",b=>{if(!(!o||c||d)){b.preventDefault();try{V.setPointerCapture(b.pointerId)}catch{}if(h||b.button===1||b.button===2||b.pointerType==="touch"){let[P,j]=Je(b);c={x:P,y:j,tx:a.x,ty:a.y,s:a.s,zoom:b.button===1&&!h,moved:0},V.classList.add(c.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&b.button===0?(u=!0,Ke(b)):(b.button===0||b.button===5)&&(d={ink:s.ink,erase:s.erase||b.button===5||(b.buttons&32)!==0,pts:[],sm:null},C(b))}}),V.addEventListener("pointermove",b=>{let[P,j]=Je(b);if(O.style.display="block",O.style.left=P+"px",O.style.top=j+"px",c){c.moved=Math.max(c.moved,Math.hypot(P-c.x,j-c.y)),c.zoom?(a={s:c.s,x:c.tx,y:c.ty},Re(c.x,c.y,Math.exp((c.y-j)/150))):(ce=!0,a.x=c.tx+P-c.x,a.y=c.ty+j-c.y,he());return}if(u)return at(b);if(!d)return;let ae=b.getCoalescedEvents?b.getCoalescedEvents():[];(ae.length?ae:[b]).forEach(C)});let Ji=()=>{c&&(c.zoom&&c.moved<4&&(He(),ce=!1),c=null,V.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,le()),S()};V.addEventListener("pointerup",Ji),V.addEventListener("pointercancel",Ji),V.addEventListener("pointerleave",()=>{d||(O.style.display="none")}),V.addEventListener("contextmenu",b=>b.preventDefault()),V.addEventListener("wheel",b=>{b.preventDefault();let[P,j]=Je(b);Re(P,j,Math.exp(-b.deltaY*(b.ctrlKey?.01:.0015)))},{passive:!1});let Kn=new ResizeObserver(()=>{Ce.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!ce&&He()});Kn.observe(V),Kn.observe(U);let Qn=b=>b.target.closest?.("input, textarea, select, [contenteditable]");function qn(b){if(Qn(b))return;b.stopPropagation();let P=b.metaKey||b.ctrlKey,j=b.key.toLowerCase();if(j===" "){h=!0,V.classList.add("cv-sk-pan"),b.preventDefault();return}if(P&&j==="z"){b.preventDefault(),b.shiftKey?ve():z();return}if(P&&j==="y"){b.preventDefault(),ve();return}if(P&&j==="s"){b.preventDefault(),o&&(o.dirty=!0,ke(o));return}if(P)return;let ae={r:()=>Xn("red"),u:()=>Xn("blue"),g:()=>Xn("green"),k:()=>Xn("black"),e:()=>M.erase.click(),b:()=>{s.erase=!1,bn(!1)},l:()=>bn(!s.select),1:()=>{s.size=0,_n()},2:()=>{s.size=1,_n()},3:()=>{s.size=2,_n()},0:He,"=":()=>Ve(1.5),"+":()=>Ve(1.5),"-":()=>Ve(1/1.5),f:()=>M.fade.click(),"[":()=>Pe(-1),"]":()=>Pe(1),escape:()=>{me.hidden?!se.hidden||!xe.hidden?Kt(se,M.send,!1):re.poly||re.lasso?Ne():Ni():Mt(!1)}};ae[j]&&(b.preventDefault(),ae[j]())}let Ui=b=>{!Qn(b)&&b.key===" "&&(h=!1,V.classList.remove("cv-sk-pan"))},ji=b=>{o?.dirty&&b.preventDefault()};window.addEventListener("keydown",qn,!0),window.addEventListener("keyup",Ui,!0),window.addEventListener("beforeunload",ji);async function Ni(){if(!f){if(o?.dirty&&(Ge("saving"),await ke(o),o.dirty)){Ge("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}f=!0,Kn.disconnect(),window.removeEventListener("keydown",qn,!0),window.removeEventListener("keyup",Ui,!0),window.removeEventListener("beforeunload",ji),document.removeEventListener("fullscreenchange",Be),Ce.remove(),setTimeout(()=>m.forEach(b=>URL.revokeObjectURL(b)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}_n(),Ge("loading");async function k(){i=await Lp(e.api||""),i.kind==="server"&&ne(i);let b=e.set,P=e.view;e.shot&&({set:b,view:P}=await i.importShot(e.shot.req,e.shot.blob)),await Nt(b,P,e.shot?.blob)}async function ne(b){try{let P=await su().syncTo(b);P&&t(`${P} sketch${P>1?"es":""} kept in this browser went to the sketches folder`)}catch(P){console.warn("cadview sketch: browser sketches not moved yet",P)}}let fe=k().catch(b=>{Ge("could not open the picture: "+b.message,!0),t?.("Sketch: "+b.message),console.error(b)});return{close:Ni,ready:fe,model:e.model,checkOnTop:q,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(b,P)=>{let j=K();return[(b-j.left-a.x)/a.s,(P-j.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,ke(o))}}var v_=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],x_=64,y_=260;function Bp(n,e,{onHome:t}={}){let i=n.THREE,s=(w,B,L)=>{let F=document.createElement(w);return B&&(F.className=B),L&&(F.textContent=L),F},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[w,B,L,F]of v_){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",w));for(let E=0;E<3;E++)for(let y=0;y<3;y++){let O=[0,1,2].map(G=>B[G]+(y-1)*L[G]+(1-E)*F[G]),V=s("i","cv-cube-cell"+(y===1&&E===1?" mid":y!==1&&E!==1?" corner":" edge"));V.dataset.dir=O.join(","),V.dataset.tip=y===1&&E===1?`${w} view`:y!==1&&E!==1?"Look from this corner":"Look from between these two faces",U.append(V)}o.append(U),a.push({f:U,n:new i.Vector3(...B),u:new i.Vector3(...L),w:new i.Vector3(...F)})}let c=(w,B,L)=>{let F=s("button","cv-cube-btn "+w);return F.type="button",F.dataset.tip=B,F.setAttribute("aria-label",B.split(":")[0]),F.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${L}</svg>`,F},d=c("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=c("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),h=c("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,d,u,h),e.append(r);let f=new i.Quaternion,m=new i.Vector3,l=w=>(m.copy(w).applyQuaternion(f),[m.x,-m.y,m.z]);function _(){f.copy(n.cam.q).invert();let w=x_/2;for(let{f:B,n:L,u:F,w:U}of a){let E=l(F),y=l(U).map(V=>-V),O=l(L);B.style.transform=`matrix3d(${E[0]},${E[1]},${E[2]},0,${y[0]},${y[1]},${y[2]},0,${O[0]},${O[1]},${O[2]},0,${O[0]*w},${O[1]*w},${O[2]*w},1)`,B.classList.toggle("back",O[2]<.02)}}let x=0;function p(w,B){let L=n.cam.q.clone(),F=n.cam.target.clone(),U=n.cam.dist;n.view(w);let E=n.cam.q.clone(),y=n.cam.target.clone(),O=n.cam.dist,V=performance.now(),G=++x;n.cam.q.copy(L),n.cam.target.copy(F),n.cam.dist=U,n.place(),function J(oe){if(G!==x)return;let Y=Math.min(1,(oe-V)/y_),de=Y<.5?2*Y*Y:1-(-2*Y+2)**2/2;n.cam.q.slerpQuaternions(L,E,de),n.cam.target.lerpVectors(F,y,de),n.cam.dist=U+(O-U)*de,n.place(),Y<1?requestAnimationFrame(J):B?.()}(V)}let M=null;r.addEventListener("pointerdown",w=>{w.target.closest(".cv-cube-btn")||(w.preventDefault(),w.stopPropagation(),r.setPointerCapture(w.pointerId),M={x:w.clientX,y:w.clientY,moved:0,cell:w.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",w=>{if(!M)return;let B=w.clientX-M.x,L=w.clientY-M.y;M.x=w.clientX,M.y=w.clientY,M.moved+=Math.abs(B)+Math.abs(L),M.moved>3&&(x++,n.turn(-B*.012,-L*.012))});let T=()=>{M&&M.moved<=3&&M.cell&&p(M.cell.dataset.dir.split(",").map(Number)),M=null};return r.addEventListener("pointerup",T),r.addEventListener("pointercancel",()=>{M=null}),r.addEventListener("pointerover",w=>{let B=w.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(L=>L.classList.remove("hot")),B)for(let L of r.querySelectorAll(`[data-dir="${B.dataset.dir}"]`))L.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(w=>w.classList.remove("hot"))),d.onclick=()=>t?t():p([1,-1,1]),u.onclick=()=>{x++,n.roll(Math.PI/2)},h.onclick=()=>{x++,n.roll(-Math.PI/2)},n.on("frame",_),_(),{el:r,go:p,draw:_}}var ko="cadview.views.",__=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i,zp=n=>(n.p.g||"")+"/"+(n.label||n.p.n);function Hp(n){let e="",t=[],i=()=>{try{let u=JSON.parse(localStorage.getItem(ko+e)||"[]");return Array.isArray(u)?u.filter(h=>h&&h.n&&h.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(ko+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=n.getState(),h=x=>x.map(p=>zp(n.items[p])),{hide:f,see:m,gh:l,..._}=u;return{..._,hide:h(f),see:h(m),gh:l&&l.map(([x,p])=>[x,h(p)])}}function o(u){let h=new Map(n.items.map(m=>[zp(m),m.k])),f=m=>(m||[]).map(l=>h.get(l)).filter(l=>l!==void 0);n.setState({...u,x:u.x||0,s:u.s||null,hide:f(u.hide),see:f(u.see),gh:(u.gh||[]).map(([m,l])=>[m,f(l)])})}function a(){let u=[],h=n.items.filter(l=>__.test((l.p.g||"").replace(/[_/]/g," ")+" "+l.p.n.replace(/_/g," "))),f={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(l,_)=>()=>{n.setState({...f,...l}),n.view("iso"),_?.()};return h.length&&h.length<n.items.length&&u.push({n:"Covers off",go:m({hide:h.map(l=>l.k)})}),u.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),u}function c(u,h=132,f=88,m=!0){let l=n.getState(),_=n.beforeCut;try{return u(),d(h,f,m)}finally{n.setState(l),n.beforeCut=_,n.renderNow()}}function d(u=132,h=88,f=!1){n.renderNow();let m=n.canvas,l=document.createElement("canvas");l.width=u*2,l.height=h*2;let _=l.getContext("2d");_.fillStyle=getComputedStyle(n.host).backgroundColor,_.fillRect(0,0,l.width,l.height);let[x,p,M,T]=[0,0,m.width,m.height];if(f){let B=document.createElement("canvas"),L=B.width=160,F=B.height=Math.max(1,Math.round(160*m.height/m.width)),U=B.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,L,F);let E=U.getImageData(0,0,L,F).data,y=L,O=F,V=-1,G=-1;for(let J=0;J<F;J++)for(let oe=0;oe<L;oe++){let Y=4*(J*L+oe);Math.abs(E[Y]-E[0])+Math.abs(E[Y+1]-E[1])+Math.abs(E[Y+2]-E[2])+Math.abs(E[Y+3]-E[3])>24&&(y=Math.min(y,oe),V=Math.max(V,oe),O=Math.min(O,J),G=Math.max(G,J))}if(V>=y){let J=m.width/L;[x,p,M,T]=[(y-2)*J,(O-2)*J,(V-y+5)*J,(G-O+5)*J]}}let w=f?Math.min(l.width/M,l.height/T):Math.max(l.width/M,l.height/T);return _.imageSmoothingQuality="high",_.drawImage(m,x,p,M,T,(l.width-M*w)/2,(l.height-T*w)/2,M*w,T*w),l.toDataURL("image/jpeg",.8)}return{open(u,h){if(u!==e){try{let f=localStorage.getItem(ko+h);f&&u!==h&&!localStorage.getItem(ko+u)&&(localStorage.setItem(ko+u,f),localStorage.removeItem(ko+h))}catch{}e=u,t=i()}},get list(){return t},suggested:a,picture:c,apply:o,now:r,add(u){let h={n:u,s:r(),img:d(),at:Date.now()};return t.push(h),s()?h:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(h=>h.n==="View "+u);)u++;return"View "+u},remove(u){let h=t.indexOf(u);return h<0?()=>{}:(t.splice(h,1),s(),()=>{t.splice(h,0,u),s()})}}}var er="cadview.notes.waiting",ou="cadview.notes.seen",b_="cadview.agent";var Br=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},xh=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},Vp=(n,...e)=>n.append(...e.filter(t=>t||t===0));function Gp({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:c,apply:d,onChange:u}){let h=s.replace(/\/$/,""),f=n.THREE,m=t("div",{class:"cv-notes"}),l=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,l);let _=[],x=[],p=!1,M=!1,T=null,w=null,B=!1,L=0,F=null,U=!1;async function E(N,ee){let De=await fetch(h+N,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(ee&&N.endsWith("/send")?4e4:6e3),...ee?{method:"POST",body:JSON.stringify(ee),headers:{"Content-Type":"application/json"}}:{}}),Ie=await De.json().catch(()=>({}));if(!De.ok||Ie.ok===!1)throw new Error(Ie.error||`the sketches server answered ${De.status}`);return Ie}let y=()=>Br(er,[]).filter(N=>N.model===o().title),O=N=>(N.p.g||"")+"/"+(N.label||N.p.n),V=N=>n.items.find(ee=>O(ee)===(N.group||"")+"/"+N.part),G=N=>{let ee=V(N);return ee&&N.at?new f.Vector3(...N.at).applyMatrix4(ee.holder.matrix):null},J=N=>Br(ou,{})[N.id]||0,oe=N=>(N.replies||[]).filter(ee=>ee.by!=="owner").length,Y=N=>N.id&&oe(N)>J(N),de=N=>N.status!=="done"||Y(N),se=()=>_.filter(N=>B||de(N)||N===T);async function xe(){let N=o().title,ee=++L;if(N)try{let De=Br(er,[]);if(De.length){await E("/api/notes?model="+encodeURIComponent(N));for(let S of De)await E("/api/notes",S),xh(er,Br(er,[]).filter(z=>z.key!==S.key))}let Ie=await E("/api/notes?model="+encodeURIComponent(N));if(!Array.isArray(Ie))throw new Error("an older sketches server");if(x.length||(x=await E("/api/agents").catch(()=>[])),ee!==L)return;p=!0;let C=JSON.stringify(_);_=Ie,T?.id&&(T=_.find(S=>S.id===T.id)||null),JSON.stringify(_)!==C&&(ye(),T&&!l.contains(document.activeElement)?Je():!T&&!w&&(l.hidden=!0))}catch{if(ee!==L)return;p=!1,_=y(),ye()}}setInterval(()=>{!document.hidden&&!U&&n.model&&xe()},15e3);let me=0;function ye(){m.textContent="";for(let N of se())N._pin=t("button",{type:"button",class:"cv-notepin"+(N.status==="done"&&!Y(N)?" done":"")+(Y(N)?" fresh":"")+(N===T?" on":""),"aria-label":`Note ${N.k??""}: ${N.text.slice(0,60)}`,text:N.k??"\u2022",onclick:()=>Ve(N)}),m.append(N._pin);w&&(w._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(w._pin)),Ce(),F&&Ht(),u?.()}function Ce(){for(let N of[...se(),...w?[w]:[]]){let ee=N._pin&&G(N);if(!N._pin||(N._pin.hidden=!ee||!n.shown(V(N)),N._pin.hidden))continue;let[De,Ie]=n.toScreen(ee);N._pin.style.transform=`translate(${De}px, ${Ie}px) translate(-50%, -50%)`}q(),clearTimeout(me),me=setTimeout(Be,180)}function Be(){let N=n.canvas.getBoundingClientRect(),ee=n.camera.position;for(let De of se()){let Ie=De._pin&&!De._pin.hidden&&G(De);if(!Ie)continue;let[C,S]=n.toScreen(Ie),z=n.hitAt(C+N.left,S+N.top);De._pin.classList.toggle("back",!!z&&z.h.point.distanceTo(ee)<Ie.distanceTo(ee)-.02*n.cam.R)}}function q(){let N=w||T;if(l.hidden||!N)return;let ee=e.clientWidth,De=e.clientHeight,Ie=l.offsetWidth,C=l.offsetHeight,S=G(N),[z,ve]=S?n.toScreen(S):[ee-Ie-40,140],re=z+22+Ie<ee-8?z+22:z-22-Ie;l.style.left=Math.max(8,Math.min(ee-Ie-8,re))+"px",l.style.top=Math.max(8,Math.min(De-C-8,ve-24))+"px"}function K(N=!0){M=N,e.classList.toggle("cv-noting",N),N&&r("Click the spot the note is about (Esc to stop)")}function ce(N,ee){let De=n.pointAt(N,ee,!0),Ie=n.hitAt(N,ee);if(!De||!Ie)return r("Click on a part: a note needs a spot (Esc to stop)");K(!1);let C=Ie.it,S=C.holder.matrix.clone().invert(),z=De.onCut?null:Ie.h.face.normal.clone().transformDirection(C.mesh.matrixWorld).transformDirection(S),ve=o(),re=ge=>ge.toArray().map(et=>+et.toFixed(4));T=null,w={part:C.label||C.p.n,group:C.p.g||"",at:re(De.p.clone().applyMatrix4(S)),normal:z&&re(z),face:De.onCut?"on the cut face":a(N,ee),units:n.model.units,model:ve.title,version:ve.version,version_name:ve.name,result:n.model.results?.[n.state.result]?.n,view:c()},ye(),Je(),l.querySelector("textarea").focus()}function he(N){n.renderNow();let ee=n.canvas,De=Math.min(1,1400/ee.width),Ie=document.createElement("canvas");Ie.width=ee.width*De,Ie.height=ee.height*De;let C=Ie.getContext("2d");C.fillStyle=getComputedStyle(e).backgroundColor,C.fillRect(0,0,Ie.width,Ie.height),C.drawImage(ee,0,0,Ie.width,Ie.height);let S=G(N),z=S&&n.toScreen(S),ve=Ie.width/ee.clientWidth;if(z)for(let[re,ge]of[["#ffffff",7],["#e5484d",3.5]])C.strokeStyle=re,C.lineWidth=ge*ve,C.beginPath(),C.arc(z[0]*ve,z[1]*ve,15*ve,0,7),C.stroke();return Ie.toDataURL("image/jpeg",.85).split(",")[1]}let Xe=()=>{let N=localStorage.getItem(b_);return x.find(ee=>ee.id===N)||x[0]};async function He(N,ee){let{_pin:De,...Ie}=w,C={...Ie,text:N,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:he(w)};try{if(!p)throw new Error("offline");let S=await E("/api/notes",C);w=null,l.hidden=!0,await xe(),ee?await Re([S.id]):r(`Note ${S.k} kept. Send it from the Notes menu`)}catch(S){if(p&&S.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(S.message))return r("Not kept: "+S.message);let z={...C,time:new Date().toLocaleString()};if(!xh(er,[...Br(er,[]),z])&&(delete z.picture,!xh(er,[...Br(er,[]),z])))return r("Not kept: this browser has no room");w=null,l.hidden=!0,p=!1,_=y(),ye(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function Re(N){let ee=Xe();if(!ee)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${ee.name}\u2026`);try{let De=await E("/api/notes/send",{ids:N,agent:ee.id});r(De.told===!1?`In ${ee.name}'s mailbox, but its chat could not be told: ${De.why||"no reason given"}`:`Sent to ${De.to}`)}catch(De){r("Kept, not sent: "+De.message)}U=!1,await xe()}function Ve(N,ee){if(w=null,T===N&&!ee)return T=null,l.hidden=!0,ye();T=N,ee&&N.view&&d(N.view),N.id&&xh(ou,{...Br(ou,{}),[N.id]:oe(N)}),ye(),Je()}function Je(){let N=w||T;if(l.hidden=!N,!N)return;l.textContent="";let ee=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:W}),De=Xe(),Ie=`${N.part}${N.face?", "+N.face:""}`;if(w){let C=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),S=z=>{let ve=C.value.trim();if(!ve)return C.focus();for(let re of l.querySelectorAll("button"))re.disabled=!0;He(ve,z).finally(()=>{for(let re of l.querySelectorAll("button"))re.disabled=!1})};C.onkeydown=z=>{z.stopPropagation(),z.key==="Escape"?W():z.key==="Enter"&&(z.metaKey||z.ctrlKey)&&S(!0)},Vp(l,t("div",{class:"cv-khead"},t("b",{text:"New note"}),ee),t("small",{text:Ie}),C,t("div",{class:"cv-row"},i(p&&De?`Send to ${De.name}`:"Keep",p&&De?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>S(!0)}),p&&De&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>S(!1)})))}else{let C=(z,ve)=>E("/api/notes/change",{id:N.id,do:z,text:ve}).then(xe).then(()=>{Je()}).catch(re=>r("Not changed: "+re.message)),S=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});S.onkeydown=z=>{if(z.stopPropagation(),z.key==="Escape")W();else if(z.key==="Enter"&&S.value.trim()){let ve=S.value;S.value="",C("reply",ve).then(()=>Re([N.id]))}},Vp(l,t("div",{class:"cv-khead"},t("b",{text:N.k?`Note ${N.k}`:"Note, waiting in this browser"}),ee),t("small",{text:`${Ie} \xB7 ${N.version!=null?"v"+N.version+" \xB7 ":""}${N.time||""}`}),t("p",{text:N.text}),...(N.replies||[]).map(z=>t("div",{class:"cv-reply"+(z.by==="owner"?" mine":"")},t("small",{text:`${z.by==="owner"?"You":z.by} \xB7 ${z.time}`}),t("p",{text:z.text}))),!V(N)&&t("small",{text:"This version has no such part."}),N.id&&t("small",{class:"cv-sent",text:bt(N)}),N.id&&N.sent&&N.status!=="done"&&S,N.id&&t("div",{class:"cv-row"},!N.sent&&De&&i(`Send to ${De.name}`,"Send it now",{class:"cv-primary",onclick:()=>Re([N.id]).then(Je)}),N.view&&i("Go to view","The view it was written in",{onclick:()=>{d(N.view),Je()}}),i(N.status==="done"?"Reopen":"Done",N.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>C(N.status==="done"?"reopen":"done").then(()=>{T?.status==="done"&&(T=null,l.hidden=!0,ye())})}),i("Delete","Take it off the model",{onclick:()=>{let z=N.id;T=null,l.hidden=!0,C("delete").then(()=>r("Note deleted",["Undo",()=>E("/api/notes/change",{id:z,do:"restore"}).then(xe)]))}})))}q()}let bt=N=>N.status==="done"?Y(N)?"Done, with an answer":"Done":N.id?oe(N)?`${oe(N)} answer${oe(N)>1?"s":""}`:N.sent?N.sent.told===!1?`In ${N.sent.to}'s mailbox`:`Sent to ${N.sent.to}, ${N.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function W(){let N=M||w||T;return M&&K(!1),w=T=null,l.hidden=!0,ye(),!!N}function Ht(){F.textContent="";let N=_.filter(de),ee=B?_:N,De=N.filter(C=>C.id&&!C.sent),Ie=Xe();F.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{mt?.(),K(!0)}})),ee.length||F.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),F.append(t("div",{class:"cv-noterows"},...[...ee].reverse().map(C=>t("button",{type:"button",class:"cv-noterow"+(Y(C)?" fresh":""),onclick:()=>{mt?.(),Ve(C,!0)}},t("i",{text:C.k??"\u2022",class:C.status==="done"?"done":""}),t("span",{},t("b",{text:C.text}),t("small",{text:`${C.part}${C.version!=null?" \xB7 v"+C.version:""} \xB7 ${bt(C)}${V(C)?"":" \xB7 not in this version"}`})))))),De.length&&Ie&&F.append(i(`Send ${De.length} to ${Ie.name}`,"Every note not sent yet, together",{onclick:()=>Re(De.map(C=>C.id))})),_.some(C=>C.status==="done")&&F.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:B,onchange:C=>{B=C.target.checked,ye()}}),"Show the ones that are done")),p||F.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let mt=null;return{arm:K,at:ce,load:xe,cancel:W,place:Ce,get arming(){return M},get busy(){return!!(w||T||M)},get list(){return _},get online(){return p},get count(){return _.filter(de).length},get fresh(){return _.some(Y)},menu(N,ee){F=N,mt=ee,Ht()},forget(){L++,_=[],T=w=null,M=!1,l.hidden=!0,ye(),xe()}}}var w_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c4 0 3.2-9 6.5-9s2.5 9 6.5 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="1.9" cy="12.5" r="1.5" fill="currentColor"/><circle cx="14.1" cy="12.5" r="1.5" fill="currentColor"/></svg>',M_=/\b(cable|wire|wiring|cord|harness)[ -]*(clamp|clip|grip|tie|saddle|anchor|holder|guide)s?\b|\bstrain[ -]*relief|\bgrommets?\b|\bcable glands?\b/i,S_=/\b(saddles?|clips?|clamps?|ties?|grips?|anchors?)\b/i,Wp=/\b(cables?|cabling|wires?|wiring|harness(es)?|looms?|connectors?|leads)\b/i,E_=/\b(plugs?|connectors?|sockets?|headers?|receptacles?|terminals?|mate)\b/i,zr=[["wires","Wires","#e98a00","#ffab2e"],["plugs","Plugs","#c2378f","#f07cc4"],["clamps","Clamps","#1f6fd6","#5aa2ff"]],_h=n=>(n||"").replace(/_/g," ");function Xp(n,e){let t=e||{},i={wires:new Set,plugs:new Set,clamps:new Set},s=(c,d)=>n.items.filter(u=>c.test(_h(d(u)))).map(u=>u.k),r=c=>c.p.g,o=c=>c.p.n,a=c=>{let d=s(c,r);return d.length?d:s(c,o)};if(i.clamps=new Set(t.clamps?n.match(t.clamps):a(M_)),!t.clamps)for(let c of a(Wp))S_.test(_h(n.items[c].p.n))&&i.clamps.add(c);i.wires=new Set((t.wires?n.match(t.wires):a(Wp)).filter(c=>!i.clamps.has(c))),i.plugs=new Set(t.plugs?n.match(t.plugs):[...i.wires].filter(c=>E_.test(_h(n.items[c].p.n))));for(let c of i.plugs)i.wires.delete(c);return i}var T_=n=>{let e=_h(n).replace(/^[^:]*:\s*/,"").replace(/[\s#<(]*\d+[>)]*$/,"").trim();return e?e[0].toUpperCase()+e.slice(1):n},cu=n=>(n.p.g||"").split("/").filter(Boolean).slice(1).pop()||n.listedWith?.n||"",rt=null,Yp={id:"wiring",name:"Wiring",icon:w_,tip:"See through everything but the cables, and follow one wire at a time",needsStudy:!1,available({v:n,config:e}){return Xp(n,e).wires.size>0},css:`.cvm-key { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; } .cv .cvm-key button { display: grid; gap: 4px; justify-items: start; padding: 8px 9px; text-align: left; }
    .cvm-key i { width: 100%; height: 5px; border-radius: 3px; background: var(--k); } .cvm-key small { color: var(--cv-muted); font-size: 11.5px; }
    .cv .cvm-key button[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); } .cv .cvm-key button[aria-pressed="false"] { opacity: .5; }`,open(n,e,t){let{v:i,el:s,btn:r,panel:o,config:a}=n,c=Xp(i,a),d=[...c.wires,...c.plugs,...c.clamps],u=new Set(d),h=new Map;for(let[p]of zr)for(let M of c[p])h.set(M,p);let f=[],m=new Set;for(let p of a?.runs||[]){let M=i.match(p.parts).filter(T=>u.has(T)&&!m.has(T));M.length&&(f.push({n:p.n,ks:M,say:p.say}),M.forEach(T=>m.add(T)))}let l=new Map;for(let p of[...c.wires])if(!m.has(p)){let M=T_(i.items[p].p.n);l.set(M,[...l.get(M)||[],p])}a?.runs||f.push(...[...l].map(([p,M])=>({n:p,ks:M})).sort((p,M)=>M.ks.length-p.ks.length));let _=[...new Set(d.map(p=>cu(i.items[p])).filter(Boolean))],x=i.bodies.map(p=>p.n);_.sort((p,M)=>x.indexOf(p)-x.indexOf(M)),rt={ctx:n,sets:c,all:d,kindOf:h,runs:f,places:_,on:new Set(t.show||zr.map(p=>p[0])),run:f.find(p=>p.n===t.run)||null,place:_.includes(t.place)?t.place:"",faint:t.faint??.07,rim:{},hot:null},o.append(rt.say=s("p",{class:"cvm-say"}),s("div",{class:"cvm-key",role:"group","aria-label":"Show"},...zr.filter(([p])=>c[p].size).map(([p,M])=>r("",`Show or hide the ${M.toLowerCase()}. Double-click: only these`,{label:M,"data-k":p,onclick:()=>{rt.on.has(p)?rt.on.delete(p):rt.on.add(p),rt.on.size||(rt.on=new Set(zr.map(T=>T[0]))),Hr()},ondblclick:()=>{rt.on=new Set([p]),Hr()}})))),_.length>1&&o.append(s("h4",{text:"One place"}),rt.where=s("div",{class:"cvm-chips"},...["",..._].map(p=>r(p||"All",null,{"data-p":p,onclick:()=>$p(p)})))),f.length&&o.append(s("h4",{text:"Follow one"}),rt.list=s("div",{class:"cvm-list"},...f.slice(0,9).map(p=>r(p.n,null,{onclick:()=>qp(rt.run===p?null:p),onpointerenter:()=>yh(p),onpointerleave:()=>yh(null)})))),o.append(s("label",{class:"cv-sl cvm-faint","data-tip":"How much of everything else you see"},"The rest",s("input",{type:"range",min:0,max:.3,step:.01,value:rt.faint,"aria-label":"How much of everything else you see",oninput:p=>{rt.faint=+p.target.value,Hr()}})));for(let p of o.querySelectorAll(".cvm-key button")){let[M,T]=zr.find(w=>w[0]===p.dataset.k);p.textContent="",p.append(s("i"),s("span",{text:T}),s("small",{text:c[M].size}))}n.onTheme(()=>Hr()),n.on("hover",p=>{p?u.has(p.k)&&yh(f.find(M=>M.ks.includes(p.k))||null):yh(null)}),t.place?$p(t.place):Hr()},close(){rt=null},state(){if(!rt)return{};let n={};return rt.on.size<zr.length&&(n.show=[...rt.on]),rt.run&&(n.run=rt.run.n),rt.place&&(n.place=rt.place),rt.faint!==.07&&(n.faint=rt.faint),n},tap(n){if(!rt)return!1;let e=n&&rt.runs.find(t=>t.ks.includes(n.k));return n&&!e?(Zp(n.k),!0):(qp(e&&e!==rt.run?e:null,n?.k),!0)},hint(n){if(!rt)return"";let e=rt.ctx.v.items[n.k],t=rt.runs.find(i=>i.ks.includes(n.k));return t?`${t.n} \xB7 click to follow it`:e.label||e.p.n}},au=n=>!rt.place||cu(rt.ctx.v.items[n])===rt.place;function Hr(){let{ctx:n,sets:e}=rt,{v:t}=n,i=n.theme()==="dark",s=t.THREE,r=t.scene.background,o={},a=[];for(let[h,,f,m]of zr){let l=i?m:f;n.panel.querySelector(`[data-k="${h}"]`)?.style.setProperty("--k",l),n.panel.querySelector(`[data-k="${h}"]`)?.setAttribute("aria-pressed",String(rt.on.has(h)));for(let _ of e[h]){if(!rt.on.has(h)&&!rt.run?.ks.includes(_))continue;a.push(_);let x=rt.run&&!rt.run.ks.includes(_)||!au(_);o[_]=x?"#"+new s.Color(l).lerp(r,h==="clamps"&&rt.run&&au(_)?.55:.78).getHexString():l}}for(let h of rt.list?.children||[])h.setAttribute("aria-pressed",String(h.textContent===rt.run?.n));for(let h of rt.where?.children||[])h.setAttribute("aria-pressed",String(h.dataset.p===rt.place));rt.say.textContent=rt.run?rt.run.say||`${rt.run.n}: ${rt.run.ks.length} ${rt.run.ks.length===1?"piece":"pieces"}${rt.places.length>1?`, ${new Set(rt.run.ks.map(h=>cu(t.items[h]))).size} places`:""}.`:"Click a wire to follow it through the whole model.";let c=new Set(a),d=rt.faint<=0,u=new Set(rt.all);n.quietly(()=>{for(let h of t.items)u.has(h.k)?h.on=c.has(h.k):d&&!rt.hid?(h.was=h.on,h.on=!1):!d&&rt.hid&&(h.on=h.was);rt.hid=d,t.setPartColor(o,{bare:[...e.wires]}),t.ghost(["*"],rt.faint||.01,a)}),Jp("body",[...e.wires].filter(h=>c.has(h)),1.4,h=>o[h]),jp(rt.run),n.changed()}function qp(n,e){rt.run=n,Hr(),Zp(n?e??n.ks[Math.floor(n.ks.length/2)]:void 0,n?.n)}function Zp(n,e){let{ctx:t}=rt,i=n!==void 0&&t.v.items[n];t.pins(i?[{k:n,t:e||i.label||i.p.n}]:[])}function $p(n){rt.place=n,Hr();let e=n?rt.all.filter(au):null;rt.ctx.v.fit(e)}function yh(n){!rt||n===rt.hot||(rt.hot=n,jp(n||rt.run))}function Jp(n,e,t,i){for(let h of rt.rim[n]||[])h();let{ctx:s}=rt,{v:r}=s,o=r.THREE,a={value:new o.Vector2},c=new Map,d=(t*r.renderer.getPixelRatio()*2).toFixed(2),u=h=>{if(c.has(h))return c.get(h);let f=new o.MeshBasicMaterial({color:h,side:o.BackSide,clippingPlanes:[r.clip]});return c.set(h,f),f.customProgramCacheKey=()=>"cvm-rim"+d,f.onBeforeCompile=m=>{m.uniforms.size=a,m.vertexShader=`uniform vec2 size;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    { vec2 d = ( projectionMatrix * vec4( normalize( normalMatrix * normal ), 0.0 ) ).xy * size; float l = length( d ); if ( l > 1e-6 ) gl_Position.xy += d / l * ${d} / size * gl_Position.w; }`)},f};rt.rim[n]=e.filter(h=>r.items[h].on).map(h=>{let f=new o.Mesh(r.items[h].g.geom,u(i(h)));return f.onBeforeRender=m=>m.getDrawingBufferSize(a.value),s.addLayer(f,{on:h})})}function jp(n){Jp("run",n?.ks||[],3,()=>rt.ctx.theme()==="dark"?"#ffffff":"#2a1800")}var A_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3v10M2 6c5 0 8 1.5 11.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 4v4M11.8 6.4l1.7 1.8 1.7-1.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',Kp,$a=!0,Qp={id:"structures",name:"Structures",icon:A_,tip:"Where the tip gives way under load, and why",open(n,e,t){Kp=n,$a=t.on!==!1;let{v:i,el:s,panel:r}=n,o=e.header,a=i.THREE,c=0,d=e.array(o.turn);r.append(s("p",{class:"cvm-say",text:o.say}),s("label",{class:"cvm-check"},s("input",{type:"checkbox",checked:$a,onchange:u=>{$a=u.target.checked,n.changed()}}),`Move (${o.amp} times larger than life)`)),n.onFrame(u=>{if(!$a)return!1;c+=u;let h=o.amp*(.5-.5*Math.cos(c*2)),f={};return o.bodies.forEach((m,l)=>{let[_,x,p,M,T,w,B]=d.subarray(7*l,7*l+7);f[m]=new a.Matrix4().makeTranslation(M,T,w).multiply(new a.Matrix4().makeRotationAxis(new a.Vector3(_,x,p),B*h*Math.PI/180)).multiply(new a.Matrix4().makeTranslation(-M,-T,-w))}),i.setBodyNudge(f),!0})},close(){Kp=null},state(){return{on:$a}}};var C_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.2 9.4V3.2a1.8 1.8 0 0 1 3.6 0v6.2a3.2 3.2 0 1 1-3.6 0z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><path d="M8 6v5" stroke="currentColor" stroke-width="1.4"/></svg>',em={id:"thermals",name:"Thermals",icon:C_,tip:"How warm each joint runs, and the air that cools it",open(n,e){let{v:t,el:i,panel:s}=n,r=e.header,o=t.THREE,a=e.array(r.temp);s.append(i("p",{class:"cvm-say",text:r.say}),...r.parts.map((u,h)=>i("div",{class:"cvm-row"},i("span",{text:u.n}),i("b",{text:`${Math.round(a[h])} \xB0C`})))),t.ghost(["*"],.08,r.parts.map(u=>u.part)),t.setPartColor(Object.fromEntries(r.parts.map((u,h)=>[u.part,"#"+new o.Color().setHSL(.6-.6*(a[h]-25)/50,.75,.5).getHexString()])));let c=e.array(r.air),d=new o.Line(new o.BufferGeometry().setAttribute("position",new o.BufferAttribute(c,3)),new o.LineBasicMaterial({color:"#2f7de1"}));n.addLayer(d),n.pins(r.parts.map((u,h)=>({k:t.match(u.part)[0],t:`${Math.round(a[h])} \xB0C`})))},close(){},state(){return{}}};var bh=[Yp,Qp,em];var tm={f4:Float32Array,f8:Float64Array,i1:Int8Array,u1:Uint8Array,i2:Int16Array,u2:Uint16Array,i4:Int32Array,u4:Uint32Array};function R_(n,e="study"){let t=new Uint8Array(n),i=new TextDecoder;if(i.decode(t.subarray(0,4))!=="CVS1")throw new Error(`${e}: not a study file (.cvs)`);let s=new DataView(n).getUint32(4,!0),r=JSON.parse(i.decode(t.subarray(8,8+s))),o=8+s+(4-s%4)%4,a=new Map;return{header:r,array(c){if(!Array.isArray(c)||!tm[c[2]])throw new Error(`${e}: ${JSON.stringify(c)} is not a reference to an array`);let d=c.slice(0,3).join();if(a.has(d))return a.get(d);let[u,h,f,m,l]=c,_=tm[f],x=new _(n.slice(o+u,o+u+h));if(l){let p={u1:255,u2:65535}[f],M=(l[1]-l[0])/p;x=Float32Array.from(x,T=>l[0]+T*M)}return x.shape=m||[x.length],a.set(d,x),x}}}async function nm(n,e){let t=await Ro(n,e),i=new Uint8Array(t,0,Math.min(2,t.byteLength));return i[0]===31&&i[1]===139&&(t=await eu(t)),R_(t,typeof n=="string"?n.split("/").pop():"study")}function Po(n,e,t){let i=t("div",{class:"cv-pins",hidden:!0}),s=[],r=0,o=u=>{let h=n.items[u.k],f=new n.THREE.Vector3;if(u.at)f.fromArray(u.at);else if(h)f.copy(h.center);else return null;let m=u.on&&n.bodies.find(l=>l.n===u.on);return h?f.applyMatrix4(h.holder.matrix):m&&f.applyMatrix4(m.M),f};function a(){if(i.hidden)return;let{l:u,r:h,t:f,b:m}=n.inset,l=e.clientWidth-h,_=e.clientHeight-m,x=[];s.forEach((p,M)=>{let T=i.children[M],w=o(p);if(!T)return;if(!w){T.hidden=!0;return}let[B,L]=n.toScreen(w),F=B<u||L<f||B>l||L>_;if(T.hidden=F,F)return;let U=T.lastChild,E=U.offsetWidth,y=U.offsetHeight,O=B>(l+u)/2?B+46+E<l-8:B-46-E<u+8,V=p.down?-1:1,G=Math.max(f+8,Math.min(_-y-8,L-V*46-y/2));for(;x.some(de=>de.right===O&&Math.abs(de.y-G)<y+6);)G+=y+6;x.push({right:O,y:G});let J=Math.max(u+6,Math.min(O?B+46:B-46-E,l-E-6)),oe=O?J:J+E,Y=G+y/2;T.firstChild.style.cssText=`left:${B}px;top:${L}px;width:${Math.hypot(oe-B,Y-L)}px;transform:rotate(${Math.atan2(Y-L,oe-B)}rad)`,U.style.cssText=`left:${J}px;top:${G}px`})}function c(){clearTimeout(r),r=setTimeout(()=>{if(i.hidden)return;let u=n.canvas.getBoundingClientRect();s.forEach((h,f)=>{let m=o(h);if(!m)return;let l=n.toScreen(m),_=n.hitAt(l[0]+u.left,l[1]+u.top),x=n.camera.position;i.children[f]?.classList.toggle("back",!!_&&_.it.k!==h.k&&_.h.point.distanceTo(x)<m.distanceTo(x)-.03*n.cam.R)})},180)}let d=n.on("change",()=>{a(),c()});return{set(u){s=u||[],i.textContent="";for(let h of s)i.append(t("div",{class:"cv-pin"+(h.c?" "+h.c:"")},t("i"),t("span",{text:h.t})));i.hidden=!s.length,s.length?e.append(i):i.remove(),a(),c()},get list(){return s},place:a,box:i,remove(){d(),clearTimeout(r),i.remove()}}}var I_={measured:"Measured",simulated:"Simulated, not tested",estimated:"Estimated",guess:"A guess"};function im({v:n,view:e,host:t,el:i,btn:s,source:r,sync:o,quietly:a,say:c,stopMotion:d,pad:u,leave:h,makeRoom:f,onChange:m}){let l=i("b"),_=i("div",{class:"cvm-body"}),x=i("div",{class:"cvm-foot"}),p=s("","Fold the panel away; the view stays",{class:"cv-x cvm-fold",label:"Fold the panel","aria-expanded":"true",onclick:()=>M(!T.classList.contains("cvm-folded"))}),M=q=>{T.classList.toggle("cvm-folded",q),p.setAttribute("aria-expanded",String(!q)),O()},T=i("aside",{class:"cvm-panel",hidden:!0,"aria-label":"Module"},i("div",{class:"cvm-head"},l,p,s("\u2715","Close: everything back as it was before",{label:"Close the module",class:"cv-x","data-key":"Esc",onclick:()=>h()})),_,x);e.append(T);let w=new Map,B=Po(n,e,i),L=null,F=null,U=0,E=new Set,y="";function O(){let q=!!L&&!T.hidden,K=e.clientWidth<700;t.classList.toggle("cv-hasmod",q),t.classList.toggle("cv-modsheet",q&&K);let ce=q&&!K?T.offsetWidth+10:0,he=q&&K?T.offsetHeight+8:0;t.style.setProperty("--cv-modw",ce+"px"),t.style.setProperty("--cv-modh",he+"px"),u({r:ce,mod:he})}let V=new ResizeObserver(()=>{L&&O()});V.observe(e),V.observe(T);function G(){let q=n.cam,K=[q.target.clone(),q.dist];n.fit(),K[1]<.6*q.dist&&(q.target.copy(K[0]),q.dist=K[1],n.place())}let J=q=>{let K=r().files[q];if(!K)return Promise.reject(new Error("this model has no study for it"));if(!w.has(K)){let ce=nm(K);ce.catch(()=>w.delete(K)),w.set(K,ce)}return w.get(K)};function oe(){let q=r();return q.doc?bh.filter(K=>K.needsStudy===!1?!K.available||K.available({v:n,config:q.config[K.id]}):q.files[K.id]):[]}let Y=()=>getComputedStyle(t).colorScheme==="dark";function de(q){let K=ce=>{let he=()=>{E.delete(he),ce()};return E.add(he),he};return{v:n,el:i,btn:s,panel:_,config:r().config[q.id]||null,study:J,quietly:a,say:c,sync:o,theme:()=>Y()?"dark":"light",onTheme:ce=>K(n.on("theme",ce)),on:(ce,he)=>K(n.on(ce,he)),addLayer:(ce,he)=>K(n.addLayer(ce,he)),onFrame:ce=>K(n.onFrame(ce)),pins:ce=>B.set(ce),changed:()=>m()}}function se(q){if(x.textContent="",!q)return;let K=q.solved||{},ce=r(),he=ce.version,Xe=/^v?(\d+)\b/i.exec(K.shape||"")?.[1],He=Xe&&he&&Xe!==String(he)?`Solved on version ${Xe}; this is version ${he}.`:"";He&&x.append(i("p",{class:"cvm-warn",text:He}));let Re=[I_[q.known]||q.known,K.date].filter(Boolean).join(" \xB7 "),Ve=[K.shape&&`Shape: ${K.shape}`,K.run&&`Run: ${K.run}`,...q.caveats||[]].filter(Boolean);x.append(Ve.length?i("details",{},i("summary",{text:Re||"About these numbers"}),i("ul",{},...Ve.map(Je=>i("li",{text:Je})))):i("small",{text:Re}))}async function xe(q,K=null,ce=!1){f(q);let he=bh.find(Re=>Re.id===q),Xe=++U;if(!he)return c(`This viewer has no module \u201C${q}\u201D`),!1;if(!oe().includes(he))return c(`This model has no ${he.name.toLowerCase()} study`),!1;let He=L?F:n.getState();if(L&&!ce?me(!0):L&&me(!1),d(),n.under&&n.setUnder(!1),n.clearSelection(),L=he,F=He,y="",l.textContent=he.name,_.textContent="",x.textContent="",T.hidden=!1,M(!1),T.dataset.id=he.id,T.setAttribute("aria-label",he.name),he.css&&!document.getElementById("cvm-"+he.id)){let Re=document.createElement("style");Re.id="cvm-"+he.id,Re.textContent=he.css,document.head.append(Re)}O(),ce||G(),m();try{let Re=null;if(he.needsStudy!==!1){if(_.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})),Re=await J(he.id),Xe!==U)return!1;_.textContent=""}if(se(Re?.header),await he.open(de(he),Re,K||{}),Xe!==U)return!1}catch(Re){if(Xe!==U)return!1;console.error(Re),y=Re.message,_.textContent="",_.append(i("p",{class:"cvm-warn",text:`${he.name} could not be opened: ${Re.message}`}))}return o(),m(),!y}function me(q){let K=L;if(K){L=null;try{K.close?.()}catch(ce){console.error(ce)}for(let ce of[...E])try{ce()}catch(he){console.error(he)}n.clearModuleLook(),n.unghost(),B.set([]),q&&F&&(n.setState(F),o())}}function ye(q=!0){U++,L&&(me(q),F=null,T.hidden=!0,O(),m())}function Ce(){if(!L)return;let q=L.id,K=Be();oe().some(he=>he.id===q)?xe(q,K,!0):(c(`${L.name}: not on this version`),me(!1),U++,F=null,T.hidden=!0,O(),m())}let Be=()=>{try{return L?.state?.()||{}}catch{return{}}};return{available:oe,open:xe,close:ye,reload:Ce,fold:M,panel:T,get current(){return L?.id||null},get module(){return L},get failed(){return y},state:Be,get before(){return F},set before(q){F=q},all:bh}}function sm({v:n,view:e,host:t,el:i,btn:s,ibtn:r,modules:o,motion:a,sync:c,say:d,pad:u,onChange:h}){let f=[],m=null,l=null,_=null,x=Po(n,e,i),p=i("small"),M=i("b"),T=i("span",{class:"cv-capsay"}),w=r("left","The one before",{label:"Previous view",onclick:()=>J(-1)}),B=r("right","The next one",{label:"Next view",onclick:()=>J(1)}),L=i("div",{class:"cv-cap",role:"group","aria-label":"Preset view",hidden:!0},w,i("div",{class:"cv-captext","aria-live":"polite"},i("p",{},M,p),T),B,s("\u2715","Close: back to how it was",{label:"Close the preset view",class:"cv-x","data-key":"Esc",onclick:()=>Y()}));e.append(L),new ResizeObserver(()=>{t.style.setProperty("--cv-caph",L.hidden?"0px":L.offsetHeight+8+"px"),m&&oe()}).observe(L);function U(xe){let me=[],ye=Ve=>(xe[Ve]||[]).filter(Je=>{let bt=n.match(Je.replace(/^!/,"")).length;return bt||me.push(`${Ve}: \u201C${Je}\u201D`),bt}),Ce=new Set(xe.only?n.match(ye("only")):n.items.map(Ve=>Ve.k)),Be=new Set(xe.ghost?n.match(ye("ghost")):[]),q=new Set(xe.hide?n.match(ye("hide")):[]);if(xe.only)for(let Ve of Ce)Be.delete(Ve);let K=n.items.filter(Ve=>q.has(Ve.k)||(xe.only?!Ce.has(Ve.k)&&!Be.has(Ve.k):Ve.p.o===0&&!Be.has(Ve.k))).map(Ve=>Ve.k),ce=new Set(K),he=Object.fromEntries(n.joints.map(Ve=>[Ve.body,Ve.home]));for(let[Ve,Je]of Object.entries(xe.pose||{})){let bt=n.joints.find(W=>W.body===Ve||W.n===Ve);bt?he[bt.body]=Math.max(bt.lo,Math.min(bt.hi,Je)):me.push(`pose: \u201C${Ve}\u201D`)}let Xe=[...Be].filter(Ve=>!ce.has(Ve)),He=xe.section,Re=He&&Math.hypot(...He.normal);return{warn:me,state:{hide:K,see:[],gh:Xe.length?[[xe.ghostTo??.08,Xe]]:[],x:xe.explode||0,o:xe.ortho?1:0,ph:0,r:n.model.results?.length?xe.result??-1:void 0,pose:he,s:He?{n:He.normal.map(Ve=>Ve/Re),at:He.at||0,f:He.flip?1:0,p:-1}:null}}}function E(xe){let{warn:me,state:ye}=U(xe),Ce=xe.cam||{};n.setState(ye),(xe.color||!xe.module)&&n.setPartColor(xe.color||null);for(let Be of Object.keys(xe.color||{}))n.match(Be).length||me.push(`color: \u201C${Be}\u201D`);if(n.lookFrom(Ce.from||[1,-1,1],Ce.up),Ce.at)n.frameAt(Ce.at,Ce.span||2*n.cam.R);else{let Be=(Ce.fit||[]).filter(q=>{let K=n.match(q).length;return K||me.push(`cam.fit: \u201C${q}\u201D`),K});n.fit(Be.length?Be:null),Ce.zoom&&(n.cam.dist/=Ce.zoom),Ce.shift&&n.pan(-Ce.shift[0]*n.freeSize()[0],Ce.shift[1]*n.freeSize()[1])}return n.place(),me}let y=[];function O(xe){for(let ye of y.splice(0))ye();let me=n.THREE;for(let ye of xe||[]){let Ce=ye.path.map(He=>new me.Vector3(...He)),Be=ye.r||.006*n.cam.R,q=new me.CatmullRomCurve3(Ce,!1,"centripetal"),K=Ce[Ce.length-1],ce=K.clone().sub(q.getPointAt(.97)).normalize(),he=n.standard({color:ye.c||"#1f6fd6",roughness:.7,metalness:0}),Xe=new me.Mesh(new me.ConeGeometry(2.6*Be,6.5*Be,20),he);Xe.position.copy(K),Xe.quaternion.setFromUnitVectors(new me.Vector3(0,1,0),ce),y.push(n.addLayer(new me.Group().add(new me.Mesh(new me.TubeGeometry(q,40,Be,10),he),Xe),ye.on?{on:ye.on}:{}))}}function V(xe){_?.();let me={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let ye=0,Ce=()=>{q(),_=null;for(let K of["pointerdown","wheel"])n.canvas.removeEventListener(K,Ce,!0)},Be=K=>{n.cam.q.slerpQuaternions(xe.q,me.q,K),n.cam.target.lerpVectors(xe.t,me.t,K),n.cam.dist=Math.exp(Math.log(xe.d)*(1-K)+Math.log(me.d)*K),n.place()},q=n.onFrame(K=>{if(ye=Math.min(1,ye+K/.55),ye>=1)return n.cam.q.copy(me.q),n.cam.target.copy(me.t),n.cam.dist=me.d,n.place(),Ce();Be(ye*ye*(3-2*ye))});Be(0),_=Ce;for(let K of["pointerdown","wheel"])n.canvas.addEventListener(K,Ce,!0)}async function G(xe,{quick:me=!1}={}){let ye=f.find(q=>q.id===xe);if(!ye)return d(`This model has no preset view \u201C${xe}\u201D`),!1;a?.stop(),n.under&&n.setUnder(!1),n.clearSelection(),m||(l=o?.before||n.getState());let Ce={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};o?.current&&o.current!==ye.module&&o.close(!1),m=ye,L.hidden=!1,t.classList.add("cv-hascap"),M.textContent=ye.n,T.textContent=ye.say||"",p.textContent=`${f.indexOf(ye)+1} of ${f.length}`,w.hidden=B.hidden=p.hidden=f.length<2,t.style.setProperty("--cv-caph",L.offsetHeight+8+"px"),oe();let Be=E(ye);if(ye.module){if(await o.open(ye.module,ye.moduleState),m!==ye)return!1;t.classList.contains("cv-modsheet")&&o.fold(!0),Be=E(ye),o.before=l}if(x.set((ye.pins||[]).map(q=>{let K=q.on?n.match(q.on)[0]:void 0;return q.on&&K===void 0&&Be.push(`pins: \u201C${q.on}\u201D`),{at:q.at,k:K,t:q.t,down:q.down}}).filter(q=>q.at||q.k!==void 0)),O(ye.arrows),Be.length&&console.warn(`cadview: preset "${ye.id}" names what this model does not have: ${[...new Set(Be)].join(", ")}`),me||V(Ce),ye.motion&&a){let q=a.motions.find(K=>K.n===ye.motion);q&&a.play(q)}return c(),h(),!0}let J=xe=>{m&&G(f[(f.indexOf(m)+xe+f.length)%f.length].id)},oe=()=>u({cap:L.hidden?0:L.offsetHeight+14});function Y(xe=!0){m&&(_?.(),a?.stop(),m=null,L.hidden=!0,t.classList.remove("cv-hascap"),t.style.setProperty("--cv-caph","0px"),x.set([]),O([]),o?.close(!1),n.setPartColor(null),oe(),xe&&l&&n.setState(l),l=null,c(),h())}function de(xe){let me=new Set(xe),ye=[],Ce={kids:new Map,items:[],path:""};for(let K of n.items){let ce=Ce;for(let he of(K.p.g||"").split("/").filter(Boolean))ce.kids.has(he)||ce.kids.set(he,{kids:new Map,items:[],path:(ce.path?ce.path+"/":"")+he}),ce=ce.kids.get(he);ce.items.push(K)}let Be=K=>K.items.every(ce=>me.has(ce.k))&&[...K.kids.values()].every(Be),q=K=>{if(K.path&&Be(K)){ye.push(K.path+"/*");return}for(let he of K.kids.values())q(he);let ce=new Map;for(let he of K.items)ce.set(he.p.n,[...ce.get(he.p.n)||[],he]);for(let he of ce.values()){let Xe=he.filter(He=>me.has(He.k));if(Xe.length===he.length)ye.push(n.pathOf(he[0]));else for(let He of Xe)ye.push((He.p.g?He.p.g+"/":"")+(He.label||He.p.n))}};return Ce&&Be(Ce)?["*"]:(q(Ce),ye)}function se(xe={}){let me=n.getState(),ye=(Re,Ve=2)=>+Re.toFixed(Ve),Ce=n.THREE,Be=n.items.filter(Re=>Re.on),q=Be.filter(Re=>Re.gh||Re.see),K=Be.filter(Re=>!Re.gh&&!Re.see),ce={id:"",n:"",group:"",say:"",...xe};if(ce.id||(ce.id=(ce.n||"view").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"view"),q.length)ce.only=de(K.map(Re=>Re.k)),ce.ghost=q.length+K.length===n.items.length?["*"]:de(q.map(Re=>Re.k)),ce.ghostTo=Math.max(...q.map(Re=>Re.gh||.08));else if(Be.length<n.items.length){let Re=de(Be.map(Je=>Je.k)),Ve=de(n.items.filter(Je=>!Je.on).map(Je=>Je.k));Ve.length<=Re.length?ce.hide=Ve:ce.only=Re}let he=new Ce.Vector3(0,0,1).applyQuaternion(n.cam.q),Xe=new Ce.Vector3(0,1,0).applyQuaternion(n.cam.q);ce.cam={from:he.toArray().map(Re=>ye(Re,3)),up:Xe.toArray().map(Re=>ye(Re,3)),at:n.cam.target.toArray().map(Re=>ye(Re,1)),span:ye(n.spanNow(),1)},me.o&&(ce.ortho=!0),me.s&&(ce.section={normal:me.s.n,at:ye(me.s.at),flip:!!me.s.f}),me.x&&(ce.explode=me.x);let He=n.joints.filter(Re=>Math.abs(Re.q-Re.home)>.05);if(He.length&&(ce.pose=Object.fromEntries(He.map(Re=>[Re.body,ye(Re.q,1)]))),o?.current){ce.module=o.current;let Re=o.state();Object.keys(Re).length&&(ce.moduleState=Re)}return ce}return{set(xe){if(f=(xe||[]).filter(me=>me&&me.id&&me.n),m&&!f.includes(m)){let me=f.find(ye=>ye.id===m.id);me?(m=null,G(me.id,{quick:!0})):Y(!1)}},get list(){return f},get active(){return m?.id||null},get module(){return m?.module||null},open:G,close:Y,step:J,look:E,describe:se,patternsOf:de,pins:x}}var k_=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),te=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},St=(n,e,t={})=>te("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),xn=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),yn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};yn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';yn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';yn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';yn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';yn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';yn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';yn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';yn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';yn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';yn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';yn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';yn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';yn.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';yn.explain='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 11.2C4 10.2 3.2 8.7 3.2 6.9a4.8 4.8 0 0 1 9.6 0c0 1.8-.8 3.3-2.4 4.3v1.3H5.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.3 14.6h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';yn.left='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';yn.right='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';var Gn=(n,e,t={})=>{let i=St("",e,{class:"cv-ib",...t});return i.innerHTML=yn[n],i},P_=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"],["Shift+Space","play or pause the motion (models that have one)"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],L_=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],D_="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",U_=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],rm={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},N_=15e5;function om(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=te("div",{class:"cv-view"}),r=te("div",{class:"cv-msg hb-loading",role:"status"},te("span",{class:"cv-spin","aria-hidden":"true"}),te("span",{text:"Loading\u2026"})),o=te("div",{class:"cv-rimband","aria-hidden":"true"}),a=g=>{let R=document.createElementNS("http://www.w3.org/2000/svg","svg");return R.setAttribute("class",g),R.setAttribute("aria-hidden","true"),R},c=a("cv-triad");c.setAttribute("viewBox","-42 -42 84 84");let d=a("cv-mline"),u=te("div",{class:"cv-mlabel",hidden:!0}),h=te("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),f=te("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{f.hidden=!0}}),m=te("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,c,d,u,h,m,f);let l=fh(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),_=null,x="",p=null,M=null,T=null,w=!1,B=!1,L=0,F=e.title||"",U=[],E=new Map,y={},O,V,G,J,oe,Y,de,se,xe,me,ye,Ce,Be=null,q=null,K=null,ce=te("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),he=te("div",{class:"cv-corner"});if(t==="full"){O=te("h1",{text:F||" "}),V=te("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),J=St("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>Ye()}),G=te("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},J),de=St("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),y.parts=Gn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),y.parts.append(te("span",{text:"Parts"})),se=te("div",{class:"cv-stamp",role:"status",hidden:!0}),Be=te("div",{class:"cv-res",hidden:!0});let g=te("div",{class:"cv-head",role:"banner"},K=te("div",{class:"cv-chip"},y.parts,O,V,G,de),se,Be);s.append(g),q=g,me=te("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),ye=te("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),Ce=te("div",{class:"cv-nohit",hidden:!0,role:"status"}),y.showAll=St("Show all","Show every part",{"data-key":"Shift+Y"}),y.expand=St("Expand","Open every level of the tree (click again to close them)"),y.treeType=St("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>Ka("type")}),y.treeKin=St("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>Ka("kin")});let R=te("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},y.treeType,y.treeKin);y.treeTitle=te("b",{text:"Parts"}),y.undoVis=Gn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>rn(!1)}),y.redoVis=Gn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>rn(!0)}),xe=te("aside",{class:"cv-side","aria-label":"Parts"},te("div",{class:"cv-sidehead"},y.treeTitle,R,y.undoVis,y.redoVis,y.expand,y.showAll),ye,Ce,me),y.modeBox=R,n.append(te("main",{class:"cv-main"},xe,s))}else n.append(s);if(i){s.append(ce,he);let g=()=>{if(s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",he.offsetWidth+"px"),t==="full"){if(s.classList.toggle("cv-stack",s.clientWidth<ce.offsetWidth+380),s.style.setProperty("--cv-strip",ce.offsetWidth+"px"),K){K.classList.remove("cv-rows"),K.classList.add("cv-natural");let D=ie=>ie?.offsetWidth?ie.offsetWidth+6:0,$=_?6+D(y.parts)+D(O)+D(V)+(_.models.some(ie=>ie.versions?.length>1)?370:0):0;K.classList.remove("cv-natural"),K.classList.toggle("cv-rows",!V.hidden&&$>s.clientWidth-(s.classList.contains("cv-stack")?20:ce.offsetWidth+32)),n.style.setProperty("--cv-under",K.offsetHeight+18+"px")}n.style.setProperty("--cv-top",ce.offsetTop+ce.offsetHeight+8+"px"),q&&n.style.setProperty("--cv-head",q.offsetTop+q.offsetHeight+8+"px")}S()},R=new ResizeObserver(g);R.observe(s),R.observe(he),R.observe(ce),K&&R.observe(K),q&&R.observe(q)}let Xe=null;t==="full"&&(Xe=Bp(l,s),y.flip=Gn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>zo()}),y.under=te("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(y.flip,y.under));let He=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),Re=0,Ve=null,Je=null;function bt(g,R,D,$,ie=n){if(!g)return;Je=ie._tip,Je.textContent="",Je.append(te("span",{text:g})),R&&Je.append(te("kbd",{text:R})),Je.hidden=!1;let ue=ie.getBoundingClientRect(),Ae=Je.offsetWidth,we=Je.offsetHeight;Je.style.left=Math.max(4,Math.min(D-ue.left+12,ue.width-Ae-4))+"px",Je.style.top=($-ue.top+20+we>ue.height?$-ue.top-we-10:$-ue.top+20)+"px"}let W=()=>{clearTimeout(Re),Je&&(Je.hidden=!0),Ve=null};function Ht(g){g._tip=te("div",{class:"cv-tip",role:"tooltip",hidden:!0}),g.append(g._tip),g.addEventListener("pointerover",R=>{let D=R.target.closest?.("[data-tip]");!D||D===Ve||!g.contains(D)||(W(),He&&(Ve=D,Re=setTimeout(()=>{Ve===D&&bt(D.dataset.tip,D.dataset.key,R.clientX,R.clientY,g)},450)))}),g.addEventListener("pointerout",R=>{Ve&&!Ve.contains(R.relatedTarget)&&W()}),g.addEventListener("pointerdown",W,!0)}Ht(n),Je=n._tip;let mt=null;l.canvas.addEventListener("pointermove",g=>{g.buttons||!He||!i||g.pointerType!=="mouse"||(mt=[g.clientX,g.clientY],clearTimeout(Re),Ve||(Je.hidden=!0),Re=setTimeout(()=>{let R=l.pickAt(...mt);R&&!Ve&&bt(N(R),"",...mt)},650))}),l.canvas.addEventListener("pointerleave",()=>{Ve||W()});function N(g){let R=ae?.module?.hint?.(g);if(R)return R;let D=l.entity(g);if(!D)return"";let $=l.items[g.k],ue=D.kind==="face"&&(D.type==="c"||D.type==="s")||D.kind==="edge"&&D.type==="c"?` \u2300${ui(2*D.r)}`:D.kind==="edge"?` ${ui(D.length)} ${Mi()}`:"",Ae=l.selection.some(gt=>gt.k===g.k&&gt.kind===g.kind&&gt.i===g.i),we=mt&&l.valueAt(...mt),je=l.model.results?.[l.state.result];return we!=null&&je?`${bn(we)} ${je.u} ${je.q}${je.limit!==void 0?`, ${Math.round(100*we/l.limitOf($))} % of ${je.limits?"its limit":je.limitName||"the limit"}`:""} \xB7 ${$.label||$.p.n}`:`${$.label||$.p.n} \xB7 ${g.cut?"cut face":Va(D)}${ue} \xB7 ${Ae?"click to deselect":"click to select"}`}let ee=null,De=null,Ie=!1,C=()=>{ee&&(ee.pop.hidden=!0,xn(ee.b,!1),ee=null,ce.classList.remove("cv-open")),Ie=!1};function S(){if(!ee)return;let{pop:g,b:R}=ee,D=g.style,$=8;ce.classList.add("cv-open"),D.left=D.top=D.maxHeight="",D.maxWidth=s.clientWidth-2*$+"px";let ie=s.getBoundingClientRect(),ue=g.parentNode.getBoundingClientRect(),Ae=g.offsetHeight,we=ie.bottom-$-(R.getBoundingClientRect().bottom+5),je=Math.min(Ae,Math.max(we,Math.min(220,ie.height-2*$)));D.maxHeight=je+"px",D.left=Math.max(ie.left+$,Math.min(ue.left,ie.right-$-g.offsetWidth))-ue.left+"px",D.top=Math.min(R.getBoundingClientRect().bottom+5,ie.bottom-$-je)-ue.top+"px",z(g)}let z=g=>g.classList.toggle("cv-below",g.scrollHeight-g.clientHeight-g.scrollTop>6),ve=()=>{De?.remove(),De=null};function re(g,R,D,$,ie="",ue=null){let Ae=Gn(R,null,{class:"cv-ib cv-mb",label:g,"aria-haspopup":"true","aria-pressed":"false"}),we=te("div",{class:"cv-pop "+ie,hidden:!0,role:ie?"dialog":"menu","aria-label":g}),je=te("div",{class:"cv-menu"},Ae,we),gt=()=>te("div",{class:"cv-poph"},te("b",{text:g}),D?te("kbd",{text:D}):null);we.append(gt()),$(we,gt),we.append(te("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),we.addEventListener("scroll",()=>z(we));let Dt=0,Xr=ic=>{ee?.pop!==we&&(C(),W(),ue?.(),we.hidden=!1,xn(Ae,!0),ee={pop:we,b:Ae},ns(),S()),Ie=Ie||ic};return Ae.onclick=()=>{clearTimeout(Dt),ee?.pop===we&&Ie?C():Xr(!0)},we.addEventListener("pointerdown",()=>{ee?.pop===we&&(Ie=!0)}),je.addEventListener("pointerenter",ic=>{clearTimeout(Dt),ic.pointerType==="mouse"&&!ic.buttons&&!Ie&&(Dt=setTimeout(()=>{Ie||Xr(!1)},ee?60:140))}),je.addEventListener("pointerleave",()=>{clearTimeout(Dt),Dt=setTimeout(()=>{ee?.pop===we&&!Ie&&C()},280)}),je}let ge=(g,R,D,$={})=>te("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:D,...$},te("span",{text:g}),R?te("kbd",{text:R}):null),et=(g,R,D)=>{let $=ge(g,R,D,{role:"menuitemcheckbox","aria-checked":"false"});return $.prepend(te("i",{class:"ck","aria-hidden":"true"})),$},Oe=null,Ne=null,yt="type",Fe,Ke,at,le,be,ke,Ge,$e,X,Te,Q,Me,Pe,qe,ut,Nt,Vt,Mt,sn,qt=Hp(l),fs=qt.apply;qt.apply=g=>{ln?.stop(),(_e?.active||ae?.current)&&(_e.close(!1),ae?.close(!1)),fs(g)};let _i=null,Wn=null,Kt=t==="full"&&e.sketchpad?Gp({v:l,view:s,el:te,btn:St,api:e.sketchpad===!0?"":e.sketchpad,say:(...g)=>tn(...g),now:()=>qt.now(),apply:g=>{l.under&&l.setUnder(!1),qt.apply(g),Nn(),Kn()},model:()=>({title:ht(),version:M?.v??null,name:(p?.versions||[]).find(g=>g.v===M?.v)?.name||""}),what:(g,R)=>{let D=l.pickAt(g,R),$=D&&l.entity(D);return $?Va($).toLowerCase()+($.kind==="face"&&($.type==="c"||$.type==="s")||$.kind==="edge"&&$.type==="c"?` \u2300${ui(2*$.r)}`:""):""},onChange:()=>{if(!_i)return;let g=_i.firstChild,R=g.querySelector("sup");R||g.append(R=te("sup")),R.textContent=Kt.count||"",R.hidden=!Kt.count,R.classList.toggle("fresh",Kt.fresh)}}):null;t==="full"?(ce.append(ut=re("View","cube","Shift+V",g=>{sn=te("div",{class:"cv-saved"}),g.append(sn,te("i",{text:"Look from"}),te("div",{class:"cv-from"},...U_.map(([R,D,$])=>St(R,null,{"data-tip":R+" view","data-key":$,onclick:()=>{C(),l.section(null),l.view(D)}})))),g.append(te("hr"),ge("Fit everything","F",()=>{C(),l.fit()}),ge("Look at the selected face","N",()=>{C(),ja()}),ge("Zoom to a box","W",()=>{C(),l.zoomBox(!0)}),ge("Square up","Shift+N",()=>{C(),l.snap()}),te("hr"),Te=et("Parallel projection","O",()=>l.setOrtho(!l.state.ortho)))},"",()=>Ct())),ce.append(Pe=re("Section","cut","Shift+X",g=>{Fe=te("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let R of["off","x","y","z"])Fe.append(St(R==="off"?"Off":R.toUpperCase(),R==="off"?"No section":`Section across ${R.toUpperCase()}; press again to flip which side stays`,{"data-key":R==="off"?"Alt+0":"Alt+"+R.toUpperCase(),"data-ax":R,"aria-pressed":"false",onclick:()=>ft(R)}));Ke=te("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[R,D]=l.cutRange;l.setCut(R+(D-R)*+Ke.value)},ondblclick:()=>l.setCut(0)}),at=te("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>l.setCut(+at.value||0)}),Me=ge("Through the selected face","",()=>{C(),ri()}),le=te("div",{class:"cv-presets"}),g.append(Fe,te("label",{class:"cv-sl"},Ke,at),te("div",{class:"cv-row"},St("Flip","Keep the other side",{onclick:()=>{l.flipCut(),l.faceCut()}}),St("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>l.faceCut()})),Me,le)})),ce.append(qe=re("Display","look","",g=>{Ge=et("Edges","E",()=>l.setEdges(!l.state.edges)),$e=et("Tangent edges","",()=>l.setTangent(!l.state.tangent)),$e.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",X=et("Photo rendering","G",()=>l.setPhoto(!l.state.photo)),be=te("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>l.setExplode(+be.value)}),ke=te("output",{text:"0%"}),Q=et("Show changes","C",()=>st()),Q.hidden=!0,g.append(Ge,$e,X,Q,te("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",be,ke))})),y.measure=Gn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Is()}),y.shot=Gn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>wi()}),y.pose=re("Pose","joint","",g=>{Ne=g},"cv-posepop",()=>tr()),y.pose.hidden=!0,y.pose.firstChild.classList.add("cv-named"),y.pose.firstChild.append(te("span",{text:"Pose"})),y.sketch=Gn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>Cs()}),y.explain=re("Explain","explain","",g=>{g.append(Oe=te("div",{class:"cv-explain"}))},"cv-expop",()=>It()),y.explain.hidden=!0,y.explain.firstChild.classList.add("cv-named"),y.explain.firstChild.append(te("span",{text:"Explain"})),ce.append(...[y.pose,y.explain,te("span",{class:"cv-sep"}),y.measure,y.sketch,Kt?_i=re("Notes","note","",g=>{g.append(Wn=te("div",{class:"cv-notelist"}))},"cv-notespop",()=>{Kt.menu(Wn,C),Kt.load()}):null,y.shot].filter(Boolean))):t==="min"&&(y.fit=Gn("fit","Back to the starting view",{onclick:()=>{l.section(null),v(e.view||"iso")}}),y.sec=Gn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>l.state.axis==="off"?l.model?.views?.length?l.preset(0):l.section({axis:"x"}):(l.section(null),v(e.view||"iso"))}),y.shot=Gn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>wi()}),ce.append(y.fit,y.sec,y.shot));let ln=i?Tp({v:l,view:s,host:n,el:te,btn:St,ibtn:Gn,press:xn,compact:t==="min"}):null,_n=()=>getComputedStyle(n).colorScheme==="dark";if(i){let g=()=>{He=!He,xn(y.tips,He),ns();try{localStorage.setItem("cadview.tips",He?"1":"0")}catch{}W()},R=$=>{n.classList.toggle("cv-dark",$==="dark"),n.classList.toggle("cv-light",$==="light"),y.theme&&(y.theme.innerHTML=yn[_n()?"sun":"moon"]),l.theme(),ns()},D=()=>{let $=_n()?"light":"dark";try{localStorage.setItem("cadview.theme",$)}catch{}R($)};if(t==="full"?(Nt=re("More","more","",$=>{$.append(Vt=et("Dark","",D),Mt=et("Hover tips","",g),te("hr"),ge("Mouse and keyboard shortcuts","?",()=>{C(),en()}))}),he.append(te("span",{class:"cv-sep"}),Nt)):(y.tips=Gn("tip","Hover tips on / off",{"aria-pressed":String(He),onclick:g}),y.keys=Gn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>en()}),y.theme=Gn("moon","Light / dark",{onclick:D}),he.append(y.theme,y.tips,y.keys)),t==="full"&&document.fullscreenEnabled){let $=()=>!!document.fullscreenElement?.contains(n);y.full=Gn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>($()?document.exitFullscreen():n.requestFullscreen()).catch(ie=>tn("Full screen was refused: "+ie.message))}),document.addEventListener("fullscreenchange",()=>xn(y.full,$())),y.full.append(te("span",{text:"Full screen"})),he.append(y.full)}t==="full"&&ce.append(he);try{let $=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>R($||""))}catch{requestAnimationFrame(()=>R(""))}}document.addEventListener("pointerdown",g=>{ee&&!ee.pop.parentNode.contains(g.target)&&C(),De&&!De.contains(g.target)&&ve()},!0);let si=te("div",{class:"cv-scale",hidden:!0}),Xn=Po(l,s,te);t==="full"&&s.append(si);let bn=g=>(Math.abs(g)>=100?Math.round(g):+g.toPrecision(3)).toString(),Ji={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function Kn(){if(!Be)return;let g=l.model?.results||[],R=l.state.result,D=g[R];if(Be.hidden=!g.length,si.hidden=!D,Xn.set([]),n.classList.toggle("cv-hasres",!!D),!g.length||(Be.textContent="",Be.append(te("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...g.map((gt,Dt)=>St(gt.n,gt.load||null,{"aria-pressed":String(Dt===R),"data-s":gt.status,onclick:()=>Qn(Dt)})),St("No colours","The parts in their own colours",{"aria-pressed":String(!D),onclick:()=>Qn(-1)}))),!D))return;let $=[D.tested?"Tested":"Simulated, not tested",D.shape,D.mesh,D.date].filter(Boolean).join(" \xB7 ");Be.append(te("div",{class:"cv-verdict",role:"status"},te("b",{class:"cv-stat","data-s":D.status,text:Ji[D.status]||D.status}),te("p",{text:D.verdict}),te("small",{text:$}),D.bends&&te("label",{class:"cv-bend"},te("input",{type:"checkbox",checked:l.state.bend,onchange:gt=>{l.setBend(gt.target.checked),Kn()}}),`Show the bending, ${bn(D.amp||1)} times larger than it is`)));let ie=D.limit!==void 0,ue=gt=>Math.max(0,Math.min(100,(gt-D.lo)/(D.hi-D.lo)*100)),Ae=(D.hi-D.lo)/5,we=[...new Set(Object.values(D.limits||{}))].filter(gt=>gt!==D.limit);si.textContent="",si.append(...[te("b",{text:`${D.q}, ${D.u}`}),te("div",{class:"cv-ramp"},te("i",{style:`background: linear-gradient(90deg, ${Wa.join(", ")})`}),ie&&te("i",{class:"over",style:`background: ${Kd}`})),te("div",{class:"cv-ticks"},...[0,1,2,3,4].map(gt=>te("span",{style:`left: ${ue(D.lo+gt*Ae)}%`,text:bn(D.lo+gt*Ae)})),te("span",{style:"left: 100%",text:bn(D.hi)})),ie&&te("small",{text:`Red: past ${bn(D.limit)}${D.limitName?`, ${D.limitName}`:""}${we.length?` (other metals at their own: ${we.map(bn).join(", ")})`:""}.${D.reads?" "+D.reads:""}`}),!ie&&D.reads&&te("small",{text:D.reads})].filter(Boolean));let je=l.items.find(gt=>l.resultOn(gt));Xn.set((D.pins||[]).map(gt=>({...gt,k:je?.k})))}let Qn=g=>{l.setResult(g),Kn()};l.on("change",()=>Kt?.place());let qn={r:0,mod:0,cap:0},Ui=g=>{Object.assign(qn,g);let R=l.inset,D=qn.mod+qn.cap,$=qn.r||D?ce.offsetTop+ce.offsetHeight+4:0;(R.r!==qn.r||R.b!==D||R.t!==$)&&l.setInset({r:qn.r,b:D,t:$})},ji=null,Ni=null,k=new Map,ne=null,fe=()=>_&&p?(p.versions||[]).find(g=>g.v===M?.v):null;function b(){let g=fe()||{},R=_&&p||{},D=_?.base||location.href,$=x||(_?pn(g.file||R.file||"",D):location.href),ie={},ue={};for(let[we,je]of[[M?.studies,$],[R.studies,D],[g.studies,D],[e.studies,location.href]])for(let[gt,Dt]of Object.entries(we||{}))ie[gt]=Dt&&pn(Dt,je);for(let we of ae?.all||[])ue[we.id]=g[we.id]??R[we.id]??ji?.[we.id]??M?.[we.id];let Ae=g.presets??R.presets??e.presets??M?.presets;return{doc:M,files:ie,config:ue,version:M?.v??g.v,presets:typeof Ae=="string"?pn(Ae,g.presets||R.presets?D:e.presets?location.href:$):Ae}}let P=()=>{if(!y.explain&&t!=="min")return;let g=ae?.current||_e?.active;y.explain?.firstChild.classList.toggle("on",!!g),ec(),oi({event:"explain",module:ae?.current||null,preset:_e?.active||null})},j=()=>{_e?.active?_e.close():ae?.close()},ae=t==="full"?im({v:l,view:s,host:n,el:te,btn:St,source:b,sync:()=>{Nn(),Kn()},quietly:g=>wn(g),say:(...g)=>tn(...g),stopMotion:()=>ln?.stop(),pad:Ui,leave:j,makeRoom:g=>{_e.active&&_e.module!==g&&_e.close()},onChange:P}):null,_e=i?sm({v:l,view:s,host:n,el:te,btn:St,ibtn:Gn,modules:ae,motion:ln,sync:()=>{Nn(),Kn()},say:(...g)=>tn(...g),pad:Ui,onChange:P}):null,We=null;async function lt(){if(!_e)return;let g=b().presets,R=typeof g=="string"?g:M;if(ne=null,R!==Ni){Ni=R;let D=g||[];if(typeof g=="string"){try{let $=await fetch(g,{cache:"no-cache"});if(!$.ok)throw new Error(`${$.status} ${$.statusText}`);D=await $.json()}catch($){console.warn(`cadview: presets ${g}: ${$.message}`),D=[]}if(R!==Ni)return}ji=Array.isArray(D)?{presets:D}:D}if(_e.set(ji?.presets),ae?.reload(),y.explain&&(y.explain.hidden=!_e.list.length&&!ae.available().length&&e.mode!=="internal"),We){let D=We;We=null,D.preset?await _e.open(D.preset,{quick:!0}):D.module&&await ae?.open(D.module,D.state)}oi({event:"explain-ready",presets:_e.list.map(({id:D,n:$,group:ie,say:ue})=>({id:D,n:$,group:ie,say:ue})),modules:ae?.available().map(D=>D.id)||[]})}let ot=()=>{let g=new URLSearchParams(e.hash?location.hash.slice(1):""),R=g.get("preset")||e.preset,D=g.get("module")||e.module,$=null;try{$=g.get("ms")?JSON.parse(decodeURIComponent(escape(atob(g.get("ms"))))):null}catch{}return R?{preset:R}:D?{module:D,state:$}:null};We=ot(),e.hash&&window.addEventListener("hashchange",()=>{let g=ot();g?.preset&&g.preset!==_e?.active?_e?.open(g.preset):g?.module&&g.module!==ae?.current&&ae?.open(g.module,g.state)});let nt=0;function It(){if(!Oe||!l.model)return;Oe.textContent="";let g=ae.available(),R=++nt,D=getComputedStyle(s).backgroundColor;ne!==l.model.title+D&&(ne=l.model.title+D,k=new Map),g.length&&Oe.append(te("div",{class:"cv-exmods"},...g.map(Ae=>{let we=St("",Ae.tip,{class:"cv-exmod",label:Ae.name,"aria-pressed":String(ae.current===Ae.id),onclick:()=>{if(C(),ae.current===Ae.id)return j();_e.close(),ae.open(Ae.id)}});return we.innerHTML=Ae.icon,we.append(te("span",{text:Ae.name})),we})));let $=new Map;for(let Ae of _e.list)$.set(Ae.group||"Views",[...$.get(Ae.group||"Views")||[],Ae]);let ie=[];for(let[Ae,we]of $)Oe.append(te("i",{text:Ae}),te("div",{class:"cv-svgrid"},...we.map(je=>{let gt=te("img",{alt:""}),Dt=k.get(je.id);return Dt?gt.src=Dt:ie.push([je,gt]),te("div",{class:"cv-sv"},te("button",{type:"button",class:"cv-svb","aria-label":je.n,"aria-pressed":String(_e.active===je.id),"data-preset":je.id,"data-tip":je.say,onclick:()=>{C(),_e.open(je.id)}},gt,te("span",{text:je.n})))})));e.mode==="internal"&&Oe.append(te("div",{class:"cv-row cv-exrow"},St("+ Copy this view as a preset","The camera, section, pose and what is shown, as text to give to an agent or paste in the model's presets file",{class:"cv-svadd",onclick:()=>pt()}))),!g.length&&!_e.list.length&&Oe.prepend(te("p",{class:"cv-hint",text:"This model has no ready-made views yet."}));let ue=()=>{if(R!==nt||!ie.length||Oe.parentNode.hidden)return;let[Ae,we]=ie.shift();l.under||wn(()=>l.plainly(()=>{let je=l.inset;l.setInset();try{let gt=qt.picture(()=>_e.look(Ae),132,88,!1);k.set(Ae.id,gt),we.src=gt}finally{l.setInset(je)}})),requestAnimationFrame(ue)};requestAnimationFrame(ue)}function pt(){C();let g=(je,gt,Dt)=>te("input",{type:"text",class:"cv-find",placeholder:gt,"aria-label":je,maxlength:Dt,oninput:Ae,onkeydown:Xr=>Xr.stopPropagation()}),R=g("Name","Name: How the wires are held",60),D=g("Topic","Topic: Wiring",30),$=g("What to look at","One sentence: what to look at",160),ie=te("textarea",{readonly:!0,rows:9,"aria-label":"The preset",spellcheck:"false"}),ue=_e.describe();function Ae(){ie.value=JSON.stringify({..._e.describe({n:R.value.trim(),group:D.value.trim(),say:$.value.trim()}),cam:ue.cam},null,1)}let we=te("div",{class:"cv-shot cv-author",role:"dialog","aria-label":"This view as a preset"},te("div",{class:"cv-khead"},te("b",{text:"This view as a preset"}),St("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>we.remove()})),R,D,$,ie,te("div",{class:"cv-row"},St("Copy","Copy the text",{class:"cv-primary",onclick:()=>{ie.select(),navigator.clipboard?.writeText(ie.value).then(()=>tn("Copied: paste it to the agent, or in the presets file"),()=>{document.execCommand?.("copy"),tn("Copied")})}})));s.querySelector(".cv-author")?.remove(),s.append(we),Ae(),R.focus()}let Ft=new Map,Gt=null,Lt="",ht=()=>_&&p?.of||F,an=()=>{let g=_&&p?_.base:x;return(g?new URL(g,location.href).pathname+"#":"")+(_&&p?p.of||p.id||p.title:F)};function Ct(){if(!sn||!l.model)return;sn.textContent="",qt.open(an(),_&&p?.of?an().replace(/#.*$/,"#")+p.id:F);let g=getComputedStyle(s).backgroundColor;(Gt!==l.model||Lt!==g)&&(Gt=l.model,Lt=g,Ft=new Map);let R=we=>()=>{C(),_e?.close(!1),ae?.close(!1),l.under&&l.setUnder(!1),we(),Nn()},D=(we,je,gt,Dt)=>te("div",{class:"cv-sv"},te("button",{type:"button",class:"cv-svb","aria-label":we,onclick:R(gt)},je?te("img",{src:je,alt:""}):te("em",{text:"3-D"}),te("span",{text:we})),Dt&&St("\u2715","Remove this view",{label:"Remove "+we,class:"cv-svx",onclick:Dt})),$=te("div",{class:"cv-svgrid"});for(let we of qt.suggested())!Ft.has(we.n)&&!l.under&&wn(()=>l.plainly(()=>Ft.set(we.n,qt.picture(we.go)))),$.append(D(we.n,Ft.get(we.n),we.go));for(let we of qt.list)$.append(D(we.n,we.img,()=>qt.apply(we.s),()=>{let je=qt.remove(we);Ct(),S(),tn(`Removed \u201C${we.n}\u201D`,["Undo",()=>{je(),Ct(),S()}])}));let ie=te("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:qt.nextName()}),ue=St("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{ie.hidden?(ie.hidden=!1,ue.textContent="Save",ie.focus(),ie.select(),S()):Ae()}}),Ae=()=>{let we=qt.add(ie.value.trim()||qt.nextName());Ct(),S(),tn(we?`Saved \u201C${we.n}\u201D in this browser`:"This browser has no room or does not allow saving")};ie.onkeydown=we=>{we.stopPropagation(),we.key==="Enter"?Ae():we.key==="Escape"&&(Ct(),S())},sn.append($,te("div",{class:"cv-row cv-svrow"},ie,ue))}function wn(g){let R=Bt.busy,D=ms;Bt.busy=ms=!0;try{g()}finally{Bt.busy=R,ms=D}}let Ln=te("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},te("div",{class:"cv-khead"},te("b",{text:"Mouse and keys"}),St("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>en(!1)})),te("div",{class:"cv-common"},Tn(L_)),te("div",{class:"cv-allkeys"},te("p",{text:D_}),...P_.map(([g,R])=>te("section",{},te("h3",{text:g}),Tn(R)))),te("p",{class:"cv-kfoot"},"Same as Onshape, except ",te("i",{class:"cv-own",text:"*"})," (this viewer only). ",te("button",{type:"button",class:"cv-link",onclick:g=>{let R=Ln.classList.toggle("cv-all");g.target.textContent=R?"Fewer keys":"All keys"}},"All keys")));function Tn(g){return te("div",{class:"cv-kgrid"},...g.filter(([R])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(R)).flatMap(([R,D,$])=>[te("kbd",{text:R}),te("span",{},D,$?null:te("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(Ln);function en(g=Ln.hidden){Ln.hidden=!g,xn(y.keys,g)}let Rt=te("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),hn=(g,R,D)=>te("div",{class:"cv-seg",role:"radiogroup","aria-label":g},...R.map(([$,ie])=>St(ie,`${g}: ${ie}`,{"data-v":$,"aria-pressed":$===D?"true":"false",onclick:ue=>{for(let Ae of ue.target.parentNode.children)xn(Ae,Ae===ue.target)}}))),Mn=hn("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),un=hn("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),fn=hn("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),$n=te("input",{type:"checkbox",checked:!0}),bi=St("Download PNG","Save the picture"),Lo=St("Copy","Copy the picture to the clipboard"),di=te("div",{class:"cv-note"}),Vr=St("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>Cs()});Rt.append(te("div",{class:"cv-khead"},te("b",{text:"Snapshot"}),St("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>wi(!1)})),te("div",{class:"cv-row"},te("span",{text:"Style"}),Mn),te("div",{class:"cv-row"},te("span",{text:"Size"}),un),te("div",{class:"cv-row"},te("span",{text:"Background"}),fn),te("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},$n,te("span",{text:"Parallel projection, with a scale bar"})),te("div",{class:"cv-row"},bi,Lo,Vr),di),s.append(Rt);let Do=g=>[...g.children].find(R=>R.getAttribute("aria-pressed")==="true")?.dataset.v;async function Uo(){ln?.stop();let g=l.state.ortho;$n.checked&&!g&&l.setOrtho(!0),di.textContent="Rendering\u2026";try{let R=await Xa(l,{style:Do(Mn),scale:+Do(un),background:Do(fn)});return di.textContent=`${R.width} \xD7 ${R.height} px`+(R.pxPerUnit?` \xB7 ${R.pxPerUnit.toFixed(2)} px per ${Mi()}`:""),R}finally{!g&&$n.checked&&l.setOrtho(!1)}}let Ot=()=>`${(F||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;bi.onclick=async()=>{let g=await Uo(),R=te("a",{href:URL.createObjectURL(g.blob),download:Ot()});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),5e3)},Lo.onclick=async()=>{try{let g=await Uo();await navigator.clipboard.write([new ClipboardItem({"image/png":g.blob})]),di.textContent+=" \xB7 copied"}catch(g){di.textContent="Copy is not allowed here: use Download. ("+g.message+")"}};async function Ya(){let g=await Uo(),R=g.frame,D=(ue,Ae)=>ue[0]*Ae[0]+ue[1]*Ae[1]+ue[2]*Ae[2],$=(p?.versions||[]).find(ue=>ue.v===M?.v)?.name||"";return{req:{source:"cadview",name:[F||"model",M?.v?"v"+M.v:""].filter(Boolean).join(" "),view:"cadview",width_px:g.width,height_px:g.height,to_scale:!!g.pxPerUnit,px_per_mm:g.pxPerUnit||null,right:R.right,up:R.up,look:R.look,center_uv_mm:[D(R.centre,R.right),D(R.centre,R.up)],plane_point_mm:R.centre,units:Mi(),model:ht()||"",version:M?.v??null,version_name:$,hidden:l.items.filter(ue=>!l.shown(ue)).map(ue=>ue.p.n),section:l.state.axis&&l.state.axis!=="off"?l.state.axis:null},blob:g.blob}}let Ki=null;async function Cs(g,R){if(ln?.stop(),Ki||!e.sketchpad)return;let D=null;if(!g){if(!l.model)return;tn("Taking the picture for the sketch\u2026");try{D=await Ya()}catch($){tn("Could not take the picture: "+$.message);return}wi(!1)}n.classList.add("cv-sketching"),C?.(),W(),Ki=Op(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:D,set:g,view:R,model:ht(),say:tn,tips:Ht,onClose:()=>{Ki=null,on.sketch=null,n.classList.remove("cv-sketching")}}),on.sketch=Ki}function wi(g=Rt.hidden){g&&ln?.stop(),Rt.hidden=!g,xn(y.shot,g),di.textContent=""}let No=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Za(){let g=l.cam.q.clone().invert(),R=[[1,0,0],[0,1,0],[0,0,1]].map((D,$)=>({v:new l.THREE.Vector3(...D).applyQuaternion(g),k:$})).sort((D,$)=>D.v.z-$.v.z);c.innerHTML=R.map(({v:D,k:$})=>`<line x1="0" y1="0" x2="${(26*D.x).toFixed(1)}" y2="${(-26*D.y).toFixed(1)}" stroke="${No[$][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*D.x).toFixed(1)}" y="${(-34*D.y+3.5).toFixed(1)}" fill="${No[$][1]}">${No[$][0]}</text>`).join("")}let ui=g=>(Math.abs(g)<5e-7?0:g).toFixed(Math.abs(g)>=1e3?1:2),Mi=()=>l.model?.units||"mm",Qi=(g,R)=>R==="\xB0"?"\xB0":R==="\xB2"?" "+Mi()+"\xB2":R==="\xB3"?" "+Mi()+"\xB3":R===""?/^(x|y|z|Δ)/.test(g)?" "+Mi():"":" "+Mi(),Dn=null,Ja=([g,R,D])=>te("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(g)?" key":"")},te("span",{text:g}),te("b",{text:typeof R=="number"?ui(R)+Qi(g,D):R+(D===""?" "+Mi():"")}));function Jt(){let g=[],R=l.selection;if(Dn=null,B){if(g.push(te("div",{class:"cv-mh"},te("b",{text:"Point to point"}),St("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Is(!1)}))),U.length||g.push(te("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((D,$)=>g.push(te("p",{class:"cv-ent"},te("b",{text:`P${$+1} `}),`${ui(D.p.x)}, ${ui(D.p.y)}, ${ui(D.p.z)}`,te("span",{text:(D.onCut?" \xB7 on the cut":"")+(D.part?" \xB7 "+D.part:"")})))),U.length===2){let[D,$]=U.map(ue=>ue.p),ie=$.clone().sub(D);Dn=[D,$];for(let ue of[["Distance",ie.length()],["\u0394x",ie.x,""],["\u0394y",ie.y,""],["\u0394z",ie.z,""]])g.push(Ja(ue))}}else if(R.length){let D=R.map(ie=>l.entity(ie)),$=jd(D.filter(Boolean));if(Dn=$.line||null,g.push(te("div",{class:"cv-mh"},te("b",{text:R.length===1&&D[0]?Va(D[0])+(R[0].kind==="part"?": "+(l.items[R[0].k].label||""):""):`${R.length} selected`}),St("Copy","Copy these values",{class:"cv-copy",onclick:Un}),St("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>l.clearSelection()}))),!(R.length===1&&R[0].kind==="part")){let ie=te("ul",{class:"cv-sel"});R.forEach((ue,Ae)=>{let we=l.items[ue.k],je=D[Ae];!je||!we||ie.append(te("li",{onpointerenter:()=>l.hover(ue),onpointerleave:()=>l.hover(null)},te("span",{text:Va(je)}),te("span",{class:"pn",text:we.label||we.p.n}),St("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>l.toggle(ue)})))}),g.push(ie)}for(let ie of $.rows)g.push(Ja(ie));$.rows.length||g.push(te("p",{class:"cv-hint",text:"Nothing to measure between these."})),R.length===1&&R[0].kind!=="part"&&g.push(te("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}h.textContent="",h.append(...g),h.hidden=!g.length||t==="none",Rs()}function Un(){let g=[...h.querySelectorAll(".cv-mr")].map(R=>R.children[0].textContent+"	"+R.children[1].textContent).join(`
`);navigator.clipboard?.writeText(g).catch(()=>{})}function Rs(){let g=s.clientWidth,R=s.clientHeight,D="",$=B?U.map(ie=>ie.p):l.selection.filter(ie=>ie.kind==="point").map(ie=>new l.THREE.Vector3(...ie.p));if(Dn){let[ie,ue]=Dn.map(Ae=>l.toScreen(Ae));D+=`<line x1="${ie[0]}" y1="${ie[1]}" x2="${ue[0]}" y2="${ue[1]}"/>`,u.textContent=ui(Dn[0].distanceTo(Dn[1]))+" "+Mi(),u.style.left=(ie[0]+ue[0])/2+"px",u.style.top=(ie[1]+ue[1])/2+"px"}u.hidden=!Dn;for(let ie of $){let[ue,Ae]=l.toScreen(ie);D+=`<circle cx="${ue}" cy="${Ae}" r="4.5"/>`}d.setAttribute("viewBox",`0 0 ${g||1} ${R||1}`),d.innerHTML=D}function Is(g=!B){g&&ln?.stop(),B=g,xn(y.measure,B),s.classList.toggle("cv-measuring",B),U.length=0,B&&l.clearSelection(),Jt()}l.on("frame",()=>{Za(),(Dn||U.length||l.selection.some(g=>g.kind==="point"))&&Rs()}),l.on("selection",()=>{Jt(),Fn(),ns(),oi({event:"selection",selection:l.selection})}),l.on("tap",g=>{if(ve(),Kt?.arming)return Kt.at(g.x,g.y);if(B){let D=l.pointAt(g.x,g.y,g.shift);if(!D)return;U.length>=2&&(U.length=0),U.push(D),Jt();return}if(t==="none")return;let R=l.pickAt(g.x,g.y);if(!ae?.module?.tap?.(R,g)){if(!R){l.clearSelection();return}l.toggle(R),Vo(l.items[R.k])}}),l.on("select",g=>{g&&(e.onSelect?.(g),oi({event:"select",part:g}))}),l.on("menu",g=>{if(ve(),t==="none")return;let R=l.pickAt(g.x,g.y),D=R&&l.items[R.k],$=R&&l.entity(R),ie=s.getBoundingClientRect(),ue=l.selection,Ae=new Set(ue.map(je=>je.k));D&&Ae.add(D.k);let we=[];if(D){let je=Ae.size>1?`${Ae.size} parts`:D.label||D.p.n;we.push(ge(`${l.under?"Show":"Hide"} ${je}${l.under?" again":""}`,"Y",()=>{for(let gt of Ae)l.items[gt].on=l.under;Nn(),ve()})),we.push(ge(`Isolate ${je}`,"Shift+I",()=>{ve(),l.setSeeThrough(l.items.filter(gt=>l.shown(gt)&&!Ae.has(gt.k)).map(gt=>gt.k),!0)})),we.push(ge(`Make ${je} see-through`,"Shift+T",()=>{ve(),l.setSeeThrough([...Ae],!0)})),l.under||we.push(ge(`Show only ${je}`,"",()=>{for(let gt of l.items)gt.on=Ae.has(gt.k);Nn(),ve(),l.fit()})),Kt&&we.push(ge("Write a note here","",()=>{ve(),Kt.at(g.x,g.y)})),we.push(ge("Select the whole part","",()=>{l.setSelection([{k:D.k,kind:"part"}]),ve()})),$&&$.kind==="face"&&$.type==="p"&&we.push(ge("Section through this face","",()=>{ve(),Fo($)})),$&&($.n||$.d)&&we.push(ge("Look at this face","N",()=>{ve(),Gr($)}))}l.items.some(je=>je.see)&&we.push(ge("Leave isolate / see-through","Esc",()=>{l.clearSeeThrough(),ve()})),we.push(ge("Show all parts","Shift+Y",()=>{ps(),ve()})),ue.length&&we.push(ge("Clear the selection","Space",()=>{l.clearSelection(),ve()})),l.state.axis!=="off"&&we.push(ge("No section","Alt+0",()=>{ft("off"),ve()})),De=te("div",{class:"cv-pop cv-ctx",role:"menu"},...we),De.style.maxHeight=ie.height-10+"px",s.append(De),De.style.left=Math.max(4,Math.min(g.x-ie.left,ie.width-De.offsetWidth-6))+"px",De.style.top=Math.max(4,Math.min(g.y-ie.top,ie.height-De.offsetHeight-6))+"px"});function Gr(g,R=!1){let D=g.n||g.d||g.a&&g.b&&g.b.clone().sub(g.a).normalize();if(!D)return!1;let $=R?-1:1;return l.view([$*D.x,$*D.y,$*D.z],!0),!0}function ja(){let g=l.selection[l.selection.length-1]||l.hovered,R=g&&l.entity(g),D=g&&JSON.stringify(g),$=JSON.stringify(l.getState().q),ie=!!Et&&Et.key===D&&Et.q===$&&!Et.flip;if(!R||!Gr(R,ie))return Et=null,tn("Select or point at a flat face, a cylinder or a straight edge, then press N");Et={key:D,q:JSON.stringify(l.getState().q),flip:ie}}function Fo(g){l.section({normal:g.n.toArray(),at:g.n.dot(g.o),flip:!0})}function ri(){let g=l.selection.map(R=>l.entity(R)).find(R=>R&&R.kind==="face"&&R.type==="p");g?Fo(g):tn("Select a flat face first")}let es=0;function tn(g,R){m.textContent=g,R&&m.append(St(R[0],null,{onclick:()=>{m.hidden=!0,R[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(es),es=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},R?6e3:2600)}let Si=[],ts=null;function Fi(g){return yt!=="kin"||!l.bodies.length?(g.p.g||"").split("/").filter(Boolean):[(l.items[g.k].listedWith||l.bodies[0]).n]}function tr(){if(!Ne)return;Ne.textContent="";let g=te("div",{class:"cv-mh"},te("b",{text:"Pose"}),St("Home","Every joint back to the pose in the file",{onclick:()=>{l.resetPose(),tr()}}));Ne.append(g);for(let R of l.joints){let D=R.type==="slide"?Mi():"\xB0",$=R.type==="slide"?.5:1,ie=te("input",{type:"number",step:$,value:+R.q.toFixed(1),"aria-label":R.n+" "+D,class:"cv-num"}),ue=te("input",{type:"range",min:R.lo,max:R.hi,step:$,value:R.q,"aria-label":R.n});ue.oninput=()=>{l.setJoint(R.body,+ue.value),ie.value=+(+ue.value).toFixed(1)},ie.onchange=()=>{l.setJoint(R.body,+ie.value),ue.value=ie.value},Ne.append(te("label",{class:"cv-sl cv-joint","data-tip":`${R.body}: ${R.lo} to ${R.hi}${D}`},te("span",{text:R.n}),ue,ie,te("span",{class:"cv-u",text:D})))}}function Ka(g){yt=g,xn(y.treeType,g==="type"),xn(y.treeKin,g==="kin"),l.model&&nr(l.model)}function nr(g){if(y.modeBox){let ue=!!l.bodies.length;y.modeBox.hidden=!ue,y.treeTitle.hidden=ue,!ue&&yt==="kin"&&(yt="type",xn(y.treeType,!0),xn(y.treeKin,!1))}y.pose&&(y.pose.hidden=!l.joints.length);for(let ue of l.items)ue.row=null,ue.visBtn=null;let R={},D={};for(let ue of l.items)R[ue.p.g+"/"+ue.p.n]=(R[ue.p.g+"/"+ue.p.n]||0)+1;for(let ue of l.items){let Ae=ue.p.g+"/"+ue.p.n;D[Ae]=(D[Ae]||0)+1,ue.label=R[Ae]>1?`${ue.p.n} <${D[Ae]}>`:ue.p.n}if(!me)return;if(ts={name:g.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Si=[ts],yt==="kin")for(let ue of l.bodies){if(!l.items.some(we=>(we.listedWith||l.bodies[0])===ue))continue;let Ae={name:ue.n,kids:new Map,leaves:[],open:!1,up:ts,depth:1};ts.kids.set(ue.n,Ae),Si.push(Ae)}for(let ue of l.items){let Ae=ts;for(let we of Fi(ue)){if(!Ae.kids.has(we)){let je={name:we,kids:new Map,leaves:[],open:!1,up:Ae,depth:Ae.depth+1};Ae.kids.set(we,je),Si.push(je)}Ae=Ae.kids.get(we)}Ae.leaves.push(ue),ue.node=Ae}let $=ue=>ue.all=ue.leaves.concat(...[...ue.kids.values()].map($));if($(ts),l.items.length<=60)for(let ue of Si)ue.open=!0;me.textContent="";let ie=te("ul",{role:"group"});me.append(ie),Oo(ts,ie),ye.hidden=l.items.length<15,ye.value="",Ce&&(Ce.hidden=!0),me.hidden=!1,y.expand.hidden=Si.length<2,y.expand.textContent=Si.slice(1).every(ue=>ue.open)?"Collapse":"Expand",Fn()}function Oo(g,R){let D=St(g.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+g.name,"aria-expanded":String(g.open)}),$=St("","Show or hide "+g.name,{class:"vis"}),ie=te("span",{class:"nm grp",text:g.name,"data-tip":"Click: select all of it. Double-click: open or close"}),ue=St("only","Show only "+g.name,{class:"only"}),Ae=te("div",{class:"row",role:"treeitem"},D,$,ie,te("span",{class:"ct",text:g.all.length}),ue),we=te("ul",{role:"group",hidden:!g.open});R.append(te("li",{},Ae,we)),Object.assign(g,{row:Ae,vis:$,tw:D,ul:we,drawn:!1}),g.fill=()=>{if(!g.drawn){g.drawn=!0;for(let je of g.kids.values())Oo(je,we);for(let je of g.leaves)Mh(je,we);ir(),Fn()}},g.open&&g.fill(),D.onclick=()=>ks(g,!g.open),$.onclick=()=>{let je=!g.all.every(l.shown);for(let gt of g.all)gt.on=je!==l.under;Nn()},ie.onclick=()=>l.setSelection(g.all.filter(l.shown).map(je=>({k:je.k,kind:"part"}))),ie.ondblclick=()=>ks(g,!g.open),ue.onclick=()=>{for(let je of l.items)je.on=!1;for(let je of g.all)je.on=!0;Nn(),l.fit()}}function Mh(g,R){let D=St("","Show or hide this part",{class:"vis"}),$=te("span",{class:"sw"});$.style.background=g.p.c;let ie=te("span",{class:"nm",text:g.label}),ue=St("only","Show only this part",{class:"only"}),Ae=te("div",{class:"row",role:"treeitem"},te("span",{class:"tw leaf","aria-hidden":"true"}),D,$,ie,ue);R.append(te("li",{},Ae)),g.row=Ae,g.visBtn=D,D.onclick=()=>{g.on=!g.on,Nn()},ie.onclick=we=>{let je={k:g.k,kind:"part"};we.shiftKey||we.metaKey||we.ctrlKey?l.toggle(je):l.setSelection([je])},ue.onclick=()=>{for(let we of l.items)we.on=!1;g.on=!0,Nn(),l.fit()},Ae.onpointerenter=()=>{l.shown(g)&&l.hover({k:g.k,kind:"part"})},Ae.onpointerleave=()=>l.hover(null),Bo(D,l.shown(g))}let Bo=(g,R,D)=>{g&&(g.innerHTML=R||D?yn.eye:yn.shut,g.classList.toggle("off",!R),g.classList.toggle("some",!!D&&!R),g.setAttribute("aria-pressed",String(!!R)))};function ks(g,R){g.open=R,R&&g.fill(),g.ul.hidden=!R,g.tw.textContent=R?"\u25BE":"\u25B8",g.tw.setAttribute("aria-expanded",String(R))}function ir(){for(let g of l.items)Bo(g.visBtn,l.shown(g));for(let g of Si)if(g.vis){let R=g.all.filter(l.shown).length;Bo(g.vis,R===g.all.length,R>0)}}function Nn(){l.refresh(),ir()}function zo(){l.setUnder(!l.under)||tn("Nothing is hidden, so there is nothing upside down")}function sr(){if(!y.flip)return;let g=l.under?l.items.filter(R=>!R.on).length:0;xn(y.flip,l.under),n.classList.toggle("cv-isunder",l.under),y.under.hidden=!l.under,y.under.textContent=`Upside down: ${g} hidden ${g===1?"part":"parts"}. Y shows the selected one again.`}l.on("side",g=>{m.hidden=!0,sr(),ir(),g==="empty"&&tn("Nothing is hidden any more: back the right way up")});let Bt={undo:[],redo:[],last:"",busy:!1},rr=()=>{let g="";for(let R of l.items)g+=R.on?R.see?"S":"1":R.see?"s":"0";return g};function Ps(){if(Bt.busy||!l.items.length)return;let g=rr();g!==Bt.last&&(Bt.last.length===g.length&&(Bt.undo.push(Bt.last),Bt.undo.length>200&&Bt.undo.shift(),Bt.redo=[]),Bt.last=g,Ho())}function or(){Bt.undo=[],Bt.redo=[],Bt.last=rr(),Ho()}function Ho(){y.undoVis&&(y.undoVis.disabled=!Bt.undo.length,y.redoVis.disabled=!Bt.redo.length)}function rn(g){let R=g?Bt.redo:Bt.undo,D=g?Bt.undo:Bt.redo;if(!R.length)return tn(g?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");D.push(Bt.last);let $=R.pop();Bt.busy=!0,l.items.forEach((ie,ue)=>{ie.on=$[ue]==="1"||$[ue]==="S",ie.see=$[ue]==="S"||$[ue]==="s"}),l.refresh(),ir(),Bt.busy=!1,Bt.last=$,Ho()}function Fn(){let g=new Set(l.selection.map(R=>R.k));for(let R of l.items)R.row?.classList.toggle("sel",g.has(R.k))}function Vo(g){if(!g?.node||!me)return;let R=[];for(let D=g.node;D;D=D.up)R.unshift(D);for(let D of R)D.open||ks(D,!0);g.row?.scrollIntoView({block:"nearest"})}let ps=()=>{l.showAll(),Nn()},ar=()=>Si.slice(1).filter(g=>!ye.value.trim()||g.match),cr=()=>ar().length>0&&ar().every(g=>g.open),lr=()=>{y.expand.textContent=cr()?"Collapse":"Expand"};function Go(g){let R=g.trim().toLowerCase().split(/\s+/).filter(Boolean);g=R.join(" ");for(let $ of Si)$.match=!1;for(let $ of l.items){let ie=($.label+" "+Fi($).join(" ")).toLowerCase();if($.hit=R.every(ue=>ie.includes(ue)),$.hit&&g){let ue=[];for(let Ae=$.node;Ae;Ae=Ae.up)ue.unshift(Ae);for(let Ae of ue)Ae.match=!0,Ae.open||ks(Ae,!0)}}for(let $ of l.items)$.row&&($.row.parentNode.hidden=!$.hit);for(let $ of Si)$.row&&$!==ts&&($.row.parentNode.hidden=!!g&&!$.match);let D=!!g&&!l.items.some($=>$.hit);Ce.hidden=!D,me.hidden=D,Ce.textContent=`No part matches \u201C${g}\u201D`,lr()}function ns(){let g=l.state;xn(y.sec,g.axis!=="off");let R=(D,$)=>D&&D.setAttribute("aria-checked",String(!!$));if(R(Te,g.ortho),R(Ge,g.edges),R($e,g.tangent),$e&&($e.disabled=!g.edges),R(X,g.photo),R(Q,w),Vt&&(R(Vt,_n()),R(Mt,He)),be&&(be.value=g.explode,ke.textContent=Math.round(g.explode*100)+"%"),Fe)for(let D of Fe.children){let $=D.dataset.ax,ie=$===g.axis||$==="off"&&g.axis==="off";xn(D,ie),$!=="off"&&(D.textContent=(ie&&g.flip?"\u2212":"")+$.toUpperCase())}if(le)for(let D of le.children)D.classList.toggle("on",+D.dataset.i===g.preset);if(Ke){let D=g.axis!=="off",[$,ie]=l.cutRange;Ke.disabled=at.disabled=!D,D?(Ke.value=(g.at-$)/(ie-$),document.activeElement!==at&&(at.value=+g.at.toFixed(3))):at.value=""}Me&&(Me.disabled=!l.selection.some(D=>D.kind==="face"&&l.entity(D)?.type==="p")),Pe?.firstChild.classList.toggle("on",g.axis!=="off"),qe?.firstChild.classList.toggle("on",g.photo||g.explode>0||w||!g.edges)}l.on("change",()=>{l.moving||(ns(),ec(),Ps(),sr())});let Qa=0,ms=!1;function ec(){!e.hash||ms||!l.model||We||(clearTimeout(Qa),Qa=setTimeout(()=>{let g=l.getState(),R=new URLSearchParams(location.hash.slice(1));R.set("view",btoa(JSON.stringify(g)).replace(/=+$/,""));for(let D of["preset","module","ms"])R.delete(D);if(_e?.active)R.delete("view"),R.set("preset",_e.active);else if(ae?.current){R.set("module",ae.current);let D=ae.state();Object.keys(D).length&&R.set("ms",btoa(unescape(encodeURIComponent(JSON.stringify(D)))))}try{history.replaceState(history.state,"","#"+R.toString())}catch{}},400))}function Ei(){try{let g=new URLSearchParams(location.hash.slice(1)).get("view");return g?JSON.parse(atob(g)):null}catch{return null}}let is=()=>new URLSearchParams(location.hash.slice(1)).get("m"),Wo=g=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=g,r.firstChild.hidden=!0},tc=(g="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=g},hr=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof Oi<"u"&&(Oi.hidden=!0)},pn=(g,R)=>new URL(g,R||location.href).href,dr=g=>(g/1048576).toFixed(g<10485760?1:0)+" MB",Oi=te("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},te("i"));s.append(Oi);function Bi(g="Loading\u2026",R=null){if(!l.model)return tc(g);Oi.hidden=!1,Oi.dataset.tip=g,Oi.classList.toggle("cv-indet",R===null),Oi.firstChild.style.width=R===null?"":Math.max(3,R*100).toFixed(1)+"%"}let nc=(g,R)=>{(g>2e6||l.model)&&Bi(R?`Loading ${dr(g)} of ${dr(R)}\u2026`:`Loading ${dr(g)}\u2026`,R?g/R:null)},Sh=8e6;async function Xo(g){let R=E.get(g);R||(R={p:Ro(g,nc).then(ie=>ph(ie,g))},R.p.catch(()=>E.delete(g))),E.delete(g),E.set(g,R);let D=(await R.p).model;R.m=D,R.tris=D._tris||0;let $=0;for(let[ie,ue]of[...E.entries()].reverse())$+=ue.tris||0,$>Sh&&ue.m&&ue.m!==D&&ue.m!==M&&E.delete(ie);return D}function Wr(g,R,D){M=g;let $=!l.model;l.load(g,{keepView:R}),F=e.title||(_&&p?p.title:"")||g.title||F,O&&(O.textContent=F),t!=="full"&&F&&s.setAttribute("aria-label",F+" (3-D view)"),nr(g),I(g),or(),Kn(),Kt?.forget(),ln?.load(g,_&&p?p.motions||_.motions:null);let ie=g.results?.[0]?.look;if($){let Ae=e.hash?Ei():null;Ae?(ms=!0,l.setState(Ae),ms=!1,Nn()):e.view?v(e.view):ie&&l.view(ie)}let ue=g._tris||0;se&&(se.textContent=[g.v?"v"+g.v:"",g.time,g.note,g.parts.length+(g.parts.length===1?" body":" bodies"),ue>=1e5?(ue/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),O.dataset.tip=se.textContent,se.hidden=!0),ue>N_&&t==="full"?(m.textContent="",m.append(te("b",{text:"Large model"}),`: ${(ue/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${ue>1e7?" Highlighting under the pointer is off at this size.":""} `,St("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(es),es=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),w&&vt(),ns(),Jt(),hr(),oi({event:"load",title:F,parts:g.parts.length,src:D}),lt(),n.dispatchEvent(new CustomEvent("cadview:load",{bubbles:!0,detail:{id:p?.id||"",title:F,entry:_?p:null}}))}function v(g){/^section-?[xyz]$/.test(g)?l.section({axis:g.slice(-1)}):/^preset-?\d+$/.test(g)?l.preset(+g.replace(/\D/g,"")-1):l.view(g)}function I(g){le&&(le.textContent="",g.views?.length&&le.append(te("i",{text:"From the file"})),(g.views||[]).forEach((R,D)=>le.append(ge(R.n||"Section "+(D+1),D<9?String(D+1):"",()=>{C(),l.preset(D)},{"data-i":D}))))}async function A(g){if(typeof g!="string"||!(e.maxMB>0))return;let R=0;try{R=+(await fetch(g,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!R||R<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(D=>r.lastChild.append(St(`Load the 3-D model (${dr(R)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:D}))),r.classList.remove("cv-gate"))}async function H(g,R=!1){let D=++L;try{if(await A(g),D!==L)return;Bi();let $=typeof g=="string"?g:g&&g.name||"",ie=await ph(await Ro(g,nc),$);if(D!==L)return;ie.kind==="index"?(_={...ie.index,base:typeof g=="string"?pn(g):location.href},Se(),await Ue(is()||e.model||_.models[0].id)):(_=null,p=null,x=typeof g=="string"?pn(g):"",V&&(V.hidden=!0,O.hidden=!1),G&&(G.hidden=!0,de.hidden=!0),Wr(ie.model,R,$))}catch($){D===L&&pe("This model could not be loaded: "+$.message),console.error($)}}function pe(g){l.model?(Oi.hidden=!0,tn(g)):Wo(g)}function Se(){if(V){V.textContent="",V.hidden=_.models.length<2;for(let g of _.models)V.append(St(g.title||g.id,"Open "+(g.title||g.id),{"data-id":g.id,"aria-pressed":"false",onclick:()=>Ue(g.id)}))}}async function Ue(g,R){let D=_.models.find(we=>we.id===g)||_.models[0],$=!!p&&p.id===D.id,ie=D.versions||[{v:1,file:D.file}],ue=ie.find(we=>we.v===R)||ie[ie.length-1],Ae=++L;Bi(`Loading v${ue.v}${ue.name?" \xB7 "+ue.name:""}\u2026`);try{let we=await Xo(pn(ue.file,_.base));if(Ae!==L)return;let je=$?l.selection.map(Dt=>({...Dt,n:l.items[Dt.k]?.p.n})):[];p=D,we.v=we.v??ue.v,we.note=we.note||ue.note||"",we.time=we.time||ue.time||"";let gt=l.model&&!$?l.cam.R:0;if(Wr(we,!!M||!!e.hash&&!!Ei()),gt&&(l.cam.R>2*gt||l.cam.R<gt/2)&&(l.section(null),l.view(we.results?.[0]?.look||"iso")),je.length&&l.setSelection(je.filter(Dt=>l.items[Dt.k]?.p.n===Dt.n).map(({n:Dt,...Xr})=>Xr)),J&&ze(ie,ue.v),V)for(let Dt of V.children)xn(Dt,Dt.dataset.id===D.id);if(V&&O){O.hidden=!V.hidden&&F===(D.title||D.id);for(let Dt of V.children)Dt.dataset.tip=Dt.dataset.id===D.id?O.dataset.tip:"Open "+Dt.textContent}if(e.hash&&_.models.length>1&&is()!==D.id){let Dt=new URLSearchParams(location.hash.slice(1));Dt.set("m",D.id),Dt.delete("view"),location.hash=Dt.toString()}}catch(we){Ae===L&&pe("This model could not be loaded: "+we.message)}}function ze(g,R){let D=g.find(ie=>ie.v===R),$=g.length>1&&R===g[g.length-1].v;J.textContent=`v${R}${D?.name?" \xB7 "+D.name:""}${$?" (newest)":""} \u25BE`,J.dataset.tip=(D?.note?D.note+" \xB7 ":"")+(D?.time?D.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",G.hidden=g.length<2,de.hidden=g.length<2,Q&&(Q.hidden=g.length<2),Le.hidden||Ee()}let Le=te("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function Ee(){if(p?.versions){if(p.id==="live"&&tt)try{let g=await fetch(pn("versions",pn(tt)),{cache:"no-store"});g.ok&&(p.versions=await g.json())}catch{}Le.textContent="";for(let g of[...p.versions].reverse()){let R=te("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(g.v===M?.v),"data-tip":[g.note,g.time].filter(Boolean).join(" \xB7 "),onclick:()=>{Ye(!1),g.v!==M?.v&&Ue(p.id,g.v)}},g.thumb?te("img",{src:pn(g.thumb,_.base),alt:"",loading:"lazy",decoding:"async"}):te("i",{class:"cv-vnone",text:"v"+g.v}),te("b",{text:`v${g.v}`}),te("span",{text:g.name||""}));Le.append(R)}}}function Ye(g=Le.hidden){Le.hidden=!g,J?.setAttribute("aria-expanded",String(g)),xn(J,g),g&&Ee().then(()=>Le.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let it=g=>{if(!p?.versions)return;let R=p.versions,D=R.findIndex($=>$.v===M.v)+g;D>=0&&D<R.length&&Ue(p.id,R[D].v)};async function vt(){if(!w){l.compare(null);return}let g=T;if(p?.versions){let D=p.versions,$=D.findIndex(ie=>ie.v===M.v);g=$>0?await Xo(pn(D[$-1].file,_.base)):null}let R=l.compare(g);se&&R&&(se.innerHTML=k_(se.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${R.added} new or changed (green)</span>, <span class="del">${R.removed} as they were (red)</span>`),se&&(se.hidden=!R)}let st=()=>{!de||de.hidden||(w=!w,xn(de,w),vt(),ns())},tt=null;function Qe(g){tt=g;let R=new EventSource(g),D=0;return R.addEventListener("model",async $=>{let ie=JSON.parse($.data);D++;let ue=null;try{let je=await fetch(pn("versions",pn(g)),{cache:"no-store"});je.ok&&(ue=await je.json())}catch{}if(Array.isArray(ue)&&ue.length&&t==="full")return E.delete(pn(ie.file,pn(g))),_={models:[{id:"live",title:e.title||"",versions:ue}],base:pn(g)},f.hidden=!0,Ue("live",ie.v);let Ae=await Xo(pn(ie.file));T=M,Ae.v=ie.v,Ae.time=ie.time,Ae.note=ie.note||Ae.note;let we=l.selection.map(je=>({...je,n:l.items[je.k]?.p.n}));Wr(Ae,!!l.model),l.setSelection(we.filter(je=>l.items[je.k]?.p.n===je.n).map(({n:je,...gt})=>gt)),de&&D>1&&(de.hidden=!1,Q&&(Q.hidden=!1)),f.hidden=!0}),R.addEventListener("log",$=>{let ie=JSON.parse($.data);ie.level==="error"&&(f.textContent=ie.text,f.hidden=!1,hr())}),R.onerror=()=>{se&&!se.textContent.includes("(server stopped?)")&&(se.textContent+=" (server stopped?)",se.hidden=!1)},R}if(t==="full"){de.onclick=st,s.append(Le),Le.addEventListener("wheel",D=>{Math.abs(D.deltaY)>Math.abs(D.deltaX)&&Le.scrollWidth>Le.clientWidth&&(Le.scrollLeft+=D.deltaY,D.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",D=>{!Le.hidden&&!Le.contains(D.target)&&!J.contains(D.target)&&Ye(!1)},!0),y.showAll.onclick=ps,y.expand.onclick=()=>{let D=!cr();for(let $ of ar())ks($,D);lr()},ye.oninput=()=>Go(ye.value);let g=(D,$)=>{if(xe.classList.toggle("closed",!D),xn(y.parts,D),y.parts.setAttribute("aria-expanded",String(D)),$)try{localStorage.setItem("cadview.parts",D?"1":"0")}catch{}};y.parts.onclick=()=>g(xe.classList.contains("closed"),!0);let R=!1;try{R=localStorage.getItem("cadview.parts")==="1"}catch{}g(R&&n.clientWidth>760)}function ft(g){if(g==="off")return l.section(null);g===l.state.axis?(l.flipCut(),l.faceCut()):l.section({axis:g})}let Et=null;function An(g){if(t==="none"||Ki||/^(INPUT|TEXTAREA|SELECT)$/.test(g.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||g.key===" "&&g.target.tagName==="BUTTON")return;let R=g.key.length===1?g.key.toLowerCase():g.key,D=g.shiftKey,$=g.code,ie=g.ctrlKey||g.metaKey,ue={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[g.key],Ae;if(ie){if(R==="z"||R==="y")return g.preventDefault(),rn(R==="y"||D);if(!ue)return;if(D){let we=s.clientHeight*.1;Ae=()=>l.pan(-ue[0]*we,-ue[1]*we)}else{let we=5*Math.PI/180;Ae=()=>l.turn(ue[0]*we,ue[1]*we)}}else if(g.altKey)Ae={KeyX:()=>ft("x"),KeyY:()=>ft("y"),KeyZ:()=>ft("z"),KeyG:()=>l.ghostStep(),Digit0:()=>ft("off")}[$];else if(D&&rm[$])Ae=()=>{l.section(null),l.view(rm[$])};else if(ue){let we=(D?90:15)*Math.PI/180;Ae=()=>l.turn(ue[0]*we,ue[1]*we)}else D?Ae={" ":()=>ln?.toggle(),z:()=>l.zoom(.8),n:()=>l.snap(),y:ps,t:jt,i:Cn,s:()=>Cs(),x:()=>Yn(Pe),v:()=>Yn(ut),"?":()=>en(),"{":()=>it(-1),"}":()=>it(1)}[R]:/^[1-9]$/.test(R)&&l.model?.views?.[+R-1]?Ae=()=>l.preset(+R-1):Ae={f:()=>l.fit(),n:ja,z:()=>l.zoom(1.25),w:()=>{l.zoomBox(!0),tn("Drag a box to zoom to (Esc to cancel)")},y:zt,s:()=>Ls(),"[":()=>t==="full"&&Is()," ":()=>{l.clearSelection(),B&&(U.length=0,Jt())},o:()=>l.setOrtho(!l.state.ortho),e:()=>l.setEdges(!l.state.edges),g:()=>l.setPhoto(!l.state.photo),c:()=>st(),r:()=>wi(),Enter:()=>{Rt.hidden||Cs()},PageUp:()=>it(-1),PageDown:()=>it(1),Escape:()=>{Le.hidden?l.zoomBoxArmed?l.zoomBox(!1):De?ve():ee?C():Kt?.busy?Kt.cancel():Ln.hidden?Rt.hidden?B&&U.length?(U.length=0,Jt()):B?Is(!1):l.items.some(we=>we.see)?l.clearSeeThrough():l.selection.length?l.clearSelection():(_e?.active||ae?.current)&&j():wi(!1):en(!1):Ye(!1)},",":()=>l.roll(15*Math.PI/180),".":()=>l.roll(-15*Math.PI/180),"+":()=>l.zoom(.85),"=":()=>l.zoom(.85),"-":()=>l.zoom(1/.85),"?":()=>en()}[R];Ae&&(g.preventDefault(),Ae())}let xt=()=>new Set(l.selection.map(g=>g.k));function zt(){let g=xt();if(!g.size)return tn("Select a part, face or edge first, then press Y");for(let R of g)l.items[R].on=l.under;Nn()}function jt(){let g=xt();if(!g.size)return tn("Select a part, face or edge first, then press Shift+T");let R=![...g].every(D=>l.items[D].see);l.setSeeThrough([...g],R),l.clearSelection()}function Cn(){if(l.items.some(R=>R.see))return l.clearSeeThrough();let g=xt();if(!g.size)return tn("Select a part, face or edge first, then press Shift+I");l.setSeeThrough(l.items.filter(R=>l.shown(R)&&!g.has(R.k)).map(R=>R.k),!0)}function Yn(g){if(!g)return;let R=g.firstChild;R.getAttribute("aria-pressed")!=="true"&&R.click()}let fi=null;s.addEventListener("pointermove",g=>{fi={x:g.clientX,y:g.clientY}});function Ls(){let g=s.getBoundingClientRect();l.emit("menu",fi||{x:g.left+g.width/2,y:g.top+g.height/2})}window.addEventListener("keydown",An);let Ti=()=>l.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ti),new MutationObserver(Ti).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",g=>{g.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",g=>{g.preventDefault(),s.classList.remove("cv-drop");let R=g.dataTransfer.files[0];R&&H(R)});function oi(g){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(g))},"*")}catch{}}let ss=()=>jd(l.selection.map(g=>l.entity(g)).filter(Boolean));window.addEventListener("message",async g=>{if(g.source!==window.parent||!g.data||!g.data.cadview)return;let R=g.data.cadview,D=ie=>g.source.postMessage({cadview:{id:R.id,result:ie}},g.origin==="null"?"*":g.origin),$={view:ie=>v(ie),section:ie=>l.section(ie),explode:ie=>l.setExplode(ie),edges:ie=>l.setEdges(ie),tangent:ie=>l.setTangent(ie),photo:ie=>l.setPhoto(ie),ortho:ie=>l.setOrtho(ie),only:ie=>{l.only(ie),Nn()},showAll:ps,select:ie=>l.select(ie),getState:()=>l.getState(),setState:ie=>l.setState(ie),preset:ie=>ie?_e.open(ie):_e.close(),presets:()=>_e.list,module:ie=>ie?ae?.open(ie.id||ie,ie.state):j(),modules:()=>ae?.available().map(ie=>ie.id)||[],selection:()=>l.selection,measure:()=>ss().rows,snapshot:async ie=>{ln?.stop();let ue=await Xa(l,ie||{});return{width:ue.width,height:ue.height,pxPerUnit:ue.pxPerUnit,png:await ue.blob.arrayBuffer(),ids:ue.ids&&ue.ids.buffer}}};if($[R.do])try{D(await $[R.do](R.arg))}catch(ie){D({error:ie.message})}}),l.theme();let on={viewer:l,modules:ae,presets:_e,motion:ln,cube:Xe,undoVis:rn,open:H,live:Qe,snapshot:g=>Xa(l,g),show:Ue,toggleShot:wi,applyView:v,measure:ss,sketchMode:Cs,sketch:null};if(e.src?H(e.src).then(()=>{e.live&&Qe(e.live)}):e.live?Qe(e.live):e.sketch||Wo(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[g,R]=e.sketch.split("/");g&&R&&Cs(g,R)}return on}var cm=(n,e)=>(lu(),om(n,e));function F1(n,e={}){return e.bare||console.warn('cadview: createViewer() is the engine alone: no parts list, sections, show/hide or measuring. For a page people use: <cad-view ui="full">, mountApp(), or `python -m cadview page`. Pass { bare: true } if the engine alone is what you want.'),fh(n,e)}function lu(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=hu,document.head.append(n)}var lm="http://127.0.0.1:8779",wh=n=>n!=null&&n!=="0"&&n!=="false";function hm(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:wh(n("edges")),tangent:wh(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:wh(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?lm:n("sketchpad")||void 0,preset:n("preset")||void 0,module:n("module")||void 0,presets:n("presets")||void 0,studies:n("studies")?Object.fromEntries(n("studies").split(",").map(e=>e.split(":",1).concat(e.slice(e.indexOf(":")+1)))):void 0,sketch:n("sketch")||void 0}}function dm(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:lm;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;lu(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=hm(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=cm(this,{...dm(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var am=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;lu();let e=new URLSearchParams(location.search),t=hm(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=cm(n,{...dm(t,!0),hash:!i||wh(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",am):am());export{Ro as bytesOf,F1 as createViewer,cm as mountApp,ph as parse,Xa as snapshot};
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

var Dg=Object.defineProperty;var Ug=(n,e)=>{for(var t in e)Dg(n,t,{get:e[t],enumerable:!0})};var of=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
.cvm-body { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 0 14px 12px; display: grid; gap: 9px; align-content: start; grid-auto-rows: max-content; } .cvm-body p { margin: 0; } .cvm-body h4 { margin: 7px 0 -3px; font-size: 12px; font-weight: 600; color: var(--cv-muted); }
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
`;var Cu={};Ug(Cu,{ACESFilmicToneMapping:()=>Bo,AdditiveBlending:()=>Za,AlwaysStencilFunc:()=>kr,BackSide:()=>Mn,Box3:()=>xn,BufferAttribute:()=>nn,BufferGeometry:()=>pn,CatmullRomCurve3:()=>Uo,Color:()=>St,ColorManagement:()=>Bt,ConeGeometry:()=>Ha,CylinderGeometry:()=>No,DataTexture:()=>ko,DecrementWrapStencilOp:()=>sl,DirectionalLight:()=>dr,DoubleSide:()=>Hn,EdgesGeometry:()=>Pr,Float32BufferAttribute:()=>jt,FloatType:()=>Ri,FrontSide:()=>Ti,Group:()=>wn,HemisphereLight:()=>Nr,IncrementWrapStencilOp:()=>il,InstancedInterleavedBuffer:()=>vs,InstancedMesh:()=>Ua,InterleavedBufferAttribute:()=>Ai,KeepStencilOp:()=>Bi,Line:()=>Lo,LineBasicMaterial:()=>Po,LineMaterial:()=>mr,LineSegments:()=>Na,LineSegments2:()=>Ms,LineSegmentsGeometry:()=>ss,LinearSRGBColorSpace:()=>zi,Matrix4:()=>Et,Mesh:()=>Jt,MeshBasicMaterial:()=>Vi,MeshDepthMaterial:()=>Fo,MeshNormalMaterial:()=>Wa,MeshPhysicalMaterial:()=>Dr,MeshStandardMaterial:()=>ar,NoToneMapping:()=>Ci,NormalBlending:()=>Os,NotEqualStencilFunc:()=>Vo,OrthographicCamera:()=>zs,PCFSoftShadowMap:()=>Oo,PMREMGenerator:()=>pr,PerspectiveCamera:()=>Bn,Plane:()=>vi,PlaneGeometry:()=>is,Points:()=>Fa,PointsMaterial:()=>Do,Quaternion:()=>ui,Raycaster:()=>Fr,ReplaceStencilOp:()=>fr,SRGBColorSpace:()=>qn,Scene:()=>or,ShaderMaterial:()=>fi,SphereGeometry:()=>Lr,Triangle:()=>Ei,TubeGeometry:()=>Va,Vector2:()=>mt,Vector3:()=>J,Vector4:()=>Xt,WebGLRenderTarget:()=>Hi,WebGLRenderer:()=>qo});var Lc="171";var zf=0,Bh=1,Hf=2;var zh=1,Oo=2,xs=3,Ti=0,Mn=1,Hn=2,Hs=0,Os=1,Za=2,Hh=3,Vh=4,Vf=5,rr=100,Gf=101,Wf=102,$f=103,qf=104,Xf=200,Yf=201,Zf=202,jf=203,tc=204,nc=205,Jf=206,Kf=207,Qf=208,ep=209,tp=210,np=211,ip=212,sp=213,rp=214,Dc=0,Uc=1,Nc=2,Cr=3,Fc=4,Oc=5,Bc=6,zc=7,Gh=0,op=1,ap=2,Ci=0,lp=1,cp=2,dp=3,Bo=4,hp=5,up=6,fp=7;var Wh=300,Or=301,Br=302,Hc=303,Vc=304,ja=306,ic=1e3,sr=1001,sc=1002,xi=1003,pp=1004;var Ja=1005;var es=1006,Gc=1007;var hr=1008;var ys=1009,$h=1010,qh=1011,zo=1012,Wc=1013,ur=1014,Ri=1015,Ho=1016,$c=1017,qc=1018,zr=1020,Xh=35902,Yh=1021,Zh=1022,$i=1023,jh=1024,Jh=1025,Ar=1026,Rr=1027,Xc=1028,Yc=1029,Kh=1030,Zc=1031;var jc=1033,Ka=33776,Qa=33777,el=33778,tl=33779,Jc=35840,Kc=35841,Qc=35842,ed=35843,td=36196,nd=37492,id=37496,sd=37808,rd=37809,od=37810,ad=37811,ld=37812,cd=37813,dd=37814,hd=37815,ud=37816,fd=37817,pd=37818,md=37819,gd=37820,vd=37821,nl=36492,xd=36494,yd=36495,Qh=36283,bd=36284,_d=36285,wd=36286;var Sa=2300,rc=2301,ec=2302,Ih=2400,Ph=2401,Lh=2402;var mp=3200,gp=3201;var Md=0,vp=1,Vs="",qn="srgb",zi="srgb-linear",Ea="linear",en="srgb";var Bi=7680,fr=7681;var il=34055,sl=34056;var Vo=517;var kr=519,xp=512,yp=513,bp=514,eu=515,_p=516,wp=517,Mp=518,Sp=519,oc=35044;var tu="300 es",gs=2e3,Ta=2001,Bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=1234567,Eo=Math.PI/180,Ao=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function nu(n,e){return(n%e+e)%e}function Fg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Og(n,e,t){return n!==e?(t-n)/(e-n):0}function _a(n,e,t){return(1-t)*n+t*e}function Bg(n,e,t,i){return _a(n,e,1-Math.exp(-t*i))}function zg(n,e=1){return e-Math.abs(nu(n,e*2)-e)}function Hg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wg(n,e){return n+Math.random()*(e-n)}function $g(n){return n*(.5-Math.random())}function qg(n){n!==void 0&&(af=n);let e=af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xg(n){return n*Eo}function Yg(n){return n*Ao}function Zg(n){return(n&n-1)===0&&n!==0}function jg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),u=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),p=o((e-i)/2),m=r((i-e)/2),c=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*p,a*u);break;case"YZY":n.set(l*p,a*h,l*d,a*u);break;case"ZXZ":n.set(l*d,l*p,a*h,a*u);break;case"XZX":n.set(a*h,l*c,l*m,a*u);break;case"YXY":n.set(l*m,a*h,l*c,a*u);break;case"ZYZ":n.set(l*c,l*m,a*h,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var iu={DEG2RAD:Eo,RAD2DEG:Ao,generateUUID:Ns,clamp:Pt,euclideanModulo:nu,mapLinear:Fg,inverseLerp:Og,lerp:_a,damp:Bg,pingpong:zg,smoothstep:Hg,smootherstep:Vg,randInt:Gg,randFloat:Wg,randFloatSpread:$g,seededRandom:qg,degToRad:Xg,radToDeg:Yg,isPowerOfTwo:Zg,ceilPowerOfTwo:jg,floorPowerOfTwo:Jg,setQuaternionFromProperEuler:Kg,normalize:Qt,denormalize:Qi},mt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class n{constructor(e,t,i,s,r,o,a,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,u)}set(e,t,i,s,r,o,a,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],d=i[7],p=i[2],m=i[5],c=i[8],b=s[0],g=s[3],f=s[6],v=s[1],M=s[4],_=s[7],L=s[2],k=s[5],A=s[8];return r[0]=o*b+a*v+l*L,r[3]=o*g+a*M+l*k,r[6]=o*f+a*_+l*A,r[1]=u*b+h*v+d*L,r[4]=u*g+h*M+d*k,r[7]=u*f+h*_+d*A,r[2]=p*b+m*v+c*L,r[5]=p*g+m*M+c*k,r[8]=p*f+m*_+c*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8];return t*o*h-t*a*u-i*r*h+i*a*l+s*r*u-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],d=h*o-a*u,p=a*l-h*r,m=u*r-o*l,c=t*d+i*p+s*m;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/c;return e[0]=d*b,e[1]=(s*u-h*i)*b,e[2]=(a*i-s*o)*b,e[3]=p*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(i*l-u*t)*b,e[8]=(o*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-s*u,s*l,-s*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rh.makeScale(e,t)),this}rotate(e){return this.premultiply(rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rh=new Ct;function su(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){let n=Aa("canvas");return n.style.display="block",n}var lf={};function Hr(n){n in lf||(lf[n]=!0,console.warn(n))}function Tp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ap(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Cp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var cf=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let n={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?Ea:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zi]:{primaries:e,whitePoint:i,transfer:Ea,toXYZ:cf,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:i,transfer:en,toXYZ:cf,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}var Bt=Qg();function Fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var uo,ac=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{uo===void 0&&(uo=Aa("canvas")),uo.width=e.width,uo.height=e.height;let i=uo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=uo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fs(t[i]/255)*255):t[i]=Fs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ev=0,Ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oh(s[o].image)):r.push(oh(s[o]))}else r=oh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tv=0,yi=class n extends Bs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=sr,s=sr,r=es,o=hr,a=$i,l=ys,u=n.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Ns(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ic:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ic:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=Wh;yi.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],c=l[9],b=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-b)<.01&&Math.abs(c-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+b)<.1&&Math.abs(c+g)<.1&&Math.abs(u+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(u+1)/2,_=(m+1)/2,L=(f+1)/2,k=(h+p)/4,A=(d+b)/4,C=(c+g)/4;return M>_&&M>L?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=k/i,r=A/i):_>L?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=k/s,r=C/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=A/r,s=C/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-c)*(g-c)+(d-b)*(d-b)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-c)/v,this.y=(d-b)/v,this.z=(p-h)/v,this.w=Math.acos((u+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends Bs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:es,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new yi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ra=class extends yi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends yi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],u=i[s+1],h=i[s+2],d=i[s+3],p=r[o+0],m=r[o+1],c=r[o+2],b=r[o+3];if(a===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=c,e[t+3]=b;return}if(d!==b||l!==p||u!==m||h!==c){let g=1-a,f=l*p+u*m+h*c+d*b,v=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let L=Math.sqrt(M),k=Math.atan2(L,f*v);g=Math.sin(g*k)/L,a=Math.sin(a*k)/L}let _=a*v;if(l=l*g+p*_,u=u*g+m*_,h=h*g+c*_,d=d*g+b*_,g===1-a){let L=1/Math.sqrt(l*l+u*u+h*h+d*d);l*=L,u*=L,h*=L,d*=L}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o],p=r[o+1],m=r[o+2],c=r[o+3];return e[t]=a*c+h*d+l*m-u*p,e[t+1]=l*c+h*p+u*d-a*m,e[t+2]=u*c+h*m+a*p-l*d,e[t+3]=h*c-a*d-l*p-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(s/2),d=a(r/2),p=l(i/2),m=l(s/2),c=l(r/2);switch(o){case"XYZ":this._x=p*h*d+u*m*c,this._y=u*m*d-p*h*c,this._z=u*h*c+p*m*d,this._w=u*h*d-p*m*c;break;case"YXZ":this._x=p*h*d+u*m*c,this._y=u*m*d-p*h*c,this._z=u*h*c-p*m*d,this._w=u*h*d+p*m*c;break;case"ZXY":this._x=p*h*d-u*m*c,this._y=u*m*d+p*h*c,this._z=u*h*c+p*m*d,this._w=u*h*d-p*m*c;break;case"ZYX":this._x=p*h*d-u*m*c,this._y=u*m*d+p*h*c,this._z=u*h*c-p*m*d,this._w=u*h*d+p*m*c;break;case"YZX":this._x=p*h*d+u*m*c,this._y=u*m*d+p*h*c,this._z=u*h*c-p*m*d,this._w=u*h*d-p*m*c;break;case"XZY":this._x=p*h*d-u*m*c,this._y=u*m*d-p*h*c,this._z=u*h*c+p*m*d,this._w=u*h*d+p*m*c;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],u=t[2],h=t[6],d=t[10],p=i+a+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-u)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+u)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-u)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+u)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,u=t._z,h=t._w;return this._x=i*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-i*u,this._z=r*h+o*u+i*l-s*a,this._w=o*h-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),d=Math.sin((1-t)*h)/u,p=Math.sin(t*h)/u;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*u+o*d-a*h,this.y=i+l*h+a*u-r*d,this.z=s+l*d+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new J,hf=new ui,xn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Al.subVectors(this.max,pa),fo.subVectors(e.a,pa),po.subVectors(e.b,pa),mo.subVectors(e.c,pa),Ks.subVectors(po,fo),Qs.subVectors(mo,po),Mr.subVectors(fo,mo);let t=[0,-Ks.z,Ks.y,0,-Qs.z,Qs.y,0,-Mr.z,Mr.y,Ks.z,0,-Ks.x,Qs.z,0,-Qs.x,Mr.z,0,-Mr.x,-Ks.y,Ks.x,0,-Qs.y,Qs.x,0,-Mr.y,Mr.x,0];return!lh(t,fo,po,mo,Al)||(t=[1,0,0,0,1,0,0,0,1],!lh(t,fo,po,mo,Al))?!1:(Cl.crossVectors(Ks,Qs),t=[Cl.x,Cl.y,Cl.z],lh(t,fo,po,mo,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Is=[new J,new J,new J,new J,new J,new J,new J,new J],ji=new J,Tl=new xn,fo=new J,po=new J,mo=new J,Ks=new J,Qs=new J,Mr=new J,pa=new J,Al=new J,Cl=new J,Sr=new J;function lh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Sr.fromArray(n,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=e.dot(Sr),u=t.dot(Sr),h=i.dot(Sr);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var nv=new xn,ma=new J,ch=new J,bi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nv.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(ch)),this.expandByPoint(ma.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ps=new J,dh=new J,Rl=new J,er=new J,hh=new J,kl=new J,uh=new J,Ir=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){dh.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),er.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rl),a=er.dot(this.direction),l=-er.dot(Rl),u=er.lengthSq(),h=Math.abs(1-o*o),d,p,m,c;if(h>0)if(d=o*l-a,p=o*a-l,c=r*h,d>=0)if(p>=-c)if(p<=c){let b=1/h;d*=b,p*=b,m=d*(d+o*p+2*a)+p*(o*d+p+2*l)+u}else p=r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+u;else p=-r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+u;else p<=-c?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+u):p<=c?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+u):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+u);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dh).addScaledVector(Rl,p),m}intersectSphere(e,t){Ps.subVectors(e.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,i,s,r){hh.subVectors(t,e),kl.subVectors(i,e),uh.crossVectors(hh,kl);let o=this.direction.dot(uh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);let l=a*this.direction.dot(kl.crossVectors(er,kl));if(l<0)return null;let u=a*this.direction.dot(hh.cross(er));if(u<0||l+u>o)return null;let h=-a*er.dot(uh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,s,r,o,a,l,u,h,d,p,m,c,b,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,u,h,d,p,m,c,b,g)}set(e,t,i,s,r,o,a,l,u,h,d,p,m,c,b,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=h,f[10]=d,f[14]=p,f[3]=m,f[7]=c,f[11]=b,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/go.setFromMatrixColumn(e,0).length(),r=1/go.setFromMatrixColumn(e,1).length(),o=1/go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*d,c=a*h,b=a*d;t[0]=l*h,t[4]=-l*d,t[8]=u,t[1]=m+c*u,t[5]=p-b*u,t[9]=-a*l,t[2]=b-p*u,t[6]=c+m*u,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,m=l*d,c=u*h,b=u*d;t[0]=p+b*a,t[4]=c*a-m,t[8]=o*u,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-c,t[6]=b+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,m=l*d,c=u*h,b=u*d;t[0]=p-b*a,t[4]=-o*d,t[8]=c+m*a,t[1]=m+c*a,t[5]=o*h,t[9]=b-p*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,m=o*d,c=a*h,b=a*d;t[0]=l*h,t[4]=c*u-m,t[8]=p*u+b,t[1]=l*d,t[5]=b*u+p,t[9]=m*u-c,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*u,c=a*l,b=a*u;t[0]=l*h,t[4]=b-p*d,t[8]=c*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-u*h,t[6]=m*d+c,t[10]=p-b*d}else if(e.order==="XZY"){let p=o*l,m=o*u,c=a*l,b=a*u;t[0]=l*h,t[4]=-d,t[8]=u*h,t[1]=p*d+b,t[5]=o*h,t[9]=m*d-c,t[2]=c*d-m,t[6]=a*h,t[10]=b*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iv,e,sv)}lookAt(e,t,i){let s=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),tr.crossVectors(i,Mi),tr.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),tr.crossVectors(i,Mi)),tr.normalize(),Il.crossVectors(Mi,tr),s[0]=tr.x,s[4]=Il.x,s[8]=Mi.x,s[1]=tr.y,s[5]=Il.y,s[9]=Mi.y,s[2]=tr.z,s[6]=Il.z,s[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],d=i[5],p=i[9],m=i[13],c=i[2],b=i[6],g=i[10],f=i[14],v=i[3],M=i[7],_=i[11],L=i[15],k=s[0],A=s[4],C=s[8],E=s[12],w=s[1],F=s[5],G=s[9],H=s[13],W=s[2],Q=s[6],q=s[10],ce=s[14],te=s[3],we=s[7],Se=s[11],Oe=s[15];return r[0]=o*k+a*w+l*W+u*te,r[4]=o*A+a*F+l*Q+u*we,r[8]=o*C+a*G+l*q+u*Se,r[12]=o*E+a*H+l*ce+u*Oe,r[1]=h*k+d*w+p*W+m*te,r[5]=h*A+d*F+p*Q+m*we,r[9]=h*C+d*G+p*q+m*Se,r[13]=h*E+d*H+p*ce+m*Oe,r[2]=c*k+b*w+g*W+f*te,r[6]=c*A+b*F+g*Q+f*we,r[10]=c*C+b*G+g*q+f*Se,r[14]=c*E+b*H+g*ce+f*Oe,r[3]=v*k+M*w+_*W+L*te,r[7]=v*A+M*F+_*Q+L*we,r[11]=v*C+M*G+_*q+L*Se,r[15]=v*E+M*H+_*ce+L*Oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],u=e[13],h=e[2],d=e[6],p=e[10],m=e[14],c=e[3],b=e[7],g=e[11],f=e[15];return c*(+r*l*d-s*u*d-r*a*p+i*u*p+s*a*m-i*l*m)+b*(+t*l*m-t*u*p+r*o*p-s*o*m+s*u*h-r*l*h)+g*(+t*u*d-t*a*m-r*o*d+i*o*m+r*a*h-i*u*h)+f*(-s*a*h-t*l*d+t*a*p+s*o*d-i*o*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],d=e[9],p=e[10],m=e[11],c=e[12],b=e[13],g=e[14],f=e[15],v=d*g*u-b*p*u+b*l*m-a*g*m-d*l*f+a*p*f,M=c*p*u-h*g*u-c*l*m+o*g*m+h*l*f-o*p*f,_=h*b*u-c*d*u+c*a*m-o*b*m-h*a*f+o*d*f,L=c*d*l-h*b*l-c*a*p+o*b*p+h*a*g-o*d*g,k=t*v+i*M+s*_+r*L;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=v*A,e[1]=(b*p*r-d*g*r-b*s*m+i*g*m+d*s*f-i*p*f)*A,e[2]=(a*g*r-b*l*r+b*s*u-i*g*u-a*s*f+i*l*f)*A,e[3]=(d*l*r-a*p*r-d*s*u+i*p*u+a*s*m-i*l*m)*A,e[4]=M*A,e[5]=(h*g*r-c*p*r+c*s*m-t*g*m-h*s*f+t*p*f)*A,e[6]=(c*l*r-o*g*r-c*s*u+t*g*u+o*s*f-t*l*f)*A,e[7]=(o*p*r-h*l*r+h*s*u-t*p*u-o*s*m+t*l*m)*A,e[8]=_*A,e[9]=(c*d*r-h*b*r-c*i*m+t*b*m+h*i*f-t*d*f)*A,e[10]=(o*b*r-c*a*r+c*i*u-t*b*u-o*i*f+t*a*f)*A,e[11]=(h*a*r-o*d*r-h*i*u+t*d*u+o*i*m-t*a*m)*A,e[12]=L*A,e[13]=(h*b*s-c*d*s+c*i*p-t*b*p-h*i*g+t*d*g)*A,e[14]=(c*a*s-o*b*s-c*i*l+t*b*l+o*i*g-t*a*g)*A,e[15]=(o*d*s-h*a*s+h*i*l-t*d*l-o*i*p+t*a*p)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+i,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,u=r+r,h=o+o,d=a+a,p=r*u,m=r*h,c=r*d,b=o*h,g=o*d,f=a*d,v=l*u,M=l*h,_=l*d,L=i.x,k=i.y,A=i.z;return s[0]=(1-(b+f))*L,s[1]=(m+_)*L,s[2]=(c-M)*L,s[3]=0,s[4]=(m-_)*k,s[5]=(1-(p+f))*k,s[6]=(g+v)*k,s[7]=0,s[8]=(c+M)*A,s[9]=(g-v)*A,s[10]=(1-(p+b))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=go.set(s[0],s[1],s[2]).length(),o=go.set(s[4],s[5],s[6]).length(),a=go.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ji.copy(this);let u=1/r,h=1/o,d=1/a;return Ji.elements[0]*=u,Ji.elements[1]*=u,Ji.elements[2]*=u,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=d,Ji.elements[9]*=d,Ji.elements[10]*=d,t.setFromRotationMatrix(Ji),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=gs){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,c;if(a===gs)m=-(o+r)/(o-r),c=-2*o*r/(o-r);else if(a===Ta)m=-o/(o-r),c=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=c,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=gs){let l=this.elements,u=1/(t-e),h=1/(i-s),d=1/(o-r),p=(t+e)*u,m=(i+s)*h,c,b;if(a===gs)c=(o+r)*d,b=-2*d;else if(a===Ta)c=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=b,l[14]=-c,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},go=new J,Ji=new Et,iv=new J(0,0,0),sv=new J(1,1,1),tr=new J,Il=new J,Mi=new J,uf=new Et,ff=new ui,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rv=0,pf=new J,vo=new ui,Ls=new Et,Pl=new J,ga=new J,ov=new J,av=new ui,mf=new J(1,0,0),gf=new J(0,1,0),vf=new J(0,0,1),xf={type:"added"},lv={type:"removed"},xo={type:"childadded",child:null},fh={type:"childremoved",child:null},zn=class n extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new ts,i=new ui,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vo.setFromAxisAngle(e,t),this.quaternion.multiply(vo),this}rotateOnWorldAxis(e,t){return vo.setFromAxisAngle(e,t),this.quaternion.premultiply(vo),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(ga,Pl,this.up):Ls.lookAt(Pl,ga,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),vo.setFromRotationMatrix(Ls),this.quaternion.premultiply(vo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),xo.child=e,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lv),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let d=l[u];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),u=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),m=o(e.animations),c=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),c.length>0&&(i.nodes=c)}return i.object=s,i;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};zn.DEFAULT_UP=new J(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new J,Ds=new J,ph=new J,Us=new J,yo=new J,bo=new J,yf=new J,mh=new J,gh=new J,vh=new J,xh=new Xt,yh=new Xt,bh=new Xt,Ei=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ki.subVectors(e,t),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ki.subVectors(s,t),Ds.subVectors(i,t),ph.subVectors(e,t);let o=Ki.dot(Ki),a=Ki.dot(Ds),l=Ki.dot(ph),u=Ds.dot(Ds),h=Ds.dot(ph),d=o*u-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(u*l-a*h)*p,c=(o*h-a*l)*p;return r.set(1-m-c,c,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Us.x),l.addScaledVector(o,Us.y),l.addScaledVector(a,Us.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return xh.setScalar(0),yh.setScalar(0),bh.setScalar(0),xh.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,i),bh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xh,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(bh,r.z),o}static isFrontFacing(e,t,i,s){return Ki.subVectors(i,t),Ds.subVectors(e,t),Ki.cross(Ds).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Ds.subVectors(this.a,this.b),Ki.cross(Ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;yo.subVectors(s,i),bo.subVectors(r,i),mh.subVectors(e,i);let l=yo.dot(mh),u=bo.dot(mh);if(l<=0&&u<=0)return t.copy(i);gh.subVectors(e,s);let h=yo.dot(gh),d=bo.dot(gh);if(h>=0&&d<=h)return t.copy(s);let p=l*d-h*u;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(yo,o);vh.subVectors(e,r);let m=yo.dot(vh),c=bo.dot(vh);if(c>=0&&m<=c)return t.copy(r);let b=m*u-l*c;if(b<=0&&u>=0&&c<=0)return a=u/(u-c),t.copy(i).addScaledVector(bo,a);let g=h*c-m*d;if(g<=0&&d-h>=0&&m-c>=0)return yf.subVectors(r,s),a=(d-h)/(d-h+(m-c)),t.copy(s).addScaledVector(yf,a);let f=1/(g+b+p);return o=b*f,a=p*f,t.copy(i).addScaledVector(yo,o).addScaledVector(bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function _h(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var St=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Bt.workingColorSpace){if(e=nu(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=_h(o,r,e+1/3),this.g=_h(o,r,e),this.b=_h(o,r,e-1/3)}return Bt.toWorkingColorSpace(this,s),this}setStyle(e,t=qn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){let i=Rp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}copyLinearToSRGB(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return Bt.fromWorkingColorSpace(ii.copy(this),e),Math.round(Pt(ii.r*255,0,255))*65536+Math.round(Pt(ii.g*255,0,255))*256+Math.round(Pt(ii.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.fromWorkingColorSpace(ii.copy(this),t);let i=ii.r,s=ii.g,r=ii.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let d=o-a;switch(u=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=qn){Bt.fromWorkingColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,s=ii.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Ll);let i=_a(nr.h,Ll.h,t),s=_a(nr.s,Ll.s,t),r=_a(nr.l,Ll.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new St;St.NAMES=Rp;var cv=0,ns=class extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Os,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tc&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vi=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _n=new J,Dl=new mt,nn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oc,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}};var ka=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ia=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var jt=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},dv=0,Oi=new Et,wh=new zn,_o=new J,Si=new xn,va=new xn,On=new J,pn=class n extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(su(e)?Ia:ka)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,i){return Oi.makeTranslation(e,t,i),this.applyMatrix4(Oi),this}scale(e,t,i){return Oi.makeScale(e,t,i),this.applyMatrix4(Oi),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(Si.min,va.min),Si.expandByPoint(On),On.addVectors(Si.max,va.max),Si.expandByPoint(On)):(Si.expandByPoint(va.min),Si.expandByPoint(va.max))}Si.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)On.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(On));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)On.fromBufferAttribute(a,u),l&&(_o.fromBufferAttribute(e,u),On.add(_o)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new J,l[C]=new J;let u=new J,h=new J,d=new J,p=new mt,m=new mt,c=new mt,b=new J,g=new J;function f(C,E,w){u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,w),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),c.fromBufferAttribute(r,w),h.sub(u),d.sub(u),m.sub(p),c.sub(p);let F=1/(m.x*c.y-c.x*m.y);isFinite(F)&&(b.copy(h).multiplyScalar(c.y).addScaledVector(d,-m.y).multiplyScalar(F),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-c.x).multiplyScalar(F),a[C].add(b),a[E].add(b),a[w].add(b),l[C].add(g),l[E].add(g),l[w].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,E=v.length;C<E;++C){let w=v[C],F=w.start,G=w.count;for(let H=F,W=F+G;H<W;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new J,_=new J,L=new J,k=new J;function A(C){L.fromBufferAttribute(s,C),k.copy(L);let E=a[C];M.copy(E),M.sub(L.multiplyScalar(L.dot(E))).normalize(),_.crossVectors(k,E);let F=_.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,F)}for(let C=0,E=v.length;C<E;++C){let w=v[C],F=w.start,G=w.count;for(let H=F,W=F+G;H<W;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,u=new J,h=new J,d=new J;if(e)for(let p=0,m=e.count;p<m;p+=3){let c=e.getX(p+0),b=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,c),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,c),l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,g),a.add(h),l.add(h),u.add(h),i.setXYZ(c,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(a,l){let u=a.array,h=a.itemSize,d=a.normalized,p=new u.constructor(l.length*h),m=0,c=0;for(let b=0,g=l.length;b<g;b++){a.isInterleavedBufferAttribute?m=l[b]*a.data.stride+a.offset:m=l[b]*h;for(let f=0;f<h;f++)p[c++]=u[m++]}return new nn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=e(l,i);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,d=u.length;h<d;h++){let p=u[h],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let d=0,p=u.length;d<p;d++){let m=u[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],d=r[u];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,h=o.length;u<h;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new Et,Er=new Ir,Ul=new bi,_f=new J,Nl=new J,Fl=new J,Ol=new J,Mh=new J,Bl=new J,wf=new J,zl=new J,Jt=class extends zn{constructor(e=new pn,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bl.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],d=r[l];h!==0&&(Mh.fromBufferAttribute(d,e),o?Bl.addScaledVector(Mh,h):Bl.addScaledVector(Mh.sub(t),h))}t.add(Bl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Er.copy(e.ray).recast(e.near),!(Ul.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Ul,_f)===null||Er.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(bf.copy(r).invert(),Er.copy(e.ray).applyMatrix4(bf),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let c=0,b=p.length;c<b;c++){let g=p[c],f=o[g.materialIndex],v=Math.max(g.start,m.start),M=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=v,L=M;_<L;_+=3){let k=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=Hl(this,f,e,i,u,h,d,k,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let c=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let g=c,f=b;g<f;g+=3){let v=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=Hl(this,o,e,i,u,h,d,v,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let c=0,b=p.length;c<b;c++){let g=p[c],f=o[g.materialIndex],v=Math.max(g.start,m.start),M=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let _=v,L=M;_<L;_+=3){let k=_,A=_+1,C=_+2;s=Hl(this,f,e,i,u,h,d,k,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let c=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=c,f=b;g<f;g+=3){let v=g,M=g+1,_=g+2;s=Hl(this,o,e,i,u,h,d,v,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hv(n,e,t,i,s,r,o,a){let l;if(e.side===Mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ti,a),l===null)return null;zl.copy(a),zl.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(zl);return u<t.near||u>t.far?null:{distance:u,point:zl.clone(),object:n}}function Hl(n,e,t,i,s,r,o,a,l,u){n.getVertexPosition(a,Nl),n.getVertexPosition(l,Fl),n.getVertexPosition(u,Ol);let h=hv(n,e,t,i,Nl,Fl,Ol,wf);if(h){let d=new J;Ei.getBarycoord(wf,Nl,Fl,Ol,d),s&&(h.uv=Ei.getInterpolatedAttribute(s,a,l,u,d,new mt)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,a,l,u,d,new mt)),o&&(h.normal=Ei.getInterpolatedAttribute(o,a,l,u,d,new J),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c:u,normal:new J,materialIndex:0};Ei.getNormal(Nl,Fl,Ol,p.normal),h.face=p,h.barycoord=d}return h}var Ro=class n extends pn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],h=[],d=[],p=0,m=0;c("z","y","x",-1,-1,i,t,e,o,r,0),c("z","y","x",1,-1,i,t,-e,o,r,1),c("x","z","y",1,1,e,i,t,s,o,2),c("x","z","y",1,-1,e,i,-t,s,o,3),c("x","y","z",1,-1,e,t,i,s,r,4),c("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function c(b,g,f,v,M,_,L,k,A,C,E){let w=_/A,F=L/C,G=_/2,H=L/2,W=k/2,Q=A+1,q=C+1,ce=0,te=0,we=new J;for(let Se=0;Se<q;Se++){let Oe=Se*F-H;for(let $e=0;$e<Q;$e++){let rt=$e*w-G;we[b]=rt*v,we[g]=Oe*M,we[f]=W,u.push(we.x,we.y,we.z),we[b]=0,we[g]=0,we[f]=k>0?1:-1,h.push(we.x,we.y,we.z),d.push($e/A),d.push(1-Se/C),ce+=1}}for(let Se=0;Se<C;Se++)for(let Oe=0;Oe<A;Oe++){let $e=p+Oe+Q*Se,rt=p+Oe+Q*(Se+1),ne=p+(Oe+1)+Q*(Se+1),he=p+(Oe+1)+Q*Se;l.push($e,rt,he),l.push(rt,ne,he),te+=6}a.addGroup(m,te,E),m+=te,p+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function si(n){let e={};for(let t=0;t<n.length;t++){let i=Vr(n[t]);for(let s in i)e[s]=i[s]}return e}function uv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ru(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var rl={clone:Vr,merge:si},fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=uv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Pa=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=gs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new J,Mf=new mt,Sf=new mt,Bn=class extends Pa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wo=-90,Mo=1,dc=class extends zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(wo,Mo,e,t);s.layers=this.layers,this.add(s);let r=new Bn(wo,Mo,e,t);r.layers=this.layers,this.add(r);let o=new Bn(wo,Mo,e,t);o.layers=this.layers,this.add(o);let a=new Bn(wo,Mo,e,t);a.layers=this.layers,this.add(a);let l=new Bn(wo,Mo,e,t);l.layers=this.layers,this.add(l);let u=new Bn(wo,Mo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let u of t)this.remove(u);if(e===gs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,p,m),e.xr.enabled=c,i.texture.needsPMREMUpdate=!0}},La=class extends yi{constructor(e,t,i,s,r,o,a,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Or,super(e,t,i,s,r,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new La(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:es}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ro(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Hs});r.uniforms.tEquirect.value=t;let o=new Jt(s,r),a=t.minFilter;return t.minFilter===hr&&(t.minFilter=es),new dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var or=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},uc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ns()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ns()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new J,Ai=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ko=class extends yi{constructor(e=null,t=1,i=1,s,r,o,a,l,u=xi,h=xi,d,p){super(null,o,a,l,u,h,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Da=class extends nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},So=new Et,Ef=new Et,Vl=[],Tf=new xn,mv=new Et,xa=new Jt,ya=new bi,Ua=class extends Jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Tf.copy(e.boundingBox).applyMatrix4(So),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),ya.copy(e.boundingSphere).applyMatrix4(So),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),Ef.multiplyMatrices(i,So),xa.matrixWorld=Ef,xa.raycast(e,Vl);for(let o=0,a=Vl.length;o<a;o++){let l=Vl[o];l.instanceId=r,l.object=this,t.push(l)}Vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,Xc,Ri));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Sh=new J,gv=new J,vv=new Ct,vi=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Sh.subVectors(i,t).cross(gv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vv.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new bi,Gl=new J,Io=class{constructor(e=new vi,t=new vi,i=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gs){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],m=s[8],c=s[9],b=s[10],g=s[11],f=s[12],v=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,p-u,g-m,_-f).normalize(),i[1].setComponents(l+r,p+u,g+m,_+f).normalize(),i[2].setComponents(l+o,p+h,g+c,_+v).normalize(),i[3].setComponents(l-o,p-h,g-c,_-v).normalize(),i[4].setComponents(l-a,p-d,g-b,_-M).normalize(),t===gs)i[5].setComponents(l+a,p+d,g+b,_+M).normalize();else if(t===Ta)i[5].setComponents(a,d,b,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gl.x=s.normal.x>0?e.max.x:e.min.x,Gl.y=s.normal.y>0?e.max.y:e.min.y,Gl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Po=class extends ns{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new J,pc=new J,Af=new Et,ba=new Ir,Wl=new bi,Eh=new J,Cf=new J,Lo=class extends zn{constructor(e=new pn,t=new Po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)fc.fromBufferAttribute(t,s-1),pc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=fc.distanceTo(pc);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;Af.copy(s).invert(),ba.copy(e.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),c=Math.min(h.count,o.start+o.count);for(let b=m,g=c-1;b<g;b+=u){let f=h.getX(b),v=h.getX(b+1),M=$l(this,e,ba,l,f,v);M&&t.push(M)}if(this.isLineLoop){let b=h.getX(c-1),g=h.getX(m),f=$l(this,e,ba,l,b,g);f&&t.push(f)}}else{let m=Math.max(0,o.start),c=Math.min(p.count,o.start+o.count);for(let b=m,g=c-1;b<g;b+=u){let f=$l(this,e,ba,l,b,b+1);f&&t.push(f)}if(this.isLineLoop){let b=$l(this,e,ba,l,c-1,m);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $l(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),pc.fromBufferAttribute(o,r),t.distanceSqToSegment(fc,pc,Eh,Cf)>i)return;Eh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Eh);if(!(l<e.near||l>e.far))return{distance:l,point:Cf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Rf=new J,kf=new J,Na=class extends Lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Rf.fromBufferAttribute(t,s),kf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Rf.distanceTo(kf);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},If=new Et,Dh=new Ir,ql=new bi,Xl=new J,Fa=class extends zn{constructor(e=new pn,t=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;If.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let c=p,b=m;c<b;c++){let g=u.getX(c);Xl.fromBufferAttribute(d,g),Pf(Xl,g,l,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let c=p,b=m;c<b;c++)Xl.fromBufferAttribute(d,c),Pf(Xl,c,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pf(n,e,t,i,s,r,o){let a=Dh.distanceSqToPoint(n);if(a<t){let l=new J;Dh.closestPointToPoint(n,l),l.applyMatrix4(i);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wn=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Oa=class extends yi{constructor(e,t,i,s,r,o,a,l,u,h=Ar){if(h!==Ar&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ar&&(i=ur),i===void 0&&h===Rr&&(i=zr),super(null,s,r,o,a,l,h,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xi,this.minFilter=l!==void 0?l:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,m=(o-h)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new mt:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new J,s=[],r=[],o=[],a=new J,l=new Et;for(let m=0;m<=e;m++){let c=m/e;s[m]=this.getTangentAt(c,new J)}r[0]=new J,o[0]=new J;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),p<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let c=Math.acos(Pt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,c))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Pt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let c=1;c<=e;c++)r[c].applyMatrix4(l.makeRotationAxis(s[c],m*c)),o[c].crossVectors(s[c],r[c])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ba=class extends Gi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new mt){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=u-this.aY;l=p*h-m*d+this.aX,u=p*d+m*h+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mc=class extends Ba{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,h,d){let p=(o-r)/u-(a-r)/(u+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,m*=h,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Yl=new J,Th=new ou,Ah=new ou,Ch=new ou,Uo=class extends Gi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new J){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(Yl.subVectors(s[0],s[1]).add(s[0]),u=Yl);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,c=Math.pow(u.distanceToSquared(d),m),b=Math.pow(d.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(h),m);b<1e-4&&(b=1),c<1e-4&&(c=b),g<1e-4&&(g=b),Th.initNonuniformCatmullRom(u.x,d.x,p.x,h.x,c,b,g),Ah.initNonuniformCatmullRom(u.y,d.y,p.y,h.y,c,b,g),Ch.initNonuniformCatmullRom(u.z,d.z,p.z,h.z,c,b,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(u.x,d.x,p.x,h.x,this.tension),Ah.initCatmullRom(u.y,d.y,p.y,h.y,this.tension),Ch.initCatmullRom(u.z,d.z,p.z,h.z,this.tension));return i.set(Th.calc(l),Ah.calc(l),Ch.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function xv(n,e){let t=1-n;return t*t*e}function yv(n,e){return 2*(1-n)*n*e}function bv(n,e){return n*n*e}function wa(n,e,t,i){return xv(n,e)+yv(n,t)+bv(n,i)}function _v(n,e){let t=1-n;return t*t*t*e}function wv(n,e){let t=1-n;return 3*t*t*n*e}function Mv(n,e){return 3*(1-n)*n*n*e}function Sv(n,e){return n*n*n*e}function Ma(n,e,t,i,s){return _v(n,e)+wv(n,t)+Mv(n,i)+Sv(n,s)}var gc=class extends Gi{constructor(e=new mt,t=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new mt){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,s.x,r.x,o.x,a.x),Ma(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends Gi{constructor(e=new J,t=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,s.x,r.x,o.x,a.x),Ma(e,s.y,r.y,o.y,a.y),Ma(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Gi{constructor(e=new mt,t=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new mt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new mt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Gi{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Gi{constructor(e=new mt,t=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new mt){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(e,s.x,r.x,o.x),wa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Gi{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(e,s.x,r.x,o.x),wa(e,s.y,r.y,o.y),wa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new mt){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Lf(a,l.x,u.x,h.x,d.x),Lf(a,l.y,u.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new mt().fromArray(s))}return this}},Ev=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:Uo,CubicBezierCurve:gc,CubicBezierCurve3:vc,EllipseCurve:Ba,LineCurve:xc,LineCurve3:yc,QuadraticBezierCurve:bc,QuadraticBezierCurve3:za,SplineCurve:_c});var No=class n extends pn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],m=[],c=0,b=[],g=i/2,f=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(p,3)),this.setAttribute("uv",new jt(m,2));function v(){let _=new J,L=new J,k=0,A=(t-e)/i;for(let C=0;C<=r;C++){let E=[],w=C/r,F=w*(t-e)+e;for(let G=0;G<=s;G++){let H=G/s,W=H*l+a,Q=Math.sin(W),q=Math.cos(W);L.x=F*Q,L.y=-w*i+g,L.z=F*q,d.push(L.x,L.y,L.z),_.set(Q,A,q).normalize(),p.push(_.x,_.y,_.z),m.push(H,1-w),E.push(c++)}b.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let w=b[E][C],F=b[E+1][C],G=b[E+1][C+1],H=b[E][C+1];(e>0||E!==0)&&(h.push(w,F,H),k+=3),(t>0||E!==r-1)&&(h.push(F,G,H),k+=3)}u.addGroup(f,k,0),f+=k}function M(_){let L=c,k=new mt,A=new J,C=0,E=_===!0?e:t,w=_===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*w,0),p.push(0,w,0),m.push(.5,.5),c++;let F=c;for(let G=0;G<=s;G++){let W=G/s*l+a,Q=Math.cos(W),q=Math.sin(W);A.x=E*q,A.y=g*w,A.z=E*Q,d.push(A.x,A.y,A.z),p.push(0,w,0),k.x=Q*.5+.5,k.y=q*.5*w+.5,m.push(k.x,k.y),c++}for(let G=0;G<s;G++){let H=L+G,W=F+G;_===!0?h.push(W,W+1,H):h.push(W+1,W,H),C+=3}u.addGroup(f,C,_===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class n extends No{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zl=new J,jl=new J,Rh=new J,Jl=new Ei,Pr=class extends pn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Eo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,u=[0,0,0],h=["a","b","c"],d=new Array(3),p={},m=[];for(let c=0;c<l;c+=3){o?(u[0]=o.getX(c),u[1]=o.getX(c+1),u[2]=o.getX(c+2)):(u[0]=c,u[1]=c+1,u[2]=c+2);let{a:b,b:g,c:f}=Jl;if(b.fromBufferAttribute(a,u[0]),g.fromBufferAttribute(a,u[1]),f.fromBufferAttribute(a,u[2]),Jl.getNormal(Rh),d[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let M=(v+1)%3,_=d[v],L=d[M],k=Jl[h[v]],A=Jl[h[M]],C=`${_}_${L}`,E=`${L}_${_}`;E in p&&p[E]?(Rh.dot(p[E].normal)<=r&&(m.push(k.x,k.y,k.z),m.push(A.x,A.y,A.z)),p[E]=null):C in p||(p[C]={index0:u[v],index1:u[M],normal:Rh.clone()})}}for(let c in p)if(p[c]){let{index0:b,index1:g}=p[c];Zl.fromBufferAttribute(a,b),jl.fromBufferAttribute(a,g),m.push(Zl.x,Zl.y,Zl.z),m.push(jl.x,jl.y,jl.z)}this.setAttribute("position",new jt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var is=class n extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,h=l+1,d=e/a,p=t/l,m=[],c=[],b=[],g=[];for(let f=0;f<h;f++){let v=f*p-o;for(let M=0;M<u;M++){let _=M*d-r;c.push(_,-v,0),b.push(0,0,1),g.push(M/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let M=v+u*f,_=v+u*(f+1),L=v+1+u*(f+1),k=v+1+u*f;m.push(M,_,k),m.push(_,L,k)}this.setIndex(m),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(b,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Lr=class n extends pn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),u=0,h=[],d=new J,p=new J,m=[],c=[],b=[],g=[];for(let f=0;f<=i;f++){let v=[],M=f/i,_=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let L=0;L<=t;L++){let k=L/t;d.x=-e*Math.cos(s+k*r)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(s+k*r)*Math.sin(o+M*a),c.push(d.x,d.y,d.z),p.copy(d).normalize(),b.push(p.x,p.y,p.z),g.push(k+_,1-M),v.push(u++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){let M=h[f][v+1],_=h[f][v],L=h[f+1][v],k=h[f+1][v+1];(f!==0||o>0)&&m.push(M,_,k),(f!==i-1||l<Math.PI)&&m.push(_,L,k)}this.setIndex(m),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(b,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Va=class n extends pn{constructor(e=new za(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,l=new J,u=new mt,h=new J,d=[],p=[],m=[],c=[];b(),this.setIndex(c),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(p,3)),this.setAttribute("uv",new jt(m,2));function b(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),v(),f()}function g(M){h=e.getPointAt(M/t,h);let _=o.normals[M],L=o.binormals[M];for(let k=0;k<=s;k++){let A=k/s*Math.PI*2,C=Math.sin(A),E=-Math.cos(A);l.x=E*_.x+C*L.x,l.y=E*_.y+C*L.y,l.z=E*_.z+C*L.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let L=(s+1)*(M-1)+(_-1),k=(s+1)*M+(_-1),A=(s+1)*M+_,C=(s+1)*(M-1)+_;c.push(L,k,C),c.push(k,A,C)}}function v(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)u.x=M/t,u.y=_/s,m.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ev[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ga=class extends pn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new J,r=new J;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,h=l.length;u<h;++u){let d=l[u],p=d.start,m=d.count;for(let c=p,b=p+m;c<b;c+=3)for(let g=0;g<3;g++){let f=a.getX(c+g),v=a.getX(c+(g+1)%3);s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,v),Df(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let u=0;u<3;u++){let h=3*a+u,d=3*a+(u+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Df(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new jt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Df(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var ar=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dr=class extends ar{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wa=class extends ns{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Fo=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ur=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends Ur{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,a=2*t-i;break;case Lh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=e,l=2*i-t;break;case Lh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let u=(i-t)*.5,h=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,c=(i-t)/(s-t),b=c*c,g=b*c,f=-p*g+2*p*b-p*c,v=(1+p)*g+(-1.5-2*p)*b+(-.5+p)*c+1,M=(-1-m)*g+(1.5+m)*b+.5*c,_=m*g-m*b;for(let L=0;L!==a;++L)r[L]=f*o[h+L]+v*o[u+L]+M*o[l+L]+_*o[d+L];return r}},Sc=class extends Ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,h=(i-t)/(s-t),d=1-h;for(let p=0;p!==a;++p)r[p]=o[u+p]*d+o[l+p]*h;return r}},Ec=class extends Ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kl(t,this.TimeBufferType),this.values=Kl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Kl(e.times,Array),values:Kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case rc:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Tv(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=e[a],h=e[a+1];if(u!==h&&(a!==1||u!==e[0]))if(s)l=!0;else{let d=a*i,p=d-i,m=d+i;for(let c=0;c!==i;++c){let b=t[d+c];if(b!==t[p+c]||b!==t[m+c]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)t[l+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=rc;var lr=class extends Wi{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Sa;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Wi{};Tc.prototype.ValueTypeName="color";var Ac=class extends Wi{};Ac.prototype.ValueTypeName="number";var Cc=class extends Ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),u=e*a;for(let h=u+a;u!==h;u+=4)ui.slerpFlat(r,0,o,u-a,o,u,l);return r}},$a=class extends Wi{InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Wi{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Sa;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Wi{};Rc.prototype.ValueTypeName="vector";var kc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){let d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=u.length;d<p;d+=2){let m=u[d],c=u[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return c}return null}}},kp=new kc,Ic=class{constructor(e){this.manager=e!==void 0?e:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends zn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Nr=class extends qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kh=new Et,Uf=new J,Nf=new J,Uh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uf),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zs=class extends Pa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nh=class extends Uh{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pc=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var au="\\[\\]\\.:\\/",Av=new RegExp("["+au+"]","g"),lu="[^"+au+"]",Cv="[^"+au.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",lu),kv=/(WCOD+)?/.source.replace("WCOD",Cv),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),Pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Lv=new RegExp("^"+Rv+kv+Iv+Pv+"$"),Dv=["material","materials","bones","map"],Fh=class{constructor(e,t,i){let s=i||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},on=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Av,"")}static parseTrackName(e){let t=Lv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Fh;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nw=new Float32Array(1);var vs=class extends uc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Ff=new Et,Fr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ir(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(e,t=!0,i=[]){return Oh(e,this,i,t),i.sort(Of),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Oh(e[s],this,i,t);return i.sort(Of),i}};function Of(n,e){return n.distance-e.distance}function Oh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Oh(r[o],e,t,!0)}}var Bf=new J,Ql=new J,Ya=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Bf.subVectors(e,this.start),Ql.subVectors(this.end,this.start);let i=Ql.dot(Ql),r=Ql.dot(Bf)/i;return t&&(r=Pt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function cu(n,e,t,i){let s=Uv(i);switch(t){case Yh:return n*e;case jh:return n*e;case Jh:return n*e*2;case Xc:return n*e/s.components*s.byteLength;case Yc:return n*e/s.components*s.byteLength;case Kh:return n*e*2/s.components*s.byteLength;case Zc:return n*e*2/s.components*s.byteLength;case Zh:return n*e*3/s.components*s.byteLength;case $i:return n*e*4/s.components*s.byteLength;case jc:return n*e*4/s.components*s.byteLength;case Ka:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:case ed:return Math.max(n,16)*Math.max(e,8)/4;case Jc:case Qc:return Math.max(n,8)*Math.max(e,8)/2;case td:case nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case od:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ad:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ld:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ud:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case md:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nl:case xd:case yd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qh:case bd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _d:case wd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(n){switch(n){case ys:case $h:return{byteLength:1,components:1};case zo:case qh:case Ho:return{byteLength:2,components:1};case $c:case qc:return{byteLength:2,components:4};case ur:case Wc:case Ri:return{byteLength:4,components:1};case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);function em(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Nv(n){let e=new WeakMap;function t(a,l){let u=a.array,h=a.usage,d=u.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,u,h),a.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){let h=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,h);else{d.sort((m,c)=>m.start-c.start);let p=0;for(let m=1;m<d.length;m++){let c=d[p],b=d[m];b.start<=c.start+c.count+1?c.count=Math.max(c.count,b.start+b.count-c.start):(++p,d[p]=b)}d.length=p+1;for(let m=0,c=d.length;m<c;m++){let b=d[m];n.bufferSubData(u,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,Bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gv=`#ifdef USE_AOMAP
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
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$v=`#ifdef USE_BATCHING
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
#endif`,qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Fv,alphahash_pars_fragment:Ov,alphamap_fragment:Bv,alphamap_pars_fragment:zv,alphatest_fragment:Hv,alphatest_pars_fragment:Vv,aomap_fragment:Gv,aomap_pars_fragment:Wv,batching_pars_vertex:$v,batching_vertex:qv,begin_vertex:Xv,beginnormal_vertex:Yv,bsdfs:Zv,iridescence_fragment:jv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:Kv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:d0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:v0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:y0,fog_vertex:b0,fog_pars_vertex:_0,fog_fragment:w0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:E0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:C0,lights_toon_fragment:k0,lights_toon_pars_fragment:I0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:V0,map_fragment:G0,map_pars_fragment:W0,map_particle_fragment:$0,map_particle_pars_fragment:q0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:j0,morphnormal_vertex:J0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:ex,normal_fragment_maps:tx,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:dx,packing:hx,premultiplied_alpha_fragment:ux,project_vertex:fx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:xx,shadowmap_pars_vertex:yx,shadowmap_vertex:bx,shadowmask_pars_fragment:_x,skinbase_vertex:wx,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:Ex,specularmap_fragment:Tx,specularmap_pars_fragment:Ax,tonemapping_fragment:Cx,tonemapping_pars_fragment:Rx,transmission_fragment:kx,transmission_pars_fragment:Ix,uv_pars_fragment:Px,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Ux,background_vert:Nx,background_frag:Fx,backgroundCube_vert:Ox,backgroundCube_frag:Bx,cube_vert:zx,cube_frag:Hx,depth_vert:Vx,depth_frag:Gx,distanceRGBA_vert:Wx,distanceRGBA_frag:$x,equirect_vert:qx,equirect_frag:Xx,linedashed_vert:Yx,linedashed_frag:Zx,meshbasic_vert:jx,meshbasic_frag:Jx,meshlambert_vert:Kx,meshlambert_frag:Qx,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:oy,meshphysical_frag:ay,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:dy,points_frag:hy,shadow_vert:uy,shadow_frag:fy,sprite_vert:py,sprite_frag:my},tt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},pi={basic:{uniforms:si([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:si([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new St(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:si([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:si([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:si([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new St(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:si([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:si([tt.points,tt.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:si([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:si([tt.common,tt.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:si([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:si([tt.sprite,tt.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:si([tt.common,tt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:si([tt.lights,tt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};pi.physical={uniforms:si([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Sd={r:0,b:0,g:0},Gr=new ts,gy=new Et;function vy(n,e,t,i,s,r,o){let a=new St(0),l=r===!0?0:1,u,h,d=null,p=0,m=null;function c(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function b(M){let _=!1,L=c(M);L===null?f(a,l):L&&L.isColor&&(f(L,1),_=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,_){let L=c(_);L&&(L.isCubeTexture||L.mapping===ja)?(h===void 0&&(h=new Jt(new Ro(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Vr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gr.copy(_.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(Gr)),h.material.toneMapped=Bt.getTransfer(L.colorSpace)!==en,(d!==L||p!==L.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=L,p=L.version,m=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(u===void 0&&(u=new Jt(new is(2,2),new fi({name:"BackgroundMaterial",uniforms:Vr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=L,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=Bt.getTransfer(L.colorSpace)!==en,L.matrixAutoUpdate===!0&&L.updateMatrix(),u.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||p!==L.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=L,p=L.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function f(M,_){M.getRGB(Sd,ru(n)),i.buffers.color.setClear(Sd.r,Sd.g,Sd.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:b,addToRenderList:g,dispose:v}}function xy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(w,F,G,H,W){let Q=!1,q=d(H,G,F);r!==q&&(r=q,u(r.object)),Q=m(w,H,G,W),Q&&c(w,H,G,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(w,F,G,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function u(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function d(w,F,G){let H=G.wireframe===!0,W=i[w.id];W===void 0&&(W={},i[w.id]=W);let Q=W[F.id];Q===void 0&&(Q={},W[F.id]=Q);let q=Q[H];return q===void 0&&(q=p(l()),Q[H]=q),q}function p(w){let F=[],G=[],H=[];for(let W=0;W<t;W++)F[W]=0,G[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:H,object:w,attributes:{},index:null}}function m(w,F,G,H){let W=r.attributes,Q=F.attributes,q=0,ce=G.getAttributes();for(let te in ce)if(ce[te].location>=0){let Se=W[te],Oe=Q[te];if(Oe===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(Oe=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(Oe=w.instanceColor)),Se===void 0||Se.attribute!==Oe||Oe&&Se.data!==Oe.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function c(w,F,G,H){let W={},Q=F.attributes,q=0,ce=G.getAttributes();for(let te in ce)if(ce[te].location>=0){let Se=Q[te];Se===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor));let Oe={};Oe.attribute=Se,Se&&Se.data&&(Oe.data=Se.data),W[te]=Oe,q++}r.attributes=W,r.attributesNum=q,r.index=H}function b(){let w=r.newAttributes;for(let F=0,G=w.length;F<G;F++)w[F]=0}function g(w){f(w,0)}function f(w,F){let G=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;G[w]=1,H[w]===0&&(n.enableVertexAttribArray(w),H[w]=1),W[w]!==F&&(n.vertexAttribDivisor(w,F),W[w]=F)}function v(){let w=r.newAttributes,F=r.enabledAttributes;for(let G=0,H=F.length;G<H;G++)F[G]!==w[G]&&(n.disableVertexAttribArray(G),F[G]=0)}function M(w,F,G,H,W,Q,q){q===!0?n.vertexAttribIPointer(w,F,G,W,Q):n.vertexAttribPointer(w,F,G,H,W,Q)}function _(w,F,G,H){b();let W=H.attributes,Q=G.getAttributes(),q=F.defaultAttributeValues;for(let ce in Q){let te=Q[ce];if(te.location>=0){let we=W[ce];if(we===void 0&&(ce==="instanceMatrix"&&w.instanceMatrix&&(we=w.instanceMatrix),ce==="instanceColor"&&w.instanceColor&&(we=w.instanceColor)),we!==void 0){let Se=we.normalized,Oe=we.itemSize,$e=e.get(we);if($e===void 0)continue;let rt=$e.buffer,ne=$e.type,he=$e.bytesPerElement,ue=ne===n.INT||ne===n.UNSIGNED_INT||we.gpuType===Wc;if(we.isInterleavedBufferAttribute){let fe=we.data,Pe=fe.stride,xe=we.offset;if(fe.isInstancedInterleavedBuffer){for(let de=0;de<te.locationSize;de++)f(te.location+de,fe.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let de=0;de<te.locationSize;de++)g(te.location+de);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let de=0;de<te.locationSize;de++)M(te.location+de,Oe/te.locationSize,ne,Se,Pe*he,(xe+Oe/te.locationSize*de)*he,ue)}else{if(we.isInstancedBufferAttribute){for(let fe=0;fe<te.locationSize;fe++)f(te.location+fe,we.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let fe=0;fe<te.locationSize;fe++)g(te.location+fe);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let fe=0;fe<te.locationSize;fe++)M(te.location+fe,Oe/te.locationSize,ne,Se,Oe*he,Oe/te.locationSize*fe*he,ue)}}else if(q!==void 0){let Se=q[ce];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(te.location,Se);break;case 3:n.vertexAttrib3fv(te.location,Se);break;case 4:n.vertexAttrib4fv(te.location,Se);break;default:n.vertexAttrib1fv(te.location,Se)}}}}v()}function L(){C();for(let w in i){let F=i[w];for(let G in F){let H=F[G];for(let W in H)h(H[W].object),delete H[W];delete F[G]}delete i[w]}}function k(w){if(i[w.id]===void 0)return;let F=i[w.id];for(let G in F){let H=F[G];for(let W in H)h(H[W].object),delete H[W];delete F[G]}delete i[w.id]}function A(w){for(let F in i){let G=i[F];if(G[w.id]===void 0)continue;let H=G[w.id];for(let W in H)h(H[W].object),delete H[W];delete G[w.id]}}function C(){E(),o=!0,r!==s&&(r=s,u(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:k,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function yy(n,e,t){let i;function s(u){i=u}function r(u,h){n.drawArrays(i,u,h),t.update(h,i,1)}function o(u,h,d){d!==0&&(n.drawArraysInstanced(i,u,h,d),t.update(h,i,d))}function a(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,d);let m=0;for(let c=0;c<d;c++)m+=h[c];t.update(m,i,1)}function l(u,h,d,p){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<u.length;c++)o(u[c],h[c],p[c]);else{m.multiDrawArraysInstancedWEBGL(i,u,0,h,0,p,0,d);let c=0;for(let b=0;b<d;b++)c+=h[b]*p[b];t.update(c,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function by(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==$i&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ys&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ri&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),c=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=c>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:c,maxTextureSize:b,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:L,maxSamples:k}}function _y(n){let e=this,t=null,i=0,s=!1,r=!1,o=new vi,a=new Ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||i!==0||s;return s=p,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,m){let c=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!s||c===null||c.length===0||r&&!g)r?h(null):u();else{let v=r?0:i,M=v*4,_=f.clippingState||null;l.value=_,_=h(c,p,M,m);for(let L=0;L!==M;++L)_[L]=t[L];f.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,p,m,c){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,c!==!0||g===null){let f=m+b*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,_=m;M!==b;++M,_+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function wy(n){let e=new WeakMap;function t(o,a){return a===Hc?o.mapping=Or:a===Vc&&(o.mapping=Br),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hc||a===Vc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new hc(l.height);return u.fromEquirectangularTexture(n,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Wo=4,Ip=[.125,.215,.35,.446,.526,.582],qr=20,du=new zs,Pp=new St,hu=null,uu=0,fu=0,pu=!1,$r=(1+Math.sqrt(5))/2,Go=1/$r,Lp=[new J(-$r,Go,0),new J($r,Go,0),new J(-Go,0,$r),new J(Go,0,$r),new J(0,$r,-Go),new J(0,$r,Go),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hu,uu,fu),this._renderer.xr.enabled=pu,e.scissorTest=!1,Ed(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:es,minFilter:es,generateMipmaps:!1,type:Ho,format:$i,colorSpace:zi,depthBuffer:!1},s=Dp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(r)),this._blurMaterial=Sy(r,e,t)}return s}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,du)}_sceneToCubeUV(e,t,i,s){let a=new Bn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Pp),h.toneMapping=Ci,h.autoClear=!1;let m=new Vi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),c=new Jt(new Ro,m),b=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,b=!0):(m.color.copy(Pp),b=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,l[f],0),a.lookAt(u[f],0,0)):v===1?(a.up.set(0,0,l[f]),a.lookAt(0,u[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,u[f]));let M=this._cubeSize;Ed(s,v*M,f>2?M:0,M,M),h.setRenderTarget(s),b&&h.render(c,a),h.render(e,a)}c.geometry.dispose(),c.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Or||e.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ed(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,du)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lp[(s-r-1)%Lp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Jt(this._lodPlanes[s],u),p=u.uniforms,m=this._sizeLods[i]-1,c=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*qr-1),b=r/c,g=isFinite(r)?1+Math.floor(h*b):qr;g>qr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qr}`);let f=[],v=0;for(let A=0;A<qr;++A){let C=A/b,E=Math.exp(-C*C/2);f.push(E),A===0?v+=E:A<g&&(v+=2*E)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=c,p.mipInt.value=M-i;let _=this._sizeLods[s],L=3*_*(s>M-Wo?s-M+Wo:0),k=4*(this._cubeSize-_);Ed(t,L,k,3*_,2*_),l.setRenderTarget(t),l.render(d,du)}};function My(n){let e=[],t=[],i=[],s=n,r=n-Wo+1+Ip.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Wo?l=Ip[o-n+Wo-1]:o===0&&(l=0),i.push(l);let u=1/(a-2),h=-u,d=1+u,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,c=6,b=3,g=2,f=1,v=new Float32Array(b*c*m),M=new Float32Array(g*c*m),_=new Float32Array(f*c*m);for(let k=0;k<m;k++){let A=k%3*2/3-1,C=k>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(E,b*c*k),M.set(p,g*c*k);let w=[k,k,k,k,k,k];_.set(w,f*c*k)}let L=new pn;L.setAttribute("position",new nn(v,b)),L.setAttribute("uv",new nn(M,g)),L.setAttribute("faceIndex",new nn(_,f)),e.push(L),s>Wo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Dp(n,e,t){let i=new Hi(n,e,t);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ed(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Sy(n,e,t){let i=new Float32Array(qr),s=new J(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function Up(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function Np(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function Ey(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,u=l===Hc||l===Vc,h=l===Or||l===Br;if(u||h){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new pr(n)),d=u?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return u&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new pr(n)),d=u?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ty(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ay(n,e,t,i){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let c in p.attributes)e.remove(p.attributes[c]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(d){let p=d.attributes;for(let m in p)e.update(p[m],n.ARRAY_BUFFER)}function u(d){let p=[],m=d.index,c=d.attributes.position,b=0;if(m!==null){let v=m.array;b=m.version;for(let M=0,_=v.length;M<_;M+=3){let L=v[M+0],k=v[M+1],A=v[M+2];p.push(L,k,k,A,A,L)}}else if(c!==void 0){let v=c.array;b=c.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let L=M+0,k=M+1,A=M+2;p.push(L,k,k,A,A,L)}}else return;let g=new(su(p)?Ia:ka)(p,1);g.version=b;let f=r.get(d);f&&e.remove(f),r.set(d,g)}function h(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&u(d)}else u(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Cy(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function u(p,m,c){c!==0&&(n.drawElementsInstanced(i,m,r,p*o,c),t.update(m,i,c))}function h(p,m,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,c);let g=0;for(let f=0;f<c;f++)g+=m[f];t.update(g,i,1)}function d(p,m,c,b){if(c===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)u(p[f]/o,m[f],b[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,b,0,c);let f=0;for(let v=0;v<c;v++)f+=m[v]*b[v];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ry(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ky(n,e,t){let i=new WeakMap,s=new Xt;function r(o,a,l){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==d){let E=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,c=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;m===!0&&(M=1),c===!0&&(M=2),b===!0&&(M=3);let _=a.attributes.position.count*M,L=1;_>e.maxTextureSize&&(L=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let k=new Float32Array(_*L*4*d),A=new Ra(k,_,L,d);A.type=Ri,A.needsUpdate=!0;let C=M*4;for(let w=0;w<d;w++){let F=g[w],G=f[w],H=v[w],W=_*L*4*w;for(let Q=0;Q<F.count;Q++){let q=Q*C;m===!0&&(s.fromBufferAttribute(F,Q),k[W+q+0]=s.x,k[W+q+1]=s.y,k[W+q+2]=s.z,k[W+q+3]=0),c===!0&&(s.fromBufferAttribute(G,Q),k[W+q+4]=s.x,k[W+q+5]=s.y,k[W+q+6]=s.z,k[W+q+7]=0),b===!0&&(s.fromBufferAttribute(H,Q),k[W+q+8]=s.x,k[W+q+9]=s.y,k[W+q+10]=s.z,k[W+q+11]=H.itemSize===4?s.w:1)}}p={count:d,texture:A,size:new mt(_,L)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<u.length;b++)m+=u[b];let c=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",c),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Iy(n,e,t,i){let s=new WeakMap;function r(l){let u=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}var tm=new yi,Fp=new Oa(1,1),nm=new Ra,im=new cc,sm=new La,Op=[],Bp=[],zp=new Float32Array(16),Hp=new Float32Array(9),Vp=new Float32Array(4);function Xo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Op[s];if(r===void 0&&(r=new Float32Array(s),Op[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ad(n,e){let t=Bp[e];t===void 0&&(t=new Int32Array(e),Bp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Py(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function Ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;Vp.set(i),n.uniformMatrix2fv(this.addr,!1,Vp),Ln(t,i)}}function Fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;Hp.set(i),n.uniformMatrix3fv(this.addr,!1,Hp),Ln(t,i)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;zp.set(i),n.uniformMatrix4fv(this.addr,!1,zp),Ln(t,i)}}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function Gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function Xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fp.compareFunction=eu,r=Fp):r=tm,t.setTexture2D(e||r,s)}function Yy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||im,s)}function Zy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sm,s)}function jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nm,s)}function Jy(n){switch(n){case 5126:return Py;case 35664:return Ly;case 35665:return Dy;case 35666:return Uy;case 35674:return Ny;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return zy;case 35668:case 35672:return Hy;case 35669:case 35673:return Vy;case 5125:return Gy;case 36294:return Wy;case 36295:return $y;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return jy}}function Ky(n,e){n.uniform1fv(this.addr,e)}function Qy(n,e){let t=Xo(e,this.size,2);n.uniform2fv(this.addr,t)}function eb(n,e){let t=Xo(e,this.size,3);n.uniform3fv(this.addr,t)}function tb(n,e){let t=Xo(e,this.size,4);n.uniform4fv(this.addr,t)}function nb(n,e){let t=Xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ib(n,e){let t=Xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sb(n,e){let t=Xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rb(n,e){n.uniform1iv(this.addr,e)}function ob(n,e){n.uniform2iv(this.addr,e)}function ab(n,e){n.uniform3iv(this.addr,e)}function lb(n,e){n.uniform4iv(this.addr,e)}function cb(n,e){n.uniform1uiv(this.addr,e)}function db(n,e){n.uniform2uiv(this.addr,e)}function hb(n,e){n.uniform3uiv(this.addr,e)}function ub(n,e){n.uniform4uiv(this.addr,e)}function fb(n,e,t){let i=this.cache,s=e.length,r=Ad(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||tm,r[o])}function pb(n,e,t){let i=this.cache,s=e.length,r=Ad(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||im,r[o])}function mb(n,e,t){let i=this.cache,s=e.length,r=Ad(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sm,r[o])}function gb(n,e,t){let i=this.cache,s=e.length,r=Ad(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nm,r[o])}function vb(n){switch(n){case 5126:return Ky;case 35664:return Qy;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return db;case 36295:return hb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}var gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jy(t.type)}},vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Gp(n,e){n.seq.push(e),n.map[e.id]=e}function xb(n,e,t){let i=n.name,s=i.length;for(mu.lastIndex=0;;){let r=mu.exec(i),o=mu.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){Gp(t,u===void 0?new gu(a,n,e):new vu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new xu(a),Gp(t,d)),t=d}}}var $o=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Wp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yb=37297,bb=0;function _b(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $p=new Ct;function wb(n){Bt._getMatrix($p,Bt.workingColorSpace,n);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case Ea:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_b(n.getShaderSource(e),o)}else return s}function Mb(n,e){let t=wb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sb(n,e){let t;switch(e){case lp:t="Linear";break;case cp:t="Reinhard";break;case dp:t="Cineon";break;case Bo:t="ACESFilmic";break;case up:t="AgX";break;case fp:t="Neutral";break;case hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Td=new J;function Eb(){Bt.getLuminanceCoefficients(Td);let n=Td.x.toFixed(4),e=Td.y.toFixed(4),t=Td.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function Ab(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ol(n){return n!==""}function Xp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(Rb,Ib)}var kb=new Map;function Ib(n,e){let t=Lt[e];if(t===void 0){let i=kb.get(e);if(i!==void 0)t=Lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(n){return n.replace(Pb,Lb)}function Lb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Db(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Oo?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xs&&(e="SHADOWMAP_TYPE_VSM"),e}function Ub(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Or:case Br:e="ENVMAP_TYPE_CUBE";break;case ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Br:e="ENVMAP_MODE_REFRACTION";break}return e}function Fb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gh:e="ENVMAP_BLENDING_MULTIPLY";break;case op:e="ENVMAP_BLENDING_MIX";break;case ap:e="ENVMAP_BLENDING_ADD";break}return e}function Ob(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Bb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Db(t),u=Ub(t),h=Nb(t),d=Fb(t),p=Ob(t),m=Tb(t),c=Ab(r),b=s.createProgram(),g,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ol).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ol).join(`
`),f.length>0&&(f+=`
`)):(g=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),f=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Mb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ol).join(`
`)),o=yu(o),o=Xp(o,t),o=Yp(o,t),a=yu(a),a=Xp(a,t),a=Yp(a,t),o=Zp(o),a=Zp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=v+g+o,_=v+f+a,L=Wp(s,s.VERTEX_SHADER,M),k=Wp(s,s.FRAGMENT_SHADER,_);s.attachShader(b,L),s.attachShader(b,k),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(F){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(b).trim(),H=s.getShaderInfoLog(L).trim(),W=s.getShaderInfoLog(k).trim(),Q=!0,q=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,L,k);else{let ce=qp(s,L,"vertex"),te=qp(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+G+`
`+ce+`
`+te)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||W==="")&&(q=!1);q&&(F.diagnostics={runnable:Q,programLog:G,vertexShader:{log:H,prefix:g},fragmentShader:{log:W,prefix:f}})}s.deleteShader(L),s.deleteShader(k),C=new $o(s,b),E=Cb(s,b)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(b,yb)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=k,this}var zb=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _u(e),t.set(e,i)),i}},_u=class{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}};function Hb(n,e,t,i,s,r,o){let a=new Co,l=new bu,u=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return u.add(E),E===0?"uv":`uv${E}`}function g(E,w,F,G,H){let W=G.fog,Q=H.geometry,q=E.isMeshStandardMaterial?G.environment:null,ce=(E.isMeshStandardMaterial?t:e).get(E.envMap||q),te=ce&&ce.mapping===ja?ce.image.height:null,we=c[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Oe=Se!==void 0?Se.length:0,$e=0;Q.morphAttributes.position!==void 0&&($e=1),Q.morphAttributes.normal!==void 0&&($e=2),Q.morphAttributes.color!==void 0&&($e=3);let rt,ne,he,ue;if(we){let Tt=pi[we];rt=Tt.vertexShader,ne=Tt.fragmentShader}else rt=E.vertexShader,ne=E.fragmentShader,l.update(E),he=l.getVertexShaderID(E),ue=l.getFragmentShaderID(E);let fe=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),xe=H.isInstancedMesh===!0,de=H.isBatchedMesh===!0,_e=!!E.map,ye=!!E.matcap,ot=!!ce,$=!!E.aoMap,We=!!E.lightMap,Ve=!!E.bumpMap,O=!!E.normalMap,K=!!E.displacementMap,Le=!!E.emissiveMap,Te=!!E.metalnessMap,R=!!E.roughnessMap,T=E.anisotropy>0,V=E.clearcoat>0,le=E.dispersion>0,ae=E.iridescence>0,ge=E.sheen>0,et=E.transmission>0,Ge=T&&!!E.anisotropyMap,ze=V&&!!E.clearcoatMap,Mt=V&&!!E.clearcoatNormalMap,He=V&&!!E.clearcoatRoughnessMap,nt=ae&&!!E.iridescenceMap,ft=ae&&!!E.iridescenceThicknessMap,pe=ge&&!!E.sheenColorMap,Me=ge&&!!E.sheenRoughnessMap,Ne=!!E.specularMap,je=!!E.specularColorMap,Qe=!!E.specularIntensityMap,j=et&&!!E.transmissionMap,Ie=et&&!!E.thicknessMap,ie=!!E.gradientMap,Ae=!!E.alphaMap,De=E.alphaTest>0,Ke=!!E.alphaHash,gt=!!E.extensions,zt=Ci;E.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(zt=n.toneMapping);let Gt={shaderID:we,shaderType:E.type,shaderName:E.name,vertexShader:rt,fragmentShader:ne,defines:E.defines,customVertexShaderID:he,customFragmentShaderID:ue,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:de,batchingColor:de&&H._colorsTexture!==null,instancing:xe,instancingColor:xe&&H.instanceColor!==null,instancingMorph:xe&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:zi,alphaToCoverage:!!E.alphaToCoverage,map:_e,matcap:ye,envMap:ot,envMapMode:ot&&ce.mapping,envMapCubeUVHeight:te,aoMap:$,lightMap:We,bumpMap:Ve,normalMap:O,displacementMap:p&&K,emissiveMap:Le,normalMapObjectSpace:O&&E.normalMapType===vp,normalMapTangentSpace:O&&E.normalMapType===Md,metalnessMap:Te,roughnessMap:R,anisotropy:T,anisotropyMap:Ge,clearcoat:V,clearcoatMap:ze,clearcoatNormalMap:Mt,clearcoatRoughnessMap:He,dispersion:le,iridescence:ae,iridescenceMap:nt,iridescenceThicknessMap:ft,sheen:ge,sheenColorMap:pe,sheenRoughnessMap:Me,specularMap:Ne,specularColorMap:je,specularIntensityMap:Qe,transmission:et,transmissionMap:j,thicknessMap:Ie,gradientMap:ie,opaque:E.transparent===!1&&E.blending===Os&&E.alphaToCoverage===!1,alphaMap:Ae,alphaTest:De,alphaHash:Ke,combine:E.combine,mapUv:_e&&b(E.map.channel),aoMapUv:$&&b(E.aoMap.channel),lightMapUv:We&&b(E.lightMap.channel),bumpMapUv:Ve&&b(E.bumpMap.channel),normalMapUv:O&&b(E.normalMap.channel),displacementMapUv:K&&b(E.displacementMap.channel),emissiveMapUv:Le&&b(E.emissiveMap.channel),metalnessMapUv:Te&&b(E.metalnessMap.channel),roughnessMapUv:R&&b(E.roughnessMap.channel),anisotropyMapUv:Ge&&b(E.anisotropyMap.channel),clearcoatMapUv:ze&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:Me&&b(E.sheenRoughnessMap.channel),specularMapUv:Ne&&b(E.specularMap.channel),specularColorMapUv:je&&b(E.specularColorMap.channel),specularIntensityMapUv:Qe&&b(E.specularIntensityMap.channel),transmissionMapUv:j&&b(E.transmissionMap.channel),thicknessMapUv:Ie&&b(E.thicknessMap.channel),alphaMapUv:Ae&&b(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(O||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(_e||Ae),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pe,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:$e,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:_e&&E.map.isVideoTexture===!0&&Bt.getTransfer(E.map.colorSpace)===en,decodeVideoTextureEmissive:Le&&E.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(E.emissiveMap.colorSpace)===en,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Hn,flipSided:E.side===Mn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:gt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&E.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Gt.vertexUv1s=u.has(1),Gt.vertexUv2s=u.has(2),Gt.vertexUv3s=u.has(3),u.clear(),Gt}function f(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let F in E.defines)w.push(F),w.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(v(w,E),M(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function v(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function M(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let w=c[E.type],F;if(w){let G=pi[w];F=rl.clone(G.uniforms)}else F=E.uniforms;return F}function L(E,w){let F;for(let G=0,H=h.length;G<H;G++){let W=h[G];if(W.cacheKey===w){F=W,++F.usedTimes;break}}return F===void 0&&(F=new Bb(n,w,E,r),h.push(F)),F}function k(E){if(--E.usedTimes===0){let w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:L,releaseProgram:k,releaseShaderCache:A,programs:h,dispose:C}}function Vb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,p,m,c,b,g){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:m,groupOrder:c,renderOrder:d.renderOrder,z:b,group:g},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=m,f.groupOrder=c,f.renderOrder=d.renderOrder,f.z=b,f.group=g),e++,f}function a(d,p,m,c,b,g){let f=o(d,p,m,c,b,g);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(d,p,m,c,b,g){let f=o(d,p,m,c,b,g);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function u(d,p){t.length>1&&t.sort(d||Gb),i.length>1&&i.sort(p||Jp),s.length>1&&s.sort(p||Jp)}function h(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function Wb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Kp,n.set(i,[o])):s>=r.length?(o=new Kp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function $b(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new St};break;case"SpotLight":t={position:new J,direction:new J,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function qb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Xb=0;function Yb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zb(n){let e=new $b,t=qb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new J);let s=new J,r=new Et,o=new Et;function a(u){let h=0,d=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,c=0,b=0,g=0,f=0,v=0,M=0,_=0,L=0,k=0,A=0;u.sort(Yb);for(let E=0,w=u.length;E<w;E++){let F=u[E],G=F.color,H=F.intensity,W=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=G.r*H,d+=G.g*H,p+=G.b*H;else if(F.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(F.sh.coefficients[q],H);A++}else if(F.isDirectionalLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ce=F.shadow,te=t.get(F);te.shadowIntensity=ce.intensity,te.shadowBias=ce.bias,te.shadowNormalBias=ce.normalBias,te.shadowRadius=ce.radius,te.shadowMapSize=ce.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=F.shadow.matrix,v++}i.directional[m]=q,m++}else if(F.isSpotLight){let q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(G).multiplyScalar(H),q.distance=W,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,i.spot[b]=q;let ce=F.shadow;if(F.map&&(i.spotLightMap[L]=F.map,L++,ce.updateMatrices(F),F.castShadow&&k++),i.spotLightMatrix[b]=ce.matrix,F.castShadow){let te=t.get(F);te.shadowIntensity=ce.intensity,te.shadowBias=ce.bias,te.shadowNormalBias=ce.normalBias,te.shadowRadius=ce.radius,te.shadowMapSize=ce.mapSize,i.spotShadow[b]=te,i.spotShadowMap[b]=Q,_++}b++}else if(F.isRectAreaLight){let q=e.get(F);q.color.copy(G).multiplyScalar(H),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),i.rectArea[g]=q,g++}else if(F.isPointLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){let ce=F.shadow,te=t.get(F);te.shadowIntensity=ce.intensity,te.shadowBias=ce.bias,te.shadowNormalBias=ce.normalBias,te.shadowRadius=ce.radius,te.shadowMapSize=ce.mapSize,te.shadowCameraNear=ce.camera.near,te.shadowCameraFar=ce.camera.far,i.pointShadow[c]=te,i.pointShadowMap[c]=Q,i.pointShadowMatrix[c]=F.shadow.matrix,M++}i.point[c]=q,c++}else if(F.isHemisphereLight){let q=e.get(F);q.skyColor.copy(F.color).multiplyScalar(H),q.groundColor.copy(F.groundColor).multiplyScalar(H),i.hemi[f]=q,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=tt.LTC_FLOAT_1,i.rectAreaLTC2=tt.LTC_FLOAT_2):(i.rectAreaLTC1=tt.LTC_HALF_1,i.rectAreaLTC2=tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let C=i.hash;(C.directionalLength!==m||C.pointLength!==c||C.spotLength!==b||C.rectAreaLength!==g||C.hemiLength!==f||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==L||C.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=g,i.point.length=c,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+L-k,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=A,C.directionalLength=m,C.pointLength=c,C.spotLength=b,C.rectAreaLength=g,C.hemiLength=f,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=L,C.numLightProbes=A,i.version=Xb++)}function l(u,h){let d=0,p=0,m=0,c=0,b=0,g=h.matrixWorldInverse;for(let f=0,v=u.length;f<v;f++){let M=u[f];if(M.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(M.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let _=i.rectArea[c];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),c++}else if(M.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let _=i.hemi[b];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),b++}}}return{setup:a,setupView:l,state:i}}function Qp(n){let e=new Zb(n),t=[],i=[];function s(h){u.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qp(n),e.set(s,[a])):r>=o.length?(a=new Qp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`;function Qb(n,e,t){let i=new Io,s=new mt,r=new mt,o=new Xt,a=new Fo({depthPacking:gp}),l=new wc,u={},h=t.maxTextureSize,d={[Ti]:Mn,[Mn]:Ti,[Hn]:Hn},p=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Jb,fragmentShader:Kb}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let c=new pn;c.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Jt(c,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zh;let f=this.type;this.render=function(k,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||k.length===0)return;let E=n.getRenderTarget(),w=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Hs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=f!==xs&&this.type===xs,W=f===xs&&this.type!==xs;for(let Q=0,q=k.length;Q<q;Q++){let ce=k[Q],te=ce.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let we=te.getFrameExtents();if(s.multiply(we),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/we.x),s.x=r.x*we.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/we.y),s.y=r.y*we.y,te.mapSize.y=r.y)),te.map===null||H===!0||W===!0){let Oe=this.type!==xs?{minFilter:xi,magFilter:xi}:{};te.map!==null&&te.map.dispose(),te.map=new Hi(s.x,s.y,Oe),te.map.texture.name=ce.name+".shadowMap",te.camera.updateProjectionMatrix()}n.setRenderTarget(te.map),n.clear();let Se=te.getViewportCount();for(let Oe=0;Oe<Se;Oe++){let $e=te.getViewport(Oe);o.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),G.viewport(o),te.updateMatrices(ce,Oe),i=te.getFrustum(),_(A,C,te.camera,ce,this.type)}te.isPointLightShadow!==!0&&this.type===xs&&v(te,C),te.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(E,w,F)};function v(k,A){let C=e.update(b);p.defines.VSM_SAMPLES!==k.blurSamples&&(p.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Hi(s.x,s.y)),p.uniforms.shadow_pass.value=k.map.texture,p.uniforms.resolution.value=k.mapSize,p.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(A,null,C,p,b,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(A,null,C,m,b,null)}function M(k,A,C,E){let w=null,F=C.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(F!==void 0)w=F;else if(w=C.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let G=w.uuid,H=A.uuid,W=u[G];W===void 0&&(W={},u[G]=W);let Q=W[H];Q===void 0&&(Q=w.clone(),W[H]=Q,A.addEventListener("dispose",L)),w=Q}if(w.visible=A.visible,w.wireframe=A.wireframe,E===xs?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:d[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let G=n.properties.get(w);G.light=C}return w}function _(k,A,C,E,w){if(k.visible===!1)return;if(k.layers.test(A.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&w===xs)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,k.matrixWorld);let H=e.update(k),W=k.material;if(Array.isArray(W)){let Q=H.groups;for(let q=0,ce=Q.length;q<ce;q++){let te=Q[q],we=W[te.materialIndex];if(we&&we.visible){let Se=M(k,we,E,w);k.onBeforeShadow(n,k,A,C,H,Se,te),n.renderBufferDirect(C,null,H,Se,k,te),k.onAfterShadow(n,k,A,C,H,Se,te)}}}else if(W.visible){let Q=M(k,W,E,w);k.onBeforeShadow(n,k,A,C,H,Q,null),n.renderBufferDirect(C,null,H,Q,k,null),k.onAfterShadow(n,k,A,C,H,Q,null)}}let G=k.children;for(let H=0,W=G.length;H<W;H++)_(G[H],A,C,E,w)}function L(k){k.target.removeEventListener("dispose",L);for(let C in u){let E=u[C],w=k.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var e_={[Dc]:Uc,[Nc]:Bc,[Fc]:zc,[Cr]:Oc,[Uc]:Dc,[Bc]:Nc,[zc]:Fc,[Oc]:Cr};function t_(n,e){function t(){let j=!1,Ie=new Xt,ie=null,Ae=new Xt(0,0,0,0);return{setMask:function(De){ie!==De&&!j&&(n.colorMask(De,De,De,De),ie=De)},setLocked:function(De){j=De},setClear:function(De,Ke,gt,zt,Gt){Gt===!0&&(De*=zt,Ke*=zt,gt*=zt),Ie.set(De,Ke,gt,zt),Ae.equals(Ie)===!1&&(n.clearColor(De,Ke,gt,zt),Ae.copy(Ie))},reset:function(){j=!1,ie=null,Ae.set(-1,0,0,0)}}}function i(){let j=!1,Ie=!1,ie=null,Ae=null,De=null;return{setReversed:function(Ke){if(Ie!==Ke){let gt=e.get("EXT_clip_control");Ie?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let zt=De;De=null,this.setClear(zt)}Ie=Ke},getReversed:function(){return Ie},setTest:function(Ke){Ke?fe(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(Ke){ie!==Ke&&!j&&(n.depthMask(Ke),ie=Ke)},setFunc:function(Ke){if(Ie&&(Ke=e_[Ke]),Ae!==Ke){switch(Ke){case Dc:n.depthFunc(n.NEVER);break;case Uc:n.depthFunc(n.ALWAYS);break;case Nc:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Fc:n.depthFunc(n.EQUAL);break;case Oc:n.depthFunc(n.GEQUAL);break;case Bc:n.depthFunc(n.GREATER);break;case zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Ke}},setLocked:function(Ke){j=Ke},setClear:function(Ke){De!==Ke&&(Ie&&(Ke=1-Ke),n.clearDepth(Ke),De=Ke)},reset:function(){j=!1,ie=null,Ae=null,De=null,Ie=!1}}}function s(){let j=!1,Ie=null,ie=null,Ae=null,De=null,Ke=null,gt=null,zt=null,Gt=null;return{setTest:function(Tt){j||(Tt?fe(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(Tt){Ie!==Tt&&!j&&(n.stencilMask(Tt),Ie=Tt)},setFunc:function(Tt,an,Wt){(ie!==Tt||Ae!==an||De!==Wt)&&(n.stencilFunc(Tt,an,Wt),ie=Tt,Ae=an,De=Wt)},setOp:function(Tt,an,Wt){(Ke!==Tt||gt!==an||zt!==Wt)&&(n.stencilOp(Tt,an,Wt),Ke=Tt,gt=an,zt=Wt)},setLocked:function(Tt){j=Tt},setClear:function(Tt){Gt!==Tt&&(n.clearStencil(Tt),Gt=Tt)},reset:function(){j=!1,Ie=null,ie=null,Ae=null,De=null,Ke=null,gt=null,zt=null,Gt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,u=new WeakMap,h={},d={},p=new WeakMap,m=[],c=null,b=!1,g=null,f=null,v=null,M=null,_=null,L=null,k=null,A=new St(0,0,0),C=0,E=!1,w=null,F=null,G=null,H=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ce=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(te)[1]),q=ce>=1):te.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),q=ce>=2);let we=null,Se={},Oe=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),rt=new Xt().fromArray(Oe),ne=new Xt().fromArray($e);function he(j,Ie,ie,Ae){let De=new Uint8Array(4),Ke=n.createTexture();n.bindTexture(j,Ke),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<ie;gt++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(Ie+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Ke}let ue={};ue[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(Cr),Ve(!1),O(Bh),fe(n.CULL_FACE),$(Hs);function fe(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function Pe(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function xe(j,Ie){return d[j]!==Ie?(n.bindFramebuffer(j,Ie),d[j]=Ie,j===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ie),j===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function de(j,Ie){let ie=m,Ae=!1;if(j){ie=p.get(Ie),ie===void 0&&(ie=[],p.set(Ie,ie));let De=j.textures;if(ie.length!==De.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Ke=0,gt=De.length;Ke<gt;Ke++)ie[Ke]=n.COLOR_ATTACHMENT0+Ke;ie.length=De.length,Ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ie)}function _e(j){return c!==j?(n.useProgram(j),c=j,!0):!1}let ye={[rr]:n.FUNC_ADD,[Gf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};ye[$f]=n.MIN,ye[qf]=n.MAX;let ot={[Xf]:n.ZERO,[Yf]:n.ONE,[Zf]:n.SRC_COLOR,[tc]:n.SRC_ALPHA,[tp]:n.SRC_ALPHA_SATURATE,[Qf]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[jf]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[ep]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[np]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[sp]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function $(j,Ie,ie,Ae,De,Ke,gt,zt,Gt,Tt){if(j===Hs){b===!0&&(Pe(n.BLEND),b=!1);return}if(b===!1&&(fe(n.BLEND),b=!0),j!==Vf){if(j!==g||Tt!==E){if((f!==rr||_!==rr)&&(n.blendEquation(n.FUNC_ADD),f=rr,_=rr),Tt)switch(j){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}v=null,M=null,L=null,k=null,A.set(0,0,0),C=0,g=j,E=Tt}return}De=De||Ie,Ke=Ke||ie,gt=gt||Ae,(Ie!==f||De!==_)&&(n.blendEquationSeparate(ye[Ie],ye[De]),f=Ie,_=De),(ie!==v||Ae!==M||Ke!==L||gt!==k)&&(n.blendFuncSeparate(ot[ie],ot[Ae],ot[Ke],ot[gt]),v=ie,M=Ae,L=Ke,k=gt),(zt.equals(A)===!1||Gt!==C)&&(n.blendColor(zt.r,zt.g,zt.b,Gt),A.copy(zt),C=Gt),g=j,E=!1}function We(j,Ie){j.side===Hn?Pe(n.CULL_FACE):fe(n.CULL_FACE);let ie=j.side===Mn;Ie&&(ie=!ie),Ve(ie),j.blending===Os&&j.transparent===!1?$(Hs):$(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ae=j.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Le(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(j){w!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),w=j)}function O(j){j!==zf?(fe(n.CULL_FACE),j!==F&&(j===Bh?n.cullFace(n.BACK):j===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),F=j}function K(j){j!==G&&(q&&n.lineWidth(j),G=j)}function Le(j,Ie,ie){j?(fe(n.POLYGON_OFFSET_FILL),(H!==Ie||W!==ie)&&(n.polygonOffset(Ie,ie),H=Ie,W=ie)):Pe(n.POLYGON_OFFSET_FILL)}function Te(j){j?fe(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function R(j){j===void 0&&(j=n.TEXTURE0+Q-1),we!==j&&(n.activeTexture(j),we=j)}function T(j,Ie,ie){ie===void 0&&(we===null?ie=n.TEXTURE0+Q-1:ie=we);let Ae=Se[ie];Ae===void 0&&(Ae={type:void 0,texture:void 0},Se[ie]=Ae),(Ae.type!==j||Ae.texture!==Ie)&&(we!==ie&&(n.activeTexture(ie),we=ie),n.bindTexture(j,Ie||ue[j]),Ae.type=j,Ae.texture=Ie)}function V(){let j=Se[we];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ae(){try{n.compressedTexImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(){try{n.texSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{n.texStorage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function He(){try{n.texStorage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function nt(){try{n.texImage2D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ft(){try{n.texImage3D.apply(n,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(j){rt.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),rt.copy(j))}function Me(j){ne.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),ne.copy(j))}function Ne(j,Ie){let ie=u.get(Ie);ie===void 0&&(ie=new WeakMap,u.set(Ie,ie));let Ae=ie.get(j);Ae===void 0&&(Ae=n.getUniformBlockIndex(Ie,j.name),ie.set(j,Ae))}function je(j,Ie){let Ae=u.get(Ie).get(j);l.get(Ie)!==Ae&&(n.uniformBlockBinding(Ie,Ae,j.__bindingPointIndex),l.set(Ie,Ae))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},we=null,Se={},d={},p=new WeakMap,m=[],c=null,b=!1,g=null,f=null,v=null,M=null,_=null,L=null,k=null,A=new St(0,0,0),C=0,E=!1,w=null,F=null,G=null,H=null,W=null,rt.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Pe,bindFramebuffer:xe,drawBuffers:de,useProgram:_e,setBlending:$,setMaterial:We,setFlipSided:Ve,setCullFace:O,setLineWidth:K,setPolygonOffset:Le,setScissorTest:Te,activeTexture:R,bindTexture:T,unbindTexture:V,compressedTexImage2D:le,compressedTexImage3D:ae,texImage2D:nt,texImage3D:ft,updateUBOMapping:Ne,uniformBlockBinding:je,texStorage2D:Mt,texStorage3D:He,texSubImage2D:ge,texSubImage3D:et,compressedTexSubImage2D:Ge,compressedTexSubImage3D:ze,scissor:pe,viewport:Me,reset:Qe}}function n_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new mt,h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,T){return m?new OffscreenCanvas(R,T):Aa("canvas")}function b(R,T,V){let le=1,ae=Te(R);if((ae.width>V||ae.height>V)&&(le=V/Math.max(ae.width,ae.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(le*ae.width),et=Math.floor(le*ae.height);d===void 0&&(d=c(ge,et));let Ge=T?c(ge,et):d;return Ge.width=ge,Ge.height=et,Ge.getContext("2d").drawImage(R,0,0,ge,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ge+"x"+et+")."),Ge}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function g(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,T,V,le,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge=T;if(T===n.RED&&(V===n.FLOAT&&(ge=n.R32F),V===n.HALF_FLOAT&&(ge=n.R16F),V===n.UNSIGNED_BYTE&&(ge=n.R8)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ge=n.R8UI),V===n.UNSIGNED_SHORT&&(ge=n.R16UI),V===n.UNSIGNED_INT&&(ge=n.R32UI),V===n.BYTE&&(ge=n.R8I),V===n.SHORT&&(ge=n.R16I),V===n.INT&&(ge=n.R32I)),T===n.RG&&(V===n.FLOAT&&(ge=n.RG32F),V===n.HALF_FLOAT&&(ge=n.RG16F),V===n.UNSIGNED_BYTE&&(ge=n.RG8)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ge=n.RG8UI),V===n.UNSIGNED_SHORT&&(ge=n.RG16UI),V===n.UNSIGNED_INT&&(ge=n.RG32UI),V===n.BYTE&&(ge=n.RG8I),V===n.SHORT&&(ge=n.RG16I),V===n.INT&&(ge=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),V===n.UNSIGNED_INT&&(ge=n.RGB32UI),V===n.BYTE&&(ge=n.RGB8I),V===n.SHORT&&(ge=n.RGB16I),V===n.INT&&(ge=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),V===n.UNSIGNED_INT&&(ge=n.RGBA32UI),V===n.BYTE&&(ge=n.RGBA8I),V===n.SHORT&&(ge=n.RGBA16I),V===n.INT&&(ge=n.RGBA32I)),T===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),T===n.RGBA){let et=ae?Ea:Bt.getTransfer(le);V===n.FLOAT&&(ge=n.RGBA32F),V===n.HALF_FLOAT&&(ge=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ge=et===en?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function _(R,T){let V;return R?T===null||T===ur||T===zr?V=n.DEPTH24_STENCIL8:T===Ri?V=n.DEPTH32F_STENCIL8:T===zo&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ur||T===zr?V=n.DEPTH_COMPONENT24:T===Ri?V=n.DEPTH_COMPONENT32F:T===zo&&(V=n.DEPTH_COMPONENT16),V}function L(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==xi&&R.minFilter!==es?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function k(R){let T=R.target;T.removeEventListener("dispose",k),C(T),T.isVideoTexture&&h.delete(T)}function A(R){let T=R.target;T.removeEventListener("dispose",A),w(T)}function C(R){let T=i.get(R);if(T.__webglInit===void 0)return;let V=R.source,le=p.get(V);if(le){let ae=le[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&E(R),Object.keys(le).length===0&&p.delete(V)}i.remove(R)}function E(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let V=R.source,le=p.get(V);delete le[T.__cacheKey],o.memory.textures--}function w(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let ae=0;ae<T.__webglFramebuffer[le].length;ae++)n.deleteFramebuffer(T.__webglFramebuffer[le][ae]);else n.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)n.deleteFramebuffer(T.__webglFramebuffer[le]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=R.textures;for(let le=0,ae=V.length;le<ae;le++){let ge=i.get(V[le]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(V[le])}i.remove(R)}let F=0;function G(){F=0}function H(){let R=F;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),F+=1,R}function W(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function Q(R,T){let V=i.get(R);if(R.isVideoTexture&&K(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let le=R.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(V,R,T);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function q(R,T){let V=i.get(R);if(R.version>0&&V.__version!==R.version){ne(V,R,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function ce(R,T){let V=i.get(R);if(R.version>0&&V.__version!==R.version){ne(V,R,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function te(R,T){let V=i.get(R);if(R.version>0&&V.__version!==R.version){he(V,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let we={[ic]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},Se={[xi]:n.NEAREST,[pp]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[es]:n.LINEAR,[Gc]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},Oe={[xp]:n.NEVER,[Sp]:n.ALWAYS,[yp]:n.LESS,[eu]:n.LEQUAL,[bp]:n.EQUAL,[Mp]:n.GEQUAL,[_p]:n.GREATER,[wp]:n.NOTEQUAL};function $e(R,T){if(T.type===Ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===es||T.magFilter===Gc||T.magFilter===Ja||T.magFilter===hr||T.minFilter===es||T.minFilter===Gc||T.minFilter===Ja||T.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,we[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,we[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,we[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Se[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Se[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xi||T.minFilter!==Ja&&T.minFilter!==hr||T.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function rt(R,T){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",k));let le=T.source,ae=p.get(le);ae===void 0&&(ae={},p.set(le,ae));let ge=W(T);if(ge!==R.__cacheKey){ae[ge]===void 0&&(ae[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ae[ge].usedTimes++;let et=ae[R.__cacheKey];et!==void 0&&(ae[R.__cacheKey].usedTimes--,et.usedTimes===0&&E(T)),R.__cacheKey=ge,R.__webglTexture=ae[ge].texture}return V}function ne(R,T,V){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);let ae=rt(R,T),ge=T.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+V);let et=i.get(ge);if(ge.version!==et.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);let Ge=Bt.getPrimaries(Bt.workingColorSpace),ze=T.colorSpace===Vs?null:Bt.getPrimaries(T.colorSpace),Mt=T.colorSpace===Vs||Ge===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let He=b(T.image,!1,s.maxTextureSize);He=Le(T,He);let nt=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),pe=M(T.internalFormat,nt,ft,T.colorSpace,T.isVideoTexture);$e(le,T);let Me,Ne=T.mipmaps,je=T.isVideoTexture!==!0,Qe=et.__version===void 0||ae===!0,j=ge.dataReady,Ie=L(T,He);if(T.isDepthTexture)pe=_(T.format===Rr,T.type),Qe&&(je?t.texStorage2D(n.TEXTURE_2D,1,pe,He.width,He.height):t.texImage2D(n.TEXTURE_2D,0,pe,He.width,He.height,0,nt,ft,null));else if(T.isDataTexture)if(Ne.length>0){je&&Qe&&t.texStorage2D(n.TEXTURE_2D,Ie,pe,Ne[0].width,Ne[0].height);for(let ie=0,Ae=Ne.length;ie<Ae;ie++)Me=Ne[ie],je?j&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Me.width,Me.height,nt,ft,Me.data):t.texImage2D(n.TEXTURE_2D,ie,pe,Me.width,Me.height,0,nt,ft,Me.data);T.generateMipmaps=!1}else je?(Qe&&t.texStorage2D(n.TEXTURE_2D,Ie,pe,He.width,He.height),j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He.width,He.height,nt,ft,He.data)):t.texImage2D(n.TEXTURE_2D,0,pe,He.width,He.height,0,nt,ft,He.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){je&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,pe,Ne[0].width,Ne[0].height,He.depth);for(let ie=0,Ae=Ne.length;ie<Ae;ie++)if(Me=Ne[ie],T.format!==$i)if(nt!==null)if(je){if(j)if(T.layerUpdates.size>0){let De=cu(Me.width,Me.height,T.format,T.type);for(let Ke of T.layerUpdates){let gt=Me.data.subarray(Ke*De/Me.data.BYTES_PER_ELEMENT,(Ke+1)*De/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ke,Me.width,Me.height,1,nt,gt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Me.width,Me.height,He.depth,nt,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,pe,Me.width,Me.height,He.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Me.width,Me.height,He.depth,nt,ft,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,pe,Me.width,Me.height,He.depth,0,nt,ft,Me.data)}else{je&&Qe&&t.texStorage2D(n.TEXTURE_2D,Ie,pe,Ne[0].width,Ne[0].height);for(let ie=0,Ae=Ne.length;ie<Ae;ie++)Me=Ne[ie],T.format!==$i?nt!==null?je?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Me.width,Me.height,nt,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,pe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?j&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Me.width,Me.height,nt,ft,Me.data):t.texImage2D(n.TEXTURE_2D,ie,pe,Me.width,Me.height,0,nt,ft,Me.data)}else if(T.isDataArrayTexture)if(je){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,pe,He.width,He.height,He.depth),j)if(T.layerUpdates.size>0){let ie=cu(He.width,He.height,T.format,T.type);for(let Ae of T.layerUpdates){let De=He.data.subarray(Ae*ie/He.data.BYTES_PER_ELEMENT,(Ae+1)*ie/He.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,He.width,He.height,1,nt,ft,De)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,He.width,He.height,He.depth,nt,ft,He.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,He.width,He.height,He.depth,0,nt,ft,He.data);else if(T.isData3DTexture)je?(Qe&&t.texStorage3D(n.TEXTURE_3D,Ie,pe,He.width,He.height,He.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,He.width,He.height,He.depth,nt,ft,He.data)):t.texImage3D(n.TEXTURE_3D,0,pe,He.width,He.height,He.depth,0,nt,ft,He.data);else if(T.isFramebufferTexture){if(Qe)if(je)t.texStorage2D(n.TEXTURE_2D,Ie,pe,He.width,He.height);else{let ie=He.width,Ae=He.height;for(let De=0;De<Ie;De++)t.texImage2D(n.TEXTURE_2D,De,pe,ie,Ae,0,nt,ft,null),ie>>=1,Ae>>=1}}else if(Ne.length>0){if(je&&Qe){let ie=Te(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Ie,pe,ie.width,ie.height)}for(let ie=0,Ae=Ne.length;ie<Ae;ie++)Me=Ne[ie],je?j&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,nt,ft,Me):t.texImage2D(n.TEXTURE_2D,ie,pe,nt,ft,Me);T.generateMipmaps=!1}else if(je){if(Qe){let ie=Te(He);t.texStorage2D(n.TEXTURE_2D,Ie,pe,ie.width,ie.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,nt,ft,He)}else t.texImage2D(n.TEXTURE_2D,0,pe,nt,ft,He);g(T)&&f(le),et.__version=ge.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,V){if(T.image.length!==6)return;let le=rt(R,T),ae=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let ge=i.get(ae);if(ae.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+V);let et=Bt.getPrimaries(Bt.workingColorSpace),Ge=T.colorSpace===Vs?null:Bt.getPrimaries(T.colorSpace),ze=T.colorSpace===Vs||et===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,He=T.image[0]&&T.image[0].isDataTexture,nt=[];for(let Ae=0;Ae<6;Ae++)!Mt&&!He?nt[Ae]=b(T.image[Ae],!0,s.maxCubemapSize):nt[Ae]=He?T.image[Ae].image:T.image[Ae],nt[Ae]=Le(T,nt[Ae]);let ft=nt[0],pe=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),Ne=M(T.internalFormat,pe,Me,T.colorSpace),je=T.isVideoTexture!==!0,Qe=ge.__version===void 0||le===!0,j=ae.dataReady,Ie=L(T,ft);$e(n.TEXTURE_CUBE_MAP,T);let ie;if(Mt){je&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ne,ft.width,ft.height);for(let Ae=0;Ae<6;Ae++){ie=nt[Ae].mipmaps;for(let De=0;De<ie.length;De++){let Ke=ie[De];T.format!==$i?pe!==null?je?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,0,0,Ke.width,Ke.height,pe,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,Ne,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,0,0,Ke.width,Ke.height,pe,Me,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De,Ne,Ke.width,Ke.height,0,pe,Me,Ke.data)}}}else{if(ie=T.mipmaps,je&&Qe){ie.length>0&&Ie++;let Ae=Te(nt[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ne,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(He){je?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,nt[Ae].width,nt[Ae].height,pe,Me,nt[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ne,nt[Ae].width,nt[Ae].height,0,pe,Me,nt[Ae].data);for(let De=0;De<ie.length;De++){let gt=ie[De].image[Ae].image;je?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,0,0,gt.width,gt.height,pe,Me,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,Ne,gt.width,gt.height,0,pe,Me,gt.data)}}else{je?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,pe,Me,nt[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ne,pe,Me,nt[Ae]);for(let De=0;De<ie.length;De++){let Ke=ie[De];je?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,0,0,pe,Me,Ke.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,De+1,Ne,pe,Me,Ke.image[Ae])}}}g(T)&&f(n.TEXTURE_CUBE_MAP),ge.__version=ae.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ue(R,T,V,le,ae,ge){let et=r.convert(V.format,V.colorSpace),Ge=r.convert(V.type),ze=M(V.internalFormat,et,Ge,V.colorSpace),Mt=i.get(T),He=i.get(V);if(He.__renderTarget=T,!Mt.__hasExternalTextures){let nt=Math.max(1,T.width>>ge),ft=Math.max(1,T.height>>ge);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ge,ze,nt,ft,T.depth,0,et,Ge,null):t.texImage2D(ae,ge,ze,nt,ft,0,et,Ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ae,He.__webglTexture,0,Ve(T)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ae,He.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(R,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let le=T.depthTexture,ae=le&&le.isDepthTexture?le.type:null,ge=_(T.stencilBuffer,ae),et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=Ve(T);O(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,ge,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,ge,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ge,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,R)}else{let le=T.textures;for(let ae=0;ae<le.length;ae++){let ge=le[ae],et=r.convert(ge.format,ge.colorSpace),Ge=r.convert(ge.type),ze=M(ge.internalFormat,et,Ge,ge.colorSpace),Mt=Ve(T);V&&O(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,ze,T.width,T.height):O(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,ze,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ze,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(T.depthTexture);le.__renderTarget=T,(!le.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Q(T.depthTexture,0);let ae=le.__webglTexture,ge=Ve(T);if(T.depthTexture.format===Ar)O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(T.depthTexture.format===Rr)O(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function xe(R){let T=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",ae)};le.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=le}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Pe(T.__webglFramebuffer,R)}else if(V){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),fe(T.__webglDepthbuffer[le],R,!1);else{let ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),fe(T.__webglDepthbuffer,R,!1);else{let le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(R,T,V){let le=i.get(R);T!==void 0&&ue(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&xe(R)}function _e(R){let T=R.texture,V=i.get(R),le=i.get(T);R.addEventListener("dispose",A);let ae=R.textures,ge=R.isWebGLCubeRenderTarget===!0,et=ae.length>1;if(et||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,o.memory.textures++),ge){V.__webglFramebuffer=[];for(let Ge=0;Ge<6;Ge++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[Ge]=[];for(let ze=0;ze<T.mipmaps.length;ze++)V.__webglFramebuffer[Ge][ze]=n.createFramebuffer()}else V.__webglFramebuffer[Ge]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ge=0;Ge<T.mipmaps.length;Ge++)V.__webglFramebuffer[Ge]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(et)for(let Ge=0,ze=ae.length;Ge<ze;Ge++){let Mt=i.get(ae[Ge]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&O(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ge=0;Ge<ae.length;Ge++){let ze=ae[Ge];V.__webglColorRenderbuffer[Ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ge]);let Mt=r.convert(ze.format,ze.colorSpace),He=r.convert(ze.type),nt=M(ze.internalFormat,Mt,He,ze.colorSpace,R.isXRRenderTarget===!0),ft=Ve(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,nt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),$e(n.TEXTURE_CUBE_MAP,T);for(let Ge=0;Ge<6;Ge++)if(T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)ue(V.__webglFramebuffer[Ge][ze],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ze);else ue(V.__webglFramebuffer[Ge],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0);g(T)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(et){for(let Ge=0,ze=ae.length;Ge<ze;Ge++){let Mt=ae[Ge],He=i.get(Mt);t.bindTexture(n.TEXTURE_2D,He.__webglTexture),$e(n.TEXTURE_2D,Mt),ue(V.__webglFramebuffer,R,Mt,n.COLOR_ATTACHMENT0+Ge,n.TEXTURE_2D,0),g(Mt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ge,le.__webglTexture),$e(Ge,T),T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)ue(V.__webglFramebuffer[ze],R,T,n.COLOR_ATTACHMENT0,Ge,ze);else ue(V.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,Ge,0);g(T)&&f(Ge),t.unbindTexture()}R.depthBuffer&&xe(R)}function ye(R){let T=R.textures;for(let V=0,le=T.length;V<le;V++){let ae=T[V];if(g(ae)){let ge=v(R),et=i.get(ae).__webglTexture;t.bindTexture(ge,et),f(ge),t.unbindTexture()}}}let ot=[],$=[];function We(R){if(R.samples>0){if(O(R)===!1){let T=R.textures,V=R.width,le=R.height,ae=n.COLOR_BUFFER_BIT,ge=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=i.get(R),Ge=T.length>1;if(Ge)for(let ze=0;ze<T.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let ze=0;ze<T.length;ze++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),Ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,et.__webglColorRenderbuffer[ze]);let Mt=i.get(T[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,V,le,0,0,V,le,ae,n.NEAREST),l===!0&&(ot.length=0,$.length=0,ot.push(n.COLOR_ATTACHMENT0+ze),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(ge),$.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ge)for(let ze=0;ze<T.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,et.__webglColorRenderbuffer[ze]);let Mt=i.get(T[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,Mt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ve(R){return Math.min(s.maxSamples,R.samples)}function O(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function K(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Le(R,T){let V=R.colorSpace,le=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==zi&&V!==Vs&&(Bt.getTransfer(V)===en?(le!==$i||ae!==ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=ce,this.setTextureCube=te,this.rebindTextures=de,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=O}function i_(n,e){function t(i,s=Vs){let r,o=Bt.getTransfer(s);if(i===ys)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return n.BYTE;if(i===qh)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===ur)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===Ho)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===$i)return n.RGBA;if(i===jh)return n.LUMINANCE;if(i===Jh)return n.LUMINANCE_ALPHA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===Xc)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===Kh)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===Ka||i===Qa||i===el||i===tl)if(o===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Kc||i===Qc||i===ed)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ed)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===td||i===nd||i===id)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===td||i===nd)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===id)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sd||i===rd||i===od||i===ad||i===ld||i===cd||i===dd||i===hd||i===ud||i===fd||i===pd||i===md||i===gd||i===vd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===od)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ad)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ld)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ud)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===md)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vd)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nl||i===xd||i===yd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nl)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qh||i===bd||i===_d||i===wd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_d)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var s_={type:"move"},al=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),f=this._getHandJoint(u,b);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,c=.005;u.inputState.pinching&&p>m+c?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=m-c&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new yi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fi({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Bs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,h=null,d=null,p=null,m=null,c=null,b=new wu,g=t.getContextAttributes(),f=null,v=null,M=[],_=[],L=new mt,k=null,A=new Bn;A.viewport=new Xt;let C=new Bn;C.viewport=new Xt;let E=[A,C],w=new Pc,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let he=M[ne];return he===void 0&&(he=new al,M[ne]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ne){let he=M[ne];return he===void 0&&(he=new al,M[ne]=he),he.getGripSpace()},this.getHand=function(ne){let he=M[ne];return he===void 0&&(he=new al,M[ne]=he),he.getHandSpace()};function H(ne){let he=_.indexOf(ne.inputSource);if(he===-1)return;let ue=M[he];ue!==void 0&&(ue.update(ne.inputSource,ne.frame,u||o),ue.dispatchEvent({type:ne.type,data:ne.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let ne=0;ne<M.length;ne++){let he=_[ne];he!==null&&(_[ne]=null,M[ne].disconnect(he))}F=null,G=null,b.reset(),e.setRenderTarget(f),m=null,p=null,d=null,s=null,v=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ne){u=ne},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let he={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Hi(m.framebufferWidth,m.framebufferHeight,{format:$i,type:ys,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let he=null,ue=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=g.stencil?Rr:Ar,ue=g.stencil?zr:ur);let Pe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=new XRWebGLBinding(s,t),p=d.createProjectionLayer(Pe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new Hi(p.textureWidth,p.textureHeight,{format:$i,type:ys,depthTexture:new Oa(p.textureWidth,p.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(ne){for(let he=0;he<ne.removed.length;he++){let ue=ne.removed[he],fe=_.indexOf(ue);fe>=0&&(_[fe]=null,M[fe].disconnect(ue))}for(let he=0;he<ne.added.length;he++){let ue=ne.added[he],fe=_.indexOf(ue);if(fe===-1){for(let xe=0;xe<M.length;xe++)if(xe>=_.length){_.push(ue),fe=xe;break}else if(_[xe]===null){_[xe]=ue,fe=xe;break}if(fe===-1)break}let Pe=M[fe];Pe&&Pe.connect(ue)}}let q=new J,ce=new J;function te(ne,he,ue){q.setFromMatrixPosition(he.matrixWorld),ce.setFromMatrixPosition(ue.matrixWorld);let fe=q.distanceTo(ce),Pe=he.projectionMatrix.elements,xe=ue.projectionMatrix.elements,de=Pe[14]/(Pe[10]-1),_e=Pe[14]/(Pe[10]+1),ye=(Pe[9]+1)/Pe[5],ot=(Pe[9]-1)/Pe[5],$=(Pe[8]-1)/Pe[0],We=(xe[8]+1)/xe[0],Ve=de*$,O=de*We,K=fe/(-$+We),Le=K*-$;if(he.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Le),ne.translateZ(K),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Pe[10]===-1)ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let Te=de+K,R=_e+K,T=Ve-Le,V=O+(fe-Le),le=ye*_e/R*Te,ae=ot*_e/R*Te;ne.projectionMatrix.makePerspective(T,V,le,ae,Te,R),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function we(ne,he){he===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(he.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let he=ne.near,ue=ne.far;b.texture!==null&&(b.depthNear>0&&(he=b.depthNear),b.depthFar>0&&(ue=b.depthFar)),w.near=C.near=A.near=he,w.far=C.far=A.far=ue,(F!==w.near||G!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,G=w.far),A.layers.mask=ne.layers.mask|2,C.layers.mask=ne.layers.mask|4,w.layers.mask=A.layers.mask|C.layers.mask;let fe=ne.parent,Pe=w.cameras;we(w,fe);for(let xe=0;xe<Pe.length;xe++)we(Pe[xe],fe);Pe.length===2?te(w,A,C):w.projectionMatrix.copy(A.projectionMatrix),Se(ne,w,fe)};function Se(ne,he,ue){ue===null?ne.matrix.copy(he.matrixWorld):(ne.matrix.copy(ue.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(he.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ao*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(ne){l=ne,p!==null&&(p.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(w)};let Oe=null;function $e(ne,he){if(h=he.getViewerPose(u||o),c=he,h!==null){let ue=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let fe=!1;ue.length!==w.cameras.length&&(w.cameras.length=0,fe=!0);for(let xe=0;xe<ue.length;xe++){let de=ue[xe],_e=null;if(m!==null)_e=m.getViewport(de);else{let ot=d.getViewSubImage(p,de);_e=ot.viewport,xe===0&&(e.setRenderTargetTextures(v,ot.colorTexture,p.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(v))}let ye=E[xe];ye===void 0&&(ye=new Bn,ye.layers.enable(xe),ye.viewport=new Xt,E[xe]=ye),ye.matrix.fromArray(de.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(de.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(_e.x,_e.y,_e.width,_e.height),xe===0&&(w.matrix.copy(ye.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),fe===!0&&w.cameras.push(ye)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){let xe=d.getDepthInformation(ue[0]);xe&&xe.isValid&&xe.texture&&b.init(e,xe,s.renderState)}}for(let ue=0;ue<M.length;ue++){let fe=_[ue],Pe=M[ue];fe!==null&&Pe!==void 0&&Pe.update(fe,he,u||o)}Oe&&Oe(ne,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),c=null}let rt=new em;rt.setAnimationLoop($e),this.setAnimationLoop=function(ne){Oe=ne},this.dispose=function(){}}},Wr=new ts,a_=new Et;function l_(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,ru(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,v,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),c(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),b(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,M):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Mn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Mn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=e.get(f),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,Wr.copy(_),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),g.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(Wr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=M*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function c(g,f){f.matcap&&(g.matcap.value=f.matcap)}function b(g,f){let v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function u(v,M){let _=s[v.id];_===void 0&&(c(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let L=M.program;i.updateUBOMapping(v,L);let k=e.render.frame;r[v.id]!==k&&(p(v),r[v.id]=k)}function h(v){let M=d();v.__bindingPointIndex=M;let _=n.createBuffer(),L=v.__size,k=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,L,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let M=s[v.id],_=v.uniforms,L=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let k=0,A=_.length;k<A;k++){let C=Array.isArray(_[k])?_[k]:[_[k]];for(let E=0,w=C.length;E<w;E++){let F=C[E];if(m(F,k,E,L)===!0){let G=F.__offset,H=Array.isArray(F.value)?F.value:[F.value],W=0;for(let Q=0;Q<H.length;Q++){let q=H[Q],ce=b(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,G+W,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,W),W+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,M,_,L){let k=v.value,A=M+"_"+_;if(L[A]===void 0)return typeof k=="number"||typeof k=="boolean"?L[A]=k:L[A]=k.clone(),!0;{let C=L[A];if(typeof k=="number"||typeof k=="boolean"){if(C!==k)return L[A]=k,!0}else if(C.equals(k)===!1)return C.copy(k),!0}return!1}function c(v){let M=v.uniforms,_=0,L=16;for(let A=0,C=M.length;A<C;A++){let E=Array.isArray(M[A])?M[A]:[M[A]];for(let w=0,F=E.length;w<F;w++){let G=E[w],H=Array.isArray(G.value)?G.value:[G.value];for(let W=0,Q=H.length;W<Q;W++){let q=H[W],ce=b(q),te=_%L,we=te%ce.boundary,Se=te+we;_+=we,Se!==0&&L-Se<ce.storage&&(_+=L-Se),G.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=ce.storage}}}let k=_%L;return k>0&&(_+=L-k),v.__size=_,v.__cache={},this}function b(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){let M=v.target;M.removeEventListener("dispose",g);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:u,dispose:f}}var qo=class{constructor(e={}){let{canvas:t=Ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let c=new Uint32Array(4),b=new Int32Array(4),g=null,f=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qn,this.toneMapping=Ci,this.toneMappingExposure=1;let _=this,L=!1,k=0,A=0,C=null,E=-1,w=null,F=new Xt,G=new Xt,H=null,W=new St(0),Q=0,q=t.width,ce=t.height,te=1,we=null,Se=null,Oe=new Xt(0,0,q,ce),$e=new Xt(0,0,q,ce),rt=!1,ne=new Io,he=!1,ue=!1,fe=new Et,Pe=new Et,xe=new J,de=new Xt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ot(){return C===null?te:1}let $=i;function We(N,re){return t.getContext(N,re)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lc}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),$===null){let re="webgl2";if($=We(re,N),$===null)throw We(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Ve,O,K,Le,Te,R,T,V,le,ae,ge,et,Ge,ze,Mt,He,nt,ft,pe,Me,Ne,je,Qe,j;function Ie(){Ve=new Ty($),Ve.init(),je=new i_($,Ve),O=new by($,Ve,e,je),K=new t_($,Ve),O.reverseDepthBuffer&&p&&K.buffers.depth.setReversed(!0),Le=new Ry($),Te=new Vb,R=new n_($,Ve,K,Te,O,je,Le),T=new wy(_),V=new Ey(_),le=new Nv($),Qe=new xy($,le),ae=new Ay($,le,Le,Qe),ge=new Iy($,ae,le,Le),pe=new ky($,O,R),He=new _y(Te),et=new Hb(_,T,V,Ve,O,Qe,He),Ge=new l_(_,Te),ze=new Wb,Mt=new jb(Ve),ft=new vy(_,T,V,K,ge,m,l),nt=new Qb(_,ge,O),j=new c_($,Le,O,K),Me=new yy($,Ve,Le),Ne=new Cy($,Ve,Le),Le.programs=et.programs,_.capabilities=O,_.extensions=Ve,_.properties=Te,_.renderLists=ze,_.shadowMap=nt,_.state=K,_.info=Le}Ie();let ie=new Mu(_,$);this.xr=ie,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let N=Ve.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ve.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(N){N!==void 0&&(te=N,this.setSize(q,ce,!1))},this.getSize=function(N){return N.set(q,ce)},this.setSize=function(N,re,ve=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=N,ce=re,t.width=Math.floor(N*te),t.height=Math.floor(re*te),ve===!0&&(t.style.width=N+"px",t.style.height=re+"px"),this.setViewport(0,0,N,re)},this.getDrawingBufferSize=function(N){return N.set(q*te,ce*te).floor()},this.setDrawingBufferSize=function(N,re,ve){q=N,ce=re,te=ve,t.width=Math.floor(N*ve),t.height=Math.floor(re*ve),this.setViewport(0,0,N,re)},this.getCurrentViewport=function(N){return N.copy(F)},this.getViewport=function(N){return N.copy(Oe)},this.setViewport=function(N,re,ve,S){N.isVector4?Oe.set(N.x,N.y,N.z,N.w):Oe.set(N,re,ve,S),K.viewport(F.copy(Oe).multiplyScalar(te).round())},this.getScissor=function(N){return N.copy($e)},this.setScissor=function(N,re,ve,S){N.isVector4?$e.set(N.x,N.y,N.z,N.w):$e.set(N,re,ve,S),K.scissor(G.copy($e).multiplyScalar(te).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(N){K.setScissorTest(rt=N)},this.setOpaqueSort=function(N){we=N},this.setTransparentSort=function(N){Se=N},this.getClearColor=function(N){return N.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(N=!0,re=!0,ve=!0){let S=0;if(N){let U=!1;if(C!==null){let ee=C.texture.format;U=ee===jc||ee===Zc||ee===Yc}if(U){let ee=C.texture.type,be=ee===ys||ee===ur||ee===zo||ee===zr||ee===$c||ee===qc,Fe=ft.getClearColor(),Ue=ft.getClearAlpha(),Je=Fe.r,ct=Fe.g,dt=Fe.b;be?(c[0]=Je,c[1]=ct,c[2]=dt,c[3]=Ue,$.clearBufferuiv($.COLOR,0,c)):(b[0]=Je,b[1]=ct,b[2]=dt,b[3]=Ue,$.clearBufferiv($.COLOR,0,b))}else S|=$.COLOR_BUFFER_BIT}re&&(S|=$.DEPTH_BUFFER_BIT),ve&&(S|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(S)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),ft.dispose(),ze.dispose(),Mt.dispose(),Te.dispose(),T.dispose(),V.dispose(),ge.dispose(),Qe.dispose(),j.dispose(),et.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Es),ie.removeEventListener("sessionend",Ii),Kn.stop()};function Ae(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let N=Le.autoReset,re=nt.enabled,ve=nt.autoUpdate,S=nt.needsUpdate,U=nt.type;Ie(),Le.autoReset=N,nt.enabled=re,nt.autoUpdate=ve,nt.needsUpdate=S,nt.type=U}function Ke(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function gt(N){let re=N.target;re.removeEventListener("dispose",gt),zt(re)}function zt(N){Gt(N),Te.remove(N)}function Gt(N){let re=Te.get(N).programs;re!==void 0&&(re.forEach(function(ve){et.releaseProgram(ve)}),N.isShaderMaterial&&et.releaseShaderCache(N))}this.renderBufferDirect=function(N,re,ve,S,U,ee){re===null&&(re=_e);let be=U.isMesh&&U.matrixWorld.determinant()<0,Fe=oi(N,re,ve,S,U);K.setMaterial(S,be);let Ue=ve.index,Je=1;if(S.wireframe===!0){if(Ue=ae.getWireframeAttribute(ve),Ue===void 0)return;Je=2}let ct=ve.drawRange,dt=ve.attributes.position,kt=ct.start*Je,xt=(ct.start+ct.count)*Je;ee!==null&&(kt=Math.max(kt,ee.start*Je),xt=Math.min(xt,(ee.start+ee.count)*Je)),Ue!==null?(kt=Math.max(kt,0),xt=Math.min(xt,Ue.count)):dt!=null&&(kt=Math.max(kt,0),xt=Math.min(xt,dt.count));let $t=xt-kt;if($t<0||$t===1/0)return;Qe.setup(U,S,Fe,ve,Ue);let Yt,It=Me;if(Ue!==null&&(Yt=le.get(Ue),It=Ne,It.setIndex(Yt)),U.isMesh)S.wireframe===!0?(K.setLineWidth(S.wireframeLinewidth*ot()),It.setMode($.LINES)):It.setMode($.TRIANGLES);else if(U.isLine){let vt=S.linewidth;vt===void 0&&(vt=1),K.setLineWidth(vt*ot()),U.isLineSegments?It.setMode($.LINES):U.isLineLoop?It.setMode($.LINE_LOOP):It.setMode($.LINE_STRIP)}else U.isPoints?It.setMode($.POINTS):U.isSprite&&It.setMode($.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)It.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))It.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let vt=U._multiDrawStarts,fn=U._multiDrawCounts,Dt=U._multiDrawCount,Dn=Ue?le.get(Ue).bytesPerElement:1,Gn=Te.get(S).currentProgram.getUniforms();for(let Cn=0;Cn<Dt;Cn++)Gn.setValue($,"_gl_DrawID",Cn),It.render(vt[Cn]/Dn,fn[Cn])}else if(U.isInstancedMesh)It.renderInstances(kt,$t,U.count);else if(ve.isInstancedBufferGeometry){let vt=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,fn=Math.min(ve.instanceCount,vt);It.renderInstances(kt,$t,fn)}else It.render(kt,$t)};function Tt(N,re,ve){N.transparent===!0&&N.side===Hn&&N.forceSinglePass===!1?(N.side=Mn,N.needsUpdate=!0,An(N,re,ve),N.side=Ti,N.needsUpdate=!0,An(N,re,ve),N.side=Hn):An(N,re,ve)}this.compile=function(N,re,ve=null){ve===null&&(ve=N),f=Mt.get(ve),f.init(re),M.push(f),ve.traverseVisible(function(U){U.isLight&&U.layers.test(re.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),N!==ve&&N.traverseVisible(function(U){U.isLight&&U.layers.test(re.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let S=new Set;return N.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ee=U.material;if(ee)if(Array.isArray(ee))for(let be=0;be<ee.length;be++){let Fe=ee[be];Tt(Fe,ve,U),S.add(Fe)}else Tt(ee,ve,U),S.add(ee)}),M.pop(),f=null,S},this.compileAsync=function(N,re,ve=null){let S=this.compile(N,re,ve);return new Promise(U=>{function ee(){if(S.forEach(function(be){Te.get(be).currentProgram.isReady()&&S.delete(be)}),S.size===0){U(N);return}setTimeout(ee,10)}Ve.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let an=null;function Wt(N){an&&an(N)}function Es(){Kn.stop()}function Ii(){Kn.start()}let Kn=new em;Kn.setAnimationLoop(Wt),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(N){an=N,ie.setAnimationLoop(N),N===null?Kn.stop():Kn.start()},ie.addEventListener("sessionstart",Es),ie.addEventListener("sessionend",Ii),this.render=function(N,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(re),re=ie.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,re,C),f=Mt.get(N,M.length),f.init(re),M.push(f),Pe.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ne.setFromProjectionMatrix(Pe),ue=this.localClippingEnabled,he=He.init(this.clippingPlanes,ue),g=ze.get(N,v.length),g.init(),v.push(g),ie.enabled===!0&&ie.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&tn(ee,re,-1/0,_.sortObjects)}tn(N,re,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(we,Se),ye=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ye&&ft.addToRenderList(g,N),this.info.render.frame++,he===!0&&He.beginShadows();let ve=f.state.shadowsArray;nt.render(ve,N,re),he===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset();let S=g.opaque,U=g.transmissive;if(f.setupLights(),re.isArrayCamera){let ee=re.cameras;if(U.length>0)for(let be=0,Fe=ee.length;be<Fe;be++){let Ue=ee[be];Tn(S,U,N,Ue)}ye&&ft.render(N);for(let be=0,Fe=ee.length;be<Fe;be++){let Ue=ee[be];gn(g,N,Ue,Ue.viewport)}}else U.length>0&&Tn(S,U,N,re),ye&&ft.render(N),gn(g,N,re);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),N.isScene===!0&&N.onAfterRender(_,N,re),Qe.resetDefaultState(),E=-1,w=null,M.pop(),M.length>0?(f=M[M.length-1],he===!0&&He.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function tn(N,re,ve,S){if(N.visible===!1)return;if(N.layers.test(re.layers)){if(N.isGroup)ve=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(re);else if(N.isLight)f.pushLight(N),N.castShadow&&f.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ne.intersectsSprite(N)){S&&de.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Pe);let be=ge.update(N),Fe=N.material;Fe.visible&&g.push(N,be,Fe,ve,de.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ne.intersectsObject(N))){let be=ge.update(N),Fe=N.material;if(S&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),de.copy(N.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),de.copy(be.boundingSphere.center)),de.applyMatrix4(N.matrixWorld).applyMatrix4(Pe)),Array.isArray(Fe)){let Ue=be.groups;for(let Je=0,ct=Ue.length;Je<ct;Je++){let dt=Ue[Je],kt=Fe[dt.materialIndex];kt&&kt.visible&&g.push(N,be,kt,ve,de.z,dt)}}else Fe.visible&&g.push(N,be,Fe,ve,de.z,null)}}let ee=N.children;for(let be=0,Fe=ee.length;be<Fe;be++)tn(ee[be],re,ve,S)}function gn(N,re,ve,S){let U=N.opaque,ee=N.transmissive,be=N.transparent;f.setupLightsView(ve),he===!0&&He.setGlobalState(_.clippingPlanes,ve),S&&K.viewport(F.copy(S)),U.length>0&&gi(U,re,ve),ee.length>0&&gi(ee,re,ve),be.length>0&&gi(be,re,ve),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Tn(N,re,ve,S){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[S.id]===void 0&&(f.state.transmissionRenderTarget[S.id]=new Hi(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Ho:ys,minFilter:hr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));let ee=f.state.transmissionRenderTarget[S.id],be=S.viewport||F;ee.setSize(be.z,be.w);let Fe=_.getRenderTarget();_.setRenderTarget(ee),_.getClearColor(W),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),ye&&ft.render(ve);let Ue=_.toneMapping;_.toneMapping=Ci;let Je=S.viewport;if(S.viewport!==void 0&&(S.viewport=void 0),f.setupLightsView(S),he===!0&&He.setGlobalState(_.clippingPlanes,S),gi(N,ve,S),R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let dt=0,kt=re.length;dt<kt;dt++){let xt=re[dt],$t=xt.object,Yt=xt.geometry,It=xt.material,vt=xt.group;if(It.side===Hn&&$t.layers.test(S.layers)){let fn=It.side;It.side=Mn,It.needsUpdate=!0,Qn($t,ve,S,Yt,It,vt),It.side=fn,It.needsUpdate=!0,ct=!0}}ct===!0&&(R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee))}_.setRenderTarget(Fe),_.setClearColor(W,Q),Je!==void 0&&(S.viewport=Je),_.toneMapping=Ue}function gi(N,re,ve){let S=re.isScene===!0?re.overrideMaterial:null;for(let U=0,ee=N.length;U<ee;U++){let be=N[U],Fe=be.object,Ue=be.geometry,Je=S===null?be.material:S,ct=be.group;Fe.layers.test(ve.layers)&&Qn(Fe,re,ve,Ue,Je,ct)}}function Qn(N,re,ve,S,U,ee){N.onBeforeRender(_,re,ve,S,U,ee),N.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),U.onBeforeRender(_,re,ve,S,N,ee),U.transparent===!0&&U.side===Hn&&U.forceSinglePass===!1?(U.side=Mn,U.needsUpdate=!0,_.renderBufferDirect(ve,re,S,U,N,ee),U.side=Ti,U.needsUpdate=!0,_.renderBufferDirect(ve,re,S,U,N,ee),U.side=Hn):_.renderBufferDirect(ve,re,S,U,N,ee),N.onAfterRender(_,re,ve,S,U,ee)}function An(N,re,ve){re.isScene!==!0&&(re=_e);let S=Te.get(N),U=f.state.lights,ee=f.state.shadowsArray,be=U.state.version,Fe=et.getParameters(N,U.state,ee,re,ve),Ue=et.getProgramCacheKey(Fe),Je=S.programs;S.environment=N.isMeshStandardMaterial?re.environment:null,S.fog=re.fog,S.envMap=(N.isMeshStandardMaterial?V:T).get(N.envMap||S.environment),S.envMapRotation=S.environment!==null&&N.envMap===null?re.environmentRotation:N.envMapRotation,Je===void 0&&(N.addEventListener("dispose",gt),Je=new Map,S.programs=Je);let ct=Je.get(Ue);if(ct!==void 0){if(S.currentProgram===ct&&S.lightsStateVersion===be)return ri(N,Fe),ct}else Fe.uniforms=et.getUniforms(N),N.onBeforeCompile(Fe,_),ct=et.acquireProgram(Fe,Ue),Je.set(Ue,ct),S.uniforms=Fe.uniforms;let dt=S.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(dt.clippingPlanes=He.uniform),ri(N,Fe),S.needsLights=Xi(N),S.lightsStateVersion=be,S.needsLights&&(dt.ambientLightColor.value=U.state.ambient,dt.lightProbe.value=U.state.probe,dt.directionalLights.value=U.state.directional,dt.directionalLightShadows.value=U.state.directionalShadow,dt.spotLights.value=U.state.spot,dt.spotLightShadows.value=U.state.spotShadow,dt.rectAreaLights.value=U.state.rectArea,dt.ltc_1.value=U.state.rectAreaLTC1,dt.ltc_2.value=U.state.rectAreaLTC2,dt.pointLights.value=U.state.point,dt.pointLightShadows.value=U.state.pointShadow,dt.hemisphereLights.value=U.state.hemi,dt.directionalShadowMap.value=U.state.directionalShadowMap,dt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,dt.spotShadowMap.value=U.state.spotShadowMap,dt.spotLightMatrix.value=U.state.spotLightMatrix,dt.spotLightMap.value=U.state.spotLightMap,dt.pointShadowMap.value=U.state.pointShadowMap,dt.pointShadowMatrix.value=U.state.pointShadowMatrix),S.currentProgram=ct,S.uniformsList=null,ct}function as(N){if(N.uniformsList===null){let re=N.currentProgram.getUniforms();N.uniformsList=$o.seqWithValue(re.seq,N.uniforms)}return N.uniformsList}function ri(N,re){let ve=Te.get(N);ve.outputColorSpace=re.outputColorSpace,ve.batching=re.batching,ve.batchingColor=re.batchingColor,ve.instancing=re.instancing,ve.instancingColor=re.instancingColor,ve.instancingMorph=re.instancingMorph,ve.skinning=re.skinning,ve.morphTargets=re.morphTargets,ve.morphNormals=re.morphNormals,ve.morphColors=re.morphColors,ve.morphTargetsCount=re.morphTargetsCount,ve.numClippingPlanes=re.numClippingPlanes,ve.numIntersection=re.numClipIntersection,ve.vertexAlphas=re.vertexAlphas,ve.vertexTangents=re.vertexTangents,ve.toneMapping=re.toneMapping}function oi(N,re,ve,S,U){re.isScene!==!0&&(re=_e),R.resetTextureUnits();let ee=re.fog,be=S.isMeshStandardMaterial?re.environment:null,Fe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zi,Ue=(S.isMeshStandardMaterial?V:T).get(S.envMap||be),Je=S.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,ct=!!ve.attributes.tangent&&(!!S.normalMap||S.anisotropy>0),dt=!!ve.morphAttributes.position,kt=!!ve.morphAttributes.normal,xt=!!ve.morphAttributes.color,$t=Ci;S.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&($t=_.toneMapping);let Yt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,It=Yt!==void 0?Yt.length:0,vt=Te.get(S),fn=f.state.lights;if(he===!0&&(ue===!0||N!==w)){let vn=N===w&&S.id===E;He.setState(S,N,vn)}let Dt=!1;S.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==fn.state.version||vt.outputColorSpace!==Fe||U.isBatchedMesh&&vt.batching===!1||!U.isBatchedMesh&&vt.batching===!0||U.isBatchedMesh&&vt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&vt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&vt.instancing===!1||!U.isInstancedMesh&&vt.instancing===!0||U.isSkinnedMesh&&vt.skinning===!1||!U.isSkinnedMesh&&vt.skinning===!0||U.isInstancedMesh&&vt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&vt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&vt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&vt.instancingMorph===!1&&U.morphTexture!==null||vt.envMap!==Ue||S.fog===!0&&vt.fog!==ee||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==He.numPlanes||vt.numIntersection!==He.numIntersection)||vt.vertexAlphas!==Je||vt.vertexTangents!==ct||vt.morphTargets!==dt||vt.morphNormals!==kt||vt.morphColors!==xt||vt.toneMapping!==$t||vt.morphTargetsCount!==It)&&(Dt=!0):(Dt=!0,vt.__version=S.version);let Dn=vt.currentProgram;Dt===!0&&(Dn=An(S,re,U));let Gn=!1,Cn=!1,ln=!1,Ft=Dn.getUniforms(),cn=vt.uniforms;if(K.useProgram(Dn.program)&&(Gn=!0,Cn=!0,ln=!0),S.id!==E&&(E=S.id,Cn=!0),Gn||w!==N){K.buffers.depth.getReversed()?(fe.copy(N.projectionMatrix),Ap(fe),Cp(fe),Ft.setValue($,"projectionMatrix",fe)):Ft.setValue($,"projectionMatrix",N.projectionMatrix),Ft.setValue($,"viewMatrix",N.matrixWorldInverse);let yn=Ft.map.cameraPosition;yn!==void 0&&yn.setValue($,xe.setFromMatrixPosition(N.matrixWorld)),O.logarithmicDepthBuffer&&Ft.setValue($,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(S.isMeshPhongMaterial||S.isMeshToonMaterial||S.isMeshLambertMaterial||S.isMeshBasicMaterial||S.isMeshStandardMaterial||S.isShaderMaterial)&&Ft.setValue($,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,Cn=!0,ln=!0)}if(U.isSkinnedMesh){Ft.setOptional($,U,"bindMatrix"),Ft.setOptional($,U,"bindMatrixInverse");let vn=U.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ft.setValue($,"boneTexture",vn.boneTexture,R))}U.isBatchedMesh&&(Ft.setOptional($,U,"batchingTexture"),Ft.setValue($,"batchingTexture",U._matricesTexture,R),Ft.setOptional($,U,"batchingIdTexture"),Ft.setValue($,"batchingIdTexture",U._indirectTexture,R),Ft.setOptional($,U,"batchingColorTexture"),U._colorsTexture!==null&&Ft.setValue($,"batchingColorTexture",U._colorsTexture,R));let dn=ve.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&pe.update(U,ve,Dn),(Cn||vt.receiveShadow!==U.receiveShadow)&&(vt.receiveShadow=U.receiveShadow,Ft.setValue($,"receiveShadow",U.receiveShadow)),S.isMeshGouraudMaterial&&S.envMap!==null&&(cn.envMap.value=Ue,cn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),S.isMeshStandardMaterial&&S.envMap===null&&re.environment!==null&&(cn.envMapIntensity.value=re.environmentIntensity),Cn&&(Ft.setValue($,"toneMappingExposure",_.toneMappingExposure),vt.needsLights&&ei(cn,ln),ee&&S.fog===!0&&Ge.refreshFogUniforms(cn,ee),Ge.refreshMaterialUniforms(cn,S,te,ce,f.state.transmissionRenderTarget[N.id]),$o.upload($,as(vt),cn,R)),S.isShaderMaterial&&S.uniformsNeedUpdate===!0&&($o.upload($,as(vt),cn,R),S.uniformsNeedUpdate=!1),S.isSpriteMaterial&&Ft.setValue($,"center",U.center),Ft.setValue($,"modelViewMatrix",U.modelViewMatrix),Ft.setValue($,"normalMatrix",U.normalMatrix),Ft.setValue($,"modelMatrix",U.matrixWorld),S.isShaderMaterial||S.isRawShaderMaterial){let vn=S.uniformsGroups;for(let yn=0,ai=vn.length;yn<ai;yn++){let Pi=vn[yn];j.update(Pi,Dn),j.bind(Pi,Dn)}}return Dn}function ei(N,re){N.ambientLightColor.needsUpdate=re,N.lightProbe.needsUpdate=re,N.directionalLights.needsUpdate=re,N.directionalLightShadows.needsUpdate=re,N.pointLights.needsUpdate=re,N.pointLightShadows.needsUpdate=re,N.spotLights.needsUpdate=re,N.spotLightShadows.needsUpdate=re,N.rectAreaLights.needsUpdate=re,N.hemisphereLights.needsUpdate=re}function Xi(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(N,re,ve){Te.get(N.texture).__webglTexture=re,Te.get(N.depthTexture).__webglTexture=ve;let S=Te.get(N);S.__hasExternalTextures=!0,S.__autoAllocateDepthBuffer=ve===void 0,S.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),S.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,re){let ve=Te.get(N);ve.__webglFramebuffer=re,ve.__useDefaultFramebuffer=re===void 0},this.setRenderTarget=function(N,re=0,ve=0){C=N,k=re,A=ve;let S=!0,U=null,ee=!1,be=!1;if(N){let Ue=Te.get(N);if(Ue.__useDefaultFramebuffer!==void 0)K.bindFramebuffer($.FRAMEBUFFER,null),S=!1;else if(Ue.__webglFramebuffer===void 0)R.setupRenderTarget(N);else if(Ue.__hasExternalTextures)R.rebindTextures(N,Te.get(N.texture).__webglTexture,Te.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let dt=N.depthTexture;if(Ue.__boundDepthTexture!==dt){if(dt!==null&&Te.has(dt)&&(N.width!==dt.image.width||N.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(N)}}let Je=N.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(be=!0);let ct=Te.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ct[re])?U=ct[re][ve]:U=ct[re],ee=!0):N.samples>0&&R.useMultisampledRTT(N)===!1?U=Te.get(N).__webglMultisampledFramebuffer:Array.isArray(ct)?U=ct[ve]:U=ct,F.copy(N.viewport),G.copy(N.scissor),H=N.scissorTest}else F.copy(Oe).multiplyScalar(te).floor(),G.copy($e).multiplyScalar(te).floor(),H=rt;if(K.bindFramebuffer($.FRAMEBUFFER,U)&&S&&K.drawBuffers(N,U),K.viewport(F),K.scissor(G),K.setScissorTest(H),ee){let Ue=Te.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue.__webglTexture,ve)}else if(be){let Ue=Te.get(N.texture),Je=re||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ue.__webglTexture,ve||0,Je)}E=-1},this.readRenderTargetPixels=function(N,re,ve,S,U,ee,be){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Te.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&be!==void 0&&(Fe=Fe[be]),Fe){K.bindFramebuffer($.FRAMEBUFFER,Fe);try{let Ue=N.texture,Je=Ue.format,ct=Ue.type;if(!O.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=N.width-S&&ve>=0&&ve<=N.height-U&&$.readPixels(re,ve,S,U,je.convert(Je),je.convert(ct),ee)}finally{let Ue=C!==null?Te.get(C).__webglFramebuffer:null;K.bindFramebuffer($.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(N,re,ve,S,U,ee,be){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Te.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&be!==void 0&&(Fe=Fe[be]),Fe){let Ue=N.texture,Je=Ue.format,ct=Ue.type;if(!O.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(re>=0&&re<=N.width-S&&ve>=0&&ve<=N.height-U){K.bindFramebuffer($.FRAMEBUFFER,Fe);let dt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.bufferData($.PIXEL_PACK_BUFFER,ee.byteLength,$.STREAM_READ),$.readPixels(re,ve,S,U,je.convert(Je),je.convert(ct),0);let kt=C!==null?Te.get(C).__webglFramebuffer:null;K.bindFramebuffer($.FRAMEBUFFER,kt);let xt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Tp($,xt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ee),$.deleteBuffer(dt),$.deleteSync(xt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,re=null,ve=0){N.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),re=arguments[0]||null,N=arguments[1]);let S=Math.pow(2,-ve),U=Math.floor(N.image.width*S),ee=Math.floor(N.image.height*S),be=re!==null?re.x:0,Fe=re!==null?re.y:0;R.setTexture2D(N,0),$.copyTexSubImage2D($.TEXTURE_2D,ve,0,0,be,Fe,U,ee),K.unbindTexture()};let ls=$.createFramebuffer(),Yi=$.createFramebuffer();this.copyTextureToTexture=function(N,re,ve=null,S=null,U=0,ee=null){N.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),S=arguments[0]||null,N=arguments[1],re=arguments[2],ee=arguments[3]||0,ve=null),ee===null&&(U!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=U,U=0):ee=0);let be,Fe,Ue,Je,ct,dt,kt,xt,$t,Yt=N.isCompressedTexture?N.mipmaps[ee]:N.image;if(ve!==null)be=ve.max.x-ve.min.x,Fe=ve.max.y-ve.min.y,Ue=ve.isBox3?ve.max.z-ve.min.z:1,Je=ve.min.x,ct=ve.min.y,dt=ve.isBox3?ve.min.z:0;else{let dn=Math.pow(2,-U);be=Math.floor(Yt.width*dn),Fe=Math.floor(Yt.height*dn),N.isDataArrayTexture?Ue=Yt.depth:N.isData3DTexture?Ue=Math.floor(Yt.depth*dn):Ue=1,Je=0,ct=0,dt=0}S!==null?(kt=S.x,xt=S.y,$t=S.z):(kt=0,xt=0,$t=0);let It=je.convert(re.format),vt=je.convert(re.type),fn;re.isData3DTexture?(R.setTexture3D(re,0),fn=$.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(R.setTexture2DArray(re,0),fn=$.TEXTURE_2D_ARRAY):(R.setTexture2D(re,0),fn=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,re.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,re.unpackAlignment);let Dt=$.getParameter($.UNPACK_ROW_LENGTH),Dn=$.getParameter($.UNPACK_IMAGE_HEIGHT),Gn=$.getParameter($.UNPACK_SKIP_PIXELS),Cn=$.getParameter($.UNPACK_SKIP_ROWS),ln=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Yt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Yt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Je),$.pixelStorei($.UNPACK_SKIP_ROWS,ct),$.pixelStorei($.UNPACK_SKIP_IMAGES,dt);let Ft=N.isDataArrayTexture||N.isData3DTexture,cn=re.isDataArrayTexture||re.isData3DTexture;if(N.isDepthTexture){let dn=Te.get(N),vn=Te.get(re),yn=Te.get(dn.__renderTarget),ai=Te.get(vn.__renderTarget);K.bindFramebuffer($.READ_FRAMEBUFFER,yn.__webglFramebuffer),K.bindFramebuffer($.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let Pi=0;Pi<Ue;Pi++)Ft&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,U,dt+Pi),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Te.get(re).__webglTexture,ee,$t+Pi)),$.blitFramebuffer(Je,ct,be,Fe,kt,xt,be,Fe,$.DEPTH_BUFFER_BIT,$.NEAREST);K.bindFramebuffer($.READ_FRAMEBUFFER,null),K.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(U!==0||N.isRenderTargetTexture||Te.has(N)){let dn=Te.get(N),vn=Te.get(re);K.bindFramebuffer($.READ_FRAMEBUFFER,ls),K.bindFramebuffer($.DRAW_FRAMEBUFFER,Yi);for(let yn=0;yn<Ue;yn++)Ft?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dn.__webglTexture,U,dt+yn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dn.__webglTexture,U),cn?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,vn.__webglTexture,ee,$t+yn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,vn.__webglTexture,ee),U!==0?$.blitFramebuffer(Je,ct,be,Fe,kt,xt,be,Fe,$.COLOR_BUFFER_BIT,$.NEAREST):cn?$.copyTexSubImage3D(fn,ee,kt,xt,$t+yn,Je,ct,be,Fe):$.copyTexSubImage2D(fn,ee,kt,xt,Je,ct,be,Fe);K.bindFramebuffer($.READ_FRAMEBUFFER,null),K.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else cn?N.isDataTexture||N.isData3DTexture?$.texSubImage3D(fn,ee,kt,xt,$t,be,Fe,Ue,It,vt,Yt.data):re.isCompressedArrayTexture?$.compressedTexSubImage3D(fn,ee,kt,xt,$t,be,Fe,Ue,It,Yt.data):$.texSubImage3D(fn,ee,kt,xt,$t,be,Fe,Ue,It,vt,Yt):N.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ee,kt,xt,be,Fe,It,vt,Yt.data):N.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ee,kt,xt,Yt.width,Yt.height,It,Yt.data):$.texSubImage2D($.TEXTURE_2D,ee,kt,xt,be,Fe,It,vt,Yt);$.pixelStorei($.UNPACK_ROW_LENGTH,Dt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Dn),$.pixelStorei($.UNPACK_SKIP_PIXELS,Gn),$.pixelStorei($.UNPACK_SKIP_ROWS,Cn),$.pixelStorei($.UNPACK_SKIP_IMAGES,ln),ee===0&&re.generateMipmaps&&$.generateMipmap(fn),K.unbindTexture()},this.copyTextureToTexture3D=function(N,re,ve=null,S=null,U=0){return N.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ve=arguments[0]||null,S=arguments[1]||null,N=arguments[2],re=arguments[3],U=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,re,ve,S,U)},this.initRenderTarget=function(N){Te.get(N).__webglFramebuffer===void 0&&R.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?R.setTextureCube(N,0):N.isData3DTexture?R.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?R.setTexture2DArray(N,0):R.setTexture2D(N,0),K.unbindTexture()},this.resetState=function(){k=0,A=0,C=null,K.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};var rm=new xn,Cd=new J,ss=class extends Xa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new jt(e,3)),this.setAttribute("uv",new jt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new vs(t,6,1);return this.setAttribute("instanceStart",new Ai(i,3,0)),this.setAttribute("instanceEnd",new Ai(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new vs(t,6,1);return this.setAttribute("instanceColorStart",new Ai(i,3,0)),this.setAttribute("instanceColorEnd",new Ai(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ga(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),rm.setFromBufferAttribute(t),this.boundingBox.union(rm))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Cd.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Cd)),Cd.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Cd));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};tt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new mt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};pi.line={uniforms:rl.merge([tt.common,tt.fog,tt.line]),vertexShader:`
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
		`};var mr=class extends fi{constructor(e){super({type:"LineMaterial",uniforms:rl.clone(pi.line.uniforms),vertexShader:pi.line.vertexShader,fragmentShader:pi.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Eu=new Xt,om=new J,am=new J,Xn=new Xt,Yn=new Xt,bs=new Xt,Tu=new J,Au=new Et,Zn=new Ya,lm=new J,Rd=new xn,kd=new bi,_s=new Xt,ws,Xr;function cm(n,e,t){return _s.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),_s.multiplyScalar(1/_s.w),_s.x=Xr/t.width,_s.y=Xr/t.height,_s.applyMatrix4(n.projectionMatrixInverse),_s.multiplyScalar(1/_s.w),Math.abs(Math.max(_s.x,_s.y))}function d_(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Zn.start.fromBufferAttribute(s,a),Zn.end.fromBufferAttribute(r,a),Zn.applyMatrix4(t);let u=new J,h=new J;ws.distanceSqToSegment(Zn.start,Zn.end,h,u),h.distanceTo(u)<Xr*.5&&e.push({point:h,pointOnLine:u,distance:ws.origin.distanceTo(h),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function h_(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-e.near;ws.at(1,bs),bs.w=1,bs.applyMatrix4(e.matrixWorldInverse),bs.applyMatrix4(i),bs.multiplyScalar(1/bs.w),bs.x*=r.x/2,bs.y*=r.y/2,bs.z=0,Tu.copy(bs),Au.multiplyMatrices(e.matrixWorldInverse,o);for(let p=0,m=h;p<m;p++){if(Xn.fromBufferAttribute(l,p),Yn.fromBufferAttribute(u,p),Xn.w=1,Yn.w=1,Xn.applyMatrix4(Au),Yn.applyMatrix4(Au),Xn.z>d&&Yn.z>d)continue;if(Xn.z>d){let M=Xn.z-Yn.z,_=(Xn.z-d)/M;Xn.lerp(Yn,_)}else if(Yn.z>d){let M=Yn.z-Xn.z,_=(Yn.z-d)/M;Yn.lerp(Xn,_)}Xn.applyMatrix4(i),Yn.applyMatrix4(i),Xn.multiplyScalar(1/Xn.w),Yn.multiplyScalar(1/Yn.w),Xn.x*=r.x/2,Xn.y*=r.y/2,Yn.x*=r.x/2,Yn.y*=r.y/2,Zn.start.copy(Xn),Zn.start.z=0,Zn.end.copy(Yn),Zn.end.z=0;let b=Zn.closestPointToPointParameter(Tu,!0);Zn.at(b,lm);let g=iu.lerp(Xn.z,Yn.z,b),f=g>=-1&&g<=1,v=Tu.distanceTo(lm)<Xr*.5;if(f&&v){Zn.start.fromBufferAttribute(l,p),Zn.end.fromBufferAttribute(u,p),Zn.start.applyMatrix4(o),Zn.end.applyMatrix4(o);let M=new J,_=new J;ws.distanceSqToSegment(Zn.start,Zn.end,_,M),t.push({point:_,pointOnLine:M,distance:ws.origin.distanceTo(_),object:n,face:null,faceIndex:p,uv:null,uv1:null})}}}var Ms=class extends Jt{constructor(e=new ss,t=new mr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)om.fromBufferAttribute(t,o),am.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+om.distanceTo(am);let r=new vs(s,2,1);return e.setAttribute("instanceDistanceStart",new Ai(r,1,0)),e.setAttribute("instanceDistanceEnd",new Ai(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ws=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Xr=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),kd.copy(a.boundingSphere).applyMatrix4(o);let u;if(i)u=Xr*.5;else{let d=Math.max(s.near,kd.distanceToPoint(ws.origin));u=cm(s,d,l.resolution)}if(kd.radius+=u,ws.intersectsSphere(kd)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Rd.copy(a.boundingBox).applyMatrix4(o);let h;if(i)h=Xr*.5;else{let d=Math.max(s.near,Rd.distanceToPoint(ws.origin));h=cm(s,d,l.resolution)}Rd.expandByScalar(h),ws.intersectsBox(Rd)!==!1&&(i?d_(this,t):h_(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Eu),this.material.uniforms.resolution.value.set(Eu.z,Eu.w))}};var fm=180/Math.PI,Yr=1e-4,dm=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,Ru=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,cl=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,hm=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,um=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function Pd(n,e){let t=n.o.clone().sub(e.o),i=new J().crossVectors(n.d,e.d),s=i.length();return s<Yr?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var u_=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},Id=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*fm;function ku(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(Ru(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function pm(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let h=0;h<t;h+=s){let d=n[3*h],p=n[3*h+1],m=n[3*h+2];for(let c=0;c<i;c+=s){let b=e[3*c]-d,g=e[3*c+1]-p,f=e[3*c+2]-m,v=b*b+g*g+f*f;v<r&&(r=v,o=h,a=c)}}let l=new J(n[3*o],n[3*o+1],n[3*o+2]),u=new J(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:l,q:u,approx:s>1}}var f_={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function dl(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=f_[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function p_(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*fm,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=ku(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function m_(n,e,t,i){let s=Pd(t,i),r=cl(n),o=cl(e),a,l=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[u,h]=ku(n,t.d,t.o),[d,p]=ku(e,t.d,t.o),m=Math.max(0,d-h,u-p),c=Math.max(Math.abs(p-u),Math.abs(h-d)),b=[["Centre distance",s]];return m>1e-6&&b.push(["Axial gap",m]),b.unshift(["Minimum distance",Math.hypot(a,m)]),b.push(["Maximum distance",Math.hypot(l,c)]),b}function g_(n,e){let t=hm(n),i=hm(e),s=dm(n),r=dm(e),o=um(n),a=um(e),l=Ru(n),u=Ru(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-Yr?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",Id(t.n,i.n),"\xB0"],...ll(n,e)];let h=t||i,d=t?r||a:s||o,p=t?e:n;if(h&&d){let g=Math.abs(d.d.dot(h.n));if(g<Yr){let f=Math.abs(d.o.clone().sub(h.o).dot(h.n)),v=cl(p);return v?[["Minimum distance",Math.max(0,f-v)],["Centre distance",f],["Maximum distance",f+v]]:[["Distance",f]]}return g>1-Yr&&p.kind==="edge"&&p.type==="c"?[["Distance",Math.abs(p.o.clone().sub(h.o).dot(h.n))]]:[["Angle",90-Id(d.d,h.n),"\xB0"],...ll(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-Yr?m_(n,e,s,r):[["Angle between axes",Id(s.d,r.d),"\xB0"],["Axis distance",Pd(s,r)],...ll(n,e)];let m=g=>g.kind==="point"?g.p:null,c=m(n),b=m(e);if(c&&(r||a)||b&&(s||o)){let g=c||b,f=c?r||a:s||o,v=c?e:n,M=u_(g,f),_=cl(v);return _?[["Minimum distance",Math.abs(M-_)],["Distance to axis",M],["Maximum distance",M+_]]:[["Distance",M]]}if(c&&i||b&&t){let g=c||b,f=t||i;return[["Distance",Math.abs(g.clone().sub(f.o).dot(f.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-Yr?[["Distance",Pd(o,a)]]:[["Angle",Id(o.d,a.d),"\xB0"],...ll(n,e)];if(o&&r||a&&s){let g=o||a,f=s||r;if(Math.abs(g.d.dot(f.d))>1-Yr){let v=s?n:e,M=Pd(g,f);return[["Minimum distance",Math.max(0,M-cl(v))],["Distance to axis",M]]}}if(l&&u){let g=[["Centre distance",l.distanceTo(u)]],f=u.clone().sub(l);return g.push(["\u0394x",f.x],["\u0394y",f.y],["\u0394z",f.z]),g}return ll(n,e)}function ll(n,e){if(!n.pts||!e.pts)return[];let t=pm(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function Iu(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:p_(n[0])};if(n.length===2){let s=g_(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let l=a.p.clone().sub(o.p);return{rows:[["Distance",l.length()],["\u0394x",l.x],["\u0394y",l.y],["\u0394z",l.z]],line:r}}if(s.some(l=>/^Minimum/.test(l[0]))&&o.pts&&a.pts){let l=pm(o.pts,a.pts);l.d>1e-6&&(r=[l.p,l.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function mm(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,l=e[o+1]*3,u=e[o+2]*3,h=n[a],d=n[a+1],p=n[a+2],m=n[l],c=n[l+1],b=n[l+2],g=n[u],f=n[u+1],v=n[u+2];t+=(h*(c*v-b*f)-d*(m*v-b*g)+p*(m*f-c*g))/6;let M=m-h,_=c-d,L=b-p,k=g-h,A=f-d,C=v-p;i+=Math.hypot(_*C-L*A,L*k-M*C,M*A-_*k)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}var Zo=n=>(n.p.g||"")+"/"+(n.label||n.p.n),Yo=n=>(n.p.g?n.p.g+"/":"")+n.p.n,gm=n=>[Yo(n),Zo(n).replace(/^\//,"")];function vm(n){let e={},t={};for(let i of n)e[Yo(i)]=(e[Yo(i)]||0)+1;for(let i of n){let s=Yo(i);t[s]=(t[s]||0)+1,i.label=e[s]>1?`${i.p.n} <${t[s]}>`:i.p.n}}function xm(n){let e=n.map(t=>{let i=t[0]==="!";return[i,new RegExp("^"+(i?t.slice(1):t).replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$","is")]});return(...t)=>{let i=!1;for(let[s,r]of e)t.some(o=>o&&r.test(o))&&(i=!s);return i}}var pt=J,Zr=Math.PI,Ld=30*Zr/180;function v_(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let l=0;l<t;l++){let u=i[3*l],h=i[3*l+1],d=i[3*l+2],p=Math.imul(Math.imul(Math.imul(u,73856093)^h,19349663)^d,83492791);for(p=(p^p>>>15)&s-1;r[p]>=0;p=p+1&s-1){let m=r[p];if(i[3*m]===u&&i[3*m+1]===h&&i[3*m+2]===d)break}r[p]<0?r[p]=l:a++,o[l]=r[p]}return a?Uint32Array.from(e,l=>o[l]):e}function x_(n,e,t=null,i=null){let s=v_(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),l=new Float32Array(r*3),u=Math.cos(35*Zr/180);for(let C=0;C<r;C++){let E=s[3*C]*3,w=s[3*C+1]*3,F=s[3*C+2]*3,G=n[w]-n[E],H=n[w+1]-n[E+1],W=n[w+2]-n[E+2],Q=n[F]-n[E],q=n[F+1]-n[E+1],ce=n[F+2]-n[E+2],te=H*ce-W*q,we=W*Q-G*ce,Se=G*q-H*Q,Oe=Math.hypot(te,we,Se)||1;a[3*C]=te,a[3*C+1]=we,a[3*C+2]=Se,l[3*C]=te/Oe,l[3*C+1]=we/Oe,l[3*C+2]=Se/Oe}let h=new Uint32Array(o+1);for(let C=0;C<s.length;C++)h[s[C]+1]++;for(let C=0;C<o;C++)h[C+1]+=h[C];let d=h.slice(0,o),p=new Uint32Array(s.length);for(let C=0;C<s.length;C++)p[d[s[C]]++]=C;let m=t?new Int32Array(r).fill(-1):null,c=[0,0,0];t&&t.forEach((C,E)=>{C.v?.length&&m.fill(E,C.t0,C.t0+C.n)});let b=(C,E)=>{let w=l[3*C],F=l[3*C+1],G=l[3*C+2],H=m&&m[C]>=0?t[m[C]]:null,W=0,Q=0,q=0;if(H){let ce=H.v,te=n[3*E]-ce[0],we=n[3*E+1]-ce[1],Se=n[3*E+2]-ce[2];if(H.type==="p")W=ce[3],Q=ce[4],q=ce[5];else if(H.type==="s")W=te,Q=we,q=Se;else{let rt=te*ce[3]+we*ce[4]+Se*ce[5];W=te-rt*ce[3],Q=we-rt*ce[4],q=Se-rt*ce[5];let ne=Math.hypot(W,Q,q);if(ne<.001)W=Q=q=0;else if(H.type==="k"){let he=Math.sign(rt)*Math.sin(Math.abs(ce[6])),ue=Math.cos(ce[6])/ne;W=W*ue-he*ce[3],Q=Q*ue-he*ce[4],q=q*ue-he*ce[5]}else if(H.type==="t"){let he=ce[6]/ne;W=te-W*he,Q=we-Q*he,q=Se-q*he}}let Oe=Math.hypot(W,Q,q),$e=Oe&&(W*w+Q*F+q*G)/Oe;if(Math.abs($e)>.5){let rt=Math.sign($e)/Oe;return c[0]=W*rt,c[1]=Q*rt,c[2]=q*rt,c}}return c[0]=w,c[1]=F,c[2]=G,c},g=C=>{let E=C-C%3,w=s[C]*3,F=s[E+(C+1)%3]*3,G=s[E+(C+2)%3]*3,H=n[F]-n[w],W=n[F+1]-n[w+1],Q=n[F+2]-n[w+2],q=n[G]-n[w],ce=n[G+1]-n[w+1],te=n[G+2]-n[w+2];return Math.atan2(Math.hypot(W*te-Q*ce,Q*q-H*te,H*ce-W*q),H*q+W*ce+Q*te)},f=new Uint32Array(s.length),v=[],M=[],_=new Float32Array(Math.max(9,o*3*1.5)|0),L=new Float32Array(_.length),k=0;for(let C=0;C<o;C++){v.length=0,M.length=0;let E=k;for(let w=h[C];w<h[C+1];w++){let F=p[w],G=F/3|0,H=0;for(;H<v.length;H++){let q=v[H];if(l[3*G]*l[3*q]+l[3*G+1]*l[3*q+1]+l[3*G+2]*l[3*q+2]>=u)break}H===v.length&&(v.push(G),M.push(0,0,0));let W=g(F),Q=b(G,C);M[3*H]+=W*Q[0],M[3*H+1]+=W*Q[1],M[3*H+2]+=W*Q[2],f[F]=E+H}if((k+v.length)*3>_.length){let w=F=>{let G=new Float32Array(F.length*2);return G.set(F),G};_=w(_),L=w(L)}for(let w=0;w<v.length;w++){let F=M[3*w],G=M[3*w+1],H=M[3*w+2],W=Math.hypot(F,G,H)||1,Q=3*k++;_[Q]=n[3*C],_[Q+1]=n[3*C+1],_[Q+2]=n[3*C+2],L[Q]=F/W,L[Q+1]=G/W,L[Q+2]=H/W,i?.push(C)}}let A=new pn;return A.setAttribute("position",new nn(_.slice(0,3*k),3)),A.setAttribute("normal",new nn(L.slice(0,3*k),3)),A.setIndex(new nn(k>65535?f:Uint16Array.from(f),1)),A.computeBoundingSphere(),A}function hl(n){return new ss().setPositions(n)}var ym=new ss,ul=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],Pu="#b3122e";function bm(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?hl(e.edges):null,i=()=>t||(t=(()=>{let r=new pn;return r.setAttribute("position",new nn(e.pos,3)),r.setIndex(new nn(e.idx,1)),e.crease=new Pr(r,e.res?50:30).attributes.position.array,hl(e.crease)})()),s=e.res?[]:null;return{geom:x_(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?hl(e.soft):null}})}function Dd(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((d,p)=>t.fill(p,d.t0,d.t0+d.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let d=0;d<e;d++){let p=s[3*d]*3,m=s[3*d+1]*3,c=s[3*d+2]*3,b=i[m]-i[p],g=i[m+1]-i[p+1],f=i[m+2]-i[p+2],v=i[c]-i[p],M=i[c+1]-i[p+1],_=i[c+2]-i[p+2],L=g*_-f*M,k=f*v-b*_,A=b*M-g*v,C=Math.hypot(L,k,A)||1;r[3*d]=L/C,r[3*d+1]=k/C,r[3*d+2]=A/C,o[d]=C/2}let a=new Map;for(let d=0;d<e;d++)for(let p=0;p<3;p++){let m=s[3*d+p],c=s[3*d+(p+1)%3],b=m<c?m*4294967296+c:c*4294967296+m,g=a.get(b);g?g.push(d):a.set(b,[d])}t.fill(-1);let l=[],u=Math.cos(30*Zr/180),h=[];for(let d=0;d<e;d++){if(t[d]>=0)continue;let p=l.length,m=[],c=!0,b=0;for(t[d]=p,h.push(d);h.length;){let f=h.pop();m.push(f),b+=o[f],r[3*f]*r[3*d]+r[3*f+1]*r[3*d+1]+r[3*f+2]*r[3*d+2]<.99995&&(c=!1);for(let v=0;v<3;v++){let M=s[3*f+v],_=s[3*f+(v+1)%3],L=M<_?M*4294967296+_:_*4294967296+M;for(let k of a.get(L))t[k]<0&&r[3*f]*r[3*k]+r[3*f+1]*r[3*k+1]+r[3*f+2]*r[3*k+2]>=u&&(t[k]=p,h.push(k))}}let g=s[3*d]*3;l.push(c?{tris:Uint32Array.from(m),type:"p",size:b,v:[i[g],i[g+1],i[g+2],r[3*d],r[3*d+1],r[3*d+2]]}:{tris:Uint32Array.from(m),type:"o",size:b,v:[]})}return n._faces={list:l,tri:t,cad:!1}}function _m(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var wm={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},y_=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],b_=n=>wm[n.mat]||wm[(y_.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function Ud(n,e={}){Bt.enabled=!1;let t=new qo({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=zi,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new or,r=new Bn(30,1,.1,5e3),o=new zs(-1,1,1,-1,.1,5e3),a=r,l={hemi:.52*Zr,sun:.72*Zr,fill:.2*Zr},u=new Nr(16777215,7038560,l.hemi),h=new dr(16775923,l.sun),d=new dr(14674175,l.fill);s.add(u,h,h.target,d,d.target),t.shadowMap.type=Oo,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-4e-4,h.shadow.normalBias=.04;let p=new vi(new pt(0,0,-1),1e9),m=new wn,c=new wn,b=new wn;s.add(m,c,b);let g={value:0},f={value:0},v={value:0},M=y=>{let D=new ar(Object.assign({metalness:.15,roughness:.42,side:Hn,clippingPlanes:[p],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},y));return D.onBeforeCompile=I=>{Object.assign(I.uniforms,{faceK:g,faceC:f,faceHi:v}),I.vertexShader=`uniform float faceK, faceC, faceHi;
`+I.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`),I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`{ float top = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
        if ( top > 0.8 ) outgoingLight *= ( 0.8 + 0.2 * ( 1.0 - exp( ( 0.8 - top ) * 5.0 ) ) ) / top; }
      #include <opaque_fragment>`)},D},_={lo:{value:0},hi:{value:1},amp:{value:0}},L=new Map;function k(y){if(L.has(y))return L.get(y);let D=M({color:"#ffffff",metalness:0,roughness:.8}),I=D.onBeforeCompile;return L.set(y,D),D.customProgramCacheKey=()=>"cv-result",D.onBeforeCompile=X=>{I(X),Object.assign(X.uniforms,{rLo:_.lo,rHi:_.hi,rLim:{value:y},rAmp:_.amp}),X.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let me=ul.length-1,Ce=Ye=>{let Xe=new St(Ye);return`vec3(${[Xe.r,Xe.g,Xe.b].map(qe=>qe.toFixed(5)).join()})`};X.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${Ce(ul[0])}; ${ul.slice(1).map((Ye,Xe)=>`c = mix( c, ${Ce(Ye)}, clamp( t * ${me}.0 - ${Xe}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+X.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${Ce(Pu)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},D}let A=()=>t.getPixelRatio(),C=.06,E={value:0},w={value:0},F={value:0},G=y=>{let D=new mr(Object.assign({side:Hn,color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[p]},y));return D.onBeforeCompile=I=>{Object.assign(I.uniforms,{lineBias:E,lineK:w,lineHi:F}),I.vertexShader=`uniform float lineBias, lineK, lineHi;
`+I.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},D},H=G({transparent:!1}),W=G({transparent:!1}),Q=new Map,q=[H,W],ce=(y,D)=>Object.assign(D,{stencilWrite:!0,stencilRef:y,stencilFuncMask:y,stencilWriteMask:y,stencilFunc:Vo,stencilFail:Bi,stencilZFail:Bi,stencilZPass:fr}),te=new St("#4c5c62"),we=new Map;function Se(y){let D=y.toFixed(3),I=we.get(D);if(I)return I;let X=me=>{let Ce=M({color:"#ffffff",transparent:!0,...me}),Ye=Ce.onBeforeCompile;return Ce.customProgramCacheKey=()=>"cv-glass",Ce.onBeforeCompile=Xe=>{Ye(Xe),Object.assign(Xe.uniforms,{gOp:{value:y},gCol:{value:te}}),Xe.fragmentShader=`uniform float gOp; uniform vec3 gCol;
`+Xe.fragmentShader.replace("#include <opaque_fragment>",`{ float turn = 1.0 - abs( dot( normalize( vViewPosition ), normal ) );
          outgoingLight = gCol; diffuseColor.a = gOp * ( 0.55 + 3.2 * turn * turn * turn ); }
        #include <opaque_fragment>`)},Ce};return I={pre:X({colorWrite:!1,depthWrite:!0}),face:ce(64,X({depthWrite:!1})),line:ce(128,G({color:te,opacity:Math.min(.75,.1+3.6*y)}))},q.push(I.line),Q.set(I.line,.9),I.line.resolution.copy(H.resolution),I.line.linewidth=.9*A(),we.set(D,I),I}let Oe=M({color:3126106}),$e=M({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),rt=(y,D)=>new Vi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:kr,side:y,clippingPlanes:[p],stencilFail:D,stencilZFail:D,stencilZPass:D}),ne=rt(Mn,il),he=rt(Ti,sl),ue=new is(1,1),fe=G({transparent:!1,depthWrite:!0,clippingPlanes:[]});q.push(fe);let Pe=new Ms(new ss,fe),xe=new Ms(new ss,W);for(let y of[Pe,xe])y.renderOrder=1e7,y.frustumCulled=!1,y.visible=!1,s.add(y);let de=new wn;s.add(de);let _e=(y,D)=>M({color:y,emissive:y,emissiveIntensity:.35,transparent:!0,opacity:D,depthWrite:!1,polygonOffsetUnits:-4}),ye=_e(15764480,.85),ot=_e(16101441,.45),$=_e(16761963,.32),We=G({color:15227148,transparent:!1}),Ve=G({color:16097024,transparent:!1});q.push(We,Ve);let O={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new pt(1,0,0),at:0,flip:!1,preset:-1},K={target:new pt,dist:100,q:new ui,R:50,C:new pt},Le=new xn,Te=new pt,R=[],T=null,V=[],le=null,ae=!0,ge=[-1,1],et=!1,Ge={},ze=(y,D)=>(Ge[y]||[]).forEach(I=>I(D)),Mt=()=>{ae=!0,ze("change")};function He(){let y=getComputedStyle(n),D=(I,X)=>y.getPropertyValue(I).trim()||X;s.background=new St(e.background||D("--cv-view","#dfe3e8")),H.color.set(D("--cv-edge","#2b3033")),W.color.set(D("--cv-soft-edge","#9aa3a8")),fe.color.set(D("--cv-cut","#000000")),te.set(pe(s.background)<.25?"#b4c6cc":"#43535a");for(let I of we.values())I.line.color.copy(te);Ne(),ze("theme")}let nt=.42,ft=.27,pe=y=>.2126*y.r+.7152*y.g+.0722*y.b;function Me(y,D){let I=new St(y),X=pe(I);if(!D||X>=nt)return I;let me=ft+X*(nt-ft)/nt-X;return I.setRGB(Math.min(1,I.r+me),Math.min(1,I.g+me),Math.min(1,I.b+me))}function Ne(){let y=pe(s.background)<.25;for(let D of V)D.sm.color.copy(Me(D.p.c,y)),D.vc&&(D.vcM.color.copy(Me(D.vc,y&&!O.photo)),O.photo&&D.vcM.color.convertSRGBToLinear()),D.capMat.color.copy(Me(D.vc||D.p.c,y&&!O.photo)).multiplyScalar(.92),O.photo&&D.capMat.color.convertSRGBToLinear();ae=!0}let je=null;function Qe(){let y=new or,D=new Lr(100,32,16),I=D.attributes.position,X=[];for(let Xe=0;Xe<I.count;Xe++){let qe=.5+.5*I.getZ(Xe)/100;X.push(.16+.5*qe,.17+.5*qe,.19+.52*qe)}D.setAttribute("color",new jt(X,3)),y.add(new Jt(D,new Vi({vertexColors:!0,side:Mn})));let me=(Xe,qe,ke,Ze,ut,bt)=>{let lt=new Jt(new is(Xe,qe),new Vi({color:new St(bt,bt,bt),side:Hn}));lt.position.set(ke,Ze,ut),lt.lookAt(0,0,0),y.add(lt)};me(60,40,0,40,70,6),me(40,30,-70,-30,20,3),me(40,30,75,-20,10,2.5),me(80,20,0,60,-60,1.2);let Ce=new pr(t),Ye=Ce.fromScene(y,.035).texture;return Ce.dispose(),Ye}function j(y){let[D,I,X]=b_(y);return new Dr({color:new St(D||y.c).convertSRGBToLinear(),metalness:I,roughness:X,clearcoat:I?0:.25,clearcoatRoughness:.4,transparent:y.a<1,opacity:y.a,depthWrite:y.a>=1,side:Hn,clippingPlanes:[p],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Ie(y){O.photo=!!y,y&&!je&&(je=Qe()),t.toneMapping=y?Bo:Ci,t.toneMappingExposure=.85,t.outputColorSpace=y?qn:zi,t.shadowMap.enabled=y,s.environment=y?je:null,h.castShadow=y,h.intensity=y?1.5:l.sun,u.intensity=y?.25:l.hemi,d.intensity=y?0:l.fill;for(let D of V)y&&!D.pm&&(D.pm=j(D.p)),D.base=y?D.pm:D.sm,D.mat!==Oe&&(D.mat=D.base),D.mesh.material=D.mat,D.mesh.castShadow=D.mesh.receiveShadow=y&&D.p.a>=1;Ne(),s.traverse(D=>{D.material&&(D.material.needsUpdate=!0)}),Ot(),De()}let ie={l:0,r:0,t:0,b:0};function Ae(y={}){Object.assign(ie,{l:0,r:0,t:0,b:0},y),De()}function De(){let y=n.clientWidth||1,D=n.clientHeight||1,I=y/D,X=new pt(0,0,1).applyQuaternion(K.q),me=K.dist*Math.tan(Ld/2),Ce=K.R*(1+1.3*O.explode)*(S()||U()?2:1);a=O.ortho?o:r;let Ye=K.target.distanceTo(K.C),Xe=O.ortho?Math.max(K.dist,4*Ce+Ye):K.dist;a.position.copy(K.target).addScaledVector(X,Xe),a.quaternion.copy(K.q);let qe=Xe+X.dot(new pt().subVectors(K.target,K.C));O.ortho?Object.assign(o,{left:-me*I,right:me*I,top:me,bottom:-me,near:Math.max(.01,qe-3*Ce),far:qe+4*Ce}):Object.assign(r,{aspect:I,near:qe>3.2*Ce?qe-3*Ce:Math.max(.05,Math.min(Xe,Math.max(qe,0))/300),far:qe+4*Ce}),ie.r||ie.l||ie.t||ie.b?a.setViewOffset(y,D,(ie.r-ie.l)/2,(ie.b-ie.t)/2,y,D):a.view&&a.clearViewOffset(),a.updateProjectionMatrix(),a.updateMatrixWorld();let ke=3*2*Math.tan(Ld/2)/D;if(E.value=O.ortho?ke*K.dist:0,w.value=O.ortho?0:ke,F.value=Math.min(.004*Ce,C),f.value=E.value/3,g.value=w.value/3,v.value=5*F.value,h.position.copy(a.position).addScaledVector(new pt().setFromMatrixColumn(a.matrixWorld,0),-.4*Xe).addScaledVector(new pt().setFromMatrixColumn(a.matrixWorld,1),.6*Xe),h.target.position.copy(K.target),h.target.updateMatrixWorld(),d.position.copy(a.position).addScaledVector(new pt().setFromMatrixColumn(a.matrixWorld,0),.7*Xe).addScaledVector(new pt().setFromMatrixColumn(a.matrixWorld,1),-.3*Xe),d.target.position.copy(K.target),d.target.updateMatrixWorld(),O.photo){let Ze=h.shadow.camera;Ze.left=Ze.bottom=-1.3*Ce,Ze.right=Ze.top=1.3*Ce,Ze.near=.1,Ze.far=2*Xe+6*Ce,Ze.updateProjectionMatrix()}Mt()}let Ke=()=>2*K.dist*Math.tan(Ld/2)/(n.clientHeight||1),gt=y=>new pt().setFromMatrixColumn(a.matrixWorld,y);function zt(y,D,I){let X=Ke();if(I&&!O.ortho){let me=new pt().subVectors(I,a.position).dot(gt(2))*-1;me>0&&(X*=me/K.dist)}K.target.addScaledVector(gt(0),-y*X).addScaledVector(gt(1),D*X),De()}function Gt(y,D,I,X){if(X){let bt=Math.min(Math.max(K.dist*y,K.R*.002),K.R*30),lt=bt/K.dist;K.target.sub(X).multiplyScalar(lt).add(X),K.dist=bt,De();return}let me=i.getBoundingClientRect(),Ce=me.left+(me.width+ie.l-ie.r)/2,Ye=me.top+(me.height+ie.t-ie.b)/2,Xe=(D??Ce)-Ce,qe=(I??Ye)-Ye,ke=Math.min(Math.max(K.dist*y,K.R*.01),K.R*30),Ze=1-ke/K.dist,ut=Ke();K.target.addScaledVector(gt(0),Xe*ut*Ze).addScaledVector(gt(1),-qe*ut*Ze),K.dist=ke,De()}let Tt=[new pt(1,0,0),new pt(0,1,0),new pt(0,0,1)],an=new ui,Wt=new ui;function Es(y,D,I){Wt.copy(K.q).invert(),K.q.multiply(an.setFromAxisAngle(Tt[1],y)).multiply(an.setFromAxisAngle(Tt[0],D)).normalize(),I&&K.target.sub(I).applyQuaternion(Wt.premultiply(K.q)).add(I),De()}function Ii(y){K.q.multiply(an.setFromAxisAngle(Tt[2],y)).normalize(),De()}function Kn(y,D,I){K.q.setFromRotationMatrix(new Et().makeBasis(y,D,I))}let tn={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function gn(y,D){let I=new pt(...y).normalize(),X=new pt(...D||(Math.abs(I.z)>.99?[0,I.z>0?1:-1,0]:[0,0,1]));Math.abs(I.z)>.99&&!D&&X.set(0,1,0);let me=new pt().crossVectors(X,I).normalize();X.crossVectors(I,me),Kn(me,X,I)}function Tn(y,D){if(Array.isArray(y))gn(y);else if(tn[y])gn(tn[y]);else return!1;return D?De():Qn(),!0}function gi(){let y=new Et().makeRotationFromQuaternion(K.q),D=(Ce,Ye)=>{let Xe=-1;for(let qe=0;qe<3;qe++)qe!==Ye&&(Xe<0||Math.abs(Ce.getComponent(qe))>Math.abs(Ce.getComponent(Xe)))&&(Xe=qe);return[new pt().setComponent(Xe,Ce.getComponent(Xe)<0?-1:1),Xe]},[I,X]=D(new pt().setFromMatrixColumn(y,2),-1),[me]=D(new pt().setFromMatrixColumn(y,1),X);Kn(new pt().crossVectors(me,I),me,I),De()}function Qn(y){let D=y?new Set(Ue(y)):null;m.updateMatrixWorld(!0),Le.makeEmpty();for(let at of V)at.holder.visible&&(!D||D.has(at.k))&&Le.expandByObject(at.mesh);Le.isEmpty()&&Le.setFromObject(m),Le.isEmpty()&&Le.set(new pt(-50,-50,-50),new pt(50,50,50)),K.target.copy(Le.getCenter(new pt));let I=n.clientHeight||1,X=Math.max(80,(n.clientWidth||1)-ie.l-ie.r),me=Math.max(80,I-ie.t-ie.b),Ce=X/me,Ye=new Et().makeRotationFromQuaternion(K.q),Xe=new pt().setFromMatrixColumn(Ye,0),qe=new pt().setFromMatrixColumn(Ye,1),ke=new pt().setFromMatrixColumn(Ye,2),Ze=Math.tan(Ld/2)*me/I,ut=1.08,bt=new pt,lt=0;for(let at=0;at<8;at++){bt.set(at&1?Le.max.x:Le.min.x,at&2?Le.max.y:Le.min.y,at&4?Le.max.z:Le.min.z).sub(K.target);let it=Math.max(Math.abs(bt.dot(qe)),Math.abs(bt.dot(Xe))/Ce)*ut;lt=Math.max(lt,O.ortho?it/Ze:it/Ze+bt.dot(ke))}K.dist=Math.max(lt,.001),De()}let An=()=>[Math.max(80,(n.clientWidth||1)-ie.l-ie.r),Math.max(80,(n.clientHeight||1)-ie.t-ie.b)],as=()=>Math.min(...An())*Ke();function ri(y,D){K.target.set(...y),K.dist*=D/as(),De()}let oi=null,ei=null;function Xi(y=!1){let D=p.normal.clone().negate(),I=new pt,X=new pt;Math.abs(D.z)<.7?(X.set(0,0,1),I.crossVectors(X,D).normalize(),X.crossVectors(D,I)):(X.set(0,1,0),I.crossVectors(X,D).normalize(),X.crossVectors(D,I)),Kn(I,X,D),ei=K.q.clone(),O.ortho=!0,y?Qn():De()}function ls(y,D,I){if(!D)return I.set(0,0,0);let X=y.p.e;return Array.isArray(X)?I.set(X[0],X[1],X[2]).multiplyScalar(D):I.copy(y.center).sub(Te).multiplyScalar(1.2*D)}function Yi(y,D){for(let ke of[m,c,b])for(;ke.children.length;)ke.remove(ke.children[0]);let I=new Map(V.map(ke=>[ke.p.n,ke.on]));V=[],Ft=[],le=null,qt=[],Nn=null,Rn();let X=bm(y),me={};R=[];let Ce=new Map;for(let ke of y.bodies||[]){let Ze=ke.joint||null,ut={n:ke.n,N:null,parent:Ce.get(ke.parent)||null,joint:Ze,q:Ze?Ze.home??0:0,M:new Et,kids:[]};Ze&&(ut.o=new pt(...Ze.o),ut.d=new pt(...Ze.d).normalize()),R.push(ut),Ce.set(ke.n,ut),ut.parent?.kids.push(ut)}vt(!1),y.parts.forEach((ke,Ze)=>{let ut=ke.c+"|"+ke.a,bt=me[ut]||(me[ut]=M({color:ke.c,transparent:ke.a<1,opacity:ke.a,depthWrite:ke.a>=1})),lt=new wn,at=new wn,it=X[ke.m],_t=y.meshes[ke.m].pos;if(ke.x){at.matrixAutoUpdate=!1,at.matrix.set(...ke.x);let rn=_t,di=ke.x;_t=new Float32Array(rn.length);for(let Fi=0;Fi<rn.length;Fi+=3){let x=rn[Fi],P=rn[Fi+1],B=rn[Fi+2];_t[Fi]=di[0]*x+di[1]*P+di[2]*B+di[3],_t[Fi+1]=di[4]*x+di[5]*P+di[6]*B+di[7],_t[Fi+2]=di[8]*x+di[9]*P+di[10]*B+di[11]}}let Ut=O.photo?j(ke):null,un=Ut||bt,yt=new Jt(it.geom,un);yt.renderOrder=ke.a<1?2:0,yt.castShadow=yt.receiveShadow=O.photo&&ke.a>=1;let Vt=new Ms(ym,H),Zt=it.soft?new Ms(it.soft,W):null;Vt.frustumCulled=!1,Vt.renderOrder=1,Zt&&(Zt.frustumCulled=!1,Zt.renderOrder=1);let Fn=new Jt(it.geom,ne),ci=new Jt(it.geom,he),Ui=(ke.t?Ze+y.parts.length:Ze)*3;Fn.renderOrder=Ui+1,ci.renderOrder=Ui+2;let ks=new Vi({color:ke.c,transparent:ke.a<1,opacity:ke.a<1?.3:1,depthWrite:ke.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Vo,stencilFail:fr,stencilZFail:fr,stencilZPass:fr,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:Hn,toneMapped:!1}),Ni=new Jt(ue,ks);Ni.renderOrder=Ui+3,Ni.onAfterRender=rn=>rn.clearStencil(),Ni.frustumCulled=!1,at.add(yt,Vt,Fn,ci),Zt&&at.add(Zt),lt.add(at),m.add(lt),c.add(Ni);let ps=new pt(1/0,1/0,1/0),ms=new pt(-1/0,-1/0,-1/0);for(let rn=0;rn<_t.length;rn+=3)ps.min(new pt(_t[rn],_t[rn+1],_t[rn+2])),ms.max(new pt(_t[rn],_t[rn+1],_t[rn+2]));V.push({k:Ze,p:ke,g:it,holder:lt,inner:at,mesh:yt,line:Vt,soft:Zt,sb:Fn,sf:ci,cap:Ni,capMat:ks,mat:un,base:un,sm:bt,pm:Ut,world:_t,idx:y.meshes[ke.m].idx,src:y.meshes[ke.m],center:ps.clone().add(ms).multiplyScalar(.5),lo:ps,hi:ms,off:new pt,on:D&&I.has(ke.n)?I.get(ke.n):ke.o!==0})});for(let ke of V)ke.body=Ce.get(ke.p.k)||null,ke.holder.matrixAutoUpdate=!1;let Ye=new Set(V.map(ke=>ke.p.g+`
`+(ke.body?.n??"")));for(let ke of V){let Ze=ke.body?.parent;ke.listedWith=Ze&&ke.p.g&&Ye.has(ke.p.g+`
`+Ze.n)?Ze:ke.body}vm(V),Ne(),ve(),m.updateMatrixWorld(!0);let Xe=new xn;for(let ke of V)Xe.expandByPoint(ke.lo),Xe.expandByPoint(ke.hi);Xe.isEmpty()&&Xe.set(new pt(-1,-1,-1),new pt(1,1,1)),Xe.getCenter(Te);let qe=Xe.getSize(new pt).length()||100;K.C.copy(Te),K.R=qe/2,ue.dispose(),ue=new is(qe*3,qe*3);for(let ke of V)ke.cap.geometry=ue;C=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[y.units]||1),T=y,O.result=y.results?.length?Math.min(D&&O.result>=0?O.result:0,y.results.length-1):-1,O.result>=0&&yr(O.result),y._tris=y.parts.reduce((ke,Ze)=>ke+(y.meshes[Ze.m]?.idx.length||0)/3,0),D?Ot():(oi=null,O.axis="off",O.preset=-1,O.explode=0,Ot(),Tn("iso")),ze("load",y)}let N=new Et,re=new Et;function ve(){for(let y of R){if(y.M.copy(y.parent?y.parent.M:N.identity()),!y.joint){y.N&&y.M.multiply(y.N);continue}let D=y.q-(y.joint.home??0);y.joint.type==="slide"?y.M.multiply(re.makeTranslation(y.d.x*D,y.d.y*D,y.d.z*D)):y.M.multiply(re.makeTranslation(y.o.x,y.o.y,y.o.z)).multiply(N.makeRotationAxis(y.d,D*Math.PI/180)).multiply(re.makeTranslation(-y.o.x,-y.o.y,-y.o.z)),y.N&&y.M.multiply(y.N)}}let S=()=>R.some(y=>y.joint&&y.q!==(y.joint.home??0)),U=()=>R.some(y=>y.N);function ee(y,D){let I=typeof y=="number"?R.filter(me=>me.joint)[y]:R.find(me=>me.n===y||me.joint?.n===y);if(!I?.joint)return!1;let X=I.joint;return I.q=Math.min(X.hi??1/0,Math.max(X.lo??-1/0,+D||0)),ve(),Ot(),De(),ze("pose",I),!0}let be=!1;function Fe(y){let D=S();for(let I of R)I.joint&&y[I.n]!==void 0&&(I.q=Math.min(I.joint.hi??1/0,Math.max(I.joint.lo??-1/0,+y[I.n]||0)));be=!0;try{ve(),Ot(),D!==S()&&De()}finally{be=!1}ze("pose",null)}function Ue(y){if(y==null)return[];let D=[].concat(y),I=D.filter(Ye=>typeof Ye=="number"),X=D.filter(Ye=>typeof Ye=="string"),me=X.length?xm(X):null,Ce=new Set(I);return V.filter(Ye=>Ce.has(Ye.k)||me&&me(...gm(Ye))).map(Ye=>Ye.k)}function Je(y,D=.08,I){let X=new Set(Ue(y));for(let me of Ue(I))X.delete(me);for(let me of V)me.gh=X.has(me.k)?Math.max(.005,+D||.08):0;return Ot(),Rn(),[...X]}function ct(){if(V.some(y=>y.gh)){for(let y of V)y.gh=0;Ot(),Rn()}}function dt(y,{bare:D=[]}={}){let I=new Set(Ue(D)),X=new Map;for(let[me,Ce]of Object.entries(y||{}))for(let Ye of Ue(/^\d+$/.test(me)?+me:me))X.set(Ye,Ce);for(let me of V)me.vc=X.get(me.k)||"",me.noLine=!!(me.vc&&I.has(me.k)),me.vc&&!me.vcM&&(me.vcM=M({color:me.vc,metalness:.05,roughness:.6}));Ne(),Ot()}function kt(y){let D=U();for(let X of R){let me=y?.[X.n];X.N=me?me.isMatrix4?me.clone():new Et().set(...me):null}let I=be;be=!0;try{ve(),Ot(),D!==U()&&De()}finally{be=I}}let xt=new Map,$t=new wn;s.add($t);function Yt(y,{on:D,keep:I=!1}={}){let X=typeof D=="string"?R.find(Ce=>Ce.n===D):null,me=$t;return typeof D=="string"&&!X&&console.warn(`cadview: addLayer: no body "${D}"`),typeof D=="number"&&V[D]?me=V[D].inner:X&&(me=new wn,me.matrixAutoUpdate=!1,me.matrix.copy(X.M),$t.add(me)),me.add(y),xt.set(y,{body:X,holder:me}),ae=!0,()=>{xt.delete(y)&&(me.remove(y),X&&$t.remove(me),ae=!0,I||y.traverse(Ce=>{Ce.geometry&&!V.some(Ye=>Ye.g.geom===Ce.geometry)&&Ce.geometry.dispose(),[].concat(Ce.material||[]).forEach(Ye=>Ye.dispose())}))}}function It(){for(let y of[...xt.keys()]){let{body:D,holder:I}=xt.get(y);I.remove(y),D&&$t.remove(I),xt.delete(y)}ae=!0}function vt(y=!0){if(It(),!!y){for(let D of R)D.N=null;for(let D of V)D.vc="";Ne(),ve(),Ot(),De()}}function fn(y){let D=V.map(me=>me.vc),I=R.map(me=>me.N),X=[...xt.keys()].map(me=>[me,me.visible]);for(let me of V)me.vc="";for(let me of R)me.N=null;for(let[me]of X)me.visible=!1;Ne(),ve();try{return y()}finally{V.forEach((me,Ce)=>{me.vc=D[Ce]}),R.forEach((me,Ce)=>{me.N=I[Ce]});for(let[me,Ce]of X)me.visible=Ce;Ne(),ve(),Ot()}}let Dt=new Set,Dn=0,Gn=0;function Cn(y){Dt.add(y);let D=I=>{if(Gn=0,et||!Dt.size)return;let X=Math.min(.1,Math.max(0,(I-Dn)/1e3)),me=be;Dn=I,be=!0;try{for(let Ce of[...Dt])Ce(X)===!0&&(ae=!0)}finally{be=me}Gn=requestAnimationFrame(D)};return Gn||(Dn=performance.now(),Gn=requestAnimationFrame(D)),()=>Dt.delete(y)}let ln=y=>!!y&&!!y.on!==O.under,Ft=[],cn=new Map,dn=y=>ln(y)&&!y.see&&!y.vg&&!y.gh;function vn(y){let D=cn.get(y.mat);return D||(D=y.mat.clone(),Object.assign(D,{transparent:!0,opacity:.07,depthWrite:!1}),cn.set(y.mat,D)),D}function yn(y,D,I=!1){if(I){let X=Ft.pop();if(!X)return!1;X.vg=!1}else{let X=Un(y,D);if(!X)return!1;X.it.vg=!0,Ft.push(X.it)}return Ot(),Rn(),br(ra(y,D)),!0}function ai(){if(Ft.length){for(let y of Ft)y.vg=!1;Ft=[];for(let y of cn.values())y.dispose();cn.clear(),Ot(),Rn()}}function Pi(y){return y.seeM&&y.seeFor===y.mat||(y.seeM?.dispose(),y.seeFor=y.mat,y.seeM=y.mat.clone(),Object.assign(y.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),y.seeM}let io=y=>{let D=T.results[O.result];return D.limits?.[y.p.m]??D.limit??1e30},Ts=y=>O.result>=0&&!!y.src.res?.[O.result];function yr(y){let D=T?.results?.[y];if(O.result=D?y:-1,D){_.lo.value=D.lo,_.hi.value=D.hi;let I=new Set;for(let X of V){let me=X.src.res?.[y],Ce=X.g;if(!me||I.has(Ce))continue;I.add(Ce);let Ye=Ce.geom.getAttribute("rv")||Ce.geom.setAttribute("rv",new nn(new Float32Array(Ce.from.length),1)).getAttribute("rv");for(let ke=0;ke<Ce.from.length;ke++)Ye.array[ke]=me[Ce.from[ke]];Ye.needsUpdate=!0;let Xe=Ce.geom.getAttribute("rd")||Ce.geom.setAttribute("rd",new nn(new Float32Array(3*Ce.from.length),3)).getAttribute("rd"),qe=X.src.mov?.[y];for(let ke=0;ke<Ce.from.length;ke++)for(let Ze=0;Ze<3;Ze++)Xe.array[3*ke+Ze]=qe?qe[3*Ce.from[ke]+Ze]:0;Xe.needsUpdate=!0}}return D?.bends||(O.bend=!1),_.amp.value=O.bend?D.amp||1:0,Ot(),O.result}function Gs(y){return O.bend=!!y,yr(O.result),O.bend}function Qd(y,D){if(O.result<0)return null;let I=Un(y,D);if(!I||!Ts(I.it)||!I.h.face||O.axis!=="off"&&I.h.face.normal.clone().transformDirection(I.it.mesh.matrixWorld).dot(Wn.ray.direction)>0)return null;let X=I.it.g.geom,me=X.getAttribute("position"),Ce=X.getAttribute("rv"),Ye=I.h.face,Xe=I.it.mesh.worldToLocal(I.h.point.clone()),qe=new pt,ke=[Ye.a,Ye.b,Ye.c].map(Ze=>new pt().fromBufferAttribute(me,Ze));return Ei.getBarycoord(Xe,...ke,qe)?qe.x*Ce.getX(Ye.a)+qe.y*Ce.getX(Ye.b)+qe.z*Ce.getX(Ye.c):null}function Ot(){let y=O.axis!=="off";O.under&&V.every(I=>I.on)&&(O.under=!1,ze("side","empty"));for(let I of V){ls(I,O.explode,I.off),I.holder.matrix.makeTranslation(I.off.x,I.off.y,I.off.z),I.body&&I.holder.matrix.premultiply(I.body.M),I.holder.matrixWorldNeedsUpdate=!0,I.holder.visible=ln(I);let X=I.gh&&!I.vg?Se(I.gh):null;I.mesh.material=I.vg?vn(I):X?X.face:I.see?Pi(I):I.vc?I.vcM:Ts(I)?k(io(I)):I.mat,X&&!I.gp&&(I.gp=new Jt(I.g.geom,X.pre),I.gp.renderOrder=20,I.inner.add(I.gp)),I.gp&&(I.gp.visible=!!X,X&&(I.gp.material=X.pre)),I.mesh.renderOrder=X?21:I.p.a<1?2:0,I.line.material=X?X.line:H,I.line.renderOrder=X?22:1,I.line.visible=X?!O.photo:O.edges&&!O.photo&&I.p.a>=1&&!I.see&&!I.vg&&!(I.vc&&I.noLine)&&!(O.bend&&Ts(I)),I.line.visible&&I.line.geometry===ym&&(I.line.geometry=I.g.edgesOf()),I.soft&&(I.soft.visible=I.line.visible&&O.tangent&&!X),I.sb.visible=I.sf.visible=y&&dn(I),I.cap.visible=y&&dn(I)}for(let{body:I,holder:X}of xt.values())I&&(X.matrix.copy(I.M),X.matrixWorldNeedsUpdate=!0);(qt.some(I=>!ln(V[I.k]))||Nn&&!ln(V[Nn.k]))&&(qt=qt.filter(I=>ln(V[I.k])),Nn&&!ln(V[Nn.k])&&(Nn=null),Rn(),ze("selection",qt));let D=new Map(V.map(I=>[I.p.n,ln(I)]));for(let I of b.children)I.visible=D.has(I.userData.n)?D.get(I.userData.n):!O.under;if(!y)p.normal.set(0,0,-1),p.constant=1e9,Pe.visible=xe.visible=!1;else{m.updateMatrixWorld(!0);let I=new xn().setFromObject(m),X=O.normal,me=1/0,Ce=-1/0;for(let Ze=0;Ze<8;Ze++){let ut=X.x*(Ze&1?I.max.x:I.min.x)+X.y*(Ze&2?I.max.y:I.min.y)+X.z*(Ze&4?I.max.z:I.min.z);me=Math.min(me,ut),Ce=Math.max(Ce,ut)}ge=[me-.5,Ce+.5];let Ye=Math.min(Math.max(O.at,ge[0]),ge[1]),Xe=O.flip?-1:1;p.normal.copy(X).multiplyScalar(Xe),p.constant=-Xe*Ye;let qe=X.clone().multiplyScalar(Ye),ke=qe.clone().add(p.normal);for(let Ze of V)Ze.cap.position.copy(qe),Ze.cap.lookAt(ke);cancelAnimationFrame(so),so=requestAnimationFrame(()=>Ws(Ye))}Mt()}let so=0,ro=new Float32Array(0),eh=new Et,cs=new pt;function Ws(y){let D=(I,X)=>{I.geometry.dispose(),I.geometry=hl(X.slice()),I.visible=O.axis!=="off"&&X.length>0};ro=ds(y,I=>ln(I)&&!I.gh),D(Pe,ro),D(xe,V.some(I=>I.gh)?ds(y,I=>ln(I)&&I.gh):new Float32Array(0)),ae=!0}function ds(y,D){let I=O.normal,X=new Float32Array(65536),me=0,Ce=(qe,ke,Ze,ut,bt,lt)=>{let at=ut/(ut-bt);X[me++]=qe[ke]+(qe[Ze]-qe[ke])*at+lt.x,X[me++]=qe[ke+1]+(qe[Ze+1]-qe[ke+1])*at+lt.y,X[me++]=qe[ke+2]+(qe[Ze+2]-qe[ke+2])*at+lt.z},Ye=new Et,Xe=new pt;for(let qe of V){if(!D(qe))continue;let ke=qe.holder.matrix;Ye.copy(ke).invert(),Xe.copy(I).transformDirection(Ye);let Ze=Xe.x,ut=Xe.y,bt=Xe.z,lt=new pt().setFromMatrixPosition(ke),at=me,it=qe.world,_t=qe.idx,Ut={x:0,y:0,z:0},un=y-I.dot(lt);for(let yt=0;yt<_t.length;yt+=3){let Vt=_t[yt]*3,Zt=_t[yt+1]*3,Fn=_t[yt+2]*3,ci=it[Vt]*Ze+it[Vt+1]*ut+it[Vt+2]*bt-un,Ui=it[Zt]*Ze+it[Zt+1]*ut+it[Zt+2]*bt-un,ks=it[Fn]*Ze+it[Fn+1]*ut+it[Fn+2]*bt-un,Ni=ci>0,ps=Ui>0,ms=ks>0;if(!(Ni===ps&&ps===ms)){if(me+9>X.length){let rn=new Float32Array(X.length*2);rn.set(X),X=rn}Ni!==ps&&Ce(it,Vt,Zt,ci,Ui,Ut),ps!==ms&&Ce(it,Zt,Fn,Ui,ks,Ut),ms!==Ni&&Ce(it,Fn,Vt,ks,ci,Ut)}}if(!ke.equals(eh))for(let yt=at;yt<me;yt+=3)cs.set(X[yt],X[yt+1],X[yt+2]).applyMatrix4(ke),X[yt]=cs.x,X[yt+1]=cs.y,X[yt+2]=cs.z}return X.subarray(0,me)}function $s(y){if(!y||y.axis==="off"){let D=oi,I=O.axis!=="off"&&D&&ei&&K.q.angleTo(ei)<.001;oi=null,O.axis="off",O.preset=-1,I&&(K.q.copy(D.q),K.target.copy(D.t),K.dist=D.d,O.ortho=D.o),Ot(),I&&De();return}O.axis==="off"&&(oi={q:K.q.clone(),t:K.target.clone(),d:K.dist,o:O.ortho},ei=null),y.normal?(O.normal.set(...y.normal).normalize(),O.axis="n"):(O.axis=y.axis,O.normal.copy(Tt["xyz".indexOf(y.axis)])),O.at=y.at??0,O.preset=y.preset??-1,O.flip=y.flip??O.normal.z>.9,Ot(),y.face!==!1&&Xi(!0)}function th(y){let D=T?.views?.[y];if(!D)return!1;let I=T.out===-1?-1:1;if(D.normal)$s({normal:D.normal,at:D.at||0,flip:D.flip,preset:y});else if(D.k==="c")$s({normal:[0,0,1],at:D.z,flip:I>=0,preset:y});else{let X=(D.deg??90)*Zr/180;$s({normal:[Math.sin(X),-Math.cos(X),0],at:0,flip:I<=0,preset:y})}return!0}let Wn=new Fr;function Un(y,D,I=!1){let X=i.getBoundingClientRect();Wn.setFromCamera({x:(y-X.left)/X.width*2-1,y:-(D-X.top)/X.height*2+1},a);let me=V.filter(qe=>dn(qe)||I&&qe.vg),Ce=Wn.intersectObjects(me.map(qe=>qe.mesh),!1).filter(qe=>p.distanceToPoint(qe.point)>=-1e-6),Ye=qe=>me.find(ke=>ke.mesh===qe.object),Xe=Ce.find(qe=>Ye(qe).p.a>=1)||Ce[0];return Xe?{h:Xe,it:Ye(Xe)}:null}function nh(y){typeof y=="string"&&(y=V.find(D=>D.p.n===y)||null),typeof y=="number"&&(y=V[y]||null),wi(y?[{k:y.k,kind:"part"}]:[])}let qt=[],Nn=null,Li=[],ia=(y,D)=>y&&D&&y.k===D.k&&y.kind===D.kind&&y.i===D.i&&(y.kind!=="point"||y.p.every((I,X)=>Math.abs(I-D.p[X])<1e-6)),oo=y=>{if(y._segs)return y._segs;let D=y.edges||y.crease||new Float32Array(0),I=y.soft||new Float32Array(0),X=new Float32Array(D.length+I.length);return X.set(D),X.set(I,D.length),y._segs=X},ao=(y,D)=>{let I=y.edgeInfo;if(!I)return-1;let X=0,me=I.length-1;for(;X<me;){let Ce=X+me+1>>1;I[Ce].t0<=D?X=Ce:me=Ce-1}return X},sa=new Et,li=new pt,qs=new pt;function ra(y,D){let I=Un(y,D);if(!I)return null;let X=I.it,me=X.src,Ce=i.getBoundingClientRect(),Ye=y-Ce.left,Xe=D-Ce.top,qe=I.h.face&&I.h.face.normal.clone().transformDirection(X.mesh.matrixWorld).dot(Wn.ray.direction)>0;if(O.axis!=="off"&&qe)return{k:X.k,kind:"part",cut:!0};let ke=oo(me),Ze=X.mesh.matrixWorld,ut=I.h.distance+.01*K.R;sa.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Ze);let bt=(yt,Vt)=>(li.set(ke[yt],ke[yt+1],ke[yt+2]).applyMatrix4(sa),Vt[0]=(li.x+1)/2*Ce.width,Vt[1]=(1-li.y)/2*Ce.height,li.z<=1),lt=yt=>(qs.set(ke[yt],ke[yt+1],ke[yt+2]).applyMatrix4(Ze),qs.distanceTo(Wn.ray.origin)<=ut&&p.distanceToPoint(qs)>=-1e-6),at={d:5,s:-1,end:null},it=[0,0],_t=[0,0],Ut=O.tangent?ke.length:(me.edges||me.crease||ke).length;if(me.edgeInfo){for(let yt of me.edgeInfo)for(let Vt of[yt.t0*6,(yt.t0+yt.n)*6-3]){if(Vt>=Ut||!bt(Vt,it))continue;let Zt=Math.hypot(it[0]-Ye,it[1]-Xe);Zt<7&&(!at.end||Zt<at.dEnd)&&lt(Vt)&&(qs.set(ke[Vt],ke[Vt+1],ke[Vt+2]).applyMatrix4(Ze),at.end=qs.toArray().map(Fn=>+Fn.toFixed(5)),at.dEnd=Zt)}if(at.end)return{k:X.k,kind:"point",p:at.end};for(let yt=0;yt<Ut;yt+=6){if(!bt(yt,it)||!bt(yt+3,_t))continue;let Vt=_t[0]-it[0],Zt=_t[1]-it[1],Fn=Vt*Vt+Zt*Zt,ci=Fn?Math.max(0,Math.min(1,((Ye-it[0])*Vt+(Xe-it[1])*Zt)/Fn)):0,Ui=Math.hypot(it[0]+ci*Vt-Ye,it[1]+ci*Zt-Xe);Ui<at.d&&(lt(yt)||lt(yt+3))&&(at={d:Ui,s:yt/6})}if(at.s>=0)return{k:X.k,kind:"edge",i:ao(me,at.s)}}let un=Dd(me);return{k:X.k,kind:"face",i:un.tri[I.h.faceIndex]}}function lo(y){let D=V[y.k];if(!D)return null;let I=D.src,X=D.mesh.matrixWorld,me=D.p.n,Ce=(lt,at=0)=>new pt(lt[at],lt[at+1],lt[at+2]).applyMatrix4(X),Ye=(lt,at)=>new pt(lt[at],lt[at+1],lt[at+2]).transformDirection(X),Xe=(lt,at)=>{let it=new Float32Array(at.length*3);return at.forEach((_t,Ut)=>{li.set(lt[3*_t],lt[3*_t+1],lt[3*_t+2]).applyMatrix4(X),it[3*Ut]=li.x,it[3*Ut+1]=li.y,it[3*Ut+2]=li.z}),it};if(y.kind==="point")return{kind:"point",name:me,p:new pt(...y.p)};if(y.kind==="part"){let lt=I.pos,at=new Float32Array(lt.length);for(let it=0;it<lt.length;it+=3)li.set(lt[it],lt[it+1],lt[it+2]).applyMatrix4(X),at[it]=li.x,at[it+1]=li.y,at[it+2]=li.z;return{kind:"part",name:me,...mm(at,I.idx),pts:at}}if(y.kind==="face"){let lt=Dd(I).list[y.i];if(!lt)return null;let at=new Set;_m(lt,Ut=>{at.add(I.idx[3*Ut]),at.add(I.idx[3*Ut+1]),at.add(I.idx[3*Ut+2])});let it=lt.v,_t={kind:"face",name:me,type:lt.type,area:lt.size,pts:Xe(I.pos,[...at])};return lt.type==="p"?Object.assign(_t,{o:Ce(it),n:Ye(it,3)}):lt.type==="c"?Object.assign(_t,{o:Ce(it),d:Ye(it,3),r:it[6],inner:!!it[7]}):lt.type==="k"?Object.assign(_t,{o:Ce(it),d:Ye(it,3),half:it[6],inner:!!it[7]}):lt.type==="s"?Object.assign(_t,{o:Ce(it),r:it[3],inner:!!it[4]}):lt.type==="t"&&Object.assign(_t,{o:Ce(it),d:Ye(it,3),R:it[6],r:it[7]}),_t}let qe=I.edgeInfo?.[y.i];if(!qe)return null;let ke=oo(I),Ze=[];for(let lt=qe.t0;lt<qe.t0+qe.n;lt++)Ze.push(2*lt,2*lt+1);let ut=qe.v,bt={kind:"edge",name:me,type:qe.type,length:qe.size,pts:Xe(ke,Ze)};return qe.type==="l"?Object.assign(bt,{a:Ce(ut),b:Ce(ut,3)}):qe.type==="c"&&Object.assign(bt,{o:Ce(ut),d:Ye(ut,3),r:ut[6]}),bt}function hn(y,D){let I=V[y.k];if(!ln(I)||I.vg||I.gh)return null;if(y.kind==="part"){let X=new Jt(I.g.geom,D?ot:ye);return X.renderOrder=5,[I,X]}if(y.kind==="face"){let X=Dd(I.src).list[y.i];if(!X)return null;let me=I.g.geom,Ce=me.index.array,Ye=X.tris?X.tris.length:X.n,Xe=new Uint32Array(Ye*3),qe=0;_m(X,ut=>{Xe[qe++]=Ce[3*ut],Xe[qe++]=Ce[3*ut+1],Xe[qe++]=Ce[3*ut+2]});let ke=new pn;ke.setAttribute("position",me.attributes.position),ke.setAttribute("normal",me.attributes.normal),ke.setIndex(new nn(Xe,1));let Ze=new Jt(ke,D?ot:ye);return Ze.renderOrder=5,Ze.userData.own=!0,[I,Ze]}if(y.kind==="edge"){let X=I.src.edgeInfo?.[y.i];if(!X)return null;let me=new Ms(hl(oo(I.src).slice(X.t0*6,(X.t0+X.n)*6)),D?Ve:We);return me.renderOrder=6,me.frustumCulled=!1,me.userData.own=!0,[I,me]}return null}function Rn(){for(let D of Li)if(D.parent?.remove(D),D.userData.own){let I=D.geometry;I.index&&(I.deleteAttribute("position"),I.deleteAttribute("normal")),I.dispose()}Li.length=0;let y=new Set(qt.filter(D=>D.kind!=="part").map(D=>D.k));for(let D of qt)D.kind==="part"&&y.delete(D.k);for(let D of y){let I=V[D];if(ln(I)&&!I.vg&&!I.gh&&!Ts(I)){let X=new Jt(I.g.geom,$);X.renderOrder=4,I.inner.add(X),Li.push(X)}}for(let[D,I]of[...qt.map(X=>[X,!1]),...Nn&&!(Nn.kind==="face"&&Ts(V[Nn.k]))&&!qt.some(X=>ia(X,Nn))?[[Nn,!0]]:[]]){let X=hn(D,I);X&&(X[0].inner.add(X[1]),Li.push(X[1]))}le=qt.length===1&&qt[0].kind==="part"?V[qt[0].k]:null,ae=!0}function wi(y){qt=y.filter(I=>V[I.k]),Rn(),ze("selection",qt);let D=qt.length?V[qt[qt.length-1].k]:null;ze("select",D?{name:D.p.n,group:D.p.g,index:D.k}:null)}function xl(y){if(!y)return;let D=qt.findIndex(I=>ia(I,y));wi(D>=0?qt.filter((I,X)=>X!==D):[...qt,y])}function br(y){ia(y,Nn)||!y&&!Nn||(Nn=y,Rn(),ze("hover",y))}let oa=y=>{let D=i.getBoundingClientRect(),I=y.clone().project(a);return[(I.x+1)/2*D.width,(1-I.y)/2*D.height]};function yl(y,D,I){let X=i.getBoundingClientRect(),me=y-X.left,Ce=D-X.top,Ye=Un(y,D),Xe=null,qe=!1,ke=!1;if(O.axis!=="off"&&Ye){let Ze=Wn.ray.intersectPlane(p,new pt);Ze&&Ze.distanceTo(Wn.ray.origin)<Ye.h.distance-1e-6&&Ye.h.face.normal.clone().transformDirection(Ye.h.object.matrixWorld).dot(Wn.ray.direction)>0&&(Xe=Ze,qe=!0)}if(!Xe&&Ye&&(Xe=Ye.h.point.clone()),!Xe)return null;if(!I){let Ze=10,ut=null,bt=12*Ke(),lt=_t=>{let[Ut,un]=oa(_t),yt=Math.hypot(Ut-me,un-Ce);yt<Ze&&(Ze=yt,ut=_t)};if(Ye&&!qe){let _t=Ye.h.object.geometry.attributes.position,Ut=Ye.h.face;for(let un of[Ut.a,Ut.b,Ut.c])lt(new pt().fromBufferAttribute(_t,un).applyMatrix4(Ye.h.object.matrixWorld))}let at=Pe.visible&&ro.length?ro:null,it=(_t,Ut)=>_t.set(at[3*Ut],at[3*Ut+1],at[3*Ut+2]);if(at)for(let _t=0;_t<at.length/3;_t++){let Ut=it(new pt,_t);Ut.distanceTo(Xe)<bt&&lt(Ut)}if(!ut&&at){let _t=bt,Ut=new pt,un=new pt,yt=new pt,Vt=new pt;for(let Zt=0;Zt+1<at.length/3;Zt+=2){it(Ut,Zt),it(un,Zt+1),Vt.subVectors(un,Ut);let Fn=Math.max(0,Math.min(1,Vt.lengthSq()?yt.subVectors(Xe,Ut).dot(Vt)/Vt.lengthSq():0));yt.copy(Ut).addScaledVector(Vt,Fn);let ci=yt.distanceTo(Xe);ci<_t&&(_t=ci,ut=yt.clone())}}ut&&(Xe=ut.clone(),ke=!0)}return{p:Xe,part:Ye?Ye.it.p.n:"",onCut:qe,snapped:ke}}function bl(y){for(;b.children.length;)b.remove(b.children[0]);for(let ut of V)ut.mat=ut.base,ut.mesh.material=ut.base;if(!y)return Ot(),null;let D=ut=>ut.h||JSON.stringify([ut.m,ut.x,ut.c]),I=ut=>{let bt={};return ut.map(lt=>{let at=lt.g+"/"+lt.n;return bt[at]=(bt[at]||0)+1,[at+"#"+bt[at],lt]})},X=I(T.parts),me=I(y.parts),Ce=new Map(X.map(([ut,bt])=>[bt,ut])),Ye=new Map(me),Xe=new Map(X),qe=0,ke=0;for(let ut of V){let bt=Ye.get(Ce.get(ut.p));(!bt||D(bt)!==D(ut.p)||!ut.p.h&&y.meshes[bt.m]?.pos.length!==T.meshes[ut.p.m].pos.length)&&(ut.mat=Oe,ut.mesh.material=Oe,qe++)}let Ze=bm(y);for(let[ut,bt]of me){let lt=Xe.get(ut);if(lt&&D(lt)===D(bt)&&(bt.h||y.meshes[bt.m].pos.length===T.meshes[lt.m].pos.length))continue;ke++;let at=new wn,it=new wn;bt.x&&(it.matrixAutoUpdate=!1,it.matrix.set(...bt.x));let _t=new Jt(Ze[bt.m].geom,$e);_t.renderOrder=3,it.add(_t),at.add(it),at.userData.n=bt.n,b.add(at)}return Ot(),{added:qe,removed:ke}}let _l=(y,D)=>{let I=i.getBoundingClientRect(),X=Math.max(28,.08*Math.min(I.width,I.height));return y-I.left<X||I.right-y<X||D-I.top<X||I.bottom-D<X},co=(y,D)=>{let I=i.getBoundingClientRect();return Math.atan2(D-I.top-I.height/2,y-I.left-I.width/2)},Xs=y=>Math.atan2(Math.sin(y),Math.cos(y)),Ys=(y,D)=>{let I=la()?null:Un(y,D);return I?I.h.point.clone():null},kn=null,As=null,_r=!1,Ht=null,Cs=null;function ih(y,D){let I=i.getBoundingClientRect(),X=Math.abs(D.x-y.x),me=Math.abs(D.y-y.y);if(X<6||me<6)return;let Ce=(y.x+D.x)/2,Ye=(y.y+D.y)/2,Xe=Ys(Ce,Ye);zt(I.left+I.width/2-Ce,I.top+I.height/2-Ye,Xe),Gt(Math.max(X/I.width,me/I.height),I.left+I.width/2,I.top+I.height/2,Xe&&Xe.clone())}let bn=new Map,$n=null,Zs=0,js=0,aa=0,Rs=0,Js=null,ho=0,la=()=>(T?._tris||0)>(e.hoverLimit??1e7);function sh(y,D){Js=[y,D],!(ho||e.hover===!1)&&(ho=requestAnimationFrame(()=>{ho=0,!(!Js||bn.size||la())&&br(ra(...Js))}))}let hs=e.rim!==!1;i.addEventListener("contextmenu",y=>y.preventDefault()),i.addEventListener("pointerdown",y=>{y.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(y.pointerId)}catch{}if(bn.set(y.pointerId,{x:y.clientX,y:y.clientY}),Zs=0,Rs=y.button,bn.size===1&&_r&&y.button===0){$n="box",Ht={x:y.clientX,y:y.clientY},Cs=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(Cs);return}if(bn.size===1&&($n=y.button===1||y.shiftKey||y.button===2&&(y.ctrlKey||y.metaKey)?"pan":y.altKey||hs&&_l(y.clientX,y.clientY)?"roll":"orbit"),bn.size===1)$n!=="roll"&&(kn=Ys(y.clientX,y.clientY));else{$n="pinch";let D=[...bn.values()];js=Math.hypot(D[0].x-D[1].x,D[0].y-D[1].y),aa=Math.atan2(D[1].y-D[0].y,D[1].x-D[0].x)}n.classList.toggle("cv-rolling",$n==="roll")}),i.addEventListener("mousedown",y=>{y.button===1&&y.preventDefault()});let wl=(y,D)=>{ti={x:y,y:D}},ti=null,us=null,ca=null,da=0;window.addEventListener("keydown",wr),window.addEventListener("keyup",wr),window.addEventListener("blur",ai);function wr(y){y.key==="Alt"&&(ti&&y.preventDefault(),y.type==="keyup"&&ai())}i.addEventListener("pointermove",y=>{wl(y.clientX,y.clientY),Ft.length&&!bn.size&&(y.altKey?da||(da=requestAnimationFrame(()=>{da=0,ti&&Ft.length&&!Un(ti.x,ti.y,!0)&&ai()})):ai());let D=bn.get(y.pointerId);if(!D){bn.size||(hs&&n.classList.toggle("cv-rim",_l(y.clientX,y.clientY)),y.pointerType==="mouse"&&sh(y.clientX,y.clientY));return}let I=y.clientX-D.x,X=y.clientY-D.y,me=co(D.x,D.y);if(D.x=y.clientX,D.y=y.clientY,Zs+=Math.abs(I)+Math.abs(X),$n==="box"){let Ce=n.getBoundingClientRect();Object.assign(Cs.style,{left:Math.min(Ht.x,D.x)-Ce.left+"px",top:Math.min(Ht.y,D.y)-Ce.top+"px",width:Math.abs(D.x-Ht.x)+"px",height:Math.abs(D.y-Ht.y)+"px"})}else if($n==="orbit")Es(-I*.0075,-X*.0075,kn);else if($n==="roll")Ii(Xs(co(D.x,D.y)-me));else if($n==="pan")zt(I,X,kn);else if($n==="pinch"&&bn.size>=2){let Ce=[...bn.values()],Ye=Math.hypot(Ce[0].x-Ce[1].x,Ce[0].y-Ce[1].y),Xe=Math.atan2(Ce[1].y-Ce[0].y,Ce[1].x-Ce[0].x);Ii(Xs(Xe-aa)),aa=Xe,zt(I/2,X/2),js>0&&Ye>0&&Gt(js/Ye,(Ce[0].x+Ce[1].x)/2,(Ce[0].y+Ce[1].y)/2),js=Ye}}),i.addEventListener("pointerleave",()=>{bn.size||n.classList.remove("cv-rim"),Js=null,ti=null,ai(),br(null)});let ha=y=>{if(!bn.has(y.pointerId))return;if($n==="box"){let I=bn.get(y.pointerId);bn.delete(y.pointerId);try{i.releasePointerCapture(y.pointerId)}catch{}Cs?.remove(),Cs=null,$n=null,Sl.zoomBox(!1),y.type==="pointerup"&&ih(Ht,I);return}let D=bn.size===1&&Zs<6&&y.type==="pointerup";bn.delete(y.pointerId);try{i.releasePointerCapture(y.pointerId)}catch{}$n=bn.size===1?"orbit":null,kn=null,n.classList.remove("cv-rolling"),D&&Rs===1?us&&y.timeStamp-us.t<450&&Math.hypot(y.clientX-us.x,y.clientY-us.y)<8?(us=null,Qn()):us={x:y.clientX,y:y.clientY,t:y.timeStamp}:us=null,D&&Rs===2?ze("menu",{x:y.clientX,y:y.clientY}):D&&Rs===0&&ze("tap",{x:y.clientX,y:y.clientY,shift:y.shiftKey,ctrl:y.ctrlKey||y.metaKey})};i.addEventListener("pointerup",ha),i.addEventListener("pointercancel",ha),i.addEventListener("lostpointercapture",ha),i.addEventListener("wheel",y=>{if(y.altKey&&!y.ctrlKey&&!y.metaKey){y.preventDefault();let I=y.deltaY||y.deltaX;if(!I)return;let X=ca;if(!X||y.timeStamp-X.t>150||Math.sign(I)!==X.s)ca={t:y.timeStamp,s:Math.sign(I),sum:0,last:y.timeStamp};else{if(X.t=y.timeStamp,X.sum+=Math.abs(I)*(y.deltaMode===1?16:1),X.sum<60||y.timeStamp-X.last<90)return;X.sum=0,X.last=y.timeStamp}yn(y.clientX,y.clientY,I>0);return}if(e.wheel==="ctrl"&&!y.ctrlKey&&!y.metaKey&&!document.fullscreenElement?.contains(n))return;y.preventDefault();let D=y.deltaY*(y.deltaMode===1?16:y.deltaMode===2?120:1);(!As||Math.hypot(y.clientX-As.x,y.clientY-As.y)>3||y.timeStamp-As.t>400)&&(As={x:y.clientX,y:y.clientY,p:Ys(y.clientX,y.clientY)}),As.t=y.timeStamp,Gt(Math.exp(Math.max(-150,Math.min(150,D))*(y.ctrlKey?.012:.0016)),y.clientX,y.clientY,As.p)},{passive:!1}),i.addEventListener("dblclick",()=>{O.axis!=="off"&&(O.flip=!O.flip,Ot(),Xi())});for(let[y,D]of[[H,1.1],[W,1],[fe,1.8],[We,3],[Ve,2.5]])Q.set(y,D);let ua=()=>{let y=n.clientWidth,D=n.clientHeight;if(!y||!D)return;t.setSize(y,D,!1);let I=t.getDrawingBufferSize(new mt);for(let X of q)X.resolution.copy(I),X.linewidth=(Q.get(X)||1)*A();De()},In=new ResizeObserver(ua);In.observe(n),function y(){et||(requestAnimationFrame(y),ae&&(ae=!1,t.render(s,a),ze("frame")))}(),ua();let Di=y=>+y.toFixed(4),fs=()=>{let y=new Map;for(let D of V)D.gh&&y.set(D.gh,[...y.get(D.gh)||[],D.k]);return y.size?[...y]:void 0};function fa(){return{q:K.q.toArray().map(Di),t:K.target.toArray().map(Di),d:Di(K.dist),o:O.ortho?1:0,e:O.edges?1:0,te:O.tangent?1:0,ph:O.photo?1:0,r:T?.results?.length?O.result:void 0,x:Di(O.explode),s:O.axis==="off"?null:{n:O.normal.toArray().map(Di),at:Di(O.at),f:O.flip?1:0,p:O.preset},hide:V.filter(y=>!y.on).map(y=>y.k),see:V.filter(y=>y.see).map(y=>y.k),gh:fs(),pose:S()?Object.fromEntries(R.filter(y=>y.joint).map(y=>[y.n,Di(y.q)])):void 0}}function Ml(y){if(y){if(y.s!==void 0&&(oi=null),y.q&&K.q.fromArray(y.q).normalize(),y.t&&K.target.fromArray(y.t),y.d&&(K.dist=y.d),y.o!==void 0&&(O.ortho=!!y.o),y.e!==void 0&&(O.edges=!!y.e),y.te!==void 0&&(O.tangent=!!y.te),y.x!==void 0&&(O.explode=y.x),y.hide){let D=new Set(y.hide);for(let I of V)I.on=!D.has(I.k)}if(y.see){let D=new Set(y.see);for(let I of V)I.see=D.has(I.k)}for(let D of V)D.gh=0;for(let[D,I]of y.gh||[])for(let X of I)V[X]&&(V[X].gh=D);for(let D of R)D.joint&&(D.q=y.pose?.[D.n]??D.joint.home??0);ve(),y.r!==void 0&&y.r!==O.result&&yr(y.r),y.s?(O.normal.fromArray(y.s.n),O.axis="n",O.at=y.s.at,O.flip=!!y.s.f,O.preset=y.s.p??-1):y.s===null&&(O.axis="off"),y.ph!==void 0&&!!y.ph!==O.photo&&Ie(!!y.ph),Ot(),De()}}let Sl={THREE:Cu,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return T},get items(){return V},state:O,cam:K,clip:p,cutLines:Pe,cutFaint:xe,get cutRange(){return ge},edgeMat:H,load(y,D={}){Yi(y,!!D.keepView)},view:Tn,fit:Qn,snap:gi,turn:Es,roll:Ii,pan:zt,zoom:Gt,faceCut:Xi,section:$s,preset:th,place:De,tint:Ne,get beforeCut(){return oi},set beforeCut(y){oi=y},setExplode(y){O.explode=+y||0,Ot(),De()},setEdges(y){O.edges=!!y,Ot()},setTangent(y){O.tangent=!!y,Ot()},setPhoto:Ie,setOrtho(y){O.ortho=!!y,De()},setCut(y){O.at=y,O.preset=-1,Ot()},flipCut(){O.flip=!O.flip,Ot()},show(y,D=!0){let I=new Set([].concat(y));for(let X of V)(I.has(X.p.n)||I.has(X.k))&&(X.on=D);Ot()},showAll(){for(let y of V)y.on=!0;Ot()},setSeeThrough(y,D){for(let I of[].concat(y))V[I]&&(V[I].see=!!D);Ot()},clearSeeThrough(){for(let y of V)y.see=!1;Ot()},get zoomBoxArmed(){return _r},emit:ze,get hovered(){return Nn},get bodies(){return R},get joints(){return R.filter(y=>y.joint).map(y=>({n:y.joint.n||y.n,body:y.n,q:y.q,lo:y.joint.lo??-180,hi:y.joint.hi??180,home:y.joint.home??0,type:y.joint.type||"turn"}))},match:Ue,pathOf:Yo,ghost:Je,unghost:ct,setPartColor:dt,setBodyNudge:kt,addLayer:Yt,clearModuleLook:vt,plainly:fn,onFrame:Cn,setInset:Ae,get inset(){return{...ie}},get layers(){return[...xt.keys()]},standard:M,lookFrom:gn,freeSize:An,spanNow:as,frameAt:ri,setPose:Fe,get moving(){return be},setJoint:ee,resetPose(){for(let y of R)y.joint&&(y.q=y.joint.home??0);ve(),Ot(),De(),ze("pose",null)},zoomBox(y=!0){_r=!!y,n.classList.toggle("cv-boxing",_r)},only(y){let D=new Set([].concat(y));for(let I of V)I.on=D.has(I.p.n)||D.has(I.k);Ot()},refresh:Ot,shown:ln,get under(){return O.under},setUnder(y){return y&&V.every(D=>D.on)?!1:(!!y!==O.under&&(ai(),O.under=!!y,Ot(),ze("side",O.under?"under":"up")),!0)},ghostStep(y){return ti?yn(ti.x,ti.y,y):!1},clearGhosts:ai,get ghosts(){return Ft.map(y=>y.k)},setResult:yr,setBend:Gs,valueAt:Qd,limitOf:io,resultOn:Ts,select:nh,hitAt:Un,pointAt:yl,pickAt:ra,toScreen:oa,perPixel:Ke,compare:bl,getState:fa,setState:Ml,theme:He,get picked(){return le},get selection(){return qt},setSelection:wi,toggle:xl,hover:br,entity:lo,marks:Li,facesOf:Dd,clearSelection(){wi([])},on(y,D){return(Ge[y]||(Ge[y]=[])).push(D),()=>{Ge[y]=Ge[y].filter(I=>I!==D)}},redraw(){ae=!0},renderNow(){t.render(s,a)},dispose(){et=!0,window.removeEventListener("keydown",wr),window.removeEventListener("keyup",wr),window.removeEventListener("blur",ai),In.disconnect(),t.dispose(),i.remove()}};return Sl}var __=2*Math.PI;function w_(n,e,t=0){if(n.q){let r=n.q.length,o=(e%1+1)%1*r,a=Math.floor(o)%r;return n.q[a]+(n.q[(a+1)%r]-n.q[a])*(o-Math.floor(o))}let i=Math.sin(__*(n.x||1)*e+(n.ph||0)*Math.PI/180),s=n.k?Math.tanh(n.k*i)/Math.tanh(n.k):i;return(n.c??t)+(n.a||0)*s}function M_(n,e,t={}){return Object.fromEntries(Object.entries(n.joints||{}).map(([i,s])=>[i,w_(s,e,t[i])]))}var Lu=[.25,.5,1,2];function Mm({v:n,view:e,host:t,el:i,btn:s,ibtn:r,press:o,compact:a}){let l=[],u=null,h=null,d=!1,p=0,m=1,c=0,b={},g=!1,f=s("","Play or pause. Paused, the pose stays: turn it, cut it, measure it",{class:"cv-playbtn","data-key":"Shift+Space","aria-pressed":"false",onclick:()=>Q()}),v=i("i",{"aria-hidden":"true"}),M=i("span");f.append(v,M);let _=i("select",{"aria-label":"Motion",hidden:!0,onchange:()=>{w(l[+_.value]),h!==null&&F(h)}}),L=i("input",{type:"range",min:0,max:1,step:.001,value:0,"aria-label":"Where in the cycle","data-tip":"Where in the cycle: drag to look at one moment",oninput:()=>{W(),F(+L.value)}}),k=s("1\xD7","Speed: click for the next one",{class:"cv-rate",onclick:()=>{m=Lu[(Lu.indexOf(m)+1)%Lu.length],E()}}),A=r("undo","Back to rest: every joint as in the file",{label:"Back to rest",onclick:()=>{W(),h=null,n.resetPose(),E()}}),C=i("div",{class:"cv-play",role:"group","aria-label":"Motion",hidden:!0},f,...a?[]:[_,L,k,A]);e.append(C);function E(){let q=!!l.length;C.hidden=!q,t.classList.toggle("cv-hasplay",q),q&&(o(f,d),f.classList.toggle("on",d),M.textContent=l.length>1&&!a?d?"Pause":"Play":u.n,f.setAttribute("aria-label",(d?"Pause: ":"Play: ")+u.n),u.note&&(f.dataset.tip=u.note),L.value=h??0,k.textContent=m+"\xD7",A.disabled=h===null)}function w(q){u=q,b=Object.fromEntries(n.joints.map(ce=>[ce.body,ce.home])),_.value=l.indexOf(q),E()}function F(q){h=(q%1+1)%1,g=!0,n.setPose(M_(u,h,b)),g=!1,L.value=h,A.disabled=!1}function G(q){if(!d)return;c=requestAnimationFrame(G);let ce=Math.min(100,q-p)/1e3;p=q,F(h+ce*(u.hz||.5)*m)}function H(){!u||d||(d=!0,h??(h=0),p=performance.now(),c=requestAnimationFrame(G),E())}function W(){d&&(d=!1,cancelAnimationFrame(c),n.refresh(),E())}function Q(){d?W():H()}return n.on("pose",()=>{g||(W(),h=null,E())}),{load(q,ce){let te=new Set(n.joints.map($e=>$e.body)),we=u?.n,Se=d,Oe=h;if(l=(ce||q.motions||[]).filter($e=>{let rt=Object.keys($e.joints||{}).filter(ne=>!te.has(ne));return rt.length&&console.warn(`cadview: motion "${$e.n}" names joints this model does not have: ${rt.join(", ")}`),Object.keys($e.joints||{}).some(ne=>te.has(ne))}),d=!1,cancelAnimationFrame(c),h=null,u=null,_.textContent="",_.hidden=l.length<2,l.forEach(($e,rt)=>_.append(i("option",{value:rt,text:$e.n}))),l.length){let $e=l.find(rt=>rt.n===we);w($e||l[0]),$e&&Oe!==null&&(F(Oe),Se&&H())}E()},toggle:Q,start:H,stop:W,play(q){W(),w(q),H()},get playing(){return d},get motions(){return l},get at(){return h},seek(q){W(),u&&(F(q),E())}}}async function fl(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=n.host.clientWidth||800,u=n.host.clientHeight||600,h=e.scale||2,d=Math.round((e.width||l)*h),p=Math.round((e.height||u)*h),m=Math.min(1,a/d,a/p,Math.sqrt(4e7/(d*p)));if(m<1){if(e.ortho)throw new Error(`${d} x ${p} px is more than this browser renders (${a} px a side)`);d=Math.floor(d*m),p=Math.floor(p*m),h*=m}let c=e.ink??Math.max(1,.9*h),b=Math.cos((e.crease??28)*Math.PI/180),g=e.background??"#ffffff",f=g==="transparent",v=n.camera,M={l:v.left,r:v.right,t:v.top,b:v.bottom,a:v.aspect};if(e.ortho){let pe=t.Vector3,Me=e.ortho,Ne=new pe(...Me.center),je=new pe(...Me.look).normalize(),Qe=new pe(...Me.up).normalize(),j=d/2/Me.pxPerUnit,Ie=p/2/Me.pxPerUnit,ie=new t.Box3;for(let gt of n.items)gt.holder.visible&&ie.expandByObject(gt.holder);let Ae=ie.isEmpty()?1e3:ie.getSize(new pe).length()+Ne.distanceTo(ie.getCenter(new pe)),De=2*Ae+10;v=new t.OrthographicCamera(-j,j,Ie,-Ie,.1,2*De+2*Ae),v.position.copy(Ne).addScaledVector(je,-De),v.up.copy(Qe),v.lookAt(Ne),v.updateProjectionMatrix(),v.updateMatrixWorld();let Ke=s.children.find(gt=>gt.isDirectionalLight);Ke&&(Ke.position.copy(v.position).addScaledVector(new pe().setFromMatrixColumn(v.matrixWorld,0),-.4*De).addScaledVector(new pe().setFromMatrixColumn(v.matrixWorld,1),.6*De),Ke.target.position.copy(Ne),Ke.target.updateMatrixWorld())}else{if(v.isOrthographicCamera){let pe=(v.top-v.bottom)/2;v.left=-pe*d/p,v.right=pe*d/p}else v.aspect=d/p;v.updateProjectionMatrix()}let _=n.items,L=[],k=[];v.view?.enabled&&v.clearViewOffset();let A=pe=>{pe&&pe.visible&&(pe.visible=!1,L.push(pe))};for(let pe of _){if(pe.gh)for(let Me of[pe.line,pe.gp])Me?.visible&&(Me.visible=!1,k.push(Me));else A(pe.line);A(pe.soft)}for(let pe of n.layers||[])pe.visible&&(pe.visible=!1,k.push(pe));for(let pe of n.marks||[])A(pe);A(n.cutLines),A(n.cutFaint);let C=s.background,E=i.toneMapping,w=i.outputColorSpace,F=new t.WebGLRenderTarget(d,p,{stencilBuffer:!0,depthBuffer:!0}),G=(pe,Me,Ne)=>{let je=_.map(ie=>ie.mesh.material),Qe=_.map(ie=>ie.cap.material),j=_.map(ie=>ie.mesh.visible);_.forEach((ie,Ae)=>{let De=pe(ie,Ae);De?ie.mesh.material=De:ie.mesh.visible=!1,ie.cap.material=Me(ie,Ae)}),s.background=new t.Color(Ne),i.toneMapping=t.NoToneMapping,i.setRenderTarget(F),i.clear(),i.render(s,v);let Ie=new Uint8Array(d*p*4);return i.readRenderTargetPixels(F,0,0,d,p,Ie),i.setRenderTarget(null),_.forEach((ie,Ae)=>{ie.mesh.material=je[Ae],ie.cap.material=Qe[Ae],ie.mesh.visible=j[Ae]}),Ie},H={clippingPlanes:[n.clip],side:t.DoubleSide},W=(pe,Me)=>{let Ne=pe.capMat.clone();return Ne.color=new t.Color(Me),Ne.transparent=!1,Ne.opacity=1,Ne.toneMapped=!1,Ne},Q=[],q=pe=>(Q.push(pe),pe),ce={},we=performance.now(),Se=pe=>{let Me=performance.now();ce[pe]=Math.round(Me-we),we=Me},Oe=G((pe,Me)=>pe.p.a<1||pe.gh||pe.noLine?null:q(new t.MeshBasicMaterial({color:Me+1,toneMapped:!1,...H})),(pe,Me)=>q(W(pe,8388608|Me+1)),0),$e=n.clip.normal.clone().transformDirection(v.matrixWorldInverse),rt=new t.Color($e.x*.5+.5,$e.y*.5+.5,$e.z*.5+.5),ne=G(pe=>pe.p.a<1||pe.gh||pe.noLine?null:q(new t.MeshNormalMaterial(H)),pe=>q(W(pe,rt)),0);F.dispose();let he=null;try{let pe=new t.WebGLRenderTarget(d,p,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),Me=Ie=>{let ie=Ie.capMat,Ae=new t.MeshDepthMaterial({side:t.DoubleSide});for(let De of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])Ae[De]=ie[De];return q(Ae)},Ne=_.map(Ie=>Ie.mesh.material),je=_.map(Ie=>Ie.cap.material),Qe=_.map(Ie=>Ie.mesh.visible);_.forEach(Ie=>{Ie.p.a<1||Ie.see||Ie.gh||Ie.noLine?Ie.mesh.visible=!1:Ie.mesh.material=q(new t.MeshDepthMaterial(H)),Ie.cap.material=Me(Ie)}),s.background=new t.Color(0),i.setRenderTarget(pe),i.clear(),i.render(s,v);let j=new Float32Array(d*p*4);i.readRenderTargetPixels(pe,0,0,d,p,j),i.setRenderTarget(null),_.forEach((Ie,ie)=>{Ie.mesh.material=Ne[ie],Ie.cap.material=je[ie],Ie.mesh.visible=Qe[ie]}),pe.dispose(),he=j}catch{he=null}Se("id, normal and depth passes");for(let pe of k)pe.visible=!0;let ue=document.createElement("canvas");ue.width=d,ue.height=p;let fe=ue.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(f?"#ffffff":g),n.tint?.(),i.toneMapping=E,r==="lines")fe.fillStyle=f?"#ffffff":g,fe.fillRect(0,0,d,p);else{let pe=_.map(Qe=>Qe.mesh.material),Me=_.map(Qe=>Qe.cap.material);r==="light"&&_.forEach(Qe=>{if(Qe.gh)return;let j=new t.Color(Qe.vc||Qe.p.c).lerp(new t.Color(1,1,1),Qe.vc?.15:.72);Qe.mesh.material=q(new t.MeshStandardMaterial({color:j,roughness:.9,metalness:0,transparent:Qe.p.a<1||!!Qe.see,opacity:Qe.see?.15:Qe.p.a,depthWrite:Qe.p.a>=1&&!Qe.see,...H,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),Qe.cap.material=q(W(Qe,"#ffffff"))});let Ne=i.getPixelRatio(),je=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(d,p,!1),i.render(s,v),fe.drawImage(i.domElement,0,0),i.setPixelRatio(Ne),i.setSize(je.x,je.y,!1),_.forEach((Qe,j)=>{Qe.mesh.material=pe[j],Qe.cap.material=Me[j]})}for(let pe of Q)pe.dispose();s.background=C,n.tint?.(),i.toneMapping=E,i.outputColorSpace=w;for(let pe of L)pe.visible=!0;e.ortho||(Object.assign(v,{left:M.l,right:M.r,top:M.t,bottom:M.b}),M.a&&(v.aspect=M.a),v.updateProjectionMatrix()),n.place(),n.redraw(),Se("shading");let Pe=fe.getImageData(0,0,d,p),xe=Pe.data,de=d*p,_e=new Int32Array(de),ye=new Float32Array(de),ot=new Float32Array(de),$=new Float32Array(de);for(let pe=0;pe<p;pe++)for(let Me=0;Me<d;Me++){let Ne=((p-1-pe)*d+Me)*4,je=pe*d+Me;_e[je]=Oe[Ne]<<16|Oe[Ne+1]<<8|Oe[Ne+2],ye[je]=ne[Ne]/127.5-1,ot[je]=ne[Ne+1]/127.5-1,$[je]=ne[Ne+2]/127.5-1}S_(_e,d,p);let We=new Uint8Array(de),Ve=(pe,Me)=>_e[pe]!==_e[Me]||_e[pe]&&ye[pe]*ye[Me]+ot[pe]*ot[Me]+$[pe]*$[Me]<b,O=null,K=0;if(he){O=new Float32Array(de);let pe=v.near,Me=v.far,Ne=v.isOrthographicCamera;for(let je=0;je<p;je++)for(let Qe=0;Qe<d;Qe++){let j=1-he[((p-1-je)*d+Qe)*4];O[je*d+Qe]=Ne?pe+j*(Me-pe):pe*Me/(Me-j*(Me-pe))}K=(e.stepPx??1)*(Ne?(v.top-v.bottom)/p:2*Math.tan(v.fov*Math.PI/360)/p)}let Le=(pe,Me,Ne,je)=>{if(!O||!_e[pe]||!_e[Me]||!_e[Ne]||!_e[je])return;let Qe=v.isOrthographicCamera?K:K*O[Me],j=O[Me]-O[pe],Ie=O[Ne]-O[Me],ie=O[je]-O[Ne];Math.abs(Ie)>Qe&&Math.abs(Ie-j)>Qe&&Math.abs(Ie-ie)>Qe&&(We[Ie>0?Me:Ne]=1)};for(let pe=0;pe<p;pe++)for(let Me=0;Me<d;Me++){let Ne=pe*d+Me;Me+1<d&&Ve(Ne,Ne+1)&&(We[Ne]=1),pe+1<p&&Ve(Ne,Ne+d)&&(We[Ne]=1),Me>0&&Me+2<d&&Le(Ne-1,Ne,Ne+1,Ne+2),pe>0&&pe+2<p&&Le(Ne-d,Ne,Ne+d,Ne+2*d)}let Te=T_(We,d,p,c),R=e.hatch??r!=="shaded",T=Math.max(5,7*h),V=Math.max(.6,.45*h),le=E_(e.inkColor||"#1a1a1a"),ae=r==="shaded"?.6:1;for(let pe=0;pe<de;pe++){let Me=pe*4,Ne=Te[pe]/255*ae,je=_e[pe];if(R&&je&8388608){let Qe=je&65535,j=pe%d,Ie=pe/d|0,ie=(Qe%2?j+Ie:j-Ie+1e6)+Qe*2.3*h,Ae=Math.abs((ie%T+T)%T-T/2);Ne=Math.max(Ne,Math.min(1,Math.max(0,V-(T/2-Ae)+.5))*.55)}if(Ne>0)for(let Qe=0;Qe<3;Qe++)xe[Me+Qe]=xe[Me+Qe]*(1-Ne)+le[Qe]*Ne;f&&(xe[Me+3]=je||Te[pe]?255:0)}fe.putImageData(Pe,0,0),Se("ink");let ge=v.isOrthographicCamera,et=ge?p/(v.top-v.bottom):null;v.updateMatrixWorld();let Ge=pe=>new t.Vector3().setFromMatrixColumn(v.matrixWorld,pe).normalize(),ze=Ge(2).negate(),Mt=v.position.clone(),He=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||Mt;Mt.addScaledVector(ze,He.clone().sub(Mt).dot(ze));let nt={right:Ge(0).toArray(),up:Ge(1).toArray(),look:ze.toArray(),centre:Mt.toArray()};(e.scaleBar??!0)&&ge&&A_(fe,d,p,et,h,n.model?.units||"mm"),e.label&&(fe.font=`${Math.round(12*h)}px system-ui, sans-serif`,fe.fillStyle="#333",fe.fillText(e.label,14*h,22*h));let ft=await new Promise(pe=>ue.toBlob(pe,"image/png"));return Se("png"),{blob:ft,width:d,height:p,pxPerUnit:et,frame:nt,canvas:ue,ids:e.ids?_e:void 0,timing:ce}}function S_(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,l=n[a],u=n[a-1],h=n[a+1],d=n[a-e],p=n[a+e];if(!((u===l)+(h===l)+(d===l)+(p===l)>1)){for(let m of[u,h,d,p])if(m!==l&&(u===m)+(h===m)+(d===m)+(p===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function E_(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function T_(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let l=0;l<t;l++){let u=-1e9,h=l*e;for(let d=0;d<e;d++)n[h+d]?u=d:d-u<=s&&(a[h+d]=1);u=1e9;for(let d=e-1;d>=0;d--)n[h+d]?(u=d,a[h+d]=1):u-d<=s&&(a[h+d]=1)}for(let l=0;l<e;l++){let u=-1e9;for(let h=0;h<t;h++){let d=h*e+l;a[d]&&(u=h),h-u<=s&&(r[d]=255)}u=1e9;for(let h=t-1;h>=0;h--){let d=h*e+l;a[d]&&(u=h),u-h<=s&&(r[d]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let l=1;l<e-1;l++){let u=a*e+l;if(r[u]){o[u]=255;continue}let h=r[u-1]+r[u+1]+r[u-e]+r[u+e]+(r[u-e-1]+r[u-e+1]+r[u+e-1]+r[u+e+1])/2;o[u]=Math.min(255,h/4)}return o}function A_(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),l=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,u=l*i,h=16*s,d=t-16*s,p=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(h,d-p,u,p);for(let m of[0,.5,1])n.fillRect(h+m*u-(m===1?p:0),d-(m===.5?4:7)*s,p,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+l.toPrecision(3)} ${r}`,h,d-9*s)}var pl=new TextDecoder;async function Du(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function jo(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:u,value:h}=await r.read();if(u)break;s.push(h),o+=h.length,e(o,i)}let a=new Uint8Array(o),l=0;for(let u of s)a.set(u,l),l+=u.length;return a.buffer}async function Nd(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await Du(n),t=new Uint8Array(n));let i=pl.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:C_(n)};if(Tm(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:Em(n,e)};let s=pl.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(pl.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:R_(r)}}if(/^solid/i.test(i))return{kind:"model",model:Em(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function C_(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(pl.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(l,u)=>l?new u(n,s+l[0],l[1]/u.BYTES_PER_ELEMENT):null,o=(l,u)=>{let h=new Float32Array(l.length),d=[0,1,2].map(p=>(u[p+3]-u[p])/65535);for(let p=0;p<l.length;p+=3)for(let m=0;m<3;m++)h[p+m]=u[m]+l[p+m]*d[m];return h},a=i.meshes.map(l=>{let u=r(l.i,l.w===2?Uint16Array:Uint32Array);return{pos:o(r(l.p,Uint16Array),l.bb),idx:u instanceof Uint32Array?u.slice():Uint32Array.from(u),edges:l.e?o(r(l.e,Uint16Array),l.bb):null,soft:l.s?o(r(l.s,Uint16Array),l.bb):null,faces:l.f?Sm(l.f):null,edgeInfo:l.g?Sm(l.g):null}});return(i.results||[]).forEach((l,u)=>{var h,d;for(let[p,[m,c,b,g]]of Object.entries(l.f||{}))((h=a[p]).res||(h.res=[]))[u]=Float32Array.from(r([m,c],Uint16Array),f=>b+f/65535*(g-b));for(let[p,[m,c,b]]of Object.entries(l.d||{}))((d=a[p]).mov||(d.mov=[]))[u]=Float32Array.from(r([m,c],Int16Array),g=>g/32767*b)}),Uu(i,a)}function Sm(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function R_(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return Uu({...n,parts:i},t)}function Uu(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],motions:n.motions||[],presets:n.presets||null,studies:n.studies||null,wiring:n.wiring||null,results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function Tm(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function Em(n,e){let t;if(Tm(n)){let a=new DataView(n),l=a.getUint32(80,!0);t=new Float32Array(l*9);for(let u=0;u<l;u++)for(let h=0;h<9;h++)t[u*9+h]=a.getFloat32(84+u*50+12+h*4,!0)}else{let a=[...pl.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(l=>[+l[1],+l[2],+l[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let l=t[a]+","+t[a+1]+","+t[a+2],u=i.get(l);u===void 0&&(u=s.length/3,i.set(l,u),s.push(t[a],t[a+1],t[a+2])),r[a/3]=u}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return Uu({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var k_="rgba(255,255,255,0.82)";function Nu(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function Am(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function Cm(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function Fu(n,e,t){let[i,s,r,o]=Nu(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let l=a.getContext("2d");Cm(l,e,i,s),l.clip();for(let u of n)l.drawImage(u,-i,-s);if(t){let u=l.getImageData(0,0,a.width,a.height),h=u.data;for(let d=0;d<h.length;d+=4)h[d]>244&&h[d+1]>244&&h[d+2]>244&&(h[d+3]=0);l.putImageData(u,0,0)}return{c:a,bx:i,by:s}}function Fd(n,e,t){let{c:i,bx:s,by:r}=Fu([n.canvas],e.poly,t);n.save(),Cm(n,e.poly),t?(n.fillStyle=k_,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function km(n){if(n){let e=I_(n);if(await e.ping())return e}return Ou()}function I_(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),l=await a.json().catch(()=>({}));if(!a.ok||l.ok===!1)throw new Error(l.error||`${a.status}`);return l},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,l=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${l}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var P_="cadview-sketches",Rm=null;function L_(){return Rm||(Rm=new Promise((n,e)=>{let t=indexedDB.open(P_,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),Rm}async function Ss(n,e,t){let i=await L_();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(l=>o.objectStore(l)))).then(l=>{a=l}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Jo=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function Ou(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await Ss("files","readonly",s=>Jo(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await Ss(["pics","files"],"readwrite",(a,l)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),l.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await Ss("pics","readonly",o=>Jo(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return Ss("files","readonly",i=>Jo(i.get(t.view+"/picture")))},async file(t,i,s){let r=await Ss("files","readonly",o=>Jo(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await Ss(["files","pics"],"readwrite",(l,u)=>{if(l.put(a,n(t,i,s)),s==="png"){let h=u.get(t.view);h.onsuccess=()=>{let d=h.result;d&&(d.ink||(d.ink={}),d.ink[i]=/ink=1/.test(o),d.edited||(d.edited={}),d.edited[i]=/edited=1/.test(o),d.t=Date.now(),u.put(d))}}})},async del(t,i){await Ss("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await Ss("pics","readonly",s=>Jo(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>D_(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await Ss("pics","readonly",r=>Jo(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(l=>r.ink?.[l]),a={view:r.id};if(o.length){let l=await this.underlay(a),u=await t.importShot({...r.req,taken:r.taken},l),h=await t.sheet(u.set,u.view);for(let d of o){let p=await this.file(a,d,"under");p&&await t.save(h,d,"under",p),await t.save(h,d,"png",await this.file(a,d,"png"),`?ink=1&edited=${r.edited?.[d]?1:0}`);let m=await this.file(a,d,"json");m&&await t.save(h,d,"json",m)}s++}await Ss(["pics","files"],"readwrite",(l,u)=>{l.delete(r.id),u.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function D_(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),l=new OffscreenCanvas(a.width,a.height),u=l.getContext("2d");return u.drawImage(a,0,0),o&&u.drawImage(await createImageBitmap(o),0,0),l.convertToBlob({type:"image/jpeg",quality:.8})}var Od={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},Im=[.3,.6,1.2],Pm=5,Lm=.45,U_=1200,N_="http://www.w3.org/2000/svg",F_={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},Dm={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},Rt=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},jn=(n,e,t={})=>Rt("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),gr=(n,e,t={})=>jn("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Dm[n]}</svg>`,...t}),O_=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),Bu=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],Bd=n=>new Promise(e=>n.toBlob(e,"image/png"));function Um(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},l=null,u=null,h=!1,d=!1,p=!1,m=[],c=S=>{let U=URL.createObjectURL(S);return m.push(U),U},b=async S=>S?O_(c(S)):null,g=Object.keys(Od).map(S=>jn("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[S],{class:"cv-sk-ink","data-ink":S,onclick:()=>Qn(S)})),f=[0,1,2].map(S=>jn("",["Fine (1)","Medium (2)","Bold (3)"][S],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][S]}px"></i>`,onclick:()=>{s.size=S,Tn()}})),v={erase:gr("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,An(!1)}}),lasso:jn("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${Dm.lasso}</svg><span>Lasso</span>`,onclick:()=>An(!s.select)}),undo:gr("undo","Undo (Cmd+Z)",{onclick:()=>V()}),redo:gr("redo","Redo (Shift+Cmd+Z)",{onclick:()=>le()}),zout:gr("zout","Zoom out (\u2212)",{onclick:()=>_e(1/1.5)}),zpct:Rt("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:gr("zin","Zoom in (+)",{onclick:()=>_e(1.5)}),fit:gr("fit","Fit (0, or a middle click)",{onclick:()=>{xe(),ue=!1}}),fade:gr("fade","Fade the picture under the ink (F)",{onclick:()=>{w.classList.toggle("cv-sk-faded"),v.fade.setAttribute("aria-pressed",String(w.classList.contains("cv-sk-faded")))}}),prev:jn("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>De(-1)}),which:Rt("span",{class:"cv-sk-which"}),next:jn("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>De(1)}),add:jn("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>Ke()}),del:gr("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>gt()}),list:jn("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>Tt()}),copy:jn("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>Wt()}),down:jn("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>Es()}),send:jn("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>tn(te,v.send)}),help:jn("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>tn(we,v.help)}),done:jn("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Yi()})},M=Rt("span",{class:"cv-sk-status",role:"status"}),_=Rt("span",{class:"cv-sk-where"}),L=Rt("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),k=Rt("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>zt(r.set,k.value)}),A=(...S)=>Rt("div",{class:"cv-sk-grp"},...S),C=Rt("div",{class:"cv-sk-bar"},A(...g),A(v.erase,v.lasso),A(...f),A(v.undo,v.redo),A(v.zout,v.zpct,v.zin,v.fit,v.fade),A(k,v.prev,v.which,v.next,v.add,v.del),Rt("div",{class:"cv-sk-gap"}),_,L,v.list,v.copy,v.down,v.send,v.help,M,v.done),E=Rt("img",{alt:"",draggable:"false"}),w=Rt("div",{class:"cv-sk-stage"},E),F=Rt("div",{class:"cv-sk-cursor"}),G=Rt("div",{class:"cv-sk-board"},w,F),H=Rt("div",{class:"cv-sk-hint"}),W=Rt("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),Q=Rt("select",{"aria-label":"Who gets it"}),q=Rt("span",{class:"cv-sk-msg"}),ce=jn("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>Kn()}),te=Rt("div",{class:"cv-sk-panel",hidden:!0},Rt("b",{text:"Send to agent"}),Rt("label",{},Rt("span",{text:"To"}),Q),W,Rt("div",{class:"cv-sk-row"},q,jn("Cancel","Close this",{onclick:()=>tn(te,v.send,!1)}),ce)),we=Rt("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Se=Rt("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),Oe=[...n.classList].filter(S=>S==="cv-dark"||S==="cv-light").join(" "),$e=Rt("div",{class:`cv cv-sk ${Oe}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},C,G,H,te,we,Se),rt=()=>{let S=document.fullscreenElement||document.body;$e.parentNode!==S&&S.append($e)};rt(),e.tips?.($e),document.addEventListener("fullscreenchange",rt);function ne(){let S=C.getBoundingClientRect(),U=S.width&&document.elementFromPoint(S.left+Math.min(40,S.width/2),S.top+S.height/2);return U&&!$e.contains(U)&&(console.error("cadview sketch: toolbar covered by",U),$e.parentNode.append($e),$e.style.zIndex="2147483647"),!U||$e.contains(U)}let he=()=>G.getBoundingClientRect(),ue=!1;function fe(){w.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),v.zpct.textContent=Math.round(a.s*100)+"%",gi()}let Pe=()=>{let S=he();return Math.min((S.width-24)/r.width_px,(S.height-40)/r.height_px)};function xe(){if(!r)return;let S=he(),U=Pe();a={s:U,x:(S.width-r.width_px*U)/2,y:(S.height-28-r.height_px*U)/2},fe()}function de(S,U,ee){ue=!0;let be=Math.min(4,Math.max(Pe()*.5,a.s*ee)),Fe=be/a.s;a={s:be,x:S-(S-a.x)*Fe,y:U-(U-a.y)*Fe},fe()}let _e=S=>{let U=he();de(U.width/2,U.height/2,S)},ye=S=>{let U=he();return[S.clientX-U.left,S.clientY-U.top]},ot=S=>{let[U,ee]=ye(S);return[(U-a.x)/a.s,(ee-a.y)/a.s]};function $(S,U){S.globalCompositeOperation=U.erase?"destination-out":"source-over",S.strokeStyle=S.fillStyle=Od[U.ink]||Od.black,S.lineCap=S.lineJoin="round"}function We(S,U,ee){let be=ee===1?U[0]:Bu(U[ee-2],U[ee-1]),Fe=U[ee-1],Ue=Bu(U[ee-1],U[ee]);S.lineWidth=Math.max(.5,Fe[2]),S.beginPath(),S.moveTo(be[0],be[1]),S.quadraticCurveTo(Fe[0],Fe[1],Ue[0],Ue[1]),S.stroke()}function Ve(S,U){let ee=U.length;if(ee===1){S.beginPath(),S.arc(U[0][0],U[0][1],Math.max(.5,U[0][2]/2),0,7),S.fill();return}let be=Bu(U[ee-2],U[ee-1]),Fe=U[ee-1];S.lineWidth=Math.max(.5,Fe[2]),S.beginPath(),S.moveTo(be[0],be[1]),S.lineTo(Fe[0],Fe[1]),S.stroke()}let O=(S,U,ee)=>{S.save(),$(S,U),ee(),S.restore()};function K(S,U){if(U.move)return Fd(S,U,!1);O(S,U,()=>{for(let ee=1;ee<U.pts.length;ee++)We(S,U.pts,ee);Ve(S,U.pts)})}function Le(S){let U=S.ctx;U.clearRect(0,0,S.canvas.width,S.canvas.height),S.base&&U.drawImage(S.base,0,0),S.strokes.forEach(ee=>K(U,ee)),(S.uc||S.uEdited||S.strokes.some(ee=>ee.move))&&He(S)}function Te(S){let U=Im[s.size]*(r.px_per_mm||4)*(u&&u.erase?Pm:1);return S.pointerType!=="pen"?U*.7:U*(.2+.8*Math.pow(S.pressure||0,.8))}function R(S){let[U,ee]=ot(S),be=Te(S),Fe=u.pts,Ue=u.sm;u.raw=[U,ee,Ue?Ue[2]:be],Ue?(Ue[0]+=(U-Ue[0])*Lm,Ue[1]+=(ee-Ue[1])*Lm,Ue[2]+=(be-Ue[2])*.5):u.sm=[U,ee,be];let Je=u.sm.map(dt=>Math.round(dt*10)/10),ct=Fe[Fe.length-1];ct&&Math.hypot(Je[0]-ct[0],Je[1]-ct[1])<.6||(Fe.push(Je),Fe.length>1&&O(o.ctx,u,()=>We(o.ctx,Fe,Fe.length-1)))}function T(){if(!u)return;let S={ink:u.ink,erase:u.erase,pts:u.pts},U=u.raw;if(u=null,!S.pts.length)return;let ee=S.pts[S.pts.length-1];U&&Math.hypot(U[0]-ee[0],U[1]-ee[1])>=.6&&(S.pts.push(U.map(be=>Math.round(be*10)/10)),O(o.ctx,S,()=>We(o.ctx,S.pts,S.pts.length-1))),O(o.ctx,S,()=>Ve(o.ctx,S.pts)),o.strokes.push(S),o.redo=[],Me()}function V(){if(!o?.strokes.length)return;ze();let S=o.strokes.pop();o.uDirty||(o.uDirty=!!S.move),o.redo.push(S),Le(o),Me()}function le(){if(!o?.redo.length)return;ze();let S=o.redo.pop();o.uDirty||(o.uDirty=!!S.move),o.strokes.push(S),Le(o),Me()}let ae={poly:null,lasso:null,grab:null,float:null},ge=document.createElementNS(N_,"svg");ge.setAttribute("class","cv-sk-sel"),ge.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let et=S=>S?S.map(U=>U.join(",")).join(" "):"";function Ge(){let[S,U,ee]=ge.children;U.setAttribute("points",et(ae.poly)),ee.setAttribute("points",et(ae.lasso)),S.setAttribute("points",et(ae.grab?.poly)),gn()}function ze(){ae.poly=ae.lasso=ae.grab=null,ae.float?.remove(),ae.float=null,Ge()}async function Mt(S){return S.uc||(S.uc=Rt("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),S.uBase||(S.uBase=E)),S.uc}async function He(S){let U=S.strokes.filter(Fe=>Fe.move);if(!U.length&&!S.uEdited){S.uc&&(S.uc.remove(),S.uc=null),S===o&&j();return}let ee=await Mt(S),be=ee.getContext("2d");be.globalCompositeOperation="source-over",be.clearRect(0,0,ee.width,ee.height),be.drawImage(S.uBase,0,0),U.forEach(Fe=>Fd(be,Fe,!0)),S===o&&j()}function nt(S){let[U,ee]=ot(S);if(ae.poly&&Am(ae.poly,U,ee)){let be=Fu([o.uc||E,o.canvas],ae.poly,!0);ae.float=be.c,ae.float.className="cv-sk-float",Object.assign(ae.float.style,{left:be.bx+"px",top:be.by+"px"}),ae.grab={x:U,y:ee,poly:ae.poly,bx:be.bx,by:be.by,dx:0,dy:0},j(),Ge();return}ae.poly=null,ae.lasso=[[Math.round(U),Math.round(ee)]],Ge()}function ft(S){let[U,ee]=ot(S);if(ae.grab){let be=ae.grab;be.dx=Math.round(U-be.x),be.dy=Math.round(ee-be.y),Object.assign(ae.float.style,{left:be.bx+be.dx+"px",top:be.by+be.dy+"px"})}else if(ae.lasso){let be=ae.lasso[ae.lasso.length-1];Math.hypot(U-be[0],ee-be[1])>2/a.s&&ae.lasso.push([Math.round(U),Math.round(ee)]),Ge()}}async function pe(){if(ae.grab){let S=ae.grab;if(ae.grab=null,ae.float?.remove(),ae.float=null,S.dx||S.dy){let U={move:!0,poly:S.poly,dx:S.dx,dy:S.dy};o.strokes.push(U),o.redo=[],o.uDirty=!0,Fd(o.ctx,U,!1),await He(o),ae.poly=S.poly.map(([ee,be])=>[ee+S.dx,be+S.dy]),Me()}Ge()}else if(ae.lasso){let S=ae.lasso;ae.lasso=null;let[,,U,ee]=Nu(S);ae.poly=S.length>3&&U*a.s>8&&ee*a.s>8?S:null,Ge()}}function Me(){o&&(o.dirty=!0,je("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Ne(o),U_),Tn())}async function Ne(S){if(clearTimeout(S.timer),!(!S.dirty||S.deleted)){S.dirty=!1,je("saving");try{S.uDirty&&S.uc&&await i.save(r,S.n,"under",await Bd(S.uc)),S.uDirty=!1;let U=S.history.length+S.strokes.length>0||S.base?1:0;await i.save(r,S.n,"png",await Bd(S.canvas),`?ink=${U}&edited=${S.uc?1:0}`),await i.save(r,S.n,"json",new Blob([JSON.stringify({strokes:S.history.concat(S.strokes),resumed_from_png:!!S.base})],{type:"application/json"})),r.sheets.includes(S.n)||r.sheets.push(S.n),e.onSaved?.({set:r.set,view:r.view,n:S.n}),je(S.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),Ae()}catch(U){S.dirty=!0,je("not saved, retrying: "+U.message,!0),clearTimeout(S.timer),S.timer=setTimeout(()=>Ne(S),4e3)}}}function je(S,U){M.textContent=S,M.classList.toggle("cv-sk-err",!!U)}async function Qe(S){let U=Rt("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),ee={n:S,canvas:U,ctx:U.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(S)){try{ee.base=await b(await i.file(r,S,"png"))}catch{}try{ee.history=JSON.parse(await(await i.file(r,S,"json"))?.text()||"{}").strokes||[]}catch{}if(ee.history.some(be=>be.move)){ee.uEdited=!0;try{ee.uBase=await b(await i.file(r,S,"under"))||void 0}catch{}}}return Le(ee),ee}function j(){for(let S of[...w.children])S!==E&&S.remove();E.style.visibility=o.uc?"hidden":"visible",o.uc&&w.append(o.uc),ge.setAttribute("width",r.width_px),ge.setAttribute("height",r.height_px),ge.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),w.append(o.canvas,ge),ae.float&&w.append(ae.float)}function Ie(S){o=S,ze(),j(),S.T?(a={...S.T},fe()):xe(),Ae(),Tn()}let ie=()=>[...new Set([...r.sheets,o.n])].sort((S,U)=>S-U);function Ae(){if(!o)return;let S=ie(),U=S.indexOf(o.n);v.which.textContent=`sheet ${U+1}/${S.length}`,v.prev.disabled=U<=0,v.next.disabled=U>=S.length-1}async function De(S){let U=ie(),ee=U[U.indexOf(o.n)+S];if(ee===void 0)return;await Ne(o);let be=o.T,Fe=await Qe(ee);Fe.T=be,Ie(Fe)}async function Ke(){o.dirty=!0,await Ne(o);let S=await Qe(Math.max(0,...r.sheets,o.n)+1);S.T=o.T,Ie(S),S.dirty=!0,await Ne(S)}async function gt(){let S=o;if(!confirm(`Delete sheet ${ie().indexOf(S.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(S.timer),S.dirty=!1,S.deleted=!0,ze();try{await i.del(r,S.n)}catch(be){je("not deleted: "+be.message,!0);return}r.sheets=r.sheets.filter(be=>be!==S.n);let U=r.sheets.filter(be=>be<S.n).pop()??r.sheets[0]??1,ee=await Qe(U);ee.T=S.T,Ie(ee),je("deleted (kept in deleted/)")}async function zt(S,U,ee,be){o?.dirty&&await Ne(o),je("loading"),r=await i.sheet(S,U),E.src=c(ee||await i.underlay(r)),await E.decode().catch(()=>{}),E.width=r.width_px,E.height=r.height_px,w.style.width=r.width_px+"px",w.style.height=r.height_px+"px",k.hidden=!(r.views?.length>1),k.textContent="";for(let Fe of r.views||[])k.append(Rt("option",{value:Fe,text:Fe,selected:Fe===r.view}));_.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),_.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,L.hidden=i.kind!=="browser",o=null,ue=!1,Ie(await Qe(be??Math.max(1,...r.sheets))),je(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(ne)}let Gt=!1;async function Tt(S=Se.hidden){if(Se.hidden=!S,v.list.setAttribute("aria-expanded",String(S)),v.list.setAttribute("aria-pressed",String(S)),!!S){Se.textContent="Loading\u2026";try{let U=await i.gallery(),ee=(e.model||"").toLowerCase(),be=ct=>!ee||[ct.model,ct.version_name].some(dt=>dt&&dt.toLowerCase()===ee),Fe=Gt?U:U.filter(be);Se.textContent="";let Ue=Rt("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([ct,dt])=>jn(ct,dt?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Gt===dt),onclick:()=>{Gt=dt,Tt(!0)}})));Se.append(Rt("div",{class:"cv-sk-lhead"},Rt("b",{text:"Sketches"}),ee?Ue:null,Rt("span",{class:"cv-sk-lnote",text:`${Fe.length} kept${i.kind==="browser"?" in this browser":""}`}),jn("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>Tt(!1)}))),Fe.length||Se.append(Rt("p",{text:Gt||!ee?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let Je=new Map;for(let ct of Fe){let dt=(Gt?(ct.model||ct.set)+" \xB7 ":"")+(ct.version?"v"+ct.version+(ct.version_name?" \xB7 "+ct.version_name:""):ct.version_name||"no version");Je.has(dt)||Je.set(dt,[]),Je.get(dt).push(ct)}for(let[ct,dt]of Je){let kt=Rt("div",{class:"cv-sk-cards"});Se.append(Rt("h4",{text:ct}),kt);for(let xt of dt.slice(0,60)){let $t=Rt("img",{alt:""}),Yt=new Date(xt.t*1e3);kt.append(Rt("button",{type:"button",class:"cv-sk-card","data-tip":`${xt.view}, sheet ${xt.n} \xB7 ${Yt.toLocaleString()}${xt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&xt.set===r.set&&xt.view===r.view&&xt.n===o?.n),onclick:async()=>{Tt(!1),await zt(xt.set,xt.view,null,xt.n)}},$t,Rt("span",{text:Yt.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+Yt.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(xt.n>1?` \xB7 sheet ${xt.n}`:"")}))),xt.img().then(It=>{$t.src=c(It)}).catch(()=>{})}}}catch(U){Se.textContent="Could not list the sketches: "+U.message}}}function an(){let S=Rt("canvas",{width:r.width_px,height:r.height_px}),U=S.getContext("2d");return U.drawImage(o.uc||E,0,0),U.drawImage(o.canvas,0,0),S}async function Wt(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":Bd(an())})]),je("copied: paste it anywhere")}catch(S){je("not copied ("+S.message+"): use Download",!0)}}async function Es(){let S=Rt("a",{href:c(await Bd(an())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(S),S.click(),S.remove()}async function Ii(){let S=await i.agents().catch(()=>[]);Q.textContent="";for(let ee of S)Q.append(Rt("option",{value:ee.id,text:ee.name}));let U=localStorage.getItem("cadview.agent");U&&S.some(ee=>ee.id===U)&&(Q.value=U),ce.disabled=!S.length,S.length||(q.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function Kn(){let S=Q.value;localStorage.setItem("cadview.agent",S),ce.disabled=!0,q.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Ne(o),await new Promise(ee=>setTimeout(ee,1800));let U=await i.send({agent:S,set:r.set,view:r.view,n:o.n,note:W.value});W.value="",q.textContent=`Sent to ${U.to}.`,je(`sent to ${U.to}`),setTimeout(()=>tn(te,v.send,!1),1500)}catch(U){q.textContent="Not sent: "+U.message}ce.disabled=!1}function tn(S,U,ee=S.hidden){for(let[be,Fe]of[[te,v.send],[we,v.help]])be.hidden=be!==S||!ee,Fe.setAttribute("aria-expanded",String(!be.hidden));ee&&S===te&&(q.textContent="",Ii(),W.focus())}function gn(){let S=s.select?ae.grab?"lasso3":ae.lasso?"looping":ae.poly?"lasso2":"lasso1":"draw";H.textContent=F_[S],H.classList.toggle("cv-sk-hl",S!=="draw")}function Tn(){g.forEach(S=>S.setAttribute("aria-pressed",String(!s.erase&&!s.select&&S.dataset.ink===s.ink))),f.forEach((S,U)=>S.setAttribute("aria-pressed",String(U===s.size))),v.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),v.lasso.setAttribute("aria-pressed",String(s.select)),G.classList.toggle("cv-sk-selecting",s.select),o&&(v.undo.disabled=!o.strokes.length,v.redo.disabled=!o.redo.length),gn(),gi()}function gi(){if(!r)return;let S=Math.max(4,Im[s.size]*(r.px_per_mm||4)*(s.erase?Pm:1)*a.s);F.style.width=F.style.height=S+"px",F.style.borderColor=s.erase?"rgba(0,0,0,.6)":Od[s.ink]}let Qn=S=>{s.ink=S,s.erase=s.select=!1,ze(),Tn()},An=S=>{s.select=S,S||ze(),Tn()};G.addEventListener("pointerdown",S=>{if(!(!o||l||u)){S.preventDefault();try{G.setPointerCapture(S.pointerId)}catch{}if(d||S.button===1||S.button===2||S.pointerType==="touch"){let[U,ee]=ye(S);l={x:U,y:ee,tx:a.x,ty:a.y,s:a.s,zoom:S.button===1&&!d,moved:0},G.classList.add(l.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&S.button===0?(h=!0,nt(S)):(S.button===0||S.button===5)&&(u={ink:s.ink,erase:s.erase||S.button===5||(S.buttons&32)!==0,pts:[],sm:null},R(S))}}),G.addEventListener("pointermove",S=>{let[U,ee]=ye(S);if(F.style.display="block",F.style.left=U+"px",F.style.top=ee+"px",l){l.moved=Math.max(l.moved,Math.hypot(U-l.x,ee-l.y)),l.zoom?(a={s:l.s,x:l.tx,y:l.ty},de(l.x,l.y,Math.exp((l.y-ee)/150))):(ue=!0,a.x=l.tx+U-l.x,a.y=l.ty+ee-l.y,fe());return}if(h)return ft(S);if(!u)return;let be=S.getCoalescedEvents?S.getCoalescedEvents():[];(be.length?be:[S]).forEach(R)});let as=()=>{l&&(l.zoom&&l.moved<4&&(xe(),ue=!1),l=null,G.classList.remove("cv-sk-panning","cv-sk-zooming")),h&&(h=!1,pe()),T()};G.addEventListener("pointerup",as),G.addEventListener("pointercancel",as),G.addEventListener("pointerleave",()=>{u||(F.style.display="none")}),G.addEventListener("contextmenu",S=>S.preventDefault()),G.addEventListener("wheel",S=>{S.preventDefault();let[U,ee]=ye(S);de(U,ee,Math.exp(-S.deltaY*(S.ctrlKey?.01:.0015)))},{passive:!1});let ri=new ResizeObserver(()=>{$e.style.setProperty("--cv-sk-bar",C.offsetHeight+"px"),o&&!ue&&xe()});ri.observe(G),ri.observe(C);let oi=S=>S.target.closest?.("input, textarea, select, [contenteditable]");function ei(S){if(oi(S))return;S.stopPropagation();let U=S.metaKey||S.ctrlKey,ee=S.key.toLowerCase();if(ee===" "){d=!0,G.classList.add("cv-sk-pan"),S.preventDefault();return}if(U&&ee==="z"){S.preventDefault(),S.shiftKey?le():V();return}if(U&&ee==="y"){S.preventDefault(),le();return}if(U&&ee==="s"){S.preventDefault(),o&&(o.dirty=!0,Ne(o));return}if(U)return;let be={r:()=>Qn("red"),u:()=>Qn("blue"),g:()=>Qn("green"),k:()=>Qn("black"),e:()=>v.erase.click(),b:()=>{s.erase=!1,An(!1)},l:()=>An(!s.select),1:()=>{s.size=0,Tn()},2:()=>{s.size=1,Tn()},3:()=>{s.size=2,Tn()},0:xe,"=":()=>_e(1.5),"+":()=>_e(1.5),"-":()=>_e(1/1.5),f:()=>v.fade.click(),"[":()=>De(-1),"]":()=>De(1),escape:()=>{Se.hidden?!te.hidden||!we.hidden?tn(te,v.send,!1):ae.poly||ae.lasso?ze():Yi():Tt(!1)}};be[ee]&&(S.preventDefault(),be[ee]())}let Xi=S=>{!oi(S)&&S.key===" "&&(d=!1,G.classList.remove("cv-sk-pan"))},ls=S=>{o?.dirty&&S.preventDefault()};window.addEventListener("keydown",ei,!0),window.addEventListener("keyup",Xi,!0),window.addEventListener("beforeunload",ls);async function Yi(){if(!p){if(o?.dirty&&(je("saving"),await Ne(o),o.dirty)){je("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}p=!0,ri.disconnect(),window.removeEventListener("keydown",ei,!0),window.removeEventListener("keyup",Xi,!0),window.removeEventListener("beforeunload",ls),document.removeEventListener("fullscreenchange",rt),$e.remove(),setTimeout(()=>m.forEach(S=>URL.revokeObjectURL(S)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}Tn(),je("loading");async function N(){i=await km(e.api||""),i.kind==="server"&&re(i);let S=e.set,U=e.view;e.shot&&({set:S,view:U}=await i.importShot(e.shot.req,e.shot.blob)),await zt(S,U,e.shot?.blob)}async function re(S){try{let U=await Ou().syncTo(S);U&&t(`${U} sketch${U>1?"es":""} kept in this browser went to the sketches folder`)}catch(U){console.warn("cadview sketch: browser sketches not moved yet",U)}}let ve=N().catch(S=>{je("could not open the picture: "+S.message,!0),t?.("Sketch: "+S.message),console.error(S)});return{close:Yi,ready:ve,model:e.model,checkOnTop:ne,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(S,U)=>{let ee=he();return[(S-ee.left-a.x)/a.s,(U-ee.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Ne(o))}}var B_=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],z_=64,H_=260;function Nm(n,e,{onHome:t}={}){let i=n.THREE,s=(_,L,k)=>{let A=document.createElement(_);return L&&(A.className=L),k&&(A.textContent=k),A},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[_,L,k,A]of B_){let C=s("div","cv-cube-face");C.append(s("span","cv-cube-label",_));for(let E=0;E<3;E++)for(let w=0;w<3;w++){let F=[0,1,2].map(H=>L[H]+(w-1)*k[H]+(1-E)*A[H]),G=s("i","cv-cube-cell"+(w===1&&E===1?" mid":w!==1&&E!==1?" corner":" edge"));G.dataset.dir=F.join(","),G.dataset.tip=w===1&&E===1?`${_} view`:w!==1&&E!==1?"Look from this corner":"Look from between these two faces",C.append(G)}o.append(C),a.push({f:C,n:new i.Vector3(...L),u:new i.Vector3(...k),w:new i.Vector3(...A)})}let l=(_,L,k)=>{let A=s("button","cv-cube-btn "+_);return A.type="button",A.dataset.tip=L,A.setAttribute("aria-label",L.split(":")[0]),A.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${k}</svg>`,A},u=l("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),h=l("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),d=l("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,u,h,d),e.append(r);let p=new i.Quaternion,m=new i.Vector3,c=_=>(m.copy(_).applyQuaternion(p),[m.x,-m.y,m.z]);function b(){p.copy(n.cam.q).invert();let _=z_/2;for(let{f:L,n:k,u:A,w:C}of a){let E=c(A),w=c(C).map(G=>-G),F=c(k);L.style.transform=`matrix3d(${E[0]},${E[1]},${E[2]},0,${w[0]},${w[1]},${w[2]},0,${F[0]},${F[1]},${F[2]},0,${F[0]*_},${F[1]*_},${F[2]*_},1)`,L.classList.toggle("back",F[2]<.02)}}let g=0;function f(_,L){let k=n.cam.q.clone(),A=n.cam.target.clone(),C=n.cam.dist;n.view(_);let E=n.cam.q.clone(),w=n.cam.target.clone(),F=n.cam.dist,G=performance.now(),H=++g;n.cam.q.copy(k),n.cam.target.copy(A),n.cam.dist=C,n.place(),function W(Q){if(H!==g)return;let q=Math.min(1,(Q-G)/H_),ce=q<.5?2*q*q:1-(-2*q+2)**2/2;n.cam.q.slerpQuaternions(k,E,ce),n.cam.target.lerpVectors(A,w,ce),n.cam.dist=C+(F-C)*ce,n.place(),q<1?requestAnimationFrame(W):L?.()}(G)}let v=null;r.addEventListener("pointerdown",_=>{_.target.closest(".cv-cube-btn")||(_.preventDefault(),_.stopPropagation(),r.setPointerCapture(_.pointerId),v={x:_.clientX,y:_.clientY,moved:0,cell:_.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",_=>{if(!v)return;let L=_.clientX-v.x,k=_.clientY-v.y;v.x=_.clientX,v.y=_.clientY,v.moved+=Math.abs(L)+Math.abs(k),v.moved>3&&(g++,n.turn(-L*.012,-k*.012))});let M=()=>{v&&v.moved<=3&&v.cell&&f(v.cell.dataset.dir.split(",").map(Number)),v=null};return r.addEventListener("pointerup",M),r.addEventListener("pointercancel",()=>{v=null}),r.addEventListener("pointerover",_=>{let L=_.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(k=>k.classList.remove("hot")),L)for(let k of r.querySelectorAll(`[data-dir="${L.dataset.dir}"]`))k.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(_=>_.classList.remove("hot"))),u.onclick=()=>t?t():f([1,-1,1]),h.onclick=()=>{g++,n.roll(Math.PI/2)},d.onclick=()=>{g++,n.roll(-Math.PI/2)},n.on("frame",b),b(),{el:r,go:f,draw:b}}var Ko="cadview.views.",V_=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i;function Fm(n){let e="",t=[],i=()=>{try{let h=JSON.parse(localStorage.getItem(Ko+e)||"[]");return Array.isArray(h)?h.filter(d=>d&&d.n&&d.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(Ko+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let h=n.getState(),d=g=>g.map(f=>Zo(n.items[f])),{hide:p,see:m,gh:c,...b}=h;return{...b,hide:d(p),see:d(m),gh:c&&c.map(([g,f])=>[g,d(f)])}}function o(h){let d=new Map(n.items.map(m=>[Zo(m),m.k])),p=m=>(m||[]).map(c=>d.get(c)).filter(c=>c!==void 0);n.setState({...h,x:h.x||0,s:h.s||null,hide:p(h.hide),see:p(h.see),gh:(h.gh||[]).map(([m,c])=>[m,p(c)])})}function a(){let h=[],d=n.items.filter(c=>V_.test((c.p.g||"").replace(/[_/]/g," ")+" "+c.p.n.replace(/_/g," "))),p={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(c,b)=>()=>{n.setState({...p,...c}),n.view("iso"),b?.()};return d.length&&d.length<n.items.length&&h.push({n:"Covers off",go:m({hide:d.map(c=>c.k)})}),h.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&h.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),h}function l(h,d=132,p=88,m=!0){let c=n.getState(),b=n.beforeCut;try{return h(),u(d,p,m)}finally{n.setState(c),n.beforeCut=b,n.renderNow()}}function u(h=132,d=88,p=!1){n.renderNow();let m=n.canvas,c=document.createElement("canvas");c.width=h*2,c.height=d*2;let b=c.getContext("2d");b.fillStyle=getComputedStyle(n.host).backgroundColor,b.fillRect(0,0,c.width,c.height);let[g,f,v,M]=[0,0,m.width,m.height];if(p){let L=document.createElement("canvas"),k=L.width=160,A=L.height=Math.max(1,Math.round(160*m.height/m.width)),C=L.getContext("2d",{willReadFrequently:!0});C.drawImage(m,0,0,k,A);let E=C.getImageData(0,0,k,A).data,w=k,F=A,G=-1,H=-1;for(let W=0;W<A;W++)for(let Q=0;Q<k;Q++){let q=4*(W*k+Q);Math.abs(E[q]-E[0])+Math.abs(E[q+1]-E[1])+Math.abs(E[q+2]-E[2])+Math.abs(E[q+3]-E[3])>24&&(w=Math.min(w,Q),G=Math.max(G,Q),F=Math.min(F,W),H=Math.max(H,W))}if(G>=w){let W=m.width/k;[g,f,v,M]=[(w-2)*W,(F-2)*W,(G-w+5)*W,(H-F+5)*W]}}let _=p?Math.min(c.width/v,c.height/M):Math.max(c.width/v,c.height/M);return b.imageSmoothingQuality="high",b.drawImage(m,g,f,v,M,(c.width-v*_)/2,(c.height-M*_)/2,v*_,M*_),c.toDataURL("image/jpeg",.8)}return{open(h,d){if(h!==e){try{let p=localStorage.getItem(Ko+d);p&&h!==d&&!localStorage.getItem(Ko+h)&&(localStorage.setItem(Ko+h,p),localStorage.removeItem(Ko+d))}catch{}e=h,t=i()}},get list(){return t},suggested:a,picture:l,apply:o,now:r,put:o,add(h){let d={n:h,s:r(),img:u(),at:Date.now()};return t.push(d),s()?d:(t.pop(),null)},nextName(){let h=t.length+1;for(;t.some(d=>d.n==="View "+h);)h++;return"View "+h},remove(h){let d=t.indexOf(h);return d<0?()=>{}:(t.splice(d,1),s(),()=>{t.splice(d,0,h),s()})}}}var vr="cadview.notes.waiting",zu="cadview.notes.seen",G_="cadview.agent";var jr=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},zd=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},Om=(n,...e)=>n.append(...e.filter(t=>t||t===0));function Bm({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:l,apply:u,onChange:h}){let d=s.replace(/\/$/,""),p=n.THREE,m=t("div",{class:"cv-notes"}),c=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,c);let b=[],g=[],f=!1,v=!1,M=null,_=null,L=!1,k=0,A=null,C=!1;async function E(O,K){let Le=await fetch(d+O,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(K&&O.endsWith("/send")?4e4:6e3),...K?{method:"POST",body:JSON.stringify(K),headers:{"Content-Type":"application/json"}}:{}}),Te=await Le.json().catch(()=>({}));if(!Le.ok||Te.ok===!1)throw new Error(Te.error||`the sketches server answered ${Le.status}`);return Te}let w=()=>jr(vr,[]).filter(O=>O.model===o().title),F=O=>(O.p.g||"")+"/"+(O.label||O.p.n),G=O=>n.items.find(K=>F(K)===(O.group||"")+"/"+O.part),H=O=>{let K=G(O);return K&&O.at?new p.Vector3(...O.at).applyMatrix4(K.holder.matrix):null},W=O=>jr(zu,{})[O.id]||0,Q=O=>(O.replies||[]).filter(K=>K.by!=="owner").length,q=O=>O.id&&Q(O)>W(O),ce=O=>O.status!=="done"||q(O),te=()=>b.filter(O=>L||ce(O)||O===M);async function we(){let O=o().title,K=++k;if(O)try{let Le=jr(vr,[]);if(Le.length){await E("/api/notes?model="+encodeURIComponent(O));for(let T of Le)await E("/api/notes",T),zd(vr,jr(vr,[]).filter(V=>V.key!==T.key))}let Te=await E("/api/notes?model="+encodeURIComponent(O));if(!Array.isArray(Te))throw new Error("an older sketches server");if(g.length||(g=await E("/api/agents").catch(()=>[])),K!==k)return;f=!0;let R=JSON.stringify(b);b=Te,M?.id&&(M=b.find(T=>T.id===M.id)||null),JSON.stringify(b)!==R&&(Oe(),M&&!c.contains(document.activeElement)?ye():!M&&!_&&(c.hidden=!0))}catch{if(K!==k)return;f=!1,b=w(),Oe()}}setInterval(()=>{!document.hidden&&!C&&n.model&&we()},15e3);let Se=0;function Oe(){m.textContent="";for(let O of te())O._pin=t("button",{type:"button",class:"cv-notepin"+(O.status==="done"&&!q(O)?" done":"")+(q(O)?" fresh":"")+(O===M?" on":""),"aria-label":`Note ${O.k??""}: ${O.text.slice(0,60)}`,text:O.k??"\u2022",onclick:()=>_e(O)}),m.append(O._pin);_&&(_._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(_._pin)),$e(),A&&We(),h?.()}function $e(){for(let O of[...te(),..._?[_]:[]]){let K=O._pin&&H(O);if(!O._pin||(O._pin.hidden=!K||!n.shown(G(O)),O._pin.hidden))continue;let[Le,Te]=n.toScreen(K);O._pin.style.transform=`translate(${Le}px, ${Te}px) translate(-50%, -50%)`}ne(),clearTimeout(Se),Se=setTimeout(rt,180)}function rt(){let O=n.canvas.getBoundingClientRect(),K=n.camera.position;for(let Le of te()){let Te=Le._pin&&!Le._pin.hidden&&H(Le);if(!Te)continue;let[R,T]=n.toScreen(Te),V=n.hitAt(R+O.left,T+O.top);Le._pin.classList.toggle("back",!!V&&V.h.point.distanceTo(K)<Te.distanceTo(K)-.02*n.cam.R)}}function ne(){let O=_||M;if(c.hidden||!O)return;let K=e.clientWidth,Le=e.clientHeight,Te=c.offsetWidth,R=c.offsetHeight,T=H(O),[V,le]=T?n.toScreen(T):[K-Te-40,140],ae=V+22+Te<K-8?V+22:V-22-Te;c.style.left=Math.max(8,Math.min(K-Te-8,ae))+"px",c.style.top=Math.max(8,Math.min(Le-R-8,le-24))+"px"}function he(O=!0){v=O,e.classList.toggle("cv-noting",O),O&&r("Click the spot the note is about (Esc to stop)")}function ue(O,K){let Le=n.pointAt(O,K,!0),Te=n.hitAt(O,K);if(!Le||!Te)return r("Click on a part: a note needs a spot (Esc to stop)");he(!1);let R=Te.it,T=R.holder.matrix.clone().invert(),V=Le.onCut?null:Te.h.face.normal.clone().transformDirection(R.mesh.matrixWorld).transformDirection(T),le=o(),ae=ge=>ge.toArray().map(et=>+et.toFixed(4));M=null,_={part:R.label||R.p.n,group:R.p.g||"",at:ae(Le.p.clone().applyMatrix4(T)),normal:V&&ae(V),face:Le.onCut?"on the cut face":a(O,K),units:n.model.units,model:le.title,version:le.version,version_name:le.name,result:n.model.results?.[n.state.result]?.n,view:l()},Oe(),ye(),c.querySelector("textarea").focus()}function fe(O){n.renderNow();let K=n.canvas,Le=Math.min(1,1400/K.width),Te=document.createElement("canvas");Te.width=K.width*Le,Te.height=K.height*Le;let R=Te.getContext("2d");R.fillStyle=getComputedStyle(e).backgroundColor,R.fillRect(0,0,Te.width,Te.height),R.drawImage(K,0,0,Te.width,Te.height);let T=H(O),V=T&&n.toScreen(T),le=Te.width/K.clientWidth;if(V)for(let[ae,ge]of[["#ffffff",7],["#e5484d",3.5]])R.strokeStyle=ae,R.lineWidth=ge*le,R.beginPath(),R.arc(V[0]*le,V[1]*le,15*le,0,7),R.stroke();return Te.toDataURL("image/jpeg",.85).split(",")[1]}let Pe=()=>{let O=localStorage.getItem(G_);return g.find(K=>K.id===O)||g[0]};async function xe(O,K){let{_pin:Le,...Te}=_,R={...Te,text:O,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:fe(_)};try{if(!f)throw new Error("offline");let T=await E("/api/notes",R);_=null,c.hidden=!0,await we(),K?await de([T.id]):r(`Note ${T.k} kept. Send it from the Notes menu`)}catch(T){if(f&&T.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(T.message))return r("Not kept: "+T.message);let V={...R,time:new Date().toLocaleString()};if(!zd(vr,[...jr(vr,[]),V])&&(delete V.picture,!zd(vr,[...jr(vr,[]),V])))return r("Not kept: this browser has no room");_=null,c.hidden=!0,f=!1,b=w(),Oe(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function de(O){let K=Pe();if(!K)return r("Kept, not sent: no agent takes notes yet");C=!0,r(`Sending to ${K.name}\u2026`);try{let Le=await E("/api/notes/send",{ids:O,agent:K.id});r(Le.told===!1?`In ${K.name}'s mailbox, but its chat could not be told: ${Le.why||"no reason given"}`:`Sent to ${Le.to}`)}catch(Le){r("Kept, not sent: "+Le.message)}C=!1,await we()}function _e(O,K){if(_=null,M===O&&!K)return M=null,c.hidden=!0,Oe();M=O,K&&O.view&&u(O.view),O.id&&zd(zu,{...jr(zu,{}),[O.id]:Q(O)}),Oe(),ye()}function ye(){let O=_||M;if(c.hidden=!O,!O)return;c.textContent="";let K=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:$}),Le=Pe(),Te=`${O.part}${O.face?", "+O.face:""}`;if(_){let R=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),T=V=>{let le=R.value.trim();if(!le)return R.focus();for(let ae of c.querySelectorAll("button"))ae.disabled=!0;xe(le,V).finally(()=>{for(let ae of c.querySelectorAll("button"))ae.disabled=!1})};R.onkeydown=V=>{V.stopPropagation(),V.key==="Escape"?$():V.key==="Enter"&&(V.metaKey||V.ctrlKey)&&T(!0)},Om(c,t("div",{class:"cv-khead"},t("b",{text:"New note"}),K),t("small",{text:Te}),R,t("div",{class:"cv-row"},i(f&&Le?`Send to ${Le.name}`:"Keep",f&&Le?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>T(!0)}),f&&Le&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>T(!1)})))}else{let R=(V,le)=>E("/api/notes/change",{id:O.id,do:V,text:le}).then(we).then(()=>{ye()}).catch(ae=>r("Not changed: "+ae.message)),T=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});T.onkeydown=V=>{if(V.stopPropagation(),V.key==="Escape")$();else if(V.key==="Enter"&&T.value.trim()){let le=T.value;T.value="",R("reply",le).then(()=>de([O.id]))}},Om(c,t("div",{class:"cv-khead"},t("b",{text:O.k?`Note ${O.k}`:"Note, waiting in this browser"}),K),t("small",{text:`${Te} \xB7 ${O.version!=null?"v"+O.version+" \xB7 ":""}${O.time||""}`}),t("p",{text:O.text}),...(O.replies||[]).map(V=>t("div",{class:"cv-reply"+(V.by==="owner"?" mine":"")},t("small",{text:`${V.by==="owner"?"You":V.by} \xB7 ${V.time}`}),t("p",{text:V.text}))),!G(O)&&t("small",{text:"This version has no such part."}),O.id&&t("small",{class:"cv-sent",text:ot(O)}),O.id&&O.sent&&O.status!=="done"&&T,O.id&&t("div",{class:"cv-row"},!O.sent&&Le&&i(`Send to ${Le.name}`,"Send it now",{class:"cv-primary",onclick:()=>de([O.id]).then(ye)}),O.view&&i("Go to view","The view it was written in",{onclick:()=>{u(O.view),ye()}}),i(O.status==="done"?"Reopen":"Done",O.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>R(O.status==="done"?"reopen":"done").then(()=>{M?.status==="done"&&(M=null,c.hidden=!0,Oe())})}),i("Delete","Take it off the model",{onclick:()=>{let V=O.id;M=null,c.hidden=!0,R("delete").then(()=>r("Note deleted",["Undo",()=>E("/api/notes/change",{id:V,do:"restore"}).then(we)]))}})))}ne()}let ot=O=>O.status==="done"?q(O)?"Done, with an answer":"Done":O.id?Q(O)?`${Q(O)} answer${Q(O)>1?"s":""}`:O.sent?O.sent.told===!1?`In ${O.sent.to}'s mailbox`:`Sent to ${O.sent.to}, ${O.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function $(){let O=v||_||M;return v&&he(!1),_=M=null,c.hidden=!0,Oe(),!!O}function We(){A.textContent="";let O=b.filter(ce),K=L?b:O,Le=O.filter(R=>R.id&&!R.sent),Te=Pe();A.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{Ve?.(),he(!0)}})),K.length||A.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),A.append(t("div",{class:"cv-noterows"},...[...K].reverse().map(R=>t("button",{type:"button",class:"cv-noterow"+(q(R)?" fresh":""),onclick:()=>{Ve?.(),_e(R,!0)}},t("i",{text:R.k??"\u2022",class:R.status==="done"?"done":""}),t("span",{},t("b",{text:R.text}),t("small",{text:`${R.part}${R.version!=null?" \xB7 v"+R.version:""} \xB7 ${ot(R)}${G(R)?"":" \xB7 not in this version"}`})))))),Le.length&&Te&&A.append(i(`Send ${Le.length} to ${Te.name}`,"Every note not sent yet, together",{onclick:()=>de(Le.map(R=>R.id))})),b.some(R=>R.status==="done")&&A.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:L,onchange:R=>{L=R.target.checked,Oe()}}),"Show the ones that are done")),f||A.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let Ve=null;return{arm:he,at:ue,load:we,cancel:$,place:$e,get arming(){return v},get busy(){return!!(_||M||v)},get list(){return b},get online(){return f},get count(){return b.filter(ce).length},get fresh(){return b.some(q)},menu(O,K){A=O,Ve=K,We()},forget(){k++,b=[],M=_=null,v=!1,c.hidden=!0,Oe(),we()}}}var W_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c4 0 3.2-9 6.5-9s2.5 9 6.5 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="1.9" cy="12.5" r="1.5" fill="currentColor"/><circle cx="14.1" cy="12.5" r="1.5" fill="currentColor"/></svg>',$_=/\b(cable|wire|wiring|cord|harness)[ -]*(clamp|clip|grip|tie|saddle|anchor|holder|guide)s?\b|\bstrain[ -]*relief|\bgrommets?\b|\bcable glands?\b/i,q_=/\b(saddles?|clips?|clamps?|ties?|grips?|anchors?)\b/i,zm=/\b(cables?|cabling|wires?|wiring|harness(es)?|looms?|connectors?|leads)\b/i,X_=/\b(plugs?|connectors?|sockets?|headers?|receptacles?|terminals?|mate)\b/i,Jr=[["wires","Wires","#e98a00","#ffab2e"],["plugs","Plugs","#c2378f","#f07cc4"],["clamps","Clamps","#1f6fd6","#5aa2ff"]],Vd=n=>(n||"").replace(/_/g," ");function Hm(n,e){let t=e||{},i={wires:new Set,plugs:new Set,clamps:new Set},s=(l,u)=>n.items.filter(h=>l.test(Vd(u(h)))).map(h=>h.k),r=l=>l.p.g,o=l=>l.p.n,a=l=>{let u=s(l,r);return u.length?u:s(l,o)};if(i.clamps=new Set(t.clamps?n.match(t.clamps):a($_)),!t.clamps)for(let l of a(zm))q_.test(Vd(n.items[l].p.n))&&i.clamps.add(l);i.wires=new Set((t.wires?n.match(t.wires):a(zm)).filter(l=>!i.clamps.has(l))),i.plugs=new Set(t.plugs?n.match(t.plugs):[...i.wires].filter(l=>X_.test(Vd(n.items[l].p.n))));for(let l of i.plugs)i.wires.delete(l);return i}var Y_=n=>{let e=Vd(n).replace(/^[^:]*:\s*/,"").replace(/[\s#<(]*\d+[>)]*$/,"").trim();return e?e[0].toUpperCase()+e.slice(1):n},Vu=n=>(n.p.g||"").split("/").filter(Boolean).slice(1).pop()||n.listedWith?.n||"",ht=null,Wm={id:"wiring",name:"Wiring",icon:W_,tip:"See through everything but the cables, and follow one wire at a time",needsStudy:!1,available({v:n,config:e}){return Hm(n,e).wires.size>0},css:`.cvm-key { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; } .cv .cvm-key button { display: grid; gap: 4px; justify-items: start; padding: 8px 9px; text-align: left; }
    .cvm-key i { width: 100%; height: 5px; border-radius: 3px; background: var(--k); } .cvm-key small { color: var(--cv-muted); font-size: 11.5px; }
    .cv .cvm-key button[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); } .cv .cvm-key button[aria-pressed="false"] { opacity: .5; }`,open(n,e,t){let{v:i,el:s,btn:r,panel:o,config:a}=n,l=Hm(i,a),u=[...l.wires,...l.plugs,...l.clamps],h=new Set(u),d=new Map;for(let[f]of Jr)for(let v of l[f])d.set(v,f);let p=[],m=new Set;for(let f of a?.runs||[]){let v=i.match(f.parts).filter(M=>h.has(M)&&!m.has(M));v.length&&(p.push({n:f.n,ks:v,say:f.say}),v.forEach(M=>m.add(M)))}let c=new Map;for(let f of[...l.wires])if(!m.has(f)){let v=Y_(i.items[f].p.n);c.set(v,[...c.get(v)||[],f])}a?.runs||p.push(...[...c].map(([f,v])=>({n:f,ks:v})).sort((f,v)=>v.ks.length-f.ks.length));let b=[...new Set(u.map(f=>Vu(i.items[f])).filter(Boolean))],g=i.bodies.map(f=>f.n);b.sort((f,v)=>g.indexOf(f)-g.indexOf(v)),ht={ctx:n,sets:l,all:u,kindOf:d,runs:p,places:b,on:new Set(t.show||Jr.map(f=>f[0])),run:p.find(f=>f.n===t.run)||null,place:b.includes(t.place)?t.place:"",faint:t.faint??.07,rim:{},hot:null},o.append(ht.say=s("p",{class:"cvm-say"}),s("div",{class:"cvm-key",role:"group","aria-label":"Show"},...Jr.filter(([f])=>l[f].size).map(([f,v])=>r("",`Show or hide the ${v.toLowerCase()}. Double-click: only these`,{label:v,"data-k":f,onclick:()=>{ht.on.has(f)?ht.on.delete(f):ht.on.add(f),ht.on.size||(ht.on=new Set(Jr.map(M=>M[0]))),Kr()},ondblclick:()=>{ht.on=new Set([f]),Kr()}})))),b.length>1&&o.append(s("h4",{text:"One place"}),ht.where=s("div",{class:"cvm-chips"},...["",...b].map(f=>r(f||"All",null,{"data-p":f,onclick:()=>Gm(f)})))),p.length&&o.append(s("h4",{text:"Follow one"}),ht.list=s("div",{class:"cvm-list"},...p.slice(0,9).map(f=>r(f.n,null,{onclick:()=>Vm(ht.run===f?null:f),onpointerenter:()=>Hd(f),onpointerleave:()=>Hd(null)})))),o.append(s("label",{class:"cv-sl cvm-faint","data-tip":"How much of everything else you see"},"The rest",s("input",{type:"range",min:0,max:.3,step:.01,value:ht.faint,"aria-label":"How much of everything else you see",oninput:f=>{ht.faint=+f.target.value,Kr()}})));for(let f of o.querySelectorAll(".cvm-key button")){let[v,M]=Jr.find(_=>_[0]===f.dataset.k);f.textContent="",f.append(s("i"),s("span",{text:M}),s("small",{text:l[v].size}))}n.onTheme(()=>Kr()),n.on("hover",f=>{f?h.has(f.k)&&Hd(p.find(v=>v.ks.includes(f.k))||null):Hd(null)}),t.place?Gm(t.place):Kr()},close(){ht=null},state(){if(!ht)return{};let n={};return ht.on.size<Jr.length&&(n.show=[...ht.on]),ht.run&&(n.run=ht.run.n),ht.place&&(n.place=ht.place),ht.faint!==.07&&(n.faint=ht.faint),n},tap(n){if(!ht)return!1;let e=n&&ht.runs.find(t=>t.ks.includes(n.k));return n&&!e?($m(n.k),!0):(Vm(e&&e!==ht.run?e:null,n?.k),!0)},hint(n){if(!ht)return"";let e=ht.ctx.v.items[n.k],t=ht.runs.find(i=>i.ks.includes(n.k));return t?`${t.n} \xB7 click to follow it`:e.label||e.p.n}},Hu=n=>!ht.place||Vu(ht.ctx.v.items[n])===ht.place;function Kr(){let{ctx:n,sets:e}=ht,{v:t}=n,i=n.theme()==="dark",s=t.THREE,r=t.scene.background,o={},a=[];for(let[d,,p,m]of Jr){let c=i?m:p;n.panel.querySelector(`[data-k="${d}"]`)?.style.setProperty("--k",c),n.panel.querySelector(`[data-k="${d}"]`)?.setAttribute("aria-pressed",String(ht.on.has(d)));for(let b of e[d]){if(!ht.on.has(d)&&!ht.run?.ks.includes(b))continue;a.push(b);let g=ht.run&&!ht.run.ks.includes(b)||!Hu(b);o[b]=g?"#"+new s.Color(c).lerp(r,d==="clamps"&&ht.run&&Hu(b)?.55:.78).getHexString():c}}for(let d of ht.list?.children||[])d.setAttribute("aria-pressed",String(d.textContent===ht.run?.n));for(let d of ht.where?.children||[])d.setAttribute("aria-pressed",String(d.dataset.p===ht.place));ht.say.textContent=ht.run?ht.run.say||`${ht.run.n}: ${ht.run.ks.length} ${ht.run.ks.length===1?"piece":"pieces"}${ht.places.length>1?`, ${new Set(ht.run.ks.map(d=>Vu(t.items[d]))).size} places`:""}.`:"Click a wire to follow it through the whole model.";let l=new Set(a),u=ht.faint<=0,h=new Set(ht.all);n.quietly(()=>{for(let d of t.items)h.has(d.k)?d.on=l.has(d.k):u&&!ht.hid?(d.was=d.on,d.on=!1):!u&&ht.hid&&(d.on=d.was);ht.hid=u,t.setPartColor(o,{bare:[...e.wires]}),t.ghost(["*"],ht.faint||.01,a)}),qm("body",[...e.wires].filter(d=>l.has(d)),1.4,d=>o[d]),Xm(ht.run),n.changed()}function Vm(n,e){ht.run=n,Kr(),$m(n?e??n.ks[Math.floor(n.ks.length/2)]:void 0,n?.n)}function $m(n,e){let{ctx:t}=ht,i=n!==void 0&&t.v.items[n];t.pins(i?[{k:n,t:e||i.label||i.p.n}]:[])}function Gm(n){ht.place=n,Kr();let e=n?ht.all.filter(Hu):null;ht.ctx.v.fit(e)}function Hd(n){!ht||n===ht.hot||(ht.hot=n,Xm(n||ht.run))}function qm(n,e,t,i){for(let d of ht.rim[n]||[])d();let{ctx:s}=ht,{v:r}=s,o=r.THREE,a={value:new o.Vector2},l=new Map,u=(t*r.renderer.getPixelRatio()*2).toFixed(2),h=d=>{if(l.has(d))return l.get(d);let p=new o.MeshBasicMaterial({color:d,side:o.BackSide,clippingPlanes:[r.clip]});return l.set(d,p),p.customProgramCacheKey=()=>"cvm-rim"+u,p.onBeforeCompile=m=>{m.uniforms.size=a,m.vertexShader=`uniform vec2 size;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    { vec2 d = ( projectionMatrix * vec4( normalize( normalMatrix * normal ), 0.0 ) ).xy * size; float l = length( d ); if ( l > 1e-6 ) gl_Position.xy += d / l * ${u} / size * gl_Position.w; }`)},p};ht.rim[n]=e.filter(d=>r.items[d].on).map(d=>{let p=new o.Mesh(r.items[d].g.geom,h(i(d)));return p.onBeforeRender=m=>m.getDrawingBufferSize(a.value),s.addLayer(p,{on:d})})}function Xm(n){qm("run",n?.ks||[],3,()=>ht.ctx.theme()==="dark"?"#ffffff":"#2a1800")}var Qr=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],sn=(n,e,t=1)=>[n[0]+t*e[0],n[1]+t*e[1],n[2]+t*e[2]],rs=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],qi=(n,e)=>[rs(n[0],e),rs(n[1],e),rs(n[2],e)],Qo=(n,e)=>[0,1,2].map(t=>n[0][t]*e[0]+n[1][t]*e[1]+n[2][t]*e[2]),Z_=(n,e)=>n.map(t=>[0,1,2].map(i=>t[0]*e[0][i]+t[1]*e[1][i]+t[2]*e[2][i])),ml=n=>Math.hypot(...n),Gu=n=>{let e=ml(n)||1;return n.map(t=>t/e)},mn={cross:Qr,add:sn,dot:rs,mul:qi,norm:ml,unit:Gu};function j_(n,e){let[t,i,s]=Gu(n),r=e*Math.PI/180,o=Math.cos(r),a=Math.sin(r),l=1-o;return[[l*t*t+o,l*t*i-a*s,l*t*s+a*i],[l*t*i+a*s,l*i*i+o,l*i*s-a*t],[l*t*s-a*i,l*i*s+a*t,l*s*s+o]]}function Ym(n,e){let t=n.bodies.length,i=n.joints,s=n.g||9.80665,r=n.bodies.map((v,M)=>n.bars.filter(_=>_.body===M&&e[_.id])),o=i.map((v,M)=>n.bars.filter(_=>_.joint===M));function a(v={}){let M=[{R:[[1,0,0],[0,1,0],[0,0,1]],c:[0,0,0]}];return i.forEach((_,L)=>{let k=M[L],A=j_(_.turn.d,(v[n.bodies[L+1].n]??_.turn.home??0)-(_.turn.home??0)),C=Z_(k.R,A),E=sn(qi(k.R,_.turn.o),k.c);M.push({R:C,c:sn(E,qi(C,_.turn.o),-1)})}),M}let l=(v,M)=>sn(qi(v.R,M),v.c),u=v=>v<t-1?i[v].o:n.tip.o;function h(v){let M=a(v.pose),_=n.bodies.map((G,H)=>l(M[H],u(H))),L=[v.tip?.slice(0,3)||[0,0,0],v.tip?.slice(3)||[0,0,0]],k=n.bodies.map((G,H)=>l(M[H],G.com)),A=null;if(v.spin){let G=v.spin.joint,H=qi(M[G].R,i[G].axes[2]),W=l(M[G],i[G].o),Q=we=>{let Se=sn(we,W,-1);return ml(sn(Se,H,-rs(Se,H)))},q=(v.spin.kg||0)*Q(_[t-1])**2;for(let we=G+1;we<t;we++)q+=n.bodies[we].kg*Q(k[we])**2+rs(Qo(M[we].R,H),qi(d(n.bodies[we].inertia),Qo(M[we].R,H)));let ce=v.spin.torque/q*1e3;A={j:G,al:ce,ax:H,o:W,acc:we=>Qr(H.map(Se=>Se*ce),sn(we,W,-1)),tip:0};let te=A.acc(_[t-1]);A.tip=ml(te)/1e3,v.spin.kg&&(L[0]=sn(L[0],te,-v.spin.kg/1e3))}let C=[],E=[],w=L[0],F=L[1];for(let G=t-1;G>=0;G--){let H=A&&G>A.j?A.acc(k[G]):[0,0,0],W=sn([0,0,v.weight?-1:0],H,-1/(1e3*s)),Q=W.map(ce=>ce*n.bodies[G].kg*s);if(C[G]=[...Qo(M[G].R,w),...Qo(M[G].R,F),...Qo(M[G].R,W)],!G)break;let q=_[G-1];F=sn(sn(F,Qr(sn(_[G],q,-1),w)),Qr(sn(k[G],q,-1),Q)),A&&G>A.j&&(F=sn(F,qi(M[G].R,qi(d(n.bodies[G].inertia),Qo(M[G].R,A.ax))),-A.al/1e3)),w=sn(w,Q),E[G-1]=[w,F]}return{P:M,O:_,L:C,W:E,spin:A}}let d=v=>v?[[v[0],v[3],v[4]],[v[3],v[1],v[5]],[v[4],v[5],v[2]]]:[[0,0,0],[0,0,0],[0,0,0]],p=(v,M)=>[0,1,2,3,4,5].map(_=>{let L=0;for(let k=0;k<9;k++)L+=v[9*_+k]*M[k];return L});function m(v,M,_){if(v.joint===void 0){let H=p(e[v.id],M.L[v.body]),W=M.P[v.body].R;return{t:qi(W,H.slice(0,3)),r:qi(W,H.slice(3)),o:M.O[v.body],after:v.body}}let L=i[v.joint],k=M.P[v.joint].R,A=L.axes.map(H=>qi(k,H)),[C,E]=M.W[v.joint],w=L.k[_]||L.k.likely,F=[0,0,0],G=[0,0,0];return A.forEach((H,W)=>{let Q=W===2;v.part==="gear"?Q&&(G=sn(G,H,rs(E,H)/w[5])):(F=sn(F,H,rs(C,H)/w[W]),Q||(G=sn(G,H,rs(E,H)/w[3+W])))}),{t:F,r:G,o:M.O[v.joint],after:v.joint}}let c=(v,M)=>sn(v.t,Qr(v.r,sn(M,v.o,-1)));function b(v,{on:M=()=>!0,est:_="likely"}={}){let L=h(v),k=L.O[t-1],A={},C=[0,0,0],E=[0,0,0];for(let H of n.bars){if(H.joint===void 0&&!e[H.id])continue;let W=m(H,L,_),Q=c(W,k);A[H.id]={...W,tip:Q},M(H)&&(C=sn(C,Q),E=sn(E,W.r))}let w=v.read==="turn"?E:C,F=Gu(w),G=H=>rs(v.read==="turn"?A[H.id].r:A[H.id].tip,F);return{...L,bars:A,t:C,r:E,dir:F,total:ml(w),share:Object.fromEntries(n.bars.filter(H=>A[H.id]).map(H=>[H.id,G(H)]))}}function g(v,M){let _=h(v),L=_.O[t-1],k=0,A=M||[0,0,1],C=i.map((E,w)=>{let F=qi(_.P[w].R,E.axes[2]),G=(E.play?.deg||0)/2*Math.PI/180,H=v.read==="turn"?F:Qr(F,sn(L,_.O[w],-1)),W=rs(H,A)*G;return k+=Math.abs(W),{r:F.map(Q=>Q*G*(W<0?-1:1)),o:_.O[w],after:w,half:Math.abs(W)}});return{half:k,joints:C}}function f(v,M,_){let L=[0,0,0],k=[0,0,0];for(let A of n.bars){let C=v.bars[A.id];!C||!_(A)||C.after>=M||(L=sn(L,sn(C.t,Qr(C.r,C.o),-1)),k=sn(k,C.r))}return{t:L,r:k}}return{pose:a,loads:h,solve:b,play:g,carried:f,local:p,at:l}}function Zm(n){let e=[];for(let t=0;t<=n;t++)for(let i=t;i>=0;i--)for(let s=t-i;s>=0;s--)e.push([i,s,t-i-s]);return e}function jm(n){let e=[[.1,"a tenth"],[.2,"a fifth"],[.25,"a quarter"],[.3333333333333333,"a third"],[.4,"two fifths"],[.5,"half"],[.6,"three fifths"],[.6666666666666666,"two thirds"],[.75,"three quarters"],[.9,"nine tenths"],[1,"nearly all"]];return n<.07?"a little":e.reduce((t,i)=>Math.abs(i[0]-n)<Math.abs(t[0]-n)?i:t)[1]}var Wu=28;function J_(n,e,t){n=Array.from(n),e=Array.from(e);let i=Array.from(t),s=new Map,r=Wu*Wu,o=(l,u)=>{let h=l<u?l*4194304+u:u*4194304+l,d=s.get(h);if(d===void 0){d=n.length/3;for(let p=0;p<3;p++)n.push((n[3*l+p]+n[3*u+p])/2),e.push(e[3*l+p]+e[3*u+p]);s.set(h,d)}return d},a=(l,u)=>(n[3*l]-n[3*u])**2+(n[3*l+1]-n[3*u+1])**2+(n[3*l+2]-n[3*u+2])**2;for(let l=0;l<12;l++){let u=[],h=!1;for(let d=0;d<i.length;d+=3){let[p,m,c]=[i[d],i[d+1],i[d+2]],b=[a(p,m),a(m,c),a(c,p)],g=Math.max(...b);if(g<=r){u.push(p,m,c);continue}h=!0;let f=b.indexOf(g),[v,M,_]=f===0?[p,m,c]:f===1?[m,c,p]:[c,p,m],L=o(v,M);u.push(v,L,_,L,M,_)}if(i=u,!h)break}return{P:Float32Array.from(n),N:Float32Array.from(e),I:Uint32Array.from(i)}}function Jm({v:n,addLayer:e,chain:t,study:i,sets:s}){let r=n.THREE,o={bend:{value:0},play:{value:0}},a=new r.Group,l=[],u=(m,c,b)=>{m.uniforms.kBend=o.bend,m.uniforms.kPlay=o.play,m.vertexShader=`uniform float kBend, kPlay; ${c}
`+m.vertexShader},h=(m,c)=>[m[0]*c[0]+m[1]*c[1]+m[2]*c[2]+(m[3]||0),m[4]*c[0]+m[5]*c[1]+m[6]*c[2]+(m[7]||0),m[8]*c[0]+m[9]*c[1]+m[10]*c[2]+(m[11]||0)];for(let{bar:m,chunks:c}of s.values()){let b=[],g=[],f=[],v=[],M=[],_=0,L=0;for(let{parts:fe,bend:Pe}of c){let xe=_,de=L;for(let _e of fe){let ye=n.items[_e],ot=ye.g.geom,$=ye.p.x||[1,0,0,0,0,1,0,0,0,0,1,0],We=ot.getAttribute("position").array,Ve=ot.getAttribute("normal").array,O=new Float32Array(We.length),K=new Float32Array(Ve.length),Le=[...$];Le[3]=Le[7]=Le[11]=0;for(let T=0;T<We.length;T+=3)O.set(h($,[We[T],We[T+1],We[T+2]]),T),K.set(h(Le,[Ve[T],Ve[T+1],Ve[T+2]]),T);let Te=J_(O,K,ot.index?ot.index.array:Uint32Array.from({length:We.length/3},(T,V)=>V));b.push(Te.P),g.push(Te.N),f.push(Te.I.map(T=>T+_)),M.push({k:_e,i0:f.slice(0,-1).reduce((T,V)=>T+V.length,0),n:Te.I.length}),_+=Te.P.length/3;let R=ye.g.edgesOf().getAttribute("instanceStart").data.array;for(let T=0;T<R.length;T+=6){let V=h($,[R[T],R[T+1],R[T+2]]),le=h($,[R[T+3],R[T+4],R[T+5]]),ae=Math.max(1,Math.ceil(Math.hypot(V[0]-le[0],V[1]-le[1],V[2]-le[2])/Wu));for(let ge=0;ge<ae;ge++){for(let et of[ge/ae,(ge+1)/ae])v.push(V[0]+(le[0]-V[0])*et,V[1]+(le[1]-V[1])*et,V[2]+(le[2]-V[2])*et);L+=2}}}Pe.range=[xe,_],Pe.erange=[de,L]}let k=(fe,Pe)=>{let xe=new Pe(fe.reduce((_e,ye)=>_e+ye.length,0)),de=0;for(let _e of fe)xe.set(_e,de),de+=_e.length;return xe},A=k(b,Float32Array),C=k(g,Float32Array),E=Float32Array.from(v);if(!A.length)continue;let w=new r.BufferGeometry,F=(fe,Pe)=>{let xe=new r.BufferAttribute(new Float32Array(fe),3);return w.setAttribute(Pe,xe),xe},G=F(A.length,"position"),H=F(A.length,"normal"),W=F(A.length,"aBend"),Q=F(A.length,"aPlay");w.setIndex(new r.BufferAttribute(k(f,Uint32Array),1));let q=n.standard({color:"#b9c0c4",metalness:.05,roughness:.6}),ce=q.onBeforeCompile;q.customProgramCacheKey=()=>"cvm-bent",q.onBeforeCompile=fe=>{ce(fe),u(fe,"attribute vec3 aBend, aPlay;"),fe.vertexShader=fe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += kBend * aBend + kPlay * aPlay;`)};let te=new r.Mesh(w,q);te.frustumCulled=!1;let we=new r.LineSegmentsGeometry;we.setPositions(new Float32Array(E.length));let Se=we.getAttribute("instanceStart").data,Oe=fe=>{let Pe=new r.InstancedInterleavedBuffer(new Float32Array(E.length),6,1);return we.setAttribute(fe+"0",new r.InterleavedBufferAttribute(Pe,3,0)),we.setAttribute(fe+"1",new r.InterleavedBufferAttribute(Pe,3,3)),Pe},$e=Oe("lBend"),rt=Oe("lPlay"),ne=n.edgeMat.clone(),he=n.edgeMat.onBeforeCompile;ne.customProgramCacheKey=()=>"cvm-bentline",ne.linewidth=.8*n.edgeMat.linewidth,ne.resolution=n.edgeMat.resolution,ne.onBeforeCompile=fe=>{he(fe),u(fe,"attribute vec3 lBend0, lBend1, lPlay0, lPlay1;"),fe.vertexShader=fe.vertexShader.replace("modelViewMatrix * vec4( instanceStart, 1.0 )","modelViewMatrix * vec4( instanceStart + kBend * lBend0 + kPlay * lPlay0, 1.0 )").replace("modelViewMatrix * vec4( instanceEnd, 1.0 )","modelViewMatrix * vec4( instanceEnd + kBend * lBend1 + kPlay * lPlay1, 1.0 )")};let ue=new r.LineSegments2(we,ne);ue.frustumCulled=!1,ue.renderOrder=1,a.add(te,ue),l.push({bar:m,chunks:c,rest:A,rn:C,er:E,geom:w,pos:G,nor:H,bend:W,play:Q,ld:Se,lb:$e,lp:rt,mat:q,lm:ne,mesh:te,line:ue,runs:M})}e(a);function d(m,c,b){let g=m.P.map((v,M)=>t.carried(m,M,c)),f=m.P.map((v,M)=>{let _=[0,0,0],L=[0,0,0];for(let k of b?.joints||[])k.after<M&&(_=mn.add(_,mn.cross(k.r,k.o),-1),L=mn.add(L,k.r));return{t:_,r:L}});for(let v of l){let M=v.bar.body,{R:_,c:L}=m.P[M],k=m.L[M],A=g[M],C=f[M],E=M<i.header.joints.length?i.header.joints[M].o:i.header.tip.o,w=[0,0,0],F=[0,0,0];for(let W of i.header.bars)if(W.body===M&&W.id!==v.bar.id&&c(W)&&W.carry?.[v.bar.id]){let Q=t.local(i.array(W.carry[v.bar.id]),k);w=mn.add(w,Q.slice(0,3)),F=mn.add(F,Q.slice(3))}let G=c(v.bar),H=(W,Q,q,ce,te,we,Se,Oe,$e)=>{let rt=ce.n,ne=Zm(rt),he=i.array(ce.k),ue=new Float64Array(ne.length*3);for(let de=0;de<ne.length;de++)for(let _e=0;_e<3;_e++){let ye=0;for(let ot=0;ot<9;ot++)ye+=he[(3*de+_e)*9+ot]*k[ot];ue[3*de+_e]=ye}let fe=new Float64Array(rt+1).fill(1),Pe=fe.slice(),xe=fe.slice();for(let de=Q;de<q;de++){let _e=W[3*de],ye=W[3*de+1],ot=W[3*de+2],$=w[0]+F[1]*(ot-E[2])-F[2]*(ye-E[1]),We=w[1]+F[2]*(_e-E[0])-F[0]*(ot-E[2]),Ve=w[2]+F[0]*(ye-E[1])-F[1]*(_e-E[0]);if(G){let R=(_e-ce.at[0])/ce.size[0],T=(ye-ce.at[1])/ce.size[1],V=(ot-ce.at[2])/ce.size[2];for(let le=1;le<=rt;le++)fe[le]=fe[le-1]*R,Pe[le]=Pe[le-1]*T,xe[le]=xe[le-1]*V;for(let le=0;le<ne.length;le++){let ae=fe[ne[le][0]]*Pe[ne[le][1]]*xe[ne[le][2]];$+=ae*ue[3*le],We+=ae*ue[3*le+1],Ve+=ae*ue[3*le+2]}}let O=_[0][0]*_e+_[0][1]*ye+_[0][2]*ot+L[0],K=_[1][0]*_e+_[1][1]*ye+_[1][2]*ot+L[1],Le=_[2][0]*_e+_[2][1]*ye+_[2][2]*ot+L[2],Te=3*de;if(te[Te]=O,te[Te+1]=K,te[Te+2]=Le,Se[Te]=_[0][0]*$+_[0][1]*We+_[0][2]*Ve+A.t[0]+A.r[1]*Le-A.r[2]*K,Se[Te+1]=_[1][0]*$+_[1][1]*We+_[1][2]*Ve+A.t[1]+A.r[2]*O-A.r[0]*Le,Se[Te+2]=_[2][0]*$+_[2][1]*We+_[2][2]*Ve+A.t[2]+A.r[0]*K-A.r[1]*O,$e[Te]=C.t[0]+C.r[1]*Le-C.r[2]*K,$e[Te+1]=C.t[1]+C.r[2]*O-C.r[0]*Le,$e[Te+2]=C.t[2]+C.r[0]*K-C.r[1]*O,we){let R=v.rn[Te],T=v.rn[Te+1],V=v.rn[Te+2];for(let le=0;le<3;le++)we[Te+le]=_[le][0]*R+_[le][1]*T+_[le][2]*V}}};for(let{bend:W}of v.chunks)H(v.rest,...W.range,W,v.pos.array,v.nor.array,v.bend.array,0,v.play.array),H(v.er,...W.erange,W,v.ld.array,null,v.lb.array,0,v.lp.array);for(let W of[v.pos,v.nor,v.bend,v.play,v.ld,v.lb,v.lp])W.needsUpdate=!0}n.redraw()}function p(m,c){let b=n.canvas.getBoundingClientRect(),g=new r.Raycaster;g.setFromCamera(new r.Vector2((m-b.left)/b.width*2-1,1-(c-b.top)/b.height*2),n.camera);let f=null;for(let v of l){let M=v.pos.array,_=M.slice();for(let k=0;k<M.length;k++)M[k]+=o.bend.value*v.bend.array[k]+o.play.value*v.play.array[k];v.geom.boundingSphere=null,v.geom.boundingBox=null;let L=g.intersectObject(v.mesh,!1).find(k=>n.clip.distanceToPoint(k.point)>=0);M.set(_),L&&(!f||L.distance<f.distance)&&(f={distance:L.distance,bar:v.bar,k:v.runs.find(k=>L.faceIndex*3<k.i0+k.n).k})}return f}return{set:d,hit:p,groups:l,color(m){for(let c of l){let b=m(c.bar);c.mat.color.set(b.color),c.line.visible=!0,c.mat.emissive?.set(b.glow||"#000000")}n.redraw()},scale(m,c){o.bend.value=m,o.play.value=c}}}var K_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3v10M2 6c5 0 8 1.5 11.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 4v4M11.8 6.4l1.7 1.8 1.7-1.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',tg=()=>{let n=document.createElement("span");return n.className="cvm-eye",n.dataset.tip="The output encoder can see this",n.innerHTML='<svg viewBox="0 0 16 16" aria-label="seen by the output encoder" role="img"><path d="M1.5 8C3.5 4.8 5.6 3.5 8 3.5S12.5 4.8 14.5 8c-2 3.2-4.1 4.5-6.5 4.5S3.5 11.2 1.5 8Z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',n},Q_=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3],ew=[["stiff","Stiff"],["likely","Likely"],["soft","Soft"]],ng={light:{sim:"#2a78d6",est:"#eb6834",rest:"#c3c9cb"},dark:{sim:"#3987e5",est:"#d95926",rest:"#59646a"}},Z=null,ig={id:"structures",name:"Structures",icon:K_,tip:"How it bends under load, and which part is to blame",css:`.cv-hasmod:has(.cvm-panel[data-id="structures"]:not([hidden])) :is(.cv-res, .cv-scale) { display: none !important; }
    .cvm-say b { font-weight: 700; } .cvm-cases { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; } .cv .cvm-cases button { padding: 8px 6px; font-size: 12px; font-weight: 450; white-space: normal; line-height: 1.15; }
    .cv .cvm-cases button[aria-pressed="true"] { background: color-mix(in srgb, var(--cv-accent) 16%, transparent); color: var(--cv-accent); border-color: transparent; font-weight: 600; }
    .cv-modsheet .cvm-cases { display: flex; overflow-x: auto; margin: 0 -14px; padding: 0 14px 4px; } .cv.cv-modsheet .cvm-cases button { white-space: nowrap; flex: none; padding: 8px 10px; } .cv-modsheet .cvm-sure { display: none; }
    .cvm-bars { display: grid; gap: 1px; margin: 0 -6px; } .cv .cvm-bar { display: grid; grid-template-columns: 1fr auto; gap: 3px 8px; width: 100%; text-align: left; background: none; border-color: transparent; padding: 5px 6px; white-space: normal; font-weight: 450; line-height: 1.2; align-items: center; }
    .cv .cvm-bar:hover, .cv .cvm-bar.hot { background: var(--cv-soft); } .cv .cvm-bar[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); font-weight: 600; } .cvm-bar.sub { padding-left: 18px !important; font-size: 12px !important; }
    .cvm-bar .t { grid-column: 1 / -1; position: relative; height: 9px; } .cvm-bar.sub .t { height: 7px; } .cvm-bar .t i { position: absolute; left: 0; top: 0; bottom: 0; min-width: 2px; border-radius: 0 4px 4px 0; background: var(--k); }
    .cvm-bar .t u { position: absolute; top: 50%; height: 1.5px; margin-top: -.75px; background: var(--cv-ink); } .cvm-bar .t u::before, .cvm-bar .t u::after { content: ''; position: absolute; top: -3px; height: 7.5px; width: 1.5px; background: var(--cv-ink); } .cvm-bar .t u::before { left: 0; } .cvm-bar .t u::after { right: 0; }
    .cvm-bar.off { opacity: .42; } .cvm-bar.off .t i { background: none; border: 1px dashed var(--k); box-sizing: border-box; } .cvm-bar .v small { color: var(--cv-muted); font-weight: 400; } .cvm-bar .n::before { content: attr(data-a); display: inline-block; width: 12px; color: var(--cv-muted); font-size: 10px; } .cvm-bar.sub .n::before { width: 0; }
    .cvm-eye { display: inline-block; vertical-align: -2px; margin-left: 5px; color: var(--cv-muted); } .cvm-eye svg { width: 13px; height: 13px; display: block; }
    .cvm-legend { display: flex; flex-wrap: wrap; gap: 3px 12px; color: var(--cv-muted); font-size: 11.5px; } .cvm-legend i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 5px; background: var(--k); }
    .cvm-two { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; } .cvm-two .cv-seg button { padding: 6px 8px; font-size: 12px; font-weight: 450; }
    .cvm-one { background: var(--cv-soft); border-radius: 8px; padding: 9px 10px; display: grid; gap: 5px; font-size: 12.5px; } .cvm-one a { color: var(--cv-accent); font-weight: 600; } .cvm-one small { color: var(--cv-muted); }
    .cvm-sure { color: var(--cv-muted); font-size: 12px; margin-top: -5px !important; } .cvm-sure:empty { display: none; } .cvm-check small, .cvm-play small { color: var(--cv-muted); } .cvm-checks { display: grid; gap: 6px; } .cvm-play { font-size: 12.5px; }`,async open(n,e,t){let{v:i,el:s,btn:r,panel:o}=n,a=e.header,l={};for(let v of a.bars)v.X&&(l[v.id]=e.array(v.X));let u=Ym(a,l),h=new Map,d=new Map,p=new Set;for(let v of a.bars)v.bends?.length&&h.set(v.id,{bar:v,chunks:v.bends.map(M=>({bend:M,parts:i.match(M.parts).filter(_=>!p.has(_)&&p.add(_))}))});for(let v of a.bars)for(let M of i.match(v.parts))(d.get(M)||d.set(M,[]).get(M)).push(v);Z={ctx:n,h:a,C:u,sets:h,partBar:d,used:p,case:a.cases.find(v=>v.id===t.case)||a.cases[0],est:t.est||"likely",off:new Set(t.off||[]),play:!!t.play,bar:null,hot:null,open:new Set(t.open||[]),run:t.still?!1:!matchMedia("(prefers-reduced-motion: reduce)").matches,real:!!t.real,t:0,own:!1,arrow:null,weigh:[]},Z.bar=tw(t.bar),Z.result=i.state.result,Z.result>=0&&(i.setResult(-1),n.sync()),n.quietly(()=>{for(let v of i.items)v.on=p.has(v.k);i.ghost(["*"],.05)}),Z.bent=Jm({v:i,addLayer:n.addLayer,chain:u,study:e,sets:h});let m=(v,M,_,L)=>s("div",{class:"cv-seg",role:"group","aria-label":M},...v.map(([k,A])=>r(A,null,{"data-id":k,onclick:()=>{L(k),xr()}}))),c=(v,M,_,L,k)=>s("label",{class:"cvm-check","data-tip":k},s("input",{type:"checkbox",checked:_,onchange:A=>{L(A.target.checked),xr()}}),s("span",{},v," ",s("small",{text:M}))),b=(v,M,_)=>c(M,"estimated",!Z.off.has(v),L=>L?Z.off.delete(v):Z.off.add(v),_),g=v=>a.bars.some(M=>M.part===v);o.append(Z.say=s("p",{class:"cvm-say","aria-live":"polite"}),Z.sure=s("p",{class:"cvm-sure"}),s("div",{class:"cvm-cases",role:"group","aria-label":"Load"},...a.cases.map(v=>r(v.n,null,{"data-c":v.id,onclick:()=>iw(v)}))),Z.head=s("h4",{class:"cvm-head2"}),Z.bars=s("div",{class:"cvm-bars"}),Z.one=s("div",{class:"cvm-one",hidden:!0}),Z.legend=s("div",{class:"cvm-legend"},s("span",{},s("i",{class:"sim"}),"metal, simulated"),s("span",{},s("i",{class:"est"}),"motors, estimated"),s("span",{},tg()," encoder can see it")),s("h4",{text:"Count in"}),s("div",{class:"cvm-checks"},g("gear")&&b("gear","Motor gears","The twist of the gears inside each motor"),g("bearing")&&b("bearing","Motor bearings","The tilt of each motor\u2019s output bearing"),a.joints.some(v=>v.play)&&c("Free play","maker\u2019s figure, not checked",Z.play,v=>{Z.play=v},"Slack in the gears: each joint can rattle this far with no load")),Z.rattle=s("p",{class:"cvm-play",hidden:!0}),s("div",{class:"cvm-two"},s("span",{text:"Motors are"}),Z.estSeg=m(ew,"How stiff the motors are taken to be",()=>Z.est,v=>{Z.est=v})),s("div",{class:"cvm-two"},Z.go=r("",null,{onclick:()=>{Z.run=!Z.run,n.changed(),lg()}}),Z.sizeSeg=s("div",{class:"cv-seg",role:"group","aria-label":"How large the movement is drawn"},r("",null,{"data-id":"big",onclick:()=>{Z.real=!1,xr()}}),r("True size",null,{"data-id":"real",onclick:()=>{Z.real=!0,xr()}})))),n.onTheme(()=>{qu(),ag()}),n.on("pose",()=>{!Z||Z.posing||(Z.own=!0,xr())}),rg(t.pose),xr(),og();let f=-1;n.onFrame(v=>{Z.run&&(Z.t+=v);let M=Z.run?nw(Z.t):1,_=Z.play?Z.run?Math.sin(Z.t*7):1:0;if(!Z.run&&f===Z.key)return!1;f=Z.key,Z.bent.scale(M*Z.amp,_*Z.amp);let L=mn.add(mn.add(Z.tip,Z.res.t,M*Z.amp),Z.rat,_*Z.amp);return Z.arrow?.position.set(...L),!0})},close(){Z?.result>=0&&Z.ctx.v.setResult(Z.result),Z=null},state(){if(!Z)return{};let n={case:Z.case.id};return Z.est!=="likely"&&(n.est=Z.est),Z.off.size&&(n.off=[...Z.off]),Z.play&&(n.play=1),Z.bar&&(n.bar=Z.bar.id||Z.bar.kind),Z.open.size&&(n.open=[...Z.open]),Z.run||(n.still=1),Z.real&&(n.real=1),Z.own&&(n.pose=Object.fromEntries(Z.ctx.v.joints.map(e=>[e.body,e.q]))),n},tap(n,e){if(!Z)return!1;let t=e&&Z.bent.hit(e.x,e.y);if(!t)return Z.bar&&$u(null),!0;let i=(Z.partBar.get(t.k)||[t.bar]).filter(_i),s=i.sort((r,o)=>(Z.res.share[o.id]||0)-(Z.res.share[r.id]||0))[0]||t.bar;return $u(Z.bar?.id===s.id?null:s,t.k),!0},hint(){return Z?"Click a part for its share":""}},tw=n=>n?Z.h.bars.find(e=>e.id===n)||(Z.h.kinds.some(e=>e.id===n)?{kind:n}:null):null,_i=n=>!Z.off.has(n.part),sg=n=>e=>(n.id?e.id===n.id:e.kind===n.kind)&&(n.id||_i(e)),nw=n=>{let e=n/3.2%1;return e<.4?.5-.5*Math.cos(e/.4*Math.PI):e<.6?1:e<.95?.5+.5*Math.cos((e-.6)/.35*Math.PI):0},Km=n=>n>=9.95?n.toFixed(1):n>=.0995?n.toFixed(2):n>=95e-5?n.toFixed(3):n>1e-9?"under 0.001":"0",os=n=>Z.case.read==="turn"?`${Km(n*180/Math.PI)}\xB0`:`${Km(n)} mm`,Qm=n=>/^[A-Z][a-z]/.test(n)?n[0].toLowerCase()+n.slice(1):n;function rg(n){let{v:e}=Z.ctx;Z.own=!1;let t=n||Z.case.pose||{},i=Object.fromEntries(e.joints.map(s=>[s.body,t[s.body]??s.home]));Z.posing=!0,e.setPose(i),Z.posing=!1,n&&(Z.own=!0)}function iw(n){Z.case=n,Z.t=0,rg(),xr(),og()}function og(){let{v:n}=Z.ctx;Z.case.look&&n.lookFrom&&n.lookFrom(Z.case.look,[0,0,1]),n.fit([...Z.used])}var sw=()=>({...Z.case,pose:Object.fromEntries(Z.ctx.v.joints.map(n=>[n.body,n.q]))});function xr(){if(!Z)return;let{C:n,h:e}=Z,t=sw(),i=Z.bar||Z.hot?sg(Z.hot||Z.bar):_i,s=Z.res=n.solve(t,{on:_i,est:Z.est});Z.lo=n.solve(t,{on:_i,est:"stiff"}),Z.hi=n.solve(t,{on:_i,est:"soft"}),Z.tip=s.O[e.bodies.length-1];let r=i===_i?s:n.solve(t,{on:i,est:Z.est}),o=Z.play&&i===_i?n.play(t,s.dir):null;Z.pl=n.play(t,s.dir),Z.rat=(o?.joints||[]).reduce((p,m)=>mn.add(p,mn.cross(m.r,mn.add(Z.tip,m.o,-1))),[0,0,0]);let a=n.solve(t,{est:Z.est}),l=mn.norm(i===_i?a.t:r.t)+(o?o.half:0),u=t.read==="turn"?mn.norm(i===_i?a.r:r.r)*200:0,h=.1*Z.ctx.v.cam.R*2/Math.max(l,u,1e-6);Z.big=Q_.filter(p=>p<=h).pop()||1,Z.amp=Z.real?1:Z.big,Z.res=s,Z.shown=r;let d={...s,t:r.t,r:r.r};Z.bent.set(d,i,o),Z.res=d,Z.key={},Z.total=s.total,ow(t),qu(),ag(),lg(),Z.ctx.changed()}function qu(){let{v:n}=Z.ctx,e=n.THREE,t=ng[Z.ctx.theme()],i=Z.res.share,s=h=>h.reduce((d,p)=>d+Math.max(0,i[p.id]||0),0),r=Z.hot||Z.bar,o=r&&sg(r),a=new e.Color(t.rest),l=new Map([...Z.sets.values()].map(({bar:h})=>{let d=Z.bent.groups.find(m=>m.bar===h)?.runs.map(m=>m.k)||[],p=new Set(d.flatMap(m=>Z.partBar.get(m)||[]));return p.add(h),[h.id,[...p].filter(_i)]})),u=Math.max(...[...l.values()].map(s),1e-12);Z.bent.color(h=>{let d=l.get(h.id),p=d.filter(c=>c.known!=="simulated"),m=s(p)>s(d)/2?t.est:t.sim;if(o){let c=[...Z.h.bars.filter(b=>o(b)&&l.get(h.id).concat(h).includes(b))];return{color:c.length?c[0].known!=="simulated"?t.est:t.sim:t.rest}}return{color:"#"+a.clone().lerp(new e.Color(m),Math.min(1,.06+.94*Math.sqrt(s(d)/u))).getHexString()}});for(let[h,d]of[["sim",t.sim],["est",t.est]])Z.legend.querySelector("."+h).style.setProperty("--k",d)}function ag(){let{el:n}=Z.ctx,{h:e,res:t,lo:i,hi:s}=Z,r=ng[Z.ctx.theme()],o=e.bars.filter(A=>t.share[A.id]!==void 0),a=(A,C)=>C.reduce((E,w)=>E+(A.share[w.id]||0),0),l=Z.total,u=document.activeElement?.dataset?.bar,h=e.kinds.map(A=>{let C=o.filter(E=>E.kind===A.id);return{...A,bs:C,x:a(t,C),lo:a(i,C),hi:a(s,C),on:C.some(_i)}}).filter(A=>A.bs.length).sort((A,C)=>C.x-A.x),d=Math.max(...h.map(A=>Math.max(A.x,A.hi)),1e-12),p=A=>`${Math.max(0,100*A/d)}%`,m=(A,C,E,w)=>{let F=A.known!=="simulated",G=Math.min(A.lo,A.hi),H=Math.max(A.lo,A.hi),W=Z.bar&&(C.id?Z.bar.id===C.id:!Z.bar.id&&Z.bar.kind===C.kind),Q=C.id||C.kind,q=A.on?A.x>0&&A.x<.005*l?"under 1 %":`${Math.round(100*A.x/l)} %`:"left out",ce=n("button",{class:`cvm-bar${w?" sub":""}${A.on?"":" off"}`,type:"button","aria-pressed":String(!!W),"data-bar":Q,"data-tip":F&&A.on?`${os(G)} to ${os(H)} from stiff to soft motors`:"",onclick:()=>{w||(Z.open.has(Q)?Z.open.delete(Q):Z.open.add(Q)),$u(W?null:C)},onpointerenter:te=>{te.pointerType==="mouse"&&eg(C)},onpointerleave:()=>eg(null)},n("span",{class:"n","data-a":w?"":Z.open.has(Q)?"\u25BE":"\u25B8"},E,A.seen&&tg()),n("span",{class:"v"},os(A.x)," ",n("small",{text:q})),n("span",{class:"t"},n("i",{style:`width:${p(A.x)}`}),F&&A.on&&H-G>d*.02&&n("u",{style:`left:${p(G)};width:calc(${p(H)} - ${p(G)})`})));return ce.style.setProperty("--k",F?r.est:r.sim),ce};Z.head.textContent=Z.case.read==="turn"?"Where the turn comes from":"Where the movement comes from",Z.bars.textContent="";for(let A of h)if(Z.bars.append(m({...A,known:A.bs[0].known,seen:A.bs.every(C=>C.seen)},{kind:A.id},A.n)),Z.open.has(A.id))for(let C of A.bs.slice().sort((E,w)=>t.share[w.id]-t.share[E.id]))Math.abs(t.share[C.id])>l*5e-4&&Z.bars.append(m({x:t.share[C.id],lo:i.share[C.id],hi:s.share[C.id],on:_i(C),known:C.known,seen:C.seen},{id:C.id,kind:C.kind},C.n,!0));u&&Z.bars.querySelector(`[data-bar="${u}"]`)?.focus();let c=Z.case,b=o.filter(_i),g=b.slice().sort((A,C)=>t.share[C.id]-t.share[A.id])[0],f=g&&t.share[g.id]/l,v=[Z.off.has("gear")&&"gears",Z.off.has("bearing")&&"bearings"].filter(Boolean);Z.say.textContent="";let M=Z.own?`In this pose, ${Qm(c.own||c.say)}`:c.say;Z.say.append(`${M} `,n("b",{text:os(l)}),g?`; ${jm(f)} of that is the ${Qm(g.n)}.`:".",v.length?` Motor ${v.join(" and ")} left out.`:""),Z.tot=[Z.lo.total,Z.hi.total];let[_,L]=[Math.min(...Z.tot),Math.max(...Z.tot)],k=b.filter(A=>A.seen).reduce((A,C)=>A+t.share[C.id],0)/l;if(Z.sure.textContent=L-_>l*.01?`Between ${os(_).replace(/ mm|°/,"")} and ${os(L)}, depending on how stiff the motors really are.`:"",Z.legend.lastChild.lastChild.textContent=` encoder can see it: ${Math.round(100*k)} %`,Z.rattle.hidden=!Z.play,Z.rattle.textContent="",Z.play){let A=e.joints.find(C=>C.play).play;Z.rattle.append("On top, unloaded: the tool can rattle ",n("b",{text:`\xB1 ${os(Z.pl.half)}`}),` if every joint is at the end of its ${Math.round(A.deg*60)} arcmin of play. Not part of the bars.`)}rw();for(let A of Z.ctx.panel.querySelectorAll("[data-c]"))A.setAttribute("aria-pressed",String(A.dataset.c===c.id&&!Z.own));for(let A of Z.estSeg.children)A.setAttribute("aria-pressed",String(A.dataset.id===Z.est));for(let A of Z.sizeSeg.children)A.setAttribute("aria-pressed",String(A.dataset.id==="real"===Z.real));Z.sizeSeg.firstChild.textContent=`${Z.big} \xD7 larger`,Z.sizeSeg.firstChild.hidden=Z.big<=1}function rw(){let{el:n}=Z.ctx,e=Z.bar?.id&&Z.h.bars.find(o=>o.id===Z.bar.id);if(Z.one.hidden=!e,Z.one.textContent="",!e)return;let t=Z.res.share[e.id],i=Math.min(Z.lo.share[e.id],Z.hi.share[e.id]),s=Math.max(Z.lo.share[e.id],Z.hi.share[e.id]),r=(Z.h.stress||[]).filter(o=>o.bar===e.id);if(Z.one.append(n("div",{},n("b",{text:e.n}),`: ${os(t)}`,e.known==="simulated"?", simulated":`, estimated (${os(i).replace(/ mm|°/,"")} to ${os(s)})`),n("small",{text:e.seen?"The motor\u2019s output encoder can see this, so the controller could correct it.":"The motor\u2019s output encoder cannot see this."})),e.joint===void 0){r.length||Z.one.append(n("small",{text:"No stress result for this part in the viewer yet."}));for(let o of r){let a={holds:"Holds",marginal:"Just holds",fails:"Fails"}[o.status];Z.one.append(n("small",{},n("b",{text:`Stress, ${o.n}: `}),[a&&a+".",o.say,o.shape&&`Solved on ${o.shape}.`].filter(Boolean).join(" "))),o.file&&Z.one.append(n("a",{href:`${location.pathname}?src=${encodeURIComponent(o.file)}&ui=full`,target:"_blank",rel:"noopener",text:"See the stress on the part"}))}}}function $u(n,e){Z.bar=n,Z.hot=null,n?.id&&!Z.open.has(n.kind)&&e!==void 0&&Z.open.add(n.kind),Z.t=0,xr(),n?.id&&Z.bars.querySelector(`[data-bar="${n.id}"]`)?.scrollIntoView({block:"nearest"})}function eg(n){Z&&(Z.hot=n,qu())}function lg(){if(!Z)return;let{h:n}=Z,e=Z.amp===1?"true size":`drawn ${Z.amp} \xD7 larger`,t=Z.bar,i=t&&(t.id?n.bars.find(r=>r.id===t.id).n:n.kinds.find(r=>r.id===t.kind).n),s=Z.case.read==="turn"?mn.norm(Z.shown.r):mn.norm(Z.shown.t);Z.ctx.pins([{on:n.bodies.at(-1).n,at:n.tip.o,t:`${t?`${i} alone: `:""}${os(s)}, ${e}`}]),Z.go.textContent=Z.run?"Pause":"Play",Z.key={}}function ow(n){let{v:e,addLayer:t}=Z.ctx,i=e.THREE,s=e.cam.R;Z.arrowOff?.(),Z.arrow=null;let r=new i.Group,o=new i.Group;r.add(o);let a=new i.MeshBasicMaterial({color:Z.ctx.theme()==="dark"?"#ffffff":"#111827",depthTest:!1,transparent:!0}),l=(p,m,c,b)=>{let g=new i.Group,f=new i.Mesh(new i.CylinderGeometry(b,b,c*.72,12),a),v=new i.Mesh(new i.ConeGeometry(b*3,c*.28,16),a);return f.position.y=-c*.64,v.position.y=-c*.14,g.add(f,v),g.quaternion.setFromUnitVectors(new i.Vector3(0,1,0),new i.Vector3(...mn.unit(m))),p.add(g),g},u=n.tip?.slice(0,3)||[0,0,0],h=n.tip?.slice(3)||[0,0,0];if(mn.norm(u)>0){let p=mn.unit(u);l(o,p,s*.17,s*.005).position.set(...p.map(m=>m*s*.19))}let d=(p,m,c)=>{let b=v=>new i.Vector3(c*Math.cos(v),c*Math.sin(v),0),g=new i.Group,f=new i.Mesh(new i.ConeGeometry(s*.015,s*.045,16),a);return g.add(new i.Mesh(new i.TubeGeometry(new i.CatmullRomCurve3(Array.from({length:24},(v,M)=>b(M/23*4.4))),48,s*.005,10),a),f),f.position.copy(b(4.4+.022*s/c)),f.quaternion.setFromUnitVectors(new i.Vector3(0,1,0),new i.Vector3(-Math.sin(4.45),Math.cos(4.45),0)),g.quaternion.setFromUnitVectors(new i.Vector3(0,0,1),new i.Vector3(...mn.unit(m))),p.add(g),g};mn.norm(h)>0&&d(o,h,s*.085),Z.res.spin&&d(r,Z.res.spin.ax,s*.16).position.set(...Z.res.spin.o),n.weight&&Z.h.bodies.forEach((p,m)=>{if(m){let c=s*.09*Math.sqrt(p.kg/Math.max(...Z.h.bodies.slice(1).map(g=>g.kg)));l(r,[0,0,-1],c,s*.0035).position.set(...mn.add(Z.C.at(Z.res.P[m],p.com),[0,0,-s*.13-c]))}}),r.traverse(p=>{p.renderOrder=50}),o.position.set(...Z.tip),Z.arrow=o,Z.arrowOff=t(r)}var Gd=(n,e,t)=>{let i=n.torque?.[e];return i?Math.abs(i[0]+i[1]*t):null},aw=(n,e,t)=>"fixed"in n?n.fixed:n.k*e*e*(1+n.alpha*(t-20));function cg(n,{pose:e,load:t=0,kase:i="likely",room:s=25,every:r=10,until:o=1800,watch:a=28800}){if(!n.heat)return null;let[l,u]=n.cases[i],[h,d]=n.store,[p,m]=n.limits,c=n.heat.idle||0,b=Gd(n,e,t)??0,g=Math.floor(o/r)+1,f={w:new Float32Array(g),h:new Float32Array(g),made:new Float32Array(g),out:new Float32Array(g)},v=s,M=s,_=null,L=null,k=null,A=0;for(let C=0;C<a;C++){let E=aw(n.heat,b,v),w=v>=p||M>=m;if(C%r===0&&A<g&&(f.w[A]=v,f.h[A]=M,f.made[A]=E+c,f.out[A]=l*(M-s),A++),w&&_===null&&(_=C/60,L=v>=p?"winding":"housing",k={made:E,housing:M,winding:v}),A>=g&&_!==null)break;let F=(v-M)/u,G=(E-F)/h,H=(F+c-l*(M-s))/d;if(A>=g&&G<1e-6&&H<1e-6)break;v=Math.min(v+G,900),M+=H,_===null&&(k={made:E,housing:M,winding:v})}return{min:_,by:L,end:k,torque:Gd(n,e,t),curve:f,every:r}}function dg(n,{pose:e,kase:t="likely",room:i=25,top:s=20}){let r=0,o=s,a=l=>cg(n,{pose:e,load:l,kase:t,room:i,until:0,every:60}).min===null;if(!a(0))return 0;for(let l=0;l<12;l++){let u=(r+o)/2;a(u)?r=u:o=u}return r}function Xu(n,e,t,i=1800){let s=n.room,r=n.joints.map(l=>{let u={j:l};if(l.heat)for(let h of["likely","best","worst"])u[h]=cg(l,{pose:e,load:t,kase:h,room:s,until:i});return u}),o=r.filter(l=>l.likely&&l.likely.torque!==null),a=null;for(let l of o)l.likely.min!==null&&(!a||l.likely.min<a.likely.min)&&(a=l);if(!a)for(let l of o)(!a||eo(l.j,l.likely.end,s)>eo(a.j,a.likely.end,s))&&(a=l);return{rows:r,lead:a,pose:e,load:t}}var eo=(n,e,t)=>Math.max((e.winding-t)/(n.limits[0]-t),(e.housing-t)/(n.limits[1]-t));function hg(n,e){let t=n.curve,i=Math.min(t.w.length-1,Math.max(0,e/n.every)),s=Math.floor(i),r=Math.min(t.w.length-1,s+1),o=i-s,a=l=>l[s]+(l[r]-l[s])*o;return{winding:a(t.w),housing:a(t.h),made:a(t.made),out:a(t.out)}}var ki=n=>n===null?"for good":n<5?(Math.round(n*2)/2).toString():Math.round(n).toString();var lw=n=>n.map(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255)),ug={temp:{light:["#2a78d6","#7a5fc4","#c94f8c","#e8552d","#b3200f"],dark:["#4a96f0","#a07fe6","#e8649f","#ff8a4a","#ffd27a"]},speed:{light:["#8fb7dd","#4a8fd4","#1a5fae","#0c366b"],dark:["#2f5f93","#4a8fd4","#8cc0f2","#e3f1ff"]},heat:{light:["#e9d8bd","#f2b25c","#e5692a","#b8161f"],dark:["#6e6250","#c98a3a","#f0702f","#ff4338"]}};function to(n,e,t){let i=lw(ug[n][e?"dark":"light"]),s=Math.min(.9999,Math.max(0,t||0))*(i.length-1),r=Math.floor(s),o=s-r;return[0,1,2].map(a=>i[r][a]+(i[r+1][a]-i[r][a])*o)}var Yu=n=>"#"+n.map(e=>Math.round(e*255).toString(16).padStart(2,"0")).join(""),fg=(n,e)=>`linear-gradient(90deg, ${ug[n][e?"dark":"light"].join(", ")})`,Wd=(n,[e,t])=>(n-e)/(t-e);function pg(n,e,{colour:t,fan:i,back:s,dark:r}){let o=n.THREE,a=e.header.air,l=W=>e.array(W),[u,h,d]=a.xyz.map(l),p=l(a.t),m=l(a.off),c=l(a.fan),b=l(a.back),g=l(t==="speed"?a.speed:a.temp),f=t==="speed"?a.speeds:a.scale,v=[];for(let W=0;W<m.length-1;W++)(b[W]?s&&(i===null||c[W]===i):(!s||s==="both")&&(i===null||c[W]===i))&&v.push(W);let M=0;for(let W of v)M+=m[W+1]-m[W]-1;if(!M)return null;let _=new Float32Array(M*12),L=new Float32Array(M*12),k=new Float32Array(M*12),A=new Float32Array(M*16),C=new Uint32Array(M*6),E=0;for(let W of v){let Q=W*.61803%1;for(let q=m[W];q<m[W+1]-1;q++,E++){let ce=to(t,r,Wd(g[q],f)),te=to(t,r,Wd(g[q+1],f));for(let Se=0;Se<4;Se++){let Oe=(E*4+Se)*3,$e=Se>1;_.set([u[q],h[q],d[q]],Oe),L.set([u[q+1],h[q+1],d[q+1]],Oe),k.set($e?te:ce,Oe),A.set([$e?1:0,Se%2?1:-1,$e?p[q+1]:p[q],Q],(E*4+Se)*4)}let we=E*4;C.set([we,we+1,we+2,we+2,we+1,we+3],E*6)}}let w=new o.BufferGeometry;for(let[W,Q,q]of[["position",_,3],["pb",L,3],["col",k,3],["e",A,4]])w.setAttribute(W,new o.BufferAttribute(Q,q));w.setIndex(new o.BufferAttribute(C,1));let F={clock:{value:0},size:{value:new o.Vector2(1,1)},wide:{value:3},cut:{value:new o.Vector4(0,0,0,1)},rest:{value:r?.24:.3}},G=new o.ShaderMaterial({uniforms:F,transparent:!0,depthWrite:!1,side:o.DoubleSide,vertexShader:`attribute vec3 pb, col; attribute vec4 e; uniform vec2 size; uniform float wide; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ), q = projectionMatrix * modelViewMatrix * vec4( pb, 1.0 );
        vec2 d = ( q.xy / q.w - p.xy / p.w ) * size; float l = length( d ); d = l > 1e-5 ? d / l : vec2( 1.0, 0.0 );
        vec4 o = mix( p, q, e.x ); o.xy += vec2( - d.y, d.x ) * e.y * wide / size * o.w; gl_Position = o; vC = col; vS = e.y; vT = e.z; vP = e.w; vW = mix( position, pb, e.x ); }`,fragmentShader:`uniform float clock, rest; uniform vec4 cut; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { if ( dot( cut.xyz, vW ) + cut.w < 0.0 ) discard; float g = fract( ( clock - vT ) / 0.45 + vP ), head = exp( - 7.0 * g );
        float w = 0.34 + 0.66 * head, edge = 1.0 - smoothstep( w - 0.3, w, abs( vS ) ), al = edge * ( rest + ( 1.0 - rest ) * head ); if ( al < 0.01 ) discard; gl_FragColor = vec4( vC, al ); }`}),H=new o.Mesh(w,G);return H.frustumCulled=!1,H.renderOrder=6,H.onBeforeRender=W=>{W.getDrawingBufferSize(F.size.value),F.wide.value=2.8*W.getPixelRatio(),F.cut.value.set(n.clip.normal.x,n.clip.normal.y,n.clip.normal.z,n.clip.constant)},{object:H,tick(W){F.clock.value+=W/(a.slow||8)},set clock(W){F.clock.value=W}}}function mg(n,e,{colour:t,dark:i}){let s=n.THREE,r=e.header.cut,o=e.header.air||{},a=e.array(t==="speed"?r.speed:r.temp),l=e.array(r.air),[u,h]=a.shape,d=(t==="speed"?o.speeds:o.scale)||[25,45],p=new Uint8Array(h*u*4);for(let f=0;f<h*u;f++){let v=to(t,i,Wd(a[f],d));p.set([v[0]*255,v[1]*255,v[2]*255,l[f]?235:0],f*4)}let m=new s.DataTexture(p,h,u);m.magFilter=m.minFilter=1006,m.needsUpdate=!0;let c=h*r.step,b=u*r.step,g=new s.Mesh(new s.PlaneGeometry(c,b),new s.MeshBasicMaterial({map:m,transparent:!0,side:s.DoubleSide,depthWrite:!1}));return g.position.set(r.x0+c/2-r.step/2,r.y0+b/2-r.step/2,r.z-.4),g.renderOrder=5,g}function gg(n,e,{by:t,dark:i,joint:s}){let r=n.THREE,o=e.header.skin,a=new r.Group,l=t==="flux"?o.fluxes:o.temps;for(let u of o.pieces){let[h,d,p]=u.v.map(_=>e.array(_)),m=h.length,c=new Float32Array(m*3),b=new Float32Array(m*3),g=e.array(u[t==="flux"?"flux":"temp"]),f=!!s&&u.joint!==s;for(let _=0;_<m;_++){c.set([h[_],d[_],p[_]],_*3);let L=Wd(g[_],l);t==="flux"&&(L=Math.sqrt(Math.max(0,L))),b.set(to("heat",i,L),_*3)}let v=new r.BufferGeometry;v.setAttribute("position",new r.BufferAttribute(c,3)),v.setAttribute("color",new r.BufferAttribute(b,3)),v.setIndex(new r.BufferAttribute(e.array(u.f),1)),v.computeVertexNormals();let M=new r.Mesh(v,n.standard({color:"#ffffff",vertexColors:!0,metalness:0,roughness:.85,flatShading:!1,transparent:f,opacity:f?.25:1}));M.renderOrder=3,a.add(M)}return a}function $d(n,e,t){let i=n.cam,s={q:i.q.clone(),t:i.target.clone(),d:i.dist};if(e(),t)return()=>{};let r={q:i.q.clone(),t:i.target.clone(),d:i.dist},o=0,a=null,l=h=>{i.q.slerpQuaternions(s.q,r.q,h),i.target.lerpVectors(s.t,r.t,h),i.dist=s.d*Math.pow(r.d/s.d,h),n.place(),a=i.target.x+i.dist+i.q.x};l(0);let u=n.onFrame(h=>a!==i.target.x+i.dist+i.q.x?(u(),!0):(o=Math.min(1,o+h/.55),l(o*o*(3-2*o)),o===1&&u(),!0));return u}var cw='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.2 9.4V3.2a1.8 1.8 0 0 1 3.6 0v6.2a3.2 3.2 0 1 1-3.6 0z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><path d="M8 6v5" stroke="currentColor" stroke-width="1.4"/></svg>',dw=[["limit","What stops it"],["air","Airflow"],["cool","Cooling"]],mi=Math.round,Zd=(n,e,t)=>Math.min(t,Math.max(e,n)),Kt=(n,e={},...t)=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);for(let[s,r]of Object.entries(e))r!=null&&i.setAttribute(s,r);return i.append(...t.filter(s=>s!=null)),i},ju='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8 13 8l-8.5 5.2z" fill="currentColor"/></svg>',Ju='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor"/></svg>',z=null,xg={id:"thermals",name:"Thermals",icon:cw,tip:"What stops it from holding more, or longer",css:`.cvm-panel[data-id="thermals"] { width: 384px; } .cv-modsheet .cvm-panel[data-id="thermals"] { width: auto; max-height: 52%; }
  .cvt-seg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2px; padding: 2px; border-radius: 9px; background: var(--cv-soft); } .cv .cvt-seg button { background: none; border-color: transparent; padding: 7px 4px; }
  .cv .cvt-seg button[aria-pressed="true"] { background: var(--cv-panel); color: var(--cv-ink); border-color: var(--cv-line); font-weight: 650; }
  .cvt-cap { position: absolute; left: 86px; right: calc(64px + var(--cv-modw)); bottom: calc(14px + var(--cv-modh) + var(--cv-caph)); z-index: 2; text-align: center; pointer-events: none; font-size: 12.5px; line-height: 1.35; color: var(--cv-muted); } .cvt-cap b { color: var(--cv-ink); font-weight: 650; }
  .cvt { display: grid; gap: 10px; } .cvt .cvm-say { font-size: 16px; line-height: 1.35; font-weight: 560; min-height: 0; } .cvt small, .cvt-dim { color: var(--cv-muted); font-size: 11.5px; }
  .cvt-head, .cvt-bars { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; } .cvt-head { color: var(--cv-muted); font-size: 11.5px; padding: 0 8px; margin-bottom: -6px; }
  .cvt-rows { display: grid; gap: 1px; } .cv .cvt-row { display: grid; gap: 4px; width: 100%; text-align: left; white-space: normal; background: none; border: 1.5px solid transparent; border-radius: 9px; padding: 5px 7px 6px; font-weight: 400; line-height: 1.25; }
  .cv .cvt-row:hover { background: var(--cv-soft); } .cv .cvt-row.lead { border-color: var(--hot); background: color-mix(in srgb, var(--hot) 8%, transparent); }
  .cvt-row .top { display: flex; align-items: baseline; gap: 7px; } .cvt-row .top b { font-size: 13px; font-weight: 620; } .cvt-row .top small { flex: 1; white-space: nowrap; } .cvt-row .top span { font-weight: 620; } .cvt-row .top span.dim { font-weight: 400; color: var(--cv-muted); font-size: 12px; }
  .cvt-bar { position: relative; height: 9px; border-radius: 3px; background: color-mix(in srgb, var(--cv-muted) 18%, transparent); overflow: visible; } .cvt-bar i { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 3px; } .cvt-bar u { position: absolute; top: 3.5px; height: 2px; background: var(--cv-ink); opacity: .75; }
  .cvt-bar i + i { border-radius: 0 3px 3px 0; } .cvt-bar.none { background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--cv-muted) 30%, transparent) 0 3px, transparent 3px 7px); } .cvt-bars small { display: block; margin-top: 2px; }
  .cvt-key { display: flex; gap: 12px; flex-wrap: wrap; color: var(--cv-muted); font-size: 11.5px; } .cvt-key i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 5px; vertical-align: -1px; }
  .cvt-set { display: flex; align-items: center; gap: 9px; } .cvt-set input { flex: 1; min-width: 0; } .cvt-set output { font-weight: 650; min-width: 3.6em; text-align: right; } .cvt-set > span { min-width: 34px; color: var(--cv-muted); font-size: 12px; } .cv .cvt-set button { padding: 5px 7px; } .cvt-set button svg { width: 14px; height: 14px; display: block; }
  .cvt-chart { display: block; width: 100%; touch-action: none; cursor: ew-resize; } .cvt-chart text { font: 11px var(--cv-f); fill: var(--cv-muted); } .cvt-chart .strong { fill: var(--cv-ink); font-weight: 620; }
  .cvt-scale { display: grid; gap: 3px; } .cvt-scale i { height: 8px; border-radius: 3px; } .cvt-scale div { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--cv-muted); }
  .cv .cvt-line { display: grid; grid-template-columns: 116px 1fr; gap: 3px 10px; align-items: center; width: 100%; text-align: left; white-space: normal; font-weight: 400; background: none; border-color: transparent; padding: 5px 7px; line-height: 1.25; } .cv button.cvt-line:hover { background: var(--cv-soft); } .cv .cvt-line[aria-pressed="true"] { background: var(--cv-soft); border-color: var(--cv-muted); color: var(--cv-ink); }
  .cvt-line b { font-weight: 600; font-size: 12.5px; } .cvt-line svg { width: 100%; display: block; overflow: visible; } .cvt-line svg text { font: 600 11.5px var(--cv-f); fill: var(--cv-ink); } .cvt-line svg .dim { font-weight: 400; fill: var(--cv-muted); }`,open(n,e,t){let{el:i,btn:s,panel:r,v:o}=n,a=e.header,l=a.load;z={ctx:n,study:e,H:a,page:"limit",load:Zd(t.load??l.at,0,l.max),pose:a.poses.some(u=>u.id===t.pose)?t.pose:a.poses[0].id,t:t.t??null,colour:t.colour==="speed"?"speed":"temp",fan:t.fan??null,back:!!t.back,cut:!!t.cut,by:t.by==="temp"?"temp":"flux",follow:t.t===void 0,joint:null,playing:!1,run:!0,layer:[],still:matchMedia("(prefers-reduced-motion: reduce)").matches},z.pages=dw.filter(([u])=>u==="limit"||(u==="air"?a.air:a.skin||a.help)),z.pages.some(([u])=>u===t.page)&&(z.page=t.page),z.motors=[...new Set(a.joints.flatMap(u=>o.match(u.parts||[])))],z.pages.length>1&&r.append(z.nav=i("div",{class:"cvt-seg",role:"group","aria-label":"Page"},...z.pages.map(([u,h])=>s(h,null,{"data-k":u,onclick:()=>{z.page=u,vl()}})))),r.append(z.box=i("div",{class:"cvt"})),(o.canvas.parentNode||o.host).append(z.cap=i("div",{class:"cvt-cap"})),n.onTheme(()=>{z&&vl(!0)}),n.onFrame(ww),z.dark=()=>n.theme()==="dark",Xd(),vl("open")},close(){z?.cap.remove(),z=null},state(){if(!z)return{};let n={page:z.page,load:z.load,pose:z.pose};return z.page==="limit"&&z.t!==null&&(n.t=mi(z.t)),z.page==="air"&&Object.assign(n,{colour:z.colour,back:z.back,cut:z.cut},z.fan!==null?{fan:z.fan}:{}),z.page==="cool"&&(n.by=z.by),n},tap(n){if(!z||!n)return!1;let e=z.H.joints.find(t=>z.ctx.v.match(t.parts||[]).includes(n.k));return e&&_g(e),!!e},hint(n){let e=z&&z.H.joints.find(t=>z.ctx.v.match(t.parts||[]).includes(n.k));return e?`${e.n} motor \xB7 click to look closer`:""}},ea=n=>Yu(to("heat",z.dark(),n)),hw=n=>Yu(to("temp",z.dark(),n)),Vn=(n,e=0)=>(+n.toFixed(e)).toString(),yg=n=>Vn(n,n<20?1:0),Qu=n=>n.replace(/(\d) (°C|W|m³\/h|min|%)/g,"$1\xA0$2"),no=()=>z.H.poses.find(n=>n.id===z.pose),qd=(n,e)=>{let t=(e.winding-z.H.room)/(n.limits[0]-z.H.room)>=(e.housing-z.H.room)/(n.limits[1]-z.H.room);return{wind:t,name:t?"copper":"housing",c:t?e.winding:e.housing,lim:n.limits[t?0:1]}};function uw(){var n,e;return(n=z.goods||(z.goods={}))[e=z.pose]||(n[e]=["worst","likely","best"].map(t=>Math.min(...z.H.joints.filter(i=>i.torque?.[z.pose]).map(i=>dg(i,{pose:z.pose,kase:t,room:z.H.room})))))}function fw(n){let e=z.H.joints.filter(t=>t.torque?.[z.pose]&&t.rated).map(t=>({j:t,q:Gd(t,z.pose,n)})).sort((t,i)=>i.q/i.j.rated-t.q/t.j.rated)[0];return e?` That is ${yg(e.q)} N\xB7m at the ${e.j.n.toLowerCase()}; the maker rates it for ${e.j.rated} N\xB7m.`:""}var ta=(n,e)=>n===null&&e===null?"":n!==null&&e!==null?ki(n)===ki(e)?"":`${ki(n)} to ${ki(e)}`:`at least ${ki(n??e)}`;function Xd(){let n=Xu(z.H,z.pose,z.load,600),e=n.lead?.likely.min??null;z.end=Zd(e===null?60:Math.ceil(e*1.6/10)*10,20,240)*60,z.r=Xu(z.H,z.pose,z.load,z.end),z.stop=z.r.lead?.likely.min===null||!z.r.lead?1/0:z.r.lead.likely.min*60,(z.t===null||z.follow!==!1)&&(z.t=Math.min(z.stop,z.end))}var gl=(n,e="likely")=>{let t=n[e],i=t.min===null?1/0:t.min*60,s=Math.min(z.t,z.stop,i),r=hg(t,s);return i<=Math.min(z.t,z.stop)+1?{...r,winding:t.end.winding,housing:t.end.housing}:r},ef=()=>z.dark()?"#4a96f0":"#2a78d6",pw=()=>{for(let n of z.layer.splice(0))n()};function vl(n=!1){let{ctx:e,H:t}=z,{v:i}=e;for(let s of z.nav?.children||[])s.setAttribute("aria-pressed",String(s.dataset.k===z.page));pw(),z.joint=null,z.playing=!1,z.box.textContent="",z.page!=="limit"&&(z.pose=(t.poses.find(s=>s.id===(t.air?.pose||t.poses[0].id))||t.poses[0]).id,Xd()),bg(),{limit:vw,air:Sw,cool:Ew}[z.page](),tf(),(n!==!0||z.cutOn!==(z.page==="air"&&z.cut))&&mw(n),e.changed()}function bg(){let{v:n}=z.ctx,e=Object.fromEntries(n.joints.map(t=>[t.body,t.home]));Object.assign(e,no().pose),z.ctx.quietly(()=>n.setPose(e))}function mw(n){let{v:e}=z.ctx,t=z.page==="air"&&z.cut,i=z.cutOn;z.cutOn=t,z.ctx.quietly(()=>{t?e.section({normal:[0,0,1],at:z.H.cut.z}):i&&e.section(null)}),!t&&(z.off?.(),n==="open"?e.fit():n||(z.off=$d(e,()=>e.fit(),z.still)))}function _g(n){let{v:e}=z.ctx,t=z.joint===n.id;z.joint=t?null:n.id;let i=e.match(n.parts||[]);z.off?.();let s=t?null:e.items.filter(r=>i.some(o=>e.items[o].p.g.split("/").pop()===r.p.g.split("/").pop())).map(r=>r.k).filter(r=>i.includes(r));z.off=$d(e,()=>{e.fit(s),s&&(e.cam.dist*=2.1,e.place())},z.still),tf()}function gw(){let{H:n}=z,{el:e}=z.ctx,t=z.page==="limit"?`from cold, ${no().cap||no().say||no().n.toLowerCase()}, ${z.load?`${Vn(z.load,1)} ${n.load.unit}${n.load.with?` ${n.load.with}`:""}`:"no load"}, room ${n.room} \xB0C${no().solved===!1?"; cooling solved straight out only":""}`:z.page==="air"?n.air.about:n.skin?.about;z.cap.textContent="",z.cap.append(e("b",{text:n.known==="measured"?"Measured":"Calculated, not measured"}),t?` \xB7 ${t}`:"")}function tf(){let{ctx:n,H:e,r:t}=z,{v:i}=n,s={},r=[];for(let a of t.rows)for(let l of a.j.parts||[]){let u=a.likely?eo(a.j,gl(a),e.room):null;s[l]=u===null||z.page==="air"?z.dark()?"#59625f":"#b9c0be":ea(u),r.push(l)}let o=z.page==="cool"&&e.skin;n.quietly(()=>{i.setPartColor(o?null:s),i.ghost(["*"],z.page==="air"?.05:.07,o?[]:r)}),z.page==="limit"&&_w(),gw()}function vw(){let{el:n,btn:e}=z.ctx,{H:t}=z,i=t.load;z.rows=new Map;let s=n("input",{type:"range",min:0,max:i.max,step:i.step||.1,value:z.load,"aria-label":"Load held",oninput:o=>{z.load=+o.target.value,z.follow=!0,z.playing=!1,Xd(),Zu()}});z.box.append(z.say=n("p",{class:"cvm-say","aria-live":"polite"}),n("div",{class:"cvt-set"},n("span",{text:"Load","data-tip":i.with?`${i.with[0].toUpperCase()}${i.with.slice(1)}`:null}),s,z.loadOut=n("output")),z.goodOut=n("small",{style:"margin-top:-6px"}),t.poses.length>1?z.poses=n("div",{class:"cvt-seg",role:"group","aria-label":"Pose"},...t.poses.map(o=>e(o.n,o.solved?"The airflow was solved in this pose":"Same cooling assumed; only the load on the joints changes",{"data-k":o.id,onclick:()=>{z.pose=o.id,z.follow=!0,z.playing=!1,Xd(),bg(),Zu(),z.off?.(),z.off=$d(z.ctx.v,()=>z.ctx.v.fit(),z.still)}}))):"",n("div",{class:"cvt-head"},n("span",{text:"How much of its limit is used"}),n("span",{class:"cvt-key",style:"gap:9px"},n("span",{},n("i",{style:`background:${ef()}`}),"heat to the air"),n("span",{},n("i",{style:`background:${ea(.62)}`}),"stays in"))),n("div",{class:"cvt-rows"},...t.joints.map(o=>{let a=n("button",{type:"button",class:"cvt-row","data-tip":o.note||"Click to look closer; again to go back",onclick:()=>_g(o)});return z.rows.set(o.id,a),a})),z.chart=Kt("svg",{class:"cvt-chart",viewBox:"0 0 352 128",role:"img"}),n("div",{class:"cvt-set"},z.play=e("","Watch it warm up from cold",{label:"Play from cold",onclick:()=>{z.playing?z.playing=!1:(z.playing=!0,z.t>=Math.min(z.stop,z.end)-1&&(z.t=0)),jd()}}),z.scrub=n("input",{type:"range",min:0,max:1e3,"aria-label":"Time since cold",oninput:o=>vg(o.target.value/1e3*z.end)}),z.clock=n("output")),...[t.after,t.model].filter(Boolean).map(o=>n("small",{text:o})),sf());let r=o=>{let a=z.chart.getBoundingClientRect(),l=(o.clientX-a.left)/a.width*352;vg((l-30)/314*z.end)};z.chart.onpointerdown=o=>{z.chart.setPointerCapture(o.pointerId),r(o)},z.chart.onpointermove=o=>{o.buttons&&r(o)},Zu()}function vg(n){z.t=Zd(n,0,Math.min(z.stop,z.end)),z.follow=z.t>=Math.min(z.stop,z.end),z.playing=!1,jd()}function xw(){let{H:n,r:e}=z,t=e.lead,i=z.load?`${Vn(z.load,1)} ${n.load.unit}`:"its own weight",s=no().say||no().n.toLowerCase();if(!t)return n.say;let[r,o]=[t.worst.min,t.best.min],a=t.j.n.toLowerCase(),l=ta(r,o);return t.likely.min===null?`It holds ${i} ${s} for good on heat alone${r!==null?`, though in the worst case only ${ki(r)} minutes`:""}. The ${a} motor comes nearest its limit.`:`The ${a} motor sets the limit: ${i} ${s} for ${t.likely.min>=50?`about an hour or more${r!==null&&r<50?`, or ${ki(r)} minutes at worst`:""}`:`about ${ki(t.likely.min)} minutes${l?` (${l})`:""}`}.`}function Zu(){let{H:n}=z;z.say.textContent=xw(),z.loadOut.textContent=`${Vn(z.load,1)} ${n.load.unit}`;let e=uw();z.goodOut.textContent=Number.isFinite(e[1])?`For good, on heat alone: about ${Vn(e[1],1)} ${n.load.unit} (${Vn(e[0],1)} to ${Vn(e[2],1)}).${fw(e[1])}`:"";for(let t of z.poses?.children||[])t.setAttribute("aria-pressed",String(t.dataset.k===z.pose));bw(),jd(),z.ctx.changed()}function yw(n){let e=n.likely;return e?e.torque===null?["load not worked out",1]:e.min===null?[n.worst.min===null?"for good (heat)":`${ki(n.worst.min)} min or more`,0]:[e.min>=50?"an hour or more":`${ki(e.min)} min (${ta(n.worst.min,n.best.min)||ki(e.min)})`,0]:["not simulated",1]}function jd(){let{H:n,r:e}=z,{el:t}=z.ctx,i=Math.max(60,...e.rows.filter(a=>a.likely).map(a=>a.likely.end.made+5)),s=z.dark();for(let a of e.rows){let l=a.j,u=z.rows.get(l.id),[h,d]=yw(a),p=a===e.lead;if(u.classList.toggle("lead",p),u.style.setProperty("--hot",ea(1)),u.textContent="",u.append(t("div",{class:"top"},t("b",{text:l.n}),t("small",{text:a.likely&&a.likely.torque!==null?`${yg(a.likely.torque)} N\xB7m, ${mi(a.likely.torque/l.rated*100)} % of rated`:""}),t("span",{class:d?"dim":"",text:h}))),!a.likely){u.append(t("div",{class:"cvt-bars"},t("div",{class:"cvt-bar none"}),t("div",{class:"cvt-bar none"})));continue}let m=gl(a),c=eo(l,m,n.room),b=eo(l,gl(a,"best"),n.room),g=eo(l,gl(a,"worst"),n.room),f=qd(l,m),v=Math.min(m.out,m.made),M=_=>Zd(_*100,0,100).toFixed(1)+"%";u.append(t("div",{class:"cvt-bars"},t("div",{},t("div",{class:"cvt-bar"},t("i",{style:`width:${M(c)};background:${ea(c)}`}),t("u",{style:`left:${M(Math.min(b,g))};width:${M(Math.abs(g-b))}`})),t("small",{text:`${mi(c*100)} %: ${f.name} ${mi(f.c)} of ${f.lim} \xB0C`})),t("div",{},t("div",{class:"cvt-bar"},t("i",{style:`width:${M(v/i)};background:${ef()}`}),t("i",{style:`left:calc(${M(v/i)} + 1.5px);width:${M(Math.max(0,m.made-v)/i)};background:${ea(.62)}`})),t("small",{text:`makes ${mi(m.made)} W, air takes ${mi(v)}`}))))}let r=Math.min(z.t,z.stop),o=30+r/z.end*314;z.cursor?.setAttribute("transform",`translate(${o.toFixed(1)} 0)`),z.scrub.value=r/z.end*1e3,z.clock.textContent=r>=z.stop-1?`${ki(z.stop/60)} min${ta(e.lead.worst.min,e.lead.best.min)?` (${ta(e.lead.worst.min,e.lead.best.min)})`:""}`:`${mi(r/60)} min`,z.play.innerHTML=z.playing?Ju:ju,z.play.setAttribute("aria-label",z.playing?"Pause":"Play from cold"),tf()}function bw(){let{H:n,r:e}=z,t=e.lead,i=352,s=f=>30+f/z.end*314,r=z.chart,o=ea(.85);if(r.textContent="",z.cursor=null,!t)return;let a=t.likely.by?t.likely.by!=="housing":qd(t.j,t.likely.end).wind,l=t.j.limits[a?0:1],u=l*1.12,h=f=>108-(f-n.room)/(u-n.room)*98,d=a?"w":"h",p=(f,v)=>{let M=[];return f.curve[v].forEach((_,L)=>{let k=L*f.every;(f.min===null||k<=f.min*60)&&M.push([s(k),h(_)])}),f.min!==null&&M.push([s(f.min*60),h(l)]),M.filter(_=>_[0]<=s(z.end)+.1)},m=f=>"M"+f.map(v=>v.map(M=>M.toFixed(1)).join()).join("L");r.setAttribute("aria-label",`${t.j.n} ${a?"copper":"housing"} temperature from cold`);for(let f of[n.room,Math.round((n.room+l)/2/10)*10])r.append(Kt("line",{x1:30,x2:344,y1:h(f),y2:h(f),stroke:"var(--cv-line)"}),Kt("text",{x:25,y:h(f)+4,"text-anchor":"end"},`${f}\xB0`));let c=[5,10,15,30,60].find(f=>z.end/60/f<=6.5)||60;for(let f=0;f<=z.end/60;f+=c)r.append(Kt("text",{x:s(f*60),y:123,"text-anchor":f?s(f*60)>325?"end":"middle":"start"},f?f+c>z.end/60?`${f} min`:`${f}`:"cold"));let b=p(t.worst,d),g=p(t.best,d);r.append(Kt("path",{d:m([...b,...t.worst.min!==null&&t.best.min===null?[[s(z.end),h(l)]]:[],...g.slice().reverse()])+"Z",fill:o,opacity:.16}));for(let f of e.rows)f!==t&&f.likely&&r.append(Kt("path",{d:m(p({...f.likely,min:z.stop<1/0?z.stop/60:null,curve:f.likely.curve},"w").slice(0,z.stop<1/0?-1:void 0)),fill:"none",stroke:"var(--cv-muted)","stroke-width":1,opacity:.5}));r.append(Kt("line",{x1:30,x2:344,y1:h(l),y2:h(l),stroke:"var(--cv-ink)","stroke-width":1.2,"stroke-dasharray":"4 3"}),Kt("text",{x:344,y:h(l)-4,"text-anchor":"end",class:"strong"},`${a?"copper":"housing"} limit ${l} \xB0C`),Kt("path",{d:m(p(t.likely,d)),fill:"none",stroke:o,"stroke-width":2.4,"stroke-linejoin":"round"})),r.append(z.cursor=Kt("g",{},Kt("line",{y1:h(u),y2:108,stroke:"var(--cv-ink)","stroke-width":1.2}),Kt("circle",{cy:108,r:4.5,fill:"var(--cv-ink)"})))}var nf=()=>z.ctx.v.host.clientWidth>=700,wg=n=>{let e=z.ctx.v.match(n.parts||[])[0];return e===void 0?{at:n.at,on:n.on}:{k:e}};function _w(){let{r:n,ctx:e}=z,t=z.t>=z.stop-1;e.pins(n.rows.filter(i=>i.likely&&(nf()||i===n.lead)).map(i=>{let s=gl(i),r=i===n.lead;return{...wg(i.j),t:Qu(`${r?i.j.n+": ":""}${qd(i.j,s).name} ${mi(qd(i.j,s).c)} \xB0C${r&&t?", has to stop":""}`)}}))}function ww(n){if(!z)return!1;let e=!1;return z.playing&&z.page==="limit"&&(z.t=Math.min(z.t+n*z.end/9,z.stop,z.end),z.t>=Math.min(z.stop,z.end)&&(z.playing=!1),jd(),e=!0),z.air&&z.run&&z.page==="air"&&!z.cut&&(z.air.tick(n),e=!0),e}var Mw=n=>`${+n.slice(8,10)}\xA0${"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[n.slice(5,7)-1]}\xA0${n.slice(0,4)}`;function sf(){let{H:n}=z,{el:e}=z.ctx,t=n.numbers,i=[];return t&&i.push(`Joint numbers: ${t.shape}, updated ${Mw(t.updated)}, ${t.updated.slice(11,16)}.`),e("small",{text:i.join(" ")})}var Yd=(n,[e,t],i,s)=>{let{el:r}=z.ctx;return r("div",{class:"cvt-scale","data-tip":s},r("i",{style:`background:${fg(n,z.dark())}`}),r("div",{},r("span",{text:`${e} ${i}`}),r("span",{text:`${t} ${i} and more`})))},Ku=(n,e,t,i)=>{let{el:s,btn:r}=z.ctx;return s("div",{class:"cvt-seg",role:"group","aria-label":n},...e.map(([a,l,u])=>r(l,u,{"aria-pressed":String(t()===a),onclick:()=>{i(a),vl(!0)}})))};function Sw(){let{el:n,btn:e,v:t,addLayer:i}=z.ctx,{H:s,study:r}=z,o=s.air,a=z.dark(),l=h=>6+(h-s.room)/27*176;z.air=null,z.cut&&s.cut?z.layer.push(i(mg(t,r,{colour:z.colour,dark:a}))):(z.air=pg(t,r,{colour:z.colour,fan:z.fan,back:z.back,dark:a}),z.air&&(z.layer.push(i(z.air.object)),z.run||(z.air.clock=.37)));let u=z.back?"intake":z.cut?"cut":"fans";z.box.append(n("p",{class:"cvm-say",text:o.say}),Ku("Show",[["fans","From the fans"],...r.array(o.back).some(h=>h)?[["intake","What it breathes","Traced back from the warmest fan's intake"]]:[],...s.cut?[["cut","Level cut","A flat slice through the middle, seen from above"]]:[]],()=>u,h=>{z.back=h==="intake",z.cut=h==="cut",z.fan=null}),Ku("Colour",[["temp","Temperature"],["speed","Speed"]],()=>z.colour,h=>{z.colour=h}),z.colour==="temp"?Yd("temp",o.scale,"\xB0C"):Yd("speed",o.speeds,"m/s"),n("h4",{text:"Air into each fan, and out again"}),n("div",{},...o.fans.map((h,d)=>{let p=l(h.c),m=l(h.out);return e("","Show only this fan's air",{class:"cvt-line",label:h.n,"aria-pressed":String(z.fan===d),onclick:()=>{z.fan=z.fan===d?null:d,z.cut=z.back=!1,vl(!0)}})})),...(o.notes||[]).map(h=>n("small",{text:h})),n("small",{text:`Room ${s.room} \xB0C. In: simulated, averaged. Out: by hand, from the heat it picks up.`})),z.box.querySelectorAll(".cvt-line").forEach((h,d)=>{let p=o.fans[d],m=l(p.c),c=l(p.out),b=g=>hw((g-o.scale[0])/(o.scale[1]-o.scale[0]));h.append(n("span",{},n("b",{text:p.n}),n("br"),n("small",{text:`${Vn(p.m3h,1)} m\xB3/h, ${Vn(p.speed,1)} m/s`,"data-tip":p.note})),Kt("svg",{viewBox:"0 0 206 34"},Kt("line",{x1:l(s.room),x2:l(s.room),y1:12,y2:32,stroke:"var(--cv-muted)","stroke-dasharray":"2 2"}),Kt("line",{x1:m,x2:c,y1:24,y2:24,stroke:b((p.c+p.out)/2),"stroke-width":3,opacity:.55}),Kt("circle",{cx:m,cy:24,r:5,fill:b(p.c)}),Kt("circle",{cx:c,cy:24,r:5,fill:b(p.out)}),Kt("text",{x:m,y:13,"text-anchor":"middle"},`${Vn(p.c)}\xB0`),Kt("text",{x:c,y:13,"text-anchor":"middle"},`${p.out}\xB0`)))}),z.cut||(z.box.append(n("div",{class:"cvt-set"},e("","Stop or start the air",{label:z.run?"Pause the air":"Move the air",onclick:h=>{z.run=!z.run,h.currentTarget.innerHTML=z.run?Ju:ju}}),n("small",{text:`The dashes move with the solved air, slowed ${o.slow} times.`}))),z.box.lastChild.firstChild.innerHTML=z.run?Ju:ju),z.box.append(...[s.shape_note].filter(Boolean).map(h=>n("small",{text:h})),sf()),z.ctx.pins([...z.cut?s.cut.labels||[]:[],...o.fans.filter((h,d)=>z.back?h.id===o.warmest:z.fan===null||z.fan===d).map(h=>({at:h.at,on:h.on,down:h.down,t:Qu(nf()?`${h.n}: ${Vn(h.m3h)} m\xB3/h, ${Vn(h.c)} \xB0C in`:`${Vn(h.m3h)} m\xB3/h`)}))])}function Ew(){let{el:n,v:e,addLayer:t}=z.ctx,{H:i,study:s}=z,r=i.skin,o=i.joints.filter(d=>d.heat&&d.cases),a=z.dark();r&&(z.layer.push(t(gg(e,s,{by:z.by,dark:a}))),z.box.append(n("p",{class:"cvm-say",text:r.say}),Ku("Colour",[["flux","Heat into the air"],["temp","Surface temperature"]],()=>z.by,d=>{z.by=d}),z.by==="flux"?Yd("heat",r.fluxes,"W/m\xB2",r.tip):Yd("heat",r.temps,"\xB0C")),r.note&&z.box.append(n("small",{text:r.note})));let l=o.filter(d=>d.run_w&&d.compare!==!1&&!("fixed"in d.heat)),u=o.filter(d=>!l.includes(d)),h=Math.max(...l.map(d=>d.cases.best[0]));if(l.length&&z.box.append(n("h4",{text:"Watts the air takes per degree above the room"}),n("div",{},...l.map(d=>{let[p,m,c]=["worst","likely","best"].map(g=>d.cases[g][0]),b=84/h;return n("div",{class:"cvt-line"},n("span",{},n("b",{text:d.n}),n("br"),n("small",{text:`${mi(d.run_w)} W warms it ${mi(d.run_w/m)} \xB0C`})),Kt("svg",{viewBox:"0 0 206 20"},Kt("rect",{x:0,y:5,width:m*b,height:10,rx:2,fill:ef()}),Kt("line",{x1:p*b,x2:c*b,y1:10,y2:10,stroke:"var(--cv-ink)","stroke-width":1.5}),Kt("text",{x:c*b+7,y:14},`${Vn(m,1)} W/\xB0C`,Kt("tspan",{class:"dim"},Vn(p,1)===Vn(c,1)?"":` ${Vn(p,1)} to ${Vn(c,1)}`))))})),u.length?n("small",{text:`Not compared: ${u.map(d=>d.n.toLowerCase()).join("; ")}. Their heat in the run was assumed.`}):""),i.help){let d=i.help,p=i.joints.find(g=>g.id===d.joint),m=Math.max(...d.rows.flatMap(g=>[g.min,g.hi||0]).flat()),c=g=>2+g/m*92,b=g=>d.rows.filter(f=>f.kind===g).map(f=>{let v=Array.isArray(f.min),M=v?f.min[0]:Math.min(d.base,f.min),_=v?f.min[1]:Math.max(d.base,f.min);return n("div",{class:"cvt-line","data-tip":f.how},n("span",{text:f.n}),Kt("svg",{viewBox:"0 0 206 22"},Kt("line",{x1:c(d.base),x2:c(d.base),y1:0,y2:22,stroke:"var(--cv-muted)","stroke-dasharray":"2 2"}),Kt("rect",{x:c(M),y:6,width:Math.max(3,c(_)-c(M)),height:10,rx:2,fill:g!=="unknown"?"var(--cv-accent)":"var(--cv-muted)"}),f.lo?Kt("line",{x1:c(f.lo),x2:c(f.hi||m),y1:11,y2:11,stroke:"var(--cv-ink)","stroke-width":1.5,opacity:.7}):null,Kt("text",{x:Math.max(c(_),f.lo?c(f.hi||m):0)+6,y:15},v?`${mi(M)} to ${mi(_)} min`:`${f.t||mi(f.min)} min`,v?null:Kt("tspan",{class:"dim"},` (${ta(f.lo,f.hi??null)})`))))});z.box.append(n("h4",{text:`What would help the ${p.n.toLowerCase()} hold ${d.load} ${i.load.unit} longer than ${mi(d.base)} minutes (${ta(d.lo,d.hi)})`}),n("div",{},...b("change")),...d.rows.some(g=>g.kind==="ask")?[n("h4",{text:"Or ask less of it"}),n("div",{},...b("ask"))]:[],n("h4",{text:"What we don't know yet"}),n("div",{},...b("unknown")),n("small",{text:"Estimated by hand, one change at a time. Hover a line for how."}))}i.shape_note&&z.box.append(n("small",{text:i.shape_note})),z.box.append(sf()),z.ctx.pins(r?o.map(d=>{let p=r.pieces.filter(b=>b.joint===d.id),m=p.find(b=>b.kind==="clamp"),c=p.reduce((b,g)=>b+g.w,0);return m&&c>=10&&(nf()||d.id===i.help?.joint)?{...wg(d),t:Qu(`${d.n}: about ${mi(m.w/c*10)*10} % through the clamp`)}:null}).filter(Boolean):[])}var Jd=[Wm,ig,xg];var Mg={f4:Float32Array,f8:Float64Array,i1:Int8Array,u1:Uint8Array,i2:Int16Array,u2:Uint16Array,i4:Int32Array,u4:Uint32Array};function Tw(n,e="study"){let t=new Uint8Array(n),i=new TextDecoder;if(i.decode(t.subarray(0,4))!=="CVS1")throw new Error(`${e}: not a study file (.cvs)`);let s=new DataView(n).getUint32(4,!0),r=JSON.parse(i.decode(t.subarray(8,8+s))),o=8+s+(4-s%4)%4,a=new Map;return{header:r,array(l){if(!Array.isArray(l)||!Mg[l[2]])throw new Error(`${e}: ${JSON.stringify(l)} is not a reference to an array`);let u=l.slice(0,3).join();if(a.has(u))return a.get(u);let[h,d,p,m,c]=l,b=Mg[p],g=new b(n.slice(o+h,o+h+d));if(c){let f={u1:255,u2:65535}[p],v=(c[1]-c[0])/f;g=Float32Array.from(g,M=>c[0]+M*v)}return g.shape=m||[g.length],a.set(u,g),g}}}async function Sg(n,e){let t=await jo(n,e),i=new Uint8Array(t,0,Math.min(2,t.byteLength));return i[0]===31&&i[1]===139&&(t=await Du(t)),Tw(t,typeof n=="string"?n.split("/").pop():"study")}function na(n,e,t){let i=t("div",{class:"cv-pins",hidden:!0}),s=[],r=0,o=h=>{let d=n.items[h.k],p=new n.THREE.Vector3;if(h.at)p.fromArray(h.at);else if(d)p.copy(d.center);else return null;let m=h.on&&n.bodies.find(c=>c.n===h.on);return d?p.applyMatrix4(d.holder.matrix):m&&p.applyMatrix4(m.M),p};function a(){if(i.hidden)return;let{l:h,r:d,t:p,b:m}=n.inset,c=e.clientWidth-d,b=e.clientHeight-m,g=[];s.forEach((f,v)=>{let M=i.children[v],_=o(f);if(!M)return;if(!_){M.hidden=!0;return}let[L,k]=n.toScreen(_),A=L<h||k<p||L>c||k>b;if(M.hidden=A,A)return;let C=M.lastChild,E=C.offsetWidth,w=C.offsetHeight,F=L>(c+h)/2?L+46+E<c-8:L-46-E<h+8,G=f.down?-1:1,H=Math.max(p+8,Math.min(b-w-8,k-G*46-w/2));for(;g.some(ce=>ce.right===F&&Math.abs(ce.y-H)<w+6);)H+=w+6;g.push({right:F,y:H});let W=Math.max(h+6,Math.min(F?L+46:L-46-E,c-E-6)),Q=F?W:W+E,q=H+w/2;M.firstChild.style.cssText=`left:${L}px;top:${k}px;width:${Math.hypot(Q-L,q-k)}px;transform:rotate(${Math.atan2(q-k,Q-L)}rad)`,C.style.cssText=`left:${W}px;top:${H}px`})}function l(){clearTimeout(r),r=setTimeout(()=>{if(i.hidden)return;let h=n.canvas.getBoundingClientRect();s.forEach((d,p)=>{let m=o(d);if(!m)return;let c=n.toScreen(m),b=n.hitAt(c[0]+h.left,c[1]+h.top),g=n.camera.position;i.children[p]?.classList.toggle("back",!!b&&b.it.k!==d.k&&b.h.point.distanceTo(g)<m.distanceTo(g)-.03*n.cam.R)})},180)}let u=n.on("change",()=>{a(),l()});return{set(h){s=h||[],i.textContent="";for(let d of s)i.append(t("div",{class:"cv-pin"+(d.c?" "+d.c:"")},t("i"),t("span",{text:d.t})));i.hidden=!s.length,s.length?e.append(i):i.remove(),a(),l()},get list(){return s},place:a,box:i,remove(){u(),clearTimeout(r),i.remove()}}}var Aw={measured:"Measured",simulated:"Simulated, not tested",estimated:"Estimated",guess:"A guess"};function Eg({v:n,view:e,host:t,el:i,btn:s,source:r,sync:o,quietly:a,say:l,stopMotion:u,views:h,pad:d,leave:p,makeRoom:m,onChange:c}){let b=i("b"),g=i("div",{class:"cvm-body"}),f=i("div",{class:"cvm-foot"}),v=s("","Fold the panel away; the view stays",{class:"cv-x cvm-fold",label:"Fold the panel","aria-expanded":"true",onclick:()=>M(!_.classList.contains("cvm-folded"))}),M=xe=>{_.classList.toggle("cvm-folded",xe),v.setAttribute("aria-expanded",String(!xe)),H()},_=i("aside",{class:"cvm-panel",hidden:!0,"aria-label":"Module"},i("div",{class:"cvm-head"},b,v,s("\u2715","Close: everything back as it was before",{label:"Close the module",class:"cv-x","data-key":"Esc",onclick:()=>p()})),g,f);e.append(_);let L=new Map,k=na(n,e,i),A={},C=null,E=null,w=0,F=new Set,G="";function H(){let xe=!_.hidden,de=e.clientWidth<700;t.classList.toggle("cv-hasmod",xe),t.classList.toggle("cv-modsheet",xe&&de);let _e=xe&&!de?_.offsetWidth+10:0,ye=xe&&de?_.offsetHeight+8:0;t.style.setProperty("--cv-modw",_e+"px"),t.style.setProperty("--cv-modh",ye+"px"),d({r:_e,mod:ye})}let W=new ResizeObserver(()=>{H()});W.observe(e),W.observe(_);function Q(){let xe=n.cam,de=[xe.target.clone(),xe.dist];n.fit(),de[1]<.6*xe.dist&&(xe.target.copy(de[0]),xe.dist=de[1],n.place())}let q=xe=>{let de=A[xe]||r().files[xe];if(!de)return Promise.reject(new Error("this model has no study for it"));if(!L.has(de)){let _e=Sg(de);_e.catch(()=>L.delete(de)),L.set(de,_e)}return L.get(de)};function ce(){let xe=r();return xe.doc?Jd.filter(de=>de.needsStudy===!1?!de.available||de.available({v:n,config:xe.config[de.id]}):xe.files[de.id]):[]}let te=()=>getComputedStyle(t).colorScheme==="dark";function we(xe){let de=_e=>{let ye=()=>{F.delete(ye),_e()};return F.add(ye),ye};return{v:n,el:i,btn:s,panel:g,config:r().config[xe.id]||null,study:q,quietly:a,say:l,sync:o,theme:()=>te()?"dark":"light",onTheme:_e=>de(n.on("theme",_e)),on:(_e,ye)=>de(n.on(_e,ye)),addLayer:(_e,ye)=>de(n.addLayer(_e,ye)),onFrame:_e=>de(n.onFrame(_e)),pins:_e=>k.set(_e),changedParts:_e=>Se(_e.header),changed:()=>c()}}function Se(xe){let de=xe?.solved?.parts;if(!de)return null;let _e=new Map(n.items.map(ye=>[Zo(ye).replace(/^\//,""),ye.p.h]));return[..._e.values()].some(Boolean)?Object.keys(de).filter(ye=>_e.get(ye)!==de[ye]):null}function Oe(xe){if(f.textContent="",!xe)return;let de=xe.solved||{},_e=Se(xe),ye=_e?.length,ot=O=>O.split("/").pop(),$=ye?`Solved on an earlier shape: ${ye===1?`${ot(_e[0])} has`:`${ye} of its ${Object.keys(de.parts).length} parts have`} changed since.`:"";$&&f.append(i("p",{class:"cvm-warn",text:$}));let We=[Aw[xe.known]||xe.known,de.date].filter(Boolean).join(" \xB7 "),Ve=[de.shape&&`Shape: ${de.shape}`,de.run&&`Run: ${de.run}`,ye>1&&`Changed: ${_e.slice(0,6).map(ot).join(", ")}${ye>6?", \u2026":""}`,_e===null&&"Whether its parts have changed since is not known: the study does not say which they were",...xe.caveats||[]].filter(Boolean);f.append(Ve.length?i("details",{},i("summary",{text:We||"About these numbers"}),i("ul",{},...Ve.map(O=>i("li",{text:O})))):i("small",{text:We}))}async function $e(xe,de=null,_e=!1){rt=null,m(xe);let ye=Jd.find(We=>We.id===xe),ot=++w;if(!ye)return l(`This viewer has no module \u201C${xe}\u201D`),!1;if(!ce().includes(ye))return l(`This model has no ${ye.name.toLowerCase()} study`),!1;let $=E||h.now();if(C&&he(!0),u(),n.under&&n.setUnder(!1),n.state.result>=0&&a(()=>n.setResult(-1)),n.clearSelection(),C=ye,E=$,G="",b.textContent=ye.name,g.textContent="",f.textContent="",_.hidden=!1,M(!1),_.dataset.id=ye.id,_.setAttribute("aria-label",ye.name),ye.css&&!document.getElementById("cvm-"+ye.id)){let We=document.createElement("style");We.id="cvm-"+ye.id,We.textContent=ye.css,document.head.append(We)}H(),_e||Q(),c();try{let We=null;if(ye.needsStudy!==!1){if(g.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})),We=await q(ye.id),ot!==w)return!1;g.textContent=""}if(Oe(We?.header),await ye.open(we(ye),We,de||{}),ot!==w)return!1}catch(We){if(ot!==w)return!1;console.error(We),G=We.message,g.textContent="",g.append(i("p",{class:"cvm-warn",text:`${ye.name} could not be opened: ${We.message}`}))}return a(o),c(),!G}let rt=null;function ne(){C&&(rt={id:C.id,name:C.name,st:Pe()},w++,he(!0,!1),g.textContent="",g.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})))}function he(xe,de=!0){let _e=C;if(_e){C=null;try{_e.close?.()}catch(ye){console.error(ye)}for(let ye of[...F])try{ye()}catch(ot){console.error(ot)}if(n.clearModuleLook(),n.unghost(),k.set([]),xe&&E){let ye=n.getState();a(()=>h.put(de?E:{...E,q:ye.q,t:ye.t,d:ye.d,o:ye.o})),o()}}}function ue(xe=!0){w++,rt=null,C&&(he(xe),E=null,_.hidden=!0,H(),c())}function fe(){if(!rt)return;let xe=rt;if(rt=null,ce().some(de=>de.id===xe.id))return $e(xe.id,xe.st,!0);l(`${xe.name}: this version has no study for it`),E&&a(()=>h.put(E)),E=null,_.hidden=!0,o(),H(),c()}let Pe=()=>{try{return C?.state?.()||{}}catch{return{}}};return{available:ce,open:$e,close:ue,setSource(xe){A=xe},hold:ne,resume:fe,fold:M,panel:_,get current(){return C?.id||null},get module(){return C},get failed(){return G},state:Pe,get before(){return E},set before(xe){E=xe},all:Jd}}function Tg({v:n,view:e,host:t,el:i,btn:s,ibtn:r,modules:o,motion:a,views:l,quietly:u,sync:h,say:d,pad:p,onChange:m}){let c=[],b=null,g=null,f=null,v=na(n,e,i),M=i("small"),_=i("b"),L=i("span",{class:"cv-capsay"}),k=i("small",{class:"cv-capskip",hidden:!0}),A=r("left","The one before",{label:"Previous view",onclick:()=>ce(-1)}),C=r("right","The next one",{label:"Next view",onclick:()=>ce(1)}),E=i("div",{class:"cv-cap",role:"group","aria-label":"Preset view",hidden:!0},A,i("div",{class:"cv-captext","aria-live":"polite"},i("p",{},_,M),L,k),C,s("\u2715","Close: back to how it was",{label:"Close the preset view",class:"cv-x","data-key":"Esc",onclick:()=>we()}));e.append(E),new ResizeObserver(()=>{t.style.setProperty("--cv-caph",E.hidden?"0px":E.offsetHeight+8+"px"),b&&te()}).observe(E);function F(ne){let he=[],ue=Ve=>(ne[Ve]||[]).filter(O=>{let K=n.match(O.replace(/^!/,"")).length;return K||he.push(`${Ve}: \u201C${O}\u201D`),K}),fe=new Set(ne.only?n.match(ue("only")):n.items.map(Ve=>Ve.k)),Pe=new Set(ne.ghost?n.match(ue("ghost")):[]),xe=new Set(ne.hide?n.match(ue("hide")):[]);if(ne.only)for(let Ve of fe)Pe.delete(Ve);let de=n.items.filter(Ve=>xe.has(Ve.k)||(ne.only?!fe.has(Ve.k)&&!Pe.has(Ve.k):Ve.p.o===0&&!Pe.has(Ve.k))).map(Ve=>Ve.k),_e=new Set(de),ye=Object.fromEntries(n.joints.map(Ve=>[Ve.body,Ve.home]));for(let[Ve,O]of Object.entries(ne.pose||{})){let K=n.joints.find(Le=>Le.body===Ve||Le.n===Ve);K?ye[K.body]=Math.max(K.lo,Math.min(K.hi,O)):he.push(`pose: \u201C${Ve}\u201D`)}let ot=[...Pe].filter(Ve=>!_e.has(Ve)),$=ne.section,We=$&&Math.hypot(...$.normal);return{warn:he,state:{hide:de,see:[],gh:ot.length?[[ne.ghostTo??.08,ot]]:[],x:ne.explode||0,o:ne.ortho?1:0,ph:0,r:n.model.results?.length?ne.result??-1:void 0,pose:ye,s:$?{n:$.normal.map(Ve=>Ve/We),at:$.at||0,f:$.flip?1:0,p:-1}:null}}}function G(ne){let{warn:he,state:ue}=F(ne),fe=ne.cam||{};n.setState(ue),(ne.color||!ne.module)&&n.setPartColor(ne.color||null);for(let Pe of Object.keys(ne.color||{}))n.match(Pe).length||he.push(`color: \u201C${Pe}\u201D`);if(n.lookFrom(fe.from||[1,-1,1],fe.up),fe.at)n.frameAt(fe.at,fe.span||2*n.cam.R);else{let Pe=(fe.fit||[]).filter(xe=>{let de=n.match(xe).length;return de||he.push(`cam.fit: \u201C${xe}\u201D`),de});n.fit(Pe.length?Pe:null),fe.zoom&&(n.cam.dist/=fe.zoom),fe.shift&&n.pan(-fe.shift[0]*n.freeSize()[0],fe.shift[1]*n.freeSize()[1])}return n.place(),he}let H=[];function W(ne){for(let ue of H.splice(0))ue();let he=n.THREE;for(let ue of ne||[]){let fe=ue.path.map($=>new he.Vector3(...$)),Pe=ue.r||.006*n.cam.R,xe=new he.CatmullRomCurve3(fe,!1,"centripetal"),de=fe[fe.length-1],_e=de.clone().sub(xe.getPointAt(.97)).normalize(),ye=n.standard({color:ue.c||"#1f6fd6",roughness:.7,metalness:0}),ot=new he.Mesh(new he.ConeGeometry(2.6*Pe,6.5*Pe,20),ye);ot.position.copy(de),ot.quaternion.setFromUnitVectors(new he.Vector3(0,1,0),_e),H.push(n.addLayer(new he.Group().add(new he.Mesh(new he.TubeGeometry(xe,40,Pe,10),ye),ot),ue.on?{on:ue.on}:{}))}}function Q(ne){f?.();let he={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let ue=0,fe=()=>{xe(),f=null;for(let de of["pointerdown","wheel"])n.canvas.removeEventListener(de,fe,!0)},Pe=de=>{n.cam.q.slerpQuaternions(ne.q,he.q,de),n.cam.target.lerpVectors(ne.t,he.t,de),n.cam.dist=Math.exp(Math.log(ne.d)*(1-de)+Math.log(he.d)*de),n.place()},xe=n.onFrame(de=>{if(ue=Math.min(1,ue+de/.55),ue>=1)return n.cam.q.copy(he.q),n.cam.target.copy(he.t),n.cam.dist=he.d,n.place(),fe();Pe(ue*ue*(3-2*ue))});Pe(0),f=fe;for(let de of["pointerdown","wheel"])n.canvas.addEventListener(de,fe,!0)}async function q(ne,{quick:he=!1}={}){let ue=c.find(de=>de.id===ne);if(!ue)return d(`This model has no preset view \u201C${ne}\u201D`),!1;a?.stop(),n.under&&n.setUnder(!1),n.clearSelection(),b||(g=o?.before||l.now());let fe={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};o?.current&&o.current!==ue.module&&o.close(!1),b=ue,E.hidden=!1,t.classList.add("cv-hascap"),_.textContent=ue.n,L.textContent=ue.say||"",M.textContent=`${c.indexOf(ue)+1} of ${c.length}`,A.hidden=C.hidden=M.hidden=c.length<2,t.style.setProperty("--cv-caph",E.offsetHeight+8+"px"),te();let Pe=u(()=>G(ue));if(ue.module){if(await o.open(ue.module,ue.moduleState),b!==ue)return!1;t.classList.contains("cv-modsheet")&&o.fold(!0),Pe=u(()=>G(ue)),o.before=g}v.set((ue.pins||[]).map(de=>{let _e=de.on?n.match(de.on)[0]:void 0;return de.on&&_e===void 0&&Pe.push(`pins: \u201C${de.on}\u201D`),{at:de.at,k:_e,t:de.t,down:de.down}}).filter(de=>de.at||de.k!==void 0));let xe=[...new Set(Pe)];if(k.textContent=xe.length?`Skipped, not in this model: ${xe.slice(0,3).join(", ")}${xe.length>3?` and ${xe.length-3} more`:""}`:"",k.hidden=!xe.length,W(ue.arrows),Pe.length&&console.warn(`cadview: preset "${ue.id}" names what this model does not have: ${[...new Set(Pe)].join(", ")}`),he||Q(fe),ue.motion&&a){let de=a.motions.find(_e=>_e.n===ue.motion);de&&a.play(de)}return h(),m(),!0}let ce=ne=>{b&&q(c[(c.indexOf(b)+ne+c.length)%c.length].id)},te=()=>p({cap:E.hidden?0:E.offsetHeight+14});function we(ne=!0){b&&(f?.(),a?.stop(),b=null,E.hidden=!0,t.classList.remove("cv-hascap"),t.style.setProperty("--cv-caph","0px"),v.set([]),W([]),o?.close(!1),n.setPartColor(null),te(),ne&&g&&u(()=>l.put(g)),g=null,h(),m())}function Se(ne){let he=new Set(ne),ue=[],fe={kids:new Map,items:[],path:""};for(let de of n.items){let _e=fe;for(let ye of(de.p.g||"").split("/").filter(Boolean))_e.kids.has(ye)||_e.kids.set(ye,{kids:new Map,items:[],path:(_e.path?_e.path+"/":"")+ye}),_e=_e.kids.get(ye);_e.items.push(de)}let Pe=de=>de.items.every(_e=>he.has(_e.k))&&[...de.kids.values()].every(Pe),xe=de=>{if(de.path&&Pe(de)){ue.push(de.path+"/*");return}for(let ye of de.kids.values())xe(ye);let _e=new Map;for(let ye of de.items)_e.set(ye.p.n,[..._e.get(ye.p.n)||[],ye]);for(let ye of _e.values()){let ot=ye.filter($=>he.has($.k));if(ot.length===ye.length)ue.push(n.pathOf(ye[0]));else for(let $ of ot)ue.push(($.p.g?$.p.g+"/":"")+($.label||$.p.n))}};return fe&&Pe(fe)?["*"]:(xe(fe),ue)}function Oe(ne={}){let he=n.getState(),ue=(We,Ve=2)=>+We.toFixed(Ve),fe=n.THREE,Pe=n.items.filter(We=>We.on),xe=Pe.filter(We=>We.gh||We.see),de=Pe.filter(We=>!We.gh&&!We.see),_e={id:"",n:"",group:"",say:"",...ne};if(_e.id||(_e.id=(_e.n||"view").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"view"),xe.length)_e.only=Se(de.map(We=>We.k)),_e.ghost=xe.length+de.length===n.items.length?["*"]:Se(xe.map(We=>We.k)),_e.ghostTo=Math.max(...xe.map(We=>We.gh||.08));else if(Pe.length<n.items.length){let We=Se(Pe.map(O=>O.k)),Ve=Se(n.items.filter(O=>!O.on).map(O=>O.k));Ve.length<=We.length?_e.hide=Ve:_e.only=We}let ye=new fe.Vector3(0,0,1).applyQuaternion(n.cam.q),ot=new fe.Vector3(0,1,0).applyQuaternion(n.cam.q);_e.cam={from:ye.toArray().map(We=>ue(We,3)),up:ot.toArray().map(We=>ue(We,3)),at:n.cam.target.toArray().map(We=>ue(We,1)),span:ue(n.spanNow(),1)},he.o&&(_e.ortho=!0),he.s&&(_e.section={normal:he.s.n,at:ue(he.s.at),flip:!!he.s.f}),he.x&&(_e.explode=he.x);let $=n.joints.filter(We=>Math.abs(We.q-We.home)>.05);if($.length&&(_e.pose=Object.fromEntries($.map(We=>[We.body,ue(We.q,1)]))),o?.current){_e.module=o.current;let We=o.state();Object.keys(We).length&&(_e.moduleState=We)}return _e}let $e=null;return{set(ne){c=(ne||[]).filter(ue=>ue&&ue.id&&ue.n);let he=$e;$e=null,he&&c.some(ue=>ue.id===he)&&q(he,{quick:!0})},hold:()=>{b&&($e=b.id,we())},get list(){return c},get active(){return b?.id||null},get module(){return b?.module||null},open:q,close:we,step:ce,look:G,describe:Oe,patternsOf:Se,pins:v}}var Cw=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),se=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},At=(n,e,t={})=>se("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),Sn=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),En={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};En.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';En.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';En.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';En.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';En.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';En.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';En.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';En.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';En.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';En.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';En.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';En.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';En.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';En.explain='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 11.2C4 10.2 3.2 8.7 3.2 6.9a4.8 4.8 0 0 1 9.6 0c0 1.8-.8 3.3-2.4 4.3v1.3H5.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.3 14.6h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';En.left='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';En.right='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';var Jn=(n,e,t={})=>{let i=At("",e,{class:"cv-ib",...t});return i.innerHTML=En[n],i},Rw=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"],["Shift+Space","play or pause the motion (models that have one)"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],kw=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],Iw="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",Pw=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Ag={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},Lw=15e5;function Cg(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=se("div",{class:"cv-view"}),r=se("div",{class:"cv-msg hb-loading",role:"status"},se("span",{class:"cv-spin","aria-hidden":"true"}),se("span",{text:"Loading\u2026"})),o=se("div",{class:"cv-rimband","aria-hidden":"true"}),a=x=>{let P=document.createElementNS("http://www.w3.org/2000/svg","svg");return P.setAttribute("class",x),P.setAttribute("aria-hidden","true"),P},l=a("cv-triad");l.setAttribute("viewBox","-42 -42 84 84");let u=a("cv-mline"),h=se("div",{class:"cv-mlabel",hidden:!0}),d=se("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),p=se("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{p.hidden=!0}}),m=se("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,l,u,h,d,m,p);let c=Ud(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),b=null,g="",f=null,v=null,M=null,_=!1,L=!1,k=0,A=e.title||"",C=[],E=new Map,w={},F,G,H,W,Q,q,ce,te,we,Se,Oe,$e,rt=null,ne=null,he=null,ue=se("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),fe=se("div",{class:"cv-corner"});if(t==="full"){F=se("h1",{text:A||" "}),G=se("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),W=At("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>bt()}),H=se("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},W),ce=At("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),w.parts=Jn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),w.parts.append(se("span",{text:"Parts"})),te=se("div",{class:"cv-stamp",role:"status",hidden:!0}),rt=se("div",{class:"cv-res",hidden:!0});let x=se("div",{class:"cv-head",role:"banner"},he=se("div",{class:"cv-chip"},w.parts,F,G,H,ce),te,rt);s.append(x),ne=x,Se=se("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),Oe=se("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),$e=se("div",{class:"cv-nohit",hidden:!0,role:"status"}),w.showAll=At("Show all","Show every part",{"data-key":"Shift+Y"}),w.expand=At("Expand","Open every level of the tree (click again to close them)"),w.treeType=At("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>oa("type")}),w.treeKin=At("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>oa("kin")});let P=se("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},w.treeType,w.treeKin);w.treeTitle=se("b",{text:"Parts"}),w.undoVis=Jn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>Zs(!1)}),w.redoVis=Jn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>Zs(!0)}),we=se("aside",{class:"cv-side","aria-label":"Parts"},se("div",{class:"cv-sidehead"},w.treeTitle,P,w.undoVis,w.redoVis,w.expand,w.showAll),Oe,$e,Se),w.modeBox=P,n.append(se("main",{class:"cv-main"},we,s))}else n.append(s);if(i){s.append(ue,fe);let x=()=>{if(s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",fe.offsetWidth+"px"),t==="full"){if(s.classList.toggle("cv-stack",s.clientWidth<ue.offsetWidth+380),s.style.setProperty("--cv-strip",ue.offsetWidth+"px"),he){he.classList.remove("cv-rows"),he.classList.add("cv-natural");let B=oe=>oe?.offsetWidth?oe.offsetWidth+6:0,Y=b?6+B(w.parts)+B(F)+B(G)+(b.models.some(oe=>oe.versions?.length>1)?370:0):0;he.classList.remove("cv-natural"),he.classList.toggle("cv-rows",!G.hidden&&Y>s.clientWidth-(s.classList.contains("cv-stack")?20:ue.offsetWidth+32)),n.style.setProperty("--cv-under",he.offsetHeight+18+"px")}n.style.setProperty("--cv-top",ue.offsetTop+ue.offsetHeight+8+"px"),ne&&n.style.setProperty("--cv-head",ne.offsetTop+ne.offsetHeight+8+"px")}T()},P=new ResizeObserver(x);P.observe(s),P.observe(fe),P.observe(ue),he&&P.observe(he),ne&&P.observe(ne)}let Pe=null;t==="full"&&(Pe=Nm(c,s),w.flip=Jn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>As()}),w.under=se("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(w.flip,w.under));let xe=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),de=0,_e=null,ye=null;function ot(x,P,B,Y,oe=n){if(!x)return;ye=oe._tip,ye.textContent="",ye.append(se("span",{text:x})),P&&ye.append(se("kbd",{text:P})),ye.hidden=!1;let Ee=oe.getBoundingClientRect(),Be=ye.offsetWidth,Re=ye.offsetHeight;ye.style.left=Math.max(4,Math.min(B-Ee.left+12,Ee.width-Be-4))+"px",ye.style.top=(Y-Ee.top+20+Re>Ee.height?Y-Ee.top-Re-10:Y-Ee.top+20)+"px"}let $=()=>{clearTimeout(de),ye&&(ye.hidden=!0),_e=null};function We(x){x._tip=se("div",{class:"cv-tip",role:"tooltip",hidden:!0}),x.append(x._tip),x.addEventListener("pointerover",P=>{let B=P.target.closest?.("[data-tip]");!B||B===_e||!x.contains(B)||($(),xe&&(_e=B,de=setTimeout(()=>{_e===B&&ot(B.dataset.tip,B.dataset.key,P.clientX,P.clientY,x)},450)))}),x.addEventListener("pointerout",P=>{_e&&!_e.contains(P.relatedTarget)&&$()}),x.addEventListener("pointerdown",$,!0)}We(n),ye=n._tip;let Ve=null;c.canvas.addEventListener("pointermove",x=>{x.buttons||!xe||!i||x.pointerType!=="mouse"||(Ve=[x.clientX,x.clientY],clearTimeout(de),_e||(ye.hidden=!0),de=setTimeout(()=>{let P=c.pickAt(...Ve);P&&!_e&&ot(O(P),"",...Ve)},650))}),c.canvas.addEventListener("pointerleave",()=>{_e||$()});function O(x){let P=Ue?.module?.hint?.(x);if(P)return P;let B=c.entity(x);if(!B)return"";let Y=c.items[x.k],Ee=B.kind==="face"&&(B.type==="c"||B.type==="s")||B.kind==="edge"&&B.type==="c"?` \u2300${Wn(2*B.r)}`:B.kind==="edge"?` ${Wn(B.length)} ${Un()}`:"",Be=c.selection.some(Nt=>Nt.k===x.k&&Nt.kind===x.kind&&Nt.i===x.i),Re=Ve&&c.valueAt(...Ve),st=c.model.results?.[c.state.result];return Re!=null&&st?`${An(Re)} ${st.u} ${st.q}${st.limit!==void 0?`, ${Math.round(100*Re/c.limitOf(Y))} % of ${st.limits?"its limit":st.limitName||"the limit"}`:""} \xB7 ${Y.label||Y.p.n}`:`${Y.label||Y.p.n} \xB7 ${x.cut?"cut face":dl(B)}${Ee} \xB7 ${Be?"click to deselect":"click to select"}`}let K=null,Le=null,Te=!1,R=()=>{K&&(K.pop.hidden=!0,Sn(K.b,!1),K=null,ue.classList.remove("cv-open")),Te=!1};function T(){if(!K)return;let{pop:x,b:P}=K,B=x.style,Y=8;ue.classList.add("cv-open"),B.left=B.top=B.maxHeight="",B.maxWidth=s.clientWidth-2*Y+"px";let oe=s.getBoundingClientRect(),Ee=x.parentNode.getBoundingClientRect(),Be=x.offsetHeight,Re=oe.bottom-Y-(P.getBoundingClientRect().bottom+5),st=Math.min(Be,Math.max(Re,Math.min(220,oe.height-2*Y)));B.maxHeight=st+"px",B.left=Math.max(oe.left+Y,Math.min(Ee.left,oe.right-Y-x.offsetWidth))-Ee.left+"px",B.top=Math.min(P.getBoundingClientRect().bottom+5,oe.bottom-Y-st)-Ee.top+"px",V(x)}let V=x=>x.classList.toggle("cv-below",x.scrollHeight-x.clientHeight-x.scrollTop>6),le=()=>{Le?.remove(),Le=null};function ae(x,P,B,Y,oe="",Ee=null){let Be=Jn(P,null,{class:"cv-ib cv-mb",label:x,"aria-haspopup":"true","aria-pressed":"false"}),Re=se("div",{class:"cv-pop "+oe,hidden:!0,role:oe?"dialog":"menu","aria-label":x}),st=se("div",{class:"cv-menu"},Be,Re),Nt=()=>se("div",{class:"cv-poph"},se("b",{text:x}),B?se("kbd",{text:B}):null);Re.append(Nt()),Y(Re,Nt),Re.append(se("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),Re.addEventListener("scroll",()=>V(Re));let wt=0,Zi=El=>{K?.pop!==Re&&(R(),$(),Ee?.(),Re.hidden=!1,Sn(Be,!0),K={pop:Re,b:Be},hs(),T()),Te=Te||El};return Be.onclick=()=>{clearTimeout(wt),K?.pop===Re&&Te?R():Zi(!0)},Re.addEventListener("pointerdown",()=>{K?.pop===Re&&(Te=!0)}),st.addEventListener("pointerenter",El=>{clearTimeout(wt),El.pointerType==="mouse"&&!El.buttons&&!Te&&(wt=setTimeout(()=>{Te||Zi(!1)},K?60:140))}),st.addEventListener("pointerleave",()=>{clearTimeout(wt),wt=setTimeout(()=>{K?.pop===Re&&!Te&&R()},280)}),st}let ge=(x,P,B,Y={})=>se("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:B,...Y},se("span",{text:x}),P?se("kbd",{text:P}):null),et=(x,P,B)=>{let Y=ge(x,P,B,{role:"menuitemcheckbox","aria-checked":"false"});return Y.prepend(se("i",{class:"ck","aria-hidden":"true"})),Y},Ge=null,ze=null,Mt="type",He,nt,ft,pe,Me,Ne,je,Qe,j,Ie,ie,Ae,De,Ke,gt,zt,Gt,Tt,an,Wt=Fm(c),Es=Wt.apply;Wt.apply=x=>{gn?.stop(),(Je?.active||Ue?.current)&&(Je.close(!1),Ue?.close(!1)),Es(x)};let Ii=null,Kn=null,tn=t==="full"&&e.sketchpad?Bm({v:c,view:s,el:se,btn:At,api:e.sketchpad===!0?"":e.sketchpad,say:(...x)=>hn(...x),now:()=>Wt.now(),apply:x=>{c.under&&c.setUnder(!1),Wt.apply(x),kn(),ri()},model:()=>({title:Dt(),version:v?.v??null,name:(f?.versions||[]).find(x=>x.v===v?.v)?.name||""}),what:(x,P)=>{let B=c.pickAt(x,P),Y=B&&c.entity(B);return Y?dl(Y).toLowerCase()+(Y.kind==="face"&&(Y.type==="c"||Y.type==="s")||Y.kind==="edge"&&Y.type==="c"?` \u2300${Wn(2*Y.r)}`:""):""},onChange:()=>{if(!Ii)return;let x=Ii.firstChild,P=x.querySelector("sup");P||x.append(P=se("sup")),P.textContent=tn.count||"",P.hidden=!tn.count,P.classList.toggle("fresh",tn.fresh)}}):null;t==="full"?(ue.append(gt=ae("View","cube","Shift+V",x=>{an=se("div",{class:"cv-saved"}),x.append(an,se("i",{text:"Look from"}),se("div",{class:"cv-from"},...Pw.map(([P,B,Y])=>At(P,null,{"data-tip":P+" view","data-key":Y,onclick:()=>{R(),c.section(null),c.view(B)}})))),x.append(se("hr"),ge("Fit everything","F",()=>{R(),c.fit()}),ge("Look at the selected face","N",()=>{R(),li()}),ge("Zoom to a box","W",()=>{R(),c.zoomBox(!0)}),ge("Square up","Shift+N",()=>{R(),c.snap()}),se("hr"),Ie=et("Parallel projection","O",()=>c.setOrtho(!c.state.ortho)))},"",()=>Gn())),ue.append(De=ae("Section","cut","Shift+X",x=>{He=se("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let P of["off","x","y","z"])He.append(At(P==="off"?"Off":P.toUpperCase(),P==="off"?"No section":`Section across ${P.toUpperCase()}; press again to flip which side stays`,{"data-key":P==="off"?"Alt+0":"Alt+"+P.toUpperCase(),"data-ax":P,"aria-pressed":"false",onclick:()=>un(P)}));nt=se("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[P,B]=c.cutRange;c.setCut(P+(B-P)*+nt.value)},ondblclick:()=>c.setCut(0)}),ft=se("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>c.setCut(+ft.value||0)}),Ae=ge("Through the selected face","",()=>{R(),ra()}),pe=se("div",{class:"cv-presets"}),x.append(He,se("label",{class:"cv-sl"},nt,ft),se("div",{class:"cv-row"},At("Flip","Keep the other side",{onclick:()=>{c.flipCut(),c.faceCut()}}),At("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>c.faceCut()})),Ae,pe)})),ue.append(Ke=ae("Display","look","",x=>{je=et("Edges","E",()=>c.setEdges(!c.state.edges)),Qe=et("Tangent edges","",()=>c.setTangent(!c.state.tangent)),Qe.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",j=et("Photo rendering","G",()=>c.setPhoto(!c.state.photo)),Me=se("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>c.setExplode(+Me.value)}),Ne=se("output",{text:"0%"}),ie=et("Show changes","C",()=>it()),ie.hidden=!0,x.append(je,Qe,j,ie,se("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",Me,Ne))})),w.measure=Jn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>ao()}),w.shot=Jn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>ds()}),w.pose=ae("Pose","joint","",x=>{ze=x},"cv-posepop",()=>br()),w.pose.hidden=!0,w.pose.firstChild.classList.add("cv-named"),w.pose.firstChild.append(se("span",{text:"Pose"})),w.sketch=Jn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>Ws()}),w.explain=ae("Explain","explain","",x=>{x.append(Ge=se("div",{class:"cv-explain"}))},"cv-expop",()=>$t()),w.explain.hidden=!0,w.explain.firstChild.classList.add("cv-named"),w.explain.firstChild.append(se("span",{text:"Explain"})),ue.append(...[w.pose,w.explain,se("span",{class:"cv-sep"}),w.measure,w.sketch,tn?Ii=ae("Notes","note","",x=>{x.append(Kn=se("div",{class:"cv-notelist"}))},"cv-notespop",()=>{tn.menu(Kn,R),tn.load()}):null,w.shot].filter(Boolean))):t==="min"&&(w.fit=Jn("fit","Back to the starting view",{onclick:()=>{c.section(null),I(e.view||"iso")}}),w.sec=Jn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>c.state.axis==="off"?c.model?.views?.length?c.preset(0):c.section({axis:"x"}):(c.section(null),I(e.view||"iso"))}),w.shot=Jn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>ds()}),ue.append(w.fit,w.sec,w.shot));let gn=i?Mm({v:c,view:s,host:n,el:se,btn:At,ibtn:Jn,press:Sn,compact:t==="min"}):null,Tn=()=>getComputedStyle(n).colorScheme==="dark";if(i){let x=()=>{xe=!xe,Sn(w.tips,xe),hs();try{localStorage.setItem("cadview.tips",xe?"1":"0")}catch{}$()},P=Y=>{n.classList.toggle("cv-dark",Y==="dark"),n.classList.toggle("cv-light",Y==="light"),w.theme&&(w.theme.innerHTML=En[Tn()?"sun":"moon"]),c.theme(),hs()},B=()=>{let Y=Tn()?"light":"dark";try{localStorage.setItem("cadview.theme",Y)}catch{}P(Y)};if(t==="full"?(zt=ae("More","more","",Y=>{Y.append(Gt=et("Dark","",B),Tt=et("Hover tips","",x),se("hr"),ge("Mouse and keyboard shortcuts","?",()=>{R(),cn()}))}),fe.append(se("span",{class:"cv-sep"}),zt)):(w.tips=Jn("tip","Hover tips on / off",{"aria-pressed":String(xe),onclick:x}),w.keys=Jn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>cn()}),w.theme=Jn("moon","Light / dark",{onclick:B}),fe.append(w.theme,w.tips,w.keys)),t==="full"&&document.fullscreenEnabled){let Y=()=>!!document.fullscreenElement?.contains(n);w.full=Jn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(Y()?document.exitFullscreen():n.requestFullscreen()).catch(oe=>hn("Full screen was refused: "+oe.message))}),document.addEventListener("fullscreenchange",()=>Sn(w.full,Y())),w.full.append(se("span",{text:"Full screen"})),fe.append(w.full)}t==="full"&&ue.append(fe);try{let Y=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>P(Y||""))}catch{requestAnimationFrame(()=>P(""))}}document.addEventListener("pointerdown",x=>{K&&!K.pop.parentNode.contains(x.target)&&R(),Le&&!Le.contains(x.target)&&le()},!0);let gi=se("div",{class:"cv-scale",hidden:!0}),Qn=na(c,s,se);t==="full"&&s.append(gi);let An=x=>(Math.abs(x)>=100?Math.round(x):+x.toPrecision(3)).toString(),as={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function ri(){if(!rt)return;let x=c.model?.results||[],P=c.state.result,B=x[P],Y=!!Ue?.current;if(rt.hidden=!x.length||Y,gi.hidden=!B||Y,Qn.set([]),n.classList.toggle("cv-hasres",!!B&&!Y),!x.length||Y||(rt.textContent="",rt.append(se("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...x.map((wt,Zi)=>At(wt.n,wt.load||null,{"aria-pressed":String(Zi===P),"data-s":wt.status,onclick:()=>oi(Zi)})),At("No colours","The parts in their own colours",{"aria-pressed":String(!B),onclick:()=>oi(-1)}))),!B))return;let oe=[B.tested?"Tested":"Simulated, not tested",B.shape,B.mesh,B.date].filter(Boolean).join(" \xB7 ");rt.append(se("div",{class:"cv-verdict",role:"status"},se("b",{class:"cv-stat","data-s":B.status,text:as[B.status]||B.status}),se("p",{text:B.verdict}),se("small",{text:oe}),B.bends&&se("label",{class:"cv-bend"},se("input",{type:"checkbox",checked:c.state.bend,onchange:wt=>{c.setBend(wt.target.checked),ri()}}),`Show the bending, ${An(B.amp||1)} times larger than it is`)));let Ee=B.limit!==void 0,Be=wt=>Math.max(0,Math.min(100,(wt-B.lo)/(B.hi-B.lo)*100)),Re=(B.hi-B.lo)/5,st=[...new Set(Object.values(B.limits||{}))].filter(wt=>wt!==B.limit);gi.textContent="",gi.append(...[se("b",{text:`${B.q}, ${B.u}`}),se("div",{class:"cv-ramp"},se("i",{style:`background: linear-gradient(90deg, ${ul.join(", ")})`}),Ee&&se("i",{class:"over",style:`background: ${Pu}`})),se("div",{class:"cv-ticks"},...[0,1,2,3,4].map(wt=>se("span",{style:`left: ${Be(B.lo+wt*Re)}%`,text:An(B.lo+wt*Re)})),se("span",{style:"left: 100%",text:An(B.hi)})),Ee&&se("small",{text:`Red: past ${An(B.limit)}${B.limitName?`, ${B.limitName}`:""}${st.length?` (other metals at their own: ${st.map(An).join(", ")})`:""}.${B.reads?" "+B.reads:""}`}),!Ee&&B.reads&&se("small",{text:B.reads})].filter(Boolean));let Nt=c.items.find(wt=>c.resultOn(wt));Qn.set((B.pins||[]).map(wt=>({...wt,k:Nt?.k})))}let oi=x=>{c.setResult(x),ri()};c.on("change",()=>tn?.place());let ei={r:0,mod:0,cap:0},Xi=x=>{Object.assign(ei,x);let P=c.inset,B=ei.mod+ei.cap,Y=ei.r||B?ue.offsetTop+ue.offsetHeight+4:0;(P.r!==ei.r||P.b!==B||P.t!==Y)&&c.setInset({r:ei.r,b:B,t:Y})},ls=null,Yi=null,N=new Map,re=null,ve=()=>b&&f?(f.versions||[]).find(x=>x.v===v?.v):null;function S(){let x=ve()||{},P=b&&f||{},B=b?.base||location.href,Y=g||(b?In(x.file||P.file||"",B):location.href),oe={},Ee={};for(let[Re,st]of[[v?.studies,Y],[P.studies,B],[x.studies,B],[e.studies,location.href]])for(let[Nt,wt]of Object.entries(Re||{}))oe[Nt]=wt&&In(wt,st);for(let Re of Ue?.all||[])Ee[Re.id]=x[Re.id]??P[Re.id]??ls?.[Re.id]??v?.[Re.id];let Be=x.presets??P.presets??e.presets??v?.presets;return{doc:v,files:oe,config:Ee,version:v?.v??x.v,presets:typeof Be=="string"?In(Be,x.presets||P.presets?B:e.presets?location.href:Y):Be}}let U=x=>{let P=Cn(x);return Ht.last=Cs(),P},ee={now:()=>Wt.now(),put:x=>Wt.put(x)},be=()=>{if(!w.explain&&t!=="min")return;let x=Ue?.current||Je?.active;w.explain?.firstChild.classList.toggle("on",!!x),us(),rn({event:"explain",module:Ue?.current||null,preset:Je?.active||null})},Fe=()=>{Je?.active?Je.close():Ue?.close()},Ue=t==="full"?Eg({v:c,view:s,host:n,el:se,btn:At,source:S,sync:()=>{kn(),ri()},quietly:U,views:ee,say:(...x)=>hn(...x),stopMotion:()=>gn?.stop(),pad:Xi,leave:Fe,makeRoom:x=>{Je.active&&Je.module!==x&&Je.close()},onChange:be}):null,Je=i?Tg({v:c,view:s,host:n,el:se,btn:At,ibtn:Jn,modules:Ue,motion:gn,views:ee,quietly:U,sync:()=>{kn(),ri()},say:(...x)=>hn(...x),pad:Xi,onChange:be}):null,ct=null;async function dt(){if(!Je)return;let x=S().presets,P=typeof x=="string"?x:v;if(re=null,P!==Yi){Yi=P;let B=x||[];if(typeof x=="string"){try{let Y=await fetch(x,{cache:"no-cache"});if(!Y.ok)throw new Error(`${Y.status} ${Y.statusText}`);B=await Y.json()}catch(Y){console.warn(`cadview: presets ${x}: ${Y.message}`),B=[]}if(P!==Yi)return}ls=Array.isArray(B)?{presets:B}:B}if(Je.set(ls?.presets),Ue?.resume(),w.explain&&(w.explain.hidden=!Je.list.length&&!Ue.available().length&&e.mode!=="internal"),ct){let B=ct;ct=null,B.preset?await Je.open(B.preset,{quick:!0}):B.module&&await Ue?.open(B.module,B.state)}rn({event:"explain-ready",presets:Je.list.map(({id:B,n:Y,group:oe,say:Ee})=>({id:B,n:Y,group:oe,say:Ee})),modules:Ue?.available().map(B=>B.id)||[]})}let kt=()=>{let x=new URLSearchParams(e.hash?location.hash.slice(1):""),P=x.get("preset")||e.preset,B=x.get("module")||e.module,Y=null;try{Y=x.get("ms")?JSON.parse(decodeURIComponent(escape(atob(x.get("ms"))))):null}catch{}return P?{preset:P}:B?{module:B,state:Y}:null};ct=kt(),e.hash&&window.addEventListener("hashchange",()=>{let x=kt();x?.preset&&x.preset!==Je?.active?Je?.open(x.preset):x?.module&&x.module!==Ue?.current&&Ue?.open(x.module,x.state)});let xt=0;function $t(){if(!Ge||!c.model)return;Ge.textContent="";let x=Ue.available(),P=++xt,B=getComputedStyle(s).backgroundColor;re!==c.model.title+B&&(re=c.model.title+B,N=new Map),x.length&&Ge.append(se("div",{class:"cv-exmods"},...x.map(Be=>{let Re=At("",Be.tip,{class:"cv-exmod",label:Be.name,"aria-pressed":String(Ue.current===Be.id),onclick:()=>{if(R(),Ue.current===Be.id)return Fe();Je.close(),Ue.open(Be.id)}});return Re.innerHTML=Be.icon,Re.append(se("span",{text:Be.name})),Re})));let Y=new Map;for(let Be of Je.list)Y.set(Be.group||"Views",[...Y.get(Be.group||"Views")||[],Be]);let oe=[];for(let[Be,Re]of Y)Ge.append(se("i",{text:Be}),se("div",{class:"cv-svgrid"},...Re.map(st=>{let Nt=se("img",{alt:""}),wt=N.get(st.id);return wt?Nt.src=wt:oe.push([st,Nt]),se("div",{class:"cv-sv"},se("button",{type:"button",class:"cv-svb","aria-label":st.n,"aria-pressed":String(Je.active===st.id),"data-preset":st.id,"data-tip":st.say,onclick:()=>{R(),Je.open(st.id)}},Nt,se("span",{text:st.n})))})));e.mode==="internal"&&Ge.append(se("div",{class:"cv-row cv-exrow"},At("+ Copy this view as a preset","The camera, section, pose and what is shown, as text to give to an agent or paste in the model's presets file",{class:"cv-svadd",onclick:()=>Yt()}))),!x.length&&!Je.list.length&&Ge.prepend(se("p",{class:"cv-hint",text:"This model has no ready-made views yet."}));let Ee=()=>{if(P!==xt||!oe.length||Ge.parentNode.hidden)return;let[Be,Re]=oe.shift();c.under||Cn(()=>c.plainly(()=>{let st=c.inset;c.setInset();try{let Nt=Wt.picture(()=>Je.look(Be),132,88,!1);N.set(Be.id,Nt),Re.src=Nt}finally{c.setInset(st)}})),requestAnimationFrame(Ee)};requestAnimationFrame(Ee)}function Yt(){R();let x=(st,Nt,wt)=>se("input",{type:"text",class:"cv-find",placeholder:Nt,"aria-label":st,maxlength:wt,oninput:Be,onkeydown:Zi=>Zi.stopPropagation()}),P=x("Name","Name: How the wires are held",60),B=x("Topic","Topic: Wiring",30),Y=x("What to look at","One sentence: what to look at",160),oe=se("textarea",{readonly:!0,rows:9,"aria-label":"The preset",spellcheck:"false"}),Ee=Je.describe();function Be(){oe.value=JSON.stringify({...Je.describe({n:P.value.trim(),group:B.value.trim(),say:Y.value.trim()}),cam:Ee.cam},null,1)}let Re=se("div",{class:"cv-shot cv-author",role:"dialog","aria-label":"This view as a preset"},se("div",{class:"cv-khead"},se("b",{text:"This view as a preset"}),At("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Re.remove()})),P,B,Y,oe,se("div",{class:"cv-row"},At("Copy","Copy the text",{class:"cv-primary",onclick:()=>{oe.select(),navigator.clipboard?.writeText(oe.value).then(()=>hn("Copied: paste it to the agent, or in the presets file"),()=>{document.execCommand?.("copy"),hn("Copied")})}})));s.querySelector(".cv-author")?.remove(),s.append(Re),Be(),P.focus()}let It=new Map,vt=null,fn="",Dt=()=>b&&f?.of||A,Dn=()=>{let x=b&&f?b.base:g;return(x?new URL(x,location.href).pathname+"#":"")+(b&&f?f.of||f.id||f.title:A)};function Gn(){if(!an||!c.model)return;an.textContent="",Wt.open(Dn(),b&&f?.of?Dn().replace(/#.*$/,"#")+f.id:A);let x=getComputedStyle(s).backgroundColor;(vt!==c.model||fn!==x)&&(vt=c.model,fn=x,It=new Map);let P=Re=>()=>{R(),Je?.close(!1),Ue?.close(!1),c.under&&c.setUnder(!1),Re(),kn()},B=(Re,st,Nt,wt)=>se("div",{class:"cv-sv"},se("button",{type:"button",class:"cv-svb","aria-label":Re,onclick:P(Nt)},st?se("img",{src:st,alt:""}):se("em",{text:"3-D"}),se("span",{text:Re})),wt&&At("\u2715","Remove this view",{label:"Remove "+Re,class:"cv-svx",onclick:wt})),Y=se("div",{class:"cv-svgrid"});for(let Re of Wt.suggested())!It.has(Re.n)&&!c.under&&Cn(()=>c.plainly(()=>It.set(Re.n,Wt.picture(Re.go)))),Y.append(B(Re.n,It.get(Re.n),Re.go));for(let Re of Wt.list)Y.append(B(Re.n,Re.img,()=>Wt.apply(Re.s),()=>{let st=Wt.remove(Re);Gn(),T(),hn(`Removed \u201C${Re.n}\u201D`,["Undo",()=>{st(),Gn(),T()}])}));let oe=se("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:Wt.nextName()}),Ee=At("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{oe.hidden?(oe.hidden=!1,Ee.textContent="Save",oe.focus(),oe.select(),T()):Be()}}),Be=()=>{let Re=Wt.add(oe.value.trim()||Wt.nextName());Gn(),T(),hn(Re?`Saved \u201C${Re.n}\u201D in this browser`:"This browser has no room or does not allow saving")};oe.onkeydown=Re=>{Re.stopPropagation(),Re.key==="Enter"?Be():Re.key==="Escape"&&(Gn(),T())},an.append(Y,se("div",{class:"cv-row cv-svrow"},oe,Ee))}function Cn(x){let P=Ht.busy,B=ti;Ht.busy=ti=!0;try{return x()}finally{Ht.busy=P,ti=B}}let ln=se("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},se("div",{class:"cv-khead"},se("b",{text:"Mouse and keys"}),At("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>cn(!1)})),se("div",{class:"cv-common"},Ft(kw)),se("div",{class:"cv-allkeys"},se("p",{text:Iw}),...Rw.map(([x,P])=>se("section",{},se("h3",{text:x}),Ft(P)))),se("p",{class:"cv-kfoot"},"Same as Onshape, except ",se("i",{class:"cv-own",text:"*"})," (this viewer only). ",se("button",{type:"button",class:"cv-link",onclick:x=>{let P=ln.classList.toggle("cv-all");x.target.textContent=P?"Fewer keys":"All keys"}},"All keys")));function Ft(x){return se("div",{class:"cv-kgrid"},...x.filter(([P])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(P)).flatMap(([P,B,Y])=>[se("kbd",{text:P}),se("span",{},B,Y?null:se("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(ln);function cn(x=ln.hidden){ln.hidden=!x,Sn(w.keys,x)}let dn=se("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),vn=(x,P,B)=>se("div",{class:"cv-seg",role:"radiogroup","aria-label":x},...P.map(([Y,oe])=>At(oe,`${x}: ${oe}`,{"data-v":Y,"aria-pressed":Y===B?"true":"false",onclick:Ee=>{for(let Be of Ee.target.parentNode.children)Sn(Be,Be===Ee.target)}}))),yn=vn("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),ai=vn("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),Pi=vn("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),io=se("input",{type:"checkbox",checked:!0}),Ts=At("Download PNG","Save the picture"),yr=At("Copy","Copy the picture to the clipboard"),Gs=se("div",{class:"cv-note"}),Qd=At("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>Ws()});dn.append(se("div",{class:"cv-khead"},se("b",{text:"Snapshot"}),At("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>ds(!1)})),se("div",{class:"cv-row"},se("span",{text:"Style"}),yn),se("div",{class:"cv-row"},se("span",{text:"Size"}),ai),se("div",{class:"cv-row"},se("span",{text:"Background"}),Pi),se("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},io,se("span",{text:"Parallel projection, with a scale bar"})),se("div",{class:"cv-row"},Ts,yr,Qd),Gs),s.append(dn);let Ot=x=>[...x.children].find(P=>P.getAttribute("aria-pressed")==="true")?.dataset.v;async function so(){gn?.stop();let x=c.state.ortho;io.checked&&!x&&c.setOrtho(!0),Gs.textContent="Rendering\u2026";try{let P=await fl(c,{style:Ot(yn),scale:+Ot(ai),background:Ot(Pi)});return Gs.textContent=`${P.width} \xD7 ${P.height} px`+(P.pxPerUnit?` \xB7 ${P.pxPerUnit.toFixed(2)} px per ${Un()}`:""),P}finally{!x&&io.checked&&c.setOrtho(!1)}}let ro=()=>`${(A||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;Ts.onclick=async()=>{let x=await so(),P=se("a",{href:URL.createObjectURL(x.blob),download:ro()});document.body.append(P),P.click(),P.remove(),setTimeout(()=>URL.revokeObjectURL(P.href),5e3)},yr.onclick=async()=>{try{let x=await so();await navigator.clipboard.write([new ClipboardItem({"image/png":x.blob})]),Gs.textContent+=" \xB7 copied"}catch(x){Gs.textContent="Copy is not allowed here: use Download. ("+x.message+")"}};async function eh(){let x=await so(),P=x.frame,B=(Ee,Be)=>Ee[0]*Be[0]+Ee[1]*Be[1]+Ee[2]*Be[2],Y=(f?.versions||[]).find(Ee=>Ee.v===v?.v)?.name||"";return{req:{source:"cadview",name:[A||"model",v?.v?"v"+v.v:""].filter(Boolean).join(" "),view:"cadview",width_px:x.width,height_px:x.height,to_scale:!!x.pxPerUnit,px_per_mm:x.pxPerUnit||null,right:P.right,up:P.up,look:P.look,center_uv_mm:[B(P.centre,P.right),B(P.centre,P.up)],plane_point_mm:P.centre,units:Un(),model:Dt()||"",version:v?.v??null,version_name:Y,hidden:c.items.filter(Ee=>!c.shown(Ee)).map(Ee=>Ee.p.n),section:c.state.axis&&c.state.axis!=="off"?c.state.axis:null},blob:x.blob}}let cs=null;async function Ws(x,P){if(gn?.stop(),cs||!e.sketchpad)return;let B=null;if(!x){if(!c.model)return;hn("Taking the picture for the sketch\u2026");try{B=await eh()}catch(Y){hn("Could not take the picture: "+Y.message);return}ds(!1)}n.classList.add("cv-sketching"),R?.(),$(),cs=Um(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:B,set:x,view:P,model:Dt(),say:hn,tips:We,onClose:()=>{cs=null,Fi.sketch=null,n.classList.remove("cv-sketching")}}),Fi.sketch=cs}function ds(x=dn.hidden){x&&gn?.stop(),dn.hidden=!x,Sn(w.shot,x),Gs.textContent=""}let $s=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function th(){let x=c.cam.q.clone().invert(),P=[[1,0,0],[0,1,0],[0,0,1]].map((B,Y)=>({v:new c.THREE.Vector3(...B).applyQuaternion(x),k:Y})).sort((B,Y)=>B.v.z-Y.v.z);l.innerHTML=P.map(({v:B,k:Y})=>`<line x1="0" y1="0" x2="${(26*B.x).toFixed(1)}" y2="${(-26*B.y).toFixed(1)}" stroke="${$s[Y][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*B.x).toFixed(1)}" y="${(-34*B.y+3.5).toFixed(1)}" fill="${$s[Y][1]}">${$s[Y][0]}</text>`).join("")}let Wn=x=>(Math.abs(x)<5e-7?0:x).toFixed(Math.abs(x)>=1e3?1:2),Un=()=>c.model?.units||"mm",nh=(x,P)=>P==="\xB0"?"\xB0":P==="\xB2"?" "+Un()+"\xB2":P==="\xB3"?" "+Un()+"\xB3":P===""?/^(x|y|z|Δ)/.test(x)?" "+Un():"":" "+Un(),qt=null,Nn=([x,P,B])=>se("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(x)?" key":"")},se("span",{text:x}),se("b",{text:typeof P=="number"?Wn(P)+nh(x,B):P+(B===""?" "+Un():"")}));function Li(){let x=[],P=c.selection;if(qt=null,L){if(x.push(se("div",{class:"cv-mh"},se("b",{text:"Point to point"}),At("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>ao(!1)}))),C.length||x.push(se("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),C.forEach((B,Y)=>x.push(se("p",{class:"cv-ent"},se("b",{text:`P${Y+1} `}),`${Wn(B.p.x)}, ${Wn(B.p.y)}, ${Wn(B.p.z)}`,se("span",{text:(B.onCut?" \xB7 on the cut":"")+(B.part?" \xB7 "+B.part:"")})))),C.length===2){let[B,Y]=C.map(Ee=>Ee.p),oe=Y.clone().sub(B);qt=[B,Y];for(let Ee of[["Distance",oe.length()],["\u0394x",oe.x,""],["\u0394y",oe.y,""],["\u0394z",oe.z,""]])x.push(Nn(Ee))}}else if(P.length){let B=P.map(oe=>c.entity(oe)),Y=Iu(B.filter(Boolean));if(qt=Y.line||null,x.push(se("div",{class:"cv-mh"},se("b",{text:P.length===1&&B[0]?dl(B[0])+(P[0].kind==="part"?": "+(c.items[P[0].k].label||""):""):`${P.length} selected`}),At("Copy","Copy these values",{class:"cv-copy",onclick:ia}),At("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>c.clearSelection()}))),!(P.length===1&&P[0].kind==="part")){let oe=se("ul",{class:"cv-sel"});P.forEach((Ee,Be)=>{let Re=c.items[Ee.k],st=B[Be];!st||!Re||oe.append(se("li",{onpointerenter:()=>c.hover(Ee),onpointerleave:()=>c.hover(null)},se("span",{text:dl(st)}),se("span",{class:"pn",text:Re.label||Re.p.n}),At("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>c.toggle(Ee)})))}),x.push(oe)}for(let oe of Y.rows)x.push(Nn(oe));Y.rows.length||x.push(se("p",{class:"cv-hint",text:"Nothing to measure between these."})),P.length===1&&P[0].kind!=="part"&&x.push(se("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}d.textContent="",d.append(...x),d.hidden=!x.length||t==="none",oo()}function ia(){let x=[...d.querySelectorAll(".cv-mr")].map(P=>P.children[0].textContent+"	"+P.children[1].textContent).join(`
`);navigator.clipboard?.writeText(x).catch(()=>{})}function oo(){let x=s.clientWidth,P=s.clientHeight,B="",Y=L?C.map(oe=>oe.p):c.selection.filter(oe=>oe.kind==="point").map(oe=>new c.THREE.Vector3(...oe.p));if(qt){let[oe,Ee]=qt.map(Be=>c.toScreen(Be));B+=`<line x1="${oe[0]}" y1="${oe[1]}" x2="${Ee[0]}" y2="${Ee[1]}"/>`,h.textContent=Wn(qt[0].distanceTo(qt[1]))+" "+Un(),h.style.left=(oe[0]+Ee[0])/2+"px",h.style.top=(oe[1]+Ee[1])/2+"px"}h.hidden=!qt;for(let oe of Y){let[Ee,Be]=c.toScreen(oe);B+=`<circle cx="${Ee}" cy="${Be}" r="4.5"/>`}u.setAttribute("viewBox",`0 0 ${x||1} ${P||1}`),u.innerHTML=B}function ao(x=!L){x&&gn?.stop(),L=x,Sn(w.measure,L),s.classList.toggle("cv-measuring",L),C.length=0,L&&c.clearSelection(),Li()}c.on("frame",()=>{th(),(qt||C.length||c.selection.some(x=>x.kind==="point"))&&oo()}),c.on("selection",()=>{Li(),js(),hs(),rn({event:"selection",selection:c.selection})}),c.on("tap",x=>{if(le(),tn?.arming)return tn.at(x.x,x.y);if(L){let B=c.pointAt(x.x,x.y,x.shift);if(!B)return;C.length>=2&&(C.length=0),C.push(B),Li();return}if(t==="none")return;let P=c.pickAt(x.x,x.y);if(!Ue?.module?.tap?.(P,x)){if(!P){c.clearSelection();return}c.toggle(P),aa(c.items[P.k])}}),c.on("select",x=>{x&&(e.onSelect?.(x),rn({event:"select",part:x}))}),c.on("menu",x=>{if(le(),t==="none")return;let P=c.pickAt(x.x,x.y),B=P&&c.items[P.k],Y=P&&c.entity(P),oe=s.getBoundingClientRect(),Ee=c.selection,Be=new Set(Ee.map(st=>st.k));B&&Be.add(B.k);let Re=[];if(B){let st=Be.size>1?`${Be.size} parts`:B.label||B.p.n;Re.push(ge(`${c.under?"Show":"Hide"} ${st}${c.under?" again":""}`,"Y",()=>{for(let Nt of Be)c.items[Nt].on=c.under;kn(),le()})),Re.push(ge(`Isolate ${st}`,"Shift+I",()=>{le(),c.setSeeThrough(c.items.filter(Nt=>c.shown(Nt)&&!Be.has(Nt.k)).map(Nt=>Nt.k),!0)})),Re.push(ge(`Make ${st} see-through`,"Shift+T",()=>{le(),c.setSeeThrough([...Be],!0)})),c.under||Re.push(ge(`Show only ${st}`,"",()=>{for(let Nt of c.items)Nt.on=Be.has(Nt.k);kn(),le(),c.fit()})),tn&&Re.push(ge("Write a note here","",()=>{le(),tn.at(x.x,x.y)})),Re.push(ge("Select the whole part","",()=>{c.setSelection([{k:B.k,kind:"part"}]),le()})),Y&&Y.kind==="face"&&Y.type==="p"&&Re.push(ge("Section through this face","",()=>{le(),qs(Y)})),Y&&(Y.n||Y.d)&&Re.push(ge("Look at this face","N",()=>{le(),sa(Y)}))}c.items.some(st=>st.see)&&Re.push(ge("Leave isolate / see-through","Esc",()=>{c.clearSeeThrough(),le()})),Re.push(ge("Show all parts","Shift+Y",()=>{Rs(),le()})),Ee.length&&Re.push(ge("Clear the selection","Space",()=>{c.clearSelection(),le()})),c.state.axis!=="off"&&Re.push(ge("No section","Alt+0",()=>{un("off"),le()})),Le=se("div",{class:"cv-pop cv-ctx",role:"menu"},...Re),Le.style.maxHeight=oe.height-10+"px",s.append(Le),Le.style.left=Math.max(4,Math.min(x.x-oe.left,oe.width-Le.offsetWidth-6))+"px",Le.style.top=Math.max(4,Math.min(x.y-oe.top,oe.height-Le.offsetHeight-6))+"px"});function sa(x,P=!1){let B=x.n||x.d||x.a&&x.b&&x.b.clone().sub(x.a).normalize();if(!B)return!1;let Y=P?-1:1;return c.view([Y*B.x,Y*B.y,Y*B.z],!0),!0}function li(){let x=c.selection[c.selection.length-1]||c.hovered,P=x&&c.entity(x),B=x&&JSON.stringify(x),Y=JSON.stringify(c.getState().q),oe=!!yt&&yt.key===B&&yt.q===Y&&!yt.flip;if(!P||!sa(P,oe))return yt=null,hn("Select or point at a flat face, a cylinder or a straight edge, then press N");yt={key:B,q:JSON.stringify(c.getState().q),flip:oe}}function qs(x){c.section({normal:x.n.toArray(),at:x.n.dot(x.o),flip:!0})}function ra(){let x=c.selection.map(P=>c.entity(P)).find(P=>P&&P.kind==="face"&&P.type==="p");x?qs(x):hn("Select a flat face first")}let lo=0;function hn(x,P){m.textContent=x,P&&m.append(At(P[0],null,{onclick:()=>{m.hidden=!0,P[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(lo),lo=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},P?6e3:2600)}let Rn=[],wi=null;function xl(x){return Mt!=="kin"||!c.bodies.length?(x.p.g||"").split("/").filter(Boolean):[(c.items[x.k].listedWith||c.bodies[0]).n]}function br(){if(!ze)return;ze.textContent="";let x=se("div",{class:"cv-mh"},se("b",{text:"Pose"}),At("Home","Every joint back to the pose in the file",{onclick:()=>{c.resetPose(),br()}}));ze.append(x);for(let P of c.joints){let B=P.type==="slide"?Un():"\xB0",Y=P.type==="slide"?.5:1,oe=se("input",{type:"number",step:Y,value:+P.q.toFixed(1),"aria-label":P.n+" "+B,class:"cv-num"}),Ee=se("input",{type:"range",min:P.lo,max:P.hi,step:Y,value:P.q,"aria-label":P.n});Ee.oninput=()=>{c.setJoint(P.body,+Ee.value),oe.value=+(+Ee.value).toFixed(1)},oe.onchange=()=>{c.setJoint(P.body,+oe.value),Ee.value=oe.value},ze.append(se("label",{class:"cv-sl cv-joint","data-tip":`${P.body}: ${P.lo} to ${P.hi}${B}`},se("span",{text:P.n}),Ee,oe,se("span",{class:"cv-u",text:B})))}}function oa(x){Mt=x,Sn(w.treeType,x==="type"),Sn(w.treeKin,x==="kin"),c.model&&yl(c.model)}function yl(x){if(w.modeBox){let Y=!!c.bodies.length;w.modeBox.hidden=!Y,w.treeTitle.hidden=Y,!Y&&Mt==="kin"&&(Mt="type",Sn(w.treeType,!0),Sn(w.treeKin,!1))}w.pose&&(w.pose.hidden=!c.joints.length);for(let Y of c.items)Y.row=null,Y.visBtn=null;if(!Se)return;if(wi={name:x.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Rn=[wi],Mt==="kin")for(let Y of c.bodies){if(!c.items.some(Ee=>(Ee.listedWith||c.bodies[0])===Y))continue;let oe={name:Y.n,kids:new Map,leaves:[],open:!1,up:wi,depth:1};wi.kids.set(Y.n,oe),Rn.push(oe)}for(let Y of c.items){let oe=wi;for(let Ee of xl(Y)){if(!oe.kids.has(Ee)){let Be={name:Ee,kids:new Map,leaves:[],open:!1,up:oe,depth:oe.depth+1};oe.kids.set(Ee,Be),Rn.push(Be)}oe=oe.kids.get(Ee)}oe.leaves.push(Y),Y.node=oe}let P=Y=>Y.all=Y.leaves.concat(...[...Y.kids.values()].map(P));if(P(wi),c.items.length<=60)for(let Y of Rn)Y.open=!0;Se.textContent="";let B=se("ul",{role:"group"});Se.append(B),bl(wi,B),Oe.hidden=c.items.length<15,Oe.value="",$e&&($e.hidden=!0),Se.hidden=!1,w.expand.hidden=Rn.length<2,w.expand.textContent=Rn.slice(1).every(Y=>Y.open)?"Collapse":"Expand",js()}function bl(x,P){let B=At(x.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+x.name,"aria-expanded":String(x.open)}),Y=At("","Show or hide "+x.name,{class:"vis"}),oe=se("span",{class:"nm grp",text:x.name,"data-tip":"Click: select all of it. Double-click: open or close"}),Ee=At("only","Show only "+x.name,{class:"only"}),Be=se("div",{class:"row",role:"treeitem"},B,Y,oe,se("span",{class:"ct",text:x.all.length}),Ee),Re=se("ul",{role:"group",hidden:!x.open});P.append(se("li",{},Be,Re)),Object.assign(x,{row:Be,vis:Y,tw:B,ul:Re,drawn:!1}),x.fill=()=>{if(!x.drawn){x.drawn=!0;for(let st of x.kids.values())bl(st,Re);for(let st of x.leaves)_l(st,Re);Ys(),js()}},x.open&&x.fill(),B.onclick=()=>Xs(x,!x.open),Y.onclick=()=>{let st=!x.all.every(c.shown);for(let Nt of x.all)Nt.on=st!==c.under;kn()},oe.onclick=()=>c.setSelection(x.all.filter(c.shown).map(st=>({k:st.k,kind:"part"}))),oe.ondblclick=()=>Xs(x,!x.open),Ee.onclick=()=>{for(let st of c.items)st.on=!1;for(let st of x.all)st.on=!0;kn(),c.fit()}}function _l(x,P){let B=At("","Show or hide this part",{class:"vis"}),Y=se("span",{class:"sw"});Y.style.background=x.p.c;let oe=se("span",{class:"nm",text:x.label}),Ee=At("only","Show only this part",{class:"only"}),Be=se("div",{class:"row",role:"treeitem"},se("span",{class:"tw leaf","aria-hidden":"true"}),B,Y,oe,Ee);P.append(se("li",{},Be)),x.row=Be,x.visBtn=B,B.onclick=()=>{x.on=!x.on,kn()},oe.onclick=Re=>{let st={k:x.k,kind:"part"};Re.shiftKey||Re.metaKey||Re.ctrlKey?c.toggle(st):c.setSelection([st])},Ee.onclick=()=>{for(let Re of c.items)Re.on=!1;x.on=!0,kn(),c.fit()},Be.onpointerenter=()=>{c.shown(x)&&c.hover({k:x.k,kind:"part"})},Be.onpointerleave=()=>c.hover(null),co(B,c.shown(x))}let co=(x,P,B)=>{x&&(x.innerHTML=P||B?En.eye:En.shut,x.classList.toggle("off",!P),x.classList.toggle("some",!!B&&!P),x.setAttribute("aria-pressed",String(!!P)))};function Xs(x,P){x.open=P,P&&x.fill(),x.ul.hidden=!P,x.tw.textContent=P?"\u25BE":"\u25B8",x.tw.setAttribute("aria-expanded",String(P))}function Ys(){for(let x of c.items)co(x.visBtn,c.shown(x));for(let x of Rn)if(x.vis){let P=x.all.filter(c.shown).length;co(x.vis,P===x.all.length,P>0)}}function kn(){c.refresh(),Ys()}function As(){c.setUnder(!c.under)||hn("Nothing is hidden, so there is nothing upside down")}function _r(){if(!w.flip)return;let x=c.under?c.items.filter(P=>!P.on).length:0;Sn(w.flip,c.under),n.classList.toggle("cv-isunder",c.under),w.under.hidden=!c.under,w.under.textContent=`Upside down: ${x} hidden ${x===1?"part":"parts"}. Y shows the selected one again.`}c.on("side",x=>{m.hidden=!0,_r(),Ys(),x==="empty"&&hn("Nothing is hidden any more: back the right way up")});let Ht={undo:[],redo:[],last:"",busy:!1},Cs=()=>{let x="";for(let P of c.items)x+=P.on?P.see?"S":"1":P.see?"s":"0";return x};function ih(){if(Ht.busy||!c.items.length)return;let x=Cs();x!==Ht.last&&(Ht.last.length===x.length&&(Ht.undo.push(Ht.last),Ht.undo.length>200&&Ht.undo.shift(),Ht.redo=[]),Ht.last=x,$n())}function bn(){Ht.undo=[],Ht.redo=[],Ht.last=Cs(),$n()}function $n(){w.undoVis&&(w.undoVis.disabled=!Ht.undo.length,w.redoVis.disabled=!Ht.redo.length)}function Zs(x){let P=x?Ht.redo:Ht.undo,B=x?Ht.undo:Ht.redo;if(!P.length)return hn(x?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");B.push(Ht.last);let Y=P.pop();Ht.busy=!0,c.items.forEach((oe,Ee)=>{oe.on=Y[Ee]==="1"||Y[Ee]==="S",oe.see=Y[Ee]==="S"||Y[Ee]==="s"}),c.refresh(),Ys(),Ht.busy=!1,Ht.last=Y,$n()}function js(){let x=new Set(c.selection.map(P=>P.k));for(let P of c.items)P.row?.classList.toggle("sel",x.has(P.k))}function aa(x){if(!x?.node||!Se)return;let P=[];for(let B=x.node;B;B=B.up)P.unshift(B);for(let B of P)B.open||Xs(B,!0);x.row?.scrollIntoView({block:"nearest"})}let Rs=()=>{c.showAll(),kn()},Js=()=>Rn.slice(1).filter(x=>!Oe.value.trim()||x.match),ho=()=>Js().length>0&&Js().every(x=>x.open),la=()=>{w.expand.textContent=ho()?"Collapse":"Expand"};function sh(x){let P=x.trim().toLowerCase().split(/\s+/).filter(Boolean);x=P.join(" ");for(let Y of Rn)Y.match=!1;for(let Y of c.items){let oe=(Y.label+" "+xl(Y).join(" ")).toLowerCase();if(Y.hit=P.every(Ee=>oe.includes(Ee)),Y.hit&&x){let Ee=[];for(let Be=Y.node;Be;Be=Be.up)Ee.unshift(Be);for(let Be of Ee)Be.match=!0,Be.open||Xs(Be,!0)}}for(let Y of c.items)Y.row&&(Y.row.parentNode.hidden=!Y.hit);for(let Y of Rn)Y.row&&Y!==wi&&(Y.row.parentNode.hidden=!!x&&!Y.match);let B=!!x&&!c.items.some(Y=>Y.hit);$e.hidden=!B,Se.hidden=B,$e.textContent=`No part matches \u201C${x}\u201D`,la()}function hs(){let x=c.state;Sn(w.sec,x.axis!=="off");let P=(B,Y)=>B&&B.setAttribute("aria-checked",String(!!Y));if(P(Ie,x.ortho),P(je,x.edges),P(Qe,x.tangent),Qe&&(Qe.disabled=!x.edges),P(j,x.photo),P(ie,_),Gt&&(P(Gt,Tn()),P(Tt,xe)),Me&&(Me.value=x.explode,Ne.textContent=Math.round(x.explode*100)+"%"),He)for(let B of He.children){let Y=B.dataset.ax,oe=Y===x.axis||Y==="off"&&x.axis==="off";Sn(B,oe),Y!=="off"&&(B.textContent=(oe&&x.flip?"\u2212":"")+Y.toUpperCase())}if(pe)for(let B of pe.children)B.classList.toggle("on",+B.dataset.i===x.preset);if(nt){let B=x.axis!=="off",[Y,oe]=c.cutRange;nt.disabled=ft.disabled=!B,B?(nt.value=(x.at-Y)/(oe-Y),document.activeElement!==ft&&(ft.value=+x.at.toFixed(3))):ft.value=""}Ae&&(Ae.disabled=!c.selection.some(B=>B.kind==="face"&&c.entity(B)?.type==="p")),De?.firstChild.classList.toggle("on",x.axis!=="off"),Ke?.firstChild.classList.toggle("on",x.photo||x.explode>0||_||!x.edges)}c.on("change",()=>{c.moving||(hs(),us(),ih(),_r())});let wl=0,ti=!1;function us(){!e.hash||ti||!c.model||ct||(clearTimeout(wl),wl=setTimeout(()=>{let x=c.getState(),P=new URLSearchParams(location.hash.slice(1));P.set("view",btoa(JSON.stringify(x)).replace(/=+$/,""));for(let B of["preset","module","ms"])P.delete(B);if(Je?.active)P.delete("view"),P.set("preset",Je.active);else if(Ue?.current){P.set("module",Ue.current);let B=Ue.state();Object.keys(B).length&&P.set("ms",btoa(unescape(encodeURIComponent(JSON.stringify(B)))))}try{history.replaceState(history.state,"","#"+P.toString())}catch{}},400))}function ca(){try{let x=new URLSearchParams(location.hash.slice(1)).get("view");return x?JSON.parse(atob(x)):null}catch{return null}}let da=()=>new URLSearchParams(location.hash.slice(1)).get("m"),wr=x=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=x,r.firstChild.hidden=!0},ha=(x="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=x},ua=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof fs<"u"&&(fs.hidden=!0)},In=(x,P)=>new URL(x,P||location.href).href,Di=x=>(x/1048576).toFixed(x<10485760?1:0)+" MB",fs=se("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},se("i"));s.append(fs);function fa(x="Loading\u2026",P=null){if(!c.model)return ha(x);fs.hidden=!1,fs.dataset.tip=x,fs.classList.toggle("cv-indet",P===null),fs.firstChild.style.width=P===null?"":Math.max(3,P*100).toFixed(1)+"%"}let Ml=(x,P)=>{(x>2e6||c.model)&&fa(P?`Loading ${Di(x)} of ${Di(P)}\u2026`:`Loading ${Di(x)}\u2026`,P?x/P:null)},Sl=8e6;async function y(x){let P=E.get(x);P||(P={p:jo(x,Ml).then(oe=>Nd(oe,x))},P.p.catch(()=>E.delete(x))),E.delete(x),E.set(x,P);let B=(await P.p).model;P.m=B,P.tris=B._tris||0;let Y=0;for(let[oe,Ee]of[...E.entries()].reverse())Y+=Ee.tris||0,Y>Sl&&Ee.m&&Ee.m!==B&&Ee.m!==v&&E.delete(oe);return B}function D(x,P,B){Je?.hold(),Ue?.hold(),v=x;let Y=!c.model;c.load(x,{keepView:P}),A=e.title||(b&&f?f.title:"")||x.title||A,F&&(F.textContent=A),t!=="full"&&A&&s.setAttribute("aria-label",A+" (3-D view)"),yl(x),X(x),bn(),ri(),tn?.forget(),gn?.load(x,b&&f?f.motions||b.motions:null);let oe=x.results?.[0]?.look;if(Y){let Be=e.hash?ca():null;Be?(ti=!0,c.setState(Be),ti=!1,kn()):e.view?I(e.view):oe&&c.view(oe)}let Ee=x._tris||0;te&&(te.textContent=[x.v?"v"+x.v:"",x.time,x.note,x.parts.length+(x.parts.length===1?" body":" bodies"),Ee>=1e5?(Ee/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),F.dataset.tip=te.textContent,te.hidden=!0),Ee>Lw&&t==="full"?(m.textContent="",m.append(se("b",{text:"Large model"}),`: ${(Ee/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${Ee>1e7?" Highlighting under the pointer is off at this size.":""} `,At("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(lo),lo=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),_&&at(),hs(),Li(),ua(),rn({event:"load",title:A,parts:x.parts.length,src:B}),dt(),n.dispatchEvent(new CustomEvent("cadview:load",{bubbles:!0,detail:{id:f?.id||"",title:A,entry:b?f:null}}))}function I(x){/^section-?[xyz]$/.test(x)?c.section({axis:x.slice(-1)}):/^preset-?\d+$/.test(x)?c.preset(+x.replace(/\D/g,"")-1):c.view(x)}function X(x){pe&&(pe.textContent="",x.views?.length&&pe.append(se("i",{text:"From the file"})),(x.views||[]).forEach((P,B)=>pe.append(ge(P.n||"Section "+(B+1),B<9?String(B+1):"",()=>{R(),c.preset(B)},{"data-i":B}))))}async function me(x){if(typeof x!="string"||!(e.maxMB>0))return;let P=0;try{P=+(await fetch(x,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!P||P<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(B=>r.lastChild.append(At(`Load the 3-D model (${Di(P)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:B}))),r.classList.remove("cv-gate"))}async function Ce(x,P=!1){let B=++k;try{if(await me(x),B!==k)return;fa();let Y=typeof x=="string"?x:x&&x.name||"",oe=await Nd(await jo(x,Ml),Y);if(B!==k)return;oe.kind==="index"?(b={...oe.index,base:typeof x=="string"?In(x):location.href},Xe(),await qe(da()||e.model||b.models[0].id)):(b=null,f=null,g=typeof x=="string"?In(x):"",G&&(G.hidden=!0,F.hidden=!1),H&&(H.hidden=!0,ce.hidden=!0),D(oe.model,P,Y))}catch(Y){B===k&&Ye("This model could not be loaded: "+Y.message),console.error(Y)}}function Ye(x){c.model?(fs.hidden=!0,hn(x)):wr(x)}function Xe(){if(G){G.textContent="",G.hidden=b.models.length<2;for(let x of b.models)G.append(At(x.title||x.id,"Open "+(x.title||x.id),{"data-id":x.id,"aria-pressed":"false",onclick:()=>qe(x.id)}))}}async function qe(x,P){let B=b.models.find(Re=>Re.id===x)||b.models[0],Y=!!f&&f.id===B.id,oe=B.versions||[{v:1,file:B.file}],Ee=oe.find(Re=>Re.v===P)||oe[oe.length-1],Be=++k;fa(`Loading v${Ee.v}${Ee.name?" \xB7 "+Ee.name:""}\u2026`);try{let Re=await y(In(Ee.file,b.base));if(Be!==k)return;let st=Y?c.selection.map(wt=>({...wt,n:c.items[wt.k]?.p.n})):[];f=B,Re.v=Re.v??Ee.v,Re.note=Re.note||Ee.note||"",Re.time=Re.time||Ee.time||"";let Nt=c.model&&!Y?c.cam.R:0;if(D(Re,!!v||!!e.hash&&!!ca()),Nt&&(c.cam.R>2*Nt||c.cam.R<Nt/2)&&(c.section(null),c.view(Re.results?.[0]?.look||"iso")),st.length&&c.setSelection(st.filter(wt=>c.items[wt.k]?.p.n===wt.n).map(({n:wt,...Zi})=>Zi)),W&&ke(oe,Ee.v),G)for(let wt of G.children)Sn(wt,wt.dataset.id===B.id);if(G&&F){F.hidden=!G.hidden&&A===(B.title||B.id);for(let wt of G.children)wt.dataset.tip=wt.dataset.id===B.id?F.dataset.tip:"Open "+wt.textContent}if(e.hash&&b.models.length>1&&da()!==B.id){let wt=new URLSearchParams(location.hash.slice(1));wt.set("m",B.id);for(let Zi of["view","module","ms","preset"])wt.delete(Zi);location.hash=wt.toString()}}catch(Re){Be===k&&Ye("This model could not be loaded: "+Re.message)}}function ke(x,P){let B=x.find(oe=>oe.v===P),Y=x.length>1&&P===x[x.length-1].v;W.textContent=`v${P}${B?.name?" \xB7 "+B.name:""}${Y?" (newest)":""} \u25BE`,W.dataset.tip=(B?.note?B.note+" \xB7 ":"")+(B?.time?B.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",H.hidden=x.length<2,ce.hidden=x.length<2,ie&&(ie.hidden=x.length<2),Ze.hidden||ut()}let Ze=se("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function ut(){if(f?.versions){if(f.id==="live"&&_t)try{let x=await fetch(In("versions",In(_t)),{cache:"no-store"});x.ok&&(f.versions=await x.json())}catch{}Ze.textContent="";for(let x of[...f.versions].reverse()){let P=se("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(x.v===v?.v),"data-tip":[x.note,x.time].filter(Boolean).join(" \xB7 "),onclick:()=>{bt(!1),x.v!==v?.v&&qe(f.id,x.v)}},x.thumb?se("img",{src:In(x.thumb,b.base),alt:"",loading:"lazy",decoding:"async"}):se("i",{class:"cv-vnone",text:"v"+x.v}),se("b",{text:`v${x.v}`}),se("span",{text:x.name||""}));Ze.append(P)}}}function bt(x=Ze.hidden){Ze.hidden=!x,W?.setAttribute("aria-expanded",String(x)),Sn(W,x),x&&ut().then(()=>Ze.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let lt=x=>{if(!f?.versions)return;let P=f.versions,B=P.findIndex(Y=>Y.v===v.v)+x;B>=0&&B<P.length&&qe(f.id,P[B].v)};async function at(){if(!_){c.compare(null);return}let x=M;if(f?.versions){let B=f.versions,Y=B.findIndex(oe=>oe.v===v.v);x=Y>0?await y(In(B[Y-1].file,b.base)):null}let P=c.compare(x);te&&P&&(te.innerHTML=Cw(te.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${P.added} new or changed (green)</span>, <span class="del">${P.removed} as they were (red)</span>`),te&&(te.hidden=!P)}let it=()=>{!ce||ce.hidden||(_=!_,Sn(ce,_),at(),hs())},_t=null;function Ut(x){_t=x;let P=new EventSource(x),B=0;return P.addEventListener("model",async Y=>{let oe=JSON.parse(Y.data);B++;let Ee=null;try{let st=await fetch(In("versions",In(x)),{cache:"no-store"});st.ok&&(Ee=await st.json())}catch{}if(Array.isArray(Ee)&&Ee.length&&t==="full")return E.delete(In(oe.file,In(x))),b={models:[{id:"live",title:e.title||"",versions:Ee}],base:In(x)},p.hidden=!0,qe("live",oe.v);let Be=await y(In(oe.file));M=v,Be.v=oe.v,Be.time=oe.time,Be.note=oe.note||Be.note;let Re=c.selection.map(st=>({...st,n:c.items[st.k]?.p.n}));D(Be,!!c.model),c.setSelection(Re.filter(st=>c.items[st.k]?.p.n===st.n).map(({n:st,...Nt})=>Nt)),ce&&B>1&&(ce.hidden=!1,ie&&(ie.hidden=!1)),p.hidden=!0}),P.addEventListener("log",Y=>{let oe=JSON.parse(Y.data);oe.level==="error"&&(p.textContent=oe.text,p.hidden=!1,ua())}),P.onerror=()=>{te&&!te.textContent.includes("(server stopped?)")&&(te.textContent+=" (server stopped?)",te.hidden=!1)},P}if(t==="full"){ce.onclick=it,s.append(Ze),Ze.addEventListener("wheel",B=>{Math.abs(B.deltaY)>Math.abs(B.deltaX)&&Ze.scrollWidth>Ze.clientWidth&&(Ze.scrollLeft+=B.deltaY,B.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",B=>{!Ze.hidden&&!Ze.contains(B.target)&&!W.contains(B.target)&&bt(!1)},!0),w.showAll.onclick=Rs,w.expand.onclick=()=>{let B=!ho();for(let Y of Js())Xs(Y,B);la()},Oe.oninput=()=>sh(Oe.value);let x=(B,Y)=>{if(we.classList.toggle("closed",!B),Sn(w.parts,B),w.parts.setAttribute("aria-expanded",String(B)),Y)try{localStorage.setItem("cadview.parts",B?"1":"0")}catch{}};w.parts.onclick=()=>x(we.classList.contains("closed"),!0);let P=!1;try{P=localStorage.getItem("cadview.parts")==="1"}catch{}x(P&&n.clientWidth>760)}function un(x){if(x==="off")return c.section(null);x===c.state.axis?(c.flipCut(),c.faceCut()):c.section({axis:x})}let yt=null;function Vt(x){if(t==="none"||cs||/^(INPUT|TEXTAREA|SELECT)$/.test(x.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||x.key===" "&&x.target.tagName==="BUTTON")return;let P=x.key.length===1?x.key.toLowerCase():x.key,B=x.shiftKey,Y=x.code,oe=x.ctrlKey||x.metaKey,Ee={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[x.key],Be;if(oe){if(P==="z"||P==="y")return x.preventDefault(),Zs(P==="y"||B);if(!Ee)return;if(B){let Re=s.clientHeight*.1;Be=()=>c.pan(-Ee[0]*Re,-Ee[1]*Re)}else{let Re=5*Math.PI/180;Be=()=>c.turn(Ee[0]*Re,Ee[1]*Re)}}else if(x.altKey)Be={KeyX:()=>un("x"),KeyY:()=>un("y"),KeyZ:()=>un("z"),KeyG:()=>c.ghostStep(),Digit0:()=>un("off")}[Y];else if(B&&Ag[Y])Be=()=>{c.section(null),c.view(Ag[Y])};else if(Ee){let Re=(B?90:15)*Math.PI/180;Be=()=>c.turn(Ee[0]*Re,Ee[1]*Re)}else B?Be={" ":()=>gn?.toggle(),z:()=>c.zoom(.8),n:()=>c.snap(),y:Rs,t:ci,i:Ui,s:()=>Ws(),x:()=>ks(De),v:()=>ks(gt),"?":()=>cn(),"{":()=>lt(-1),"}":()=>lt(1)}[P]:/^[1-9]$/.test(P)&&c.model?.views?.[+P-1]?Be=()=>c.preset(+P-1):Be={f:()=>c.fit(),n:li,z:()=>c.zoom(1.25),w:()=>{c.zoomBox(!0),hn("Drag a box to zoom to (Esc to cancel)")},y:Fn,s:()=>ps(),"[":()=>t==="full"&&ao()," ":()=>{c.clearSelection(),L&&(C.length=0,Li())},o:()=>c.setOrtho(!c.state.ortho),e:()=>c.setEdges(!c.state.edges),g:()=>c.setPhoto(!c.state.photo),c:()=>it(),r:()=>ds(),Enter:()=>{dn.hidden||Ws()},PageUp:()=>lt(-1),PageDown:()=>lt(1),Escape:()=>{Ze.hidden?c.zoomBoxArmed?c.zoomBox(!1):Le?le():K?R():tn?.busy?tn.cancel():ln.hidden?dn.hidden?L&&C.length?(C.length=0,Li()):L?ao(!1):c.items.some(Re=>Re.see)?c.clearSeeThrough():c.selection.length?c.clearSelection():(Je?.active||Ue?.current)&&Fe():ds(!1):cn(!1):bt(!1)},",":()=>c.roll(15*Math.PI/180),".":()=>c.roll(-15*Math.PI/180),"+":()=>c.zoom(.85),"=":()=>c.zoom(.85),"-":()=>c.zoom(1/.85),"?":()=>cn()}[P];Be&&(x.preventDefault(),Be())}let Zt=()=>new Set(c.selection.map(x=>x.k));function Fn(){let x=Zt();if(!x.size)return hn("Select a part, face or edge first, then press Y");for(let P of x)c.items[P].on=c.under;kn()}function ci(){let x=Zt();if(!x.size)return hn("Select a part, face or edge first, then press Shift+T");let P=![...x].every(B=>c.items[B].see);c.setSeeThrough([...x],P),c.clearSelection()}function Ui(){if(c.items.some(P=>P.see))return c.clearSeeThrough();let x=Zt();if(!x.size)return hn("Select a part, face or edge first, then press Shift+I");c.setSeeThrough(c.items.filter(P=>c.shown(P)&&!x.has(P.k)).map(P=>P.k),!0)}function ks(x){if(!x)return;let P=x.firstChild;P.getAttribute("aria-pressed")!=="true"&&P.click()}let Ni=null;s.addEventListener("pointermove",x=>{Ni={x:x.clientX,y:x.clientY}});function ps(){let x=s.getBoundingClientRect();c.emit("menu",Ni||{x:x.left+x.width/2,y:x.top+x.height/2})}window.addEventListener("keydown",Vt);let ms=()=>c.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ms),new MutationObserver(ms).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",x=>{x.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",x=>{x.preventDefault(),s.classList.remove("cv-drop");let P=x.dataTransfer.files[0];P&&Ce(P)});function rn(x){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(x))},"*")}catch{}}let di=()=>Iu(c.selection.map(x=>c.entity(x)).filter(Boolean));window.addEventListener("message",async x=>{if(x.source!==window.parent||!x.data||!x.data.cadview)return;let P=x.data.cadview,B=oe=>x.source.postMessage({cadview:{id:P.id,result:oe}},x.origin==="null"?"*":x.origin),Y={view:oe=>I(oe),section:oe=>c.section(oe),explode:oe=>c.setExplode(oe),edges:oe=>c.setEdges(oe),tangent:oe=>c.setTangent(oe),photo:oe=>c.setPhoto(oe),ortho:oe=>c.setOrtho(oe),only:oe=>{c.only(oe),kn()},showAll:Rs,select:oe=>c.select(oe),getState:()=>c.getState(),setState:oe=>c.setState(oe),preset:oe=>oe?Je.open(oe):Je.close(),presets:()=>Je.list,module:oe=>oe?Ue?.open(oe.id||oe,oe.state):Fe(),modules:()=>Ue?.available().map(oe=>oe.id)||[],selection:()=>c.selection,measure:()=>di().rows,snapshot:async oe=>{gn?.stop();let Ee=await fl(c,oe||{});return{width:Ee.width,height:Ee.height,pxPerUnit:Ee.pxPerUnit,png:await Ee.blob.arrayBuffer(),ids:Ee.ids&&Ee.ids.buffer}}};if(Y[P.do])try{B(await Y[P.do](P.arg))}catch(oe){B({error:oe.message})}}),c.theme();let Fi={viewer:c,modules:Ue,presets:Je,motion:gn,cube:Pe,undoVis:Zs,open:Ce,live:Ut,snapshot:x=>fl(c,x),show:qe,toggleShot:ds,applyView:I,measure:di,sketchMode:Ws,sketch:null};if(e.src?Ce(e.src).then(()=>{e.live&&Ut(e.live)}):e.live?Ut(e.live):e.sketch||wr(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[x,P]=e.sketch.split("/");x&&P&&Ws(x,P)}return Fi}var kg=(n,e)=>(rf(),Cg(n,e));function $E(n,e={}){return e.bare||console.warn('cadview: createViewer() is the engine alone: no parts list, sections, show/hide or measuring. For a page people use: <cad-view ui="full">, mountApp(), or `python -m cadview page`. Pass { bare: true } if the engine alone is what you want.'),Ud(n,e)}function rf(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=of,document.head.append(n)}var Ig="http://127.0.0.1:8779",Kd=n=>n!=null&&n!=="0"&&n!=="false";function Pg(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:Kd(n("edges")),tangent:Kd(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:Kd(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?Ig:n("sketchpad")||void 0,preset:n("preset")||void 0,module:n("module")||void 0,presets:n("presets")||void 0,studies:n("studies")?Object.fromEntries(n("studies").split(",").map(e=>e.split(":",1).concat(e.slice(e.indexOf(":")+1)))):void 0,sketch:n("sketch")||void 0}}function Lg(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:Ig;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;rf(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=Pg(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=kg(this,{...Lg(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var Rg=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;rf();let e=new URLSearchParams(location.search),t=Pg(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=kg(n,{...Lg(t,!0),hash:!i||Kd(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Rg):Rg());export{jo as bytesOf,$E as createViewer,kg as mountApp,Nd as parse,fl as snapshot};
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

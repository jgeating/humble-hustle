var ag=Object.defineProperty;var lg=(n,e)=>{for(var t in e)ag(n,t,{get:e[t],enumerable:!0})};var Xu=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system,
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
`;var xu={};lg(xu,{ACESFilmicToneMapping:()=>ko,AdditiveBlending:()=>Ba,AlwaysStencilFunc:()=>wr,BackSide:()=>bn,Box3:()=>mn,BufferAttribute:()=>tn,BufferGeometry:()=>un,CatmullRomCurve3:()=>To,Color:()=>Mt,ColorManagement:()=>Ot,ConeGeometry:()=>Ia,CylinderGeometry:()=>Ao,DataTexture:()=>_o,DecrementWrapStencilOp:()=>Ya,DirectionalLight:()=>nr,DoubleSide:()=>On,EdgesGeometry:()=>Sr,Float32BufferAttribute:()=>Zt,FloatType:()=>Si,FrontSide:()=>wi,Group:()=>yn,HemisphereLight:()=>Cr,IncrementWrapStencilOp:()=>$a,InstancedMesh:()=>Ea,KeepStencilOp:()=>Di,Line:()=>So,LineBasicMaterial:()=>Mo,LineMaterial:()=>lr,LineSegments:()=>Ta,LineSegments2:()=>ps,LineSegmentsGeometry:()=>Ki,LinearSRGBColorSpace:()=>Ui,Matrix4:()=>St,Mesh:()=>jt,MeshBasicMaterial:()=>Fi,MeshDepthMaterial:()=>Co,MeshNormalMaterial:()=>Da,MeshPhysicalMaterial:()=>Tr,MeshStandardMaterial:()=>Qs,NoToneMapping:()=>Mi,NormalBlending:()=>ks,NotEqualStencilFunc:()=>Lo,OrthographicCamera:()=>Ps,PCFSoftShadowMap:()=>Ro,PMREMGenerator:()=>ar,PerspectiveCamera:()=>Nn,Plane:()=>pi,PlaneGeometry:()=>Ji,Points:()=>Aa,PointsMaterial:()=>Eo,Quaternion:()=>ci,Raycaster:()=>Rr,ReplaceStencilOp:()=>or,SRGBColorSpace:()=>Gn,Scene:()=>Ks,ShaderMaterial:()=>di,SphereGeometry:()=>Er,Triangle:()=>_i,TubeGeometry:()=>Pa,Vector2:()=>pt,Vector3:()=>j,Vector4:()=>qt,WebGLRenderTarget:()=>Ni,WebGLRenderer:()=>Fo});var Mc="171";var Tf=0,Rh=1,Af=2;var kh=1,Ro=2,cs=3,wi=0,bn=1,On=2,Ls=0,ks=1,Ba=2,Ih=3,Ph=4,Cf=5,Js=100,Rf=101,kf=102,If=103,Pf=104,Lf=200,Df=201,Uf=202,Nf=203,Xl=204,ql=205,Ff=206,Of=207,Bf=208,zf=209,Hf=210,Vf=211,Gf=212,Wf=213,Xf=214,Sc=0,Ec=1,Tc=2,br=3,Ac=4,Cc=5,Rc=6,kc=7,Lh=0,qf=1,$f=2,Mi=0,Yf=1,Zf=2,jf=3,ko=4,Jf=5,Kf=6,Qf=7;var Dh=300,kr=301,Ir=302,Ic=303,Pc=304,za=306,$l=1e3,js=1001,Yl=1002,mi=1003,ep=1004;var Ha=1005;var $i=1006,Lc=1007;var sr=1008;var ds=1009,Uh=1010,Nh=1011,Io=1012,Dc=1013,rr=1014,Si=1015,Po=1016,Uc=1017,Nc=1018,Pr=1020,Fh=35902,Oh=1021,Bh=1022,zi=1023,zh=1024,Hh=1025,yr=1026,_r=1027,Fc=1028,Oc=1029,Vh=1030,Bc=1031;var zc=1033,Va=33776,Ga=33777,Wa=33778,Xa=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,Xc=36196,qc=37492,$c=37496,Yc=37808,Zc=37809,jc=37810,Jc=37811,Kc=37812,Qc=37813,ed=37814,td=37815,nd=37816,id=37817,sd=37818,rd=37819,od=37820,ad=37821,qa=36492,ld=36494,cd=36495,Gh=36283,dd=36284,hd=36285,ud=36286;var pa=2300,Zl=2301,Wl=2302,_h=2400,wh=2401,Mh=2402;var tp=3200,np=3201;var fd=0,ip=1,Ds="",Gn="srgb",Ui="srgb-linear",ma="linear",Qt="srgb";var Di=7680,or=7681;var $a=34055,Ya=34056;var Lo=517;var wr=519,sp=512,rp=513,op=514,Wh=515,ap=516,lp=517,cp=518,dp=519,jl=35044;var Xh="300 es",ls=2e3,ga=2001,Is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,go=Math.PI/180,xo=180/Math.PI;function Cs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function qh(n,e){return(n%e+e)%e}function dg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function hg(n,e,t){return n!==e?(t-n)/(e-n):0}function ha(n,e,t){return(1-t)*n+t*e}function ug(n,e,t,i){return ha(n,e,1-Math.exp(-t*i))}function fg(n,e=1){return e-Math.abs(qh(n,e*2)-e)}function pg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function gg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vg(n,e){return n+Math.random()*(e-n)}function xg(n){return n*(.5-Math.random())}function yg(n){n!==void 0&&(qu=n);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bg(n){return n*go}function _g(n){return n*xo}function wg(n){return(n&n-1)===0&&n!==0}function Mg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Eg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),p=o((e-i)/2),m=r((i-e)/2),c=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*d,l*p,a*h);break;case"YZY":n.set(l*p,a*u,l*d,a*h);break;case"ZXZ":n.set(l*d,l*p,a*u,a*h);break;case"XZX":n.set(a*u,l*c,l*m,a*h);break;case"YXY":n.set(l*m,a*u,l*c,a*h);break;case"ZYZ":n.set(l*c,l*m,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $h={DEG2RAD:go,RAD2DEG:xo,generateUUID:Cs,clamp:It,euclideanModulo:qh,mapLinear:dg,inverseLerp:hg,lerp:ha,damp:ug,pingpong:fg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:vg,randFloatSpread:xg,seededRandom:yg,degToRad:bg,radToDeg:_g,isPowerOfTwo:wg,ceilPowerOfTwo:Mg,floorPowerOfTwo:Sg,setQuaternionFromProperEuler:Eg,normalize:Kt,denormalize:qi},pt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],u=i[4],d=i[7],p=i[2],m=i[5],c=i[8],y=s[0],g=s[3],f=s[6],w=s[1],S=s[4],_=s[7],B=s[2],D=s[5],F=s[8];return r[0]=o*y+a*w+l*B,r[3]=o*g+a*S+l*D,r[6]=o*f+a*_+l*F,r[1]=h*y+u*w+d*B,r[4]=h*g+u*S+d*D,r[7]=h*f+u*_+d*F,r[2]=p*y+m*w+c*B,r[5]=p*g+m*S+c*D,r[8]=p*f+m*_+c*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-i*r*u+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],d=u*o-a*h,p=a*l-u*r,m=h*r-o*l,c=t*d+i*p+s*m;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/c;return e[0]=d*y,e[1]=(s*h-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=p*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(i*l-h*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Zd.makeScale(e,t)),this}rotate(e){return this.premultiply(Zd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zd=new At;function Yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hp(){let n=va("canvas");return n.style.display="block",n}var $u={};function Lr(n){n in $u||($u[n]=!0,console.warn(n))}function up(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function fp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Yu=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let n={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qt&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ui]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:Qt,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}var Ot=Tg();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var no,Jl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{no===void 0&&(no=va("canvas")),no.width=e.width,no.height=e.height;let i=no.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=no}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rs(t[i]/255)*255):t[i]=Rs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ag=0,xa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jd(s[o].image)):r.push(jd(s[o]))}else r=jd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function jd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cg=0,gi=class n extends Is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=js,s=js,r=$i,o=sr,a=zi,l=ds,h=n.DEFAULT_ANISOTROPY,u=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Cs(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $l:e.x=e.x-Math.floor(e.x);break;case js:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $l:e.y=e.y-Math.floor(e.y);break;case js:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=Dh;gi.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],u=l[4],d=l[8],p=l[1],m=l[5],c=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-y)<.01&&Math.abs(c-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+y)<.1&&Math.abs(c+g)<.1&&Math.abs(h+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,_=(m+1)/2,B=(f+1)/2,D=(u+p)/4,F=(d+y)/4,U=(c+g)/4;return S>_&&S>B?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=D/i,r=F/i):_>B?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=D/s,r=U/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=F/r,s=U/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-c)*(g-c)+(d-y)*(d-y)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(g-c)/w,this.y=(d-y)/w,this.z=(p-u)/w,this.w=Math.acos((h+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends Is{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new gi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends gi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],p=r[o+0],m=r[o+1],c=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=c,e[t+3]=y;return}if(d!==y||l!==p||h!==m||u!==c){let g=1-a,f=l*p+h*m+u*c+d*y,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let B=Math.sqrt(S),D=Math.atan2(B,f*w);g=Math.sin(g*D)/B,a=Math.sin(a*D)/B}let _=a*w;if(l=l*g+p*_,h=h*g+m*_,u=u*g+c*_,d=d*g+y*_,g===1-a){let B=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=B,h*=B,u*=B,d*=B}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o],p=r[o+1],m=r[o+2],c=r[o+3];return e[t]=a*c+u*d+l*m-h*p,e[t+1]=l*c+u*p+h*d-a*m,e[t+2]=h*c+u*m+a*p-l*d,e[t+3]=u*c-a*d-l*p-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),u=a(s/2),d=a(r/2),p=l(i/2),m=l(s/2),c=l(r/2);switch(o){case"XYZ":this._x=p*u*d+h*m*c,this._y=h*m*d-p*u*c,this._z=h*u*c+p*m*d,this._w=h*u*d-p*m*c;break;case"YXZ":this._x=p*u*d+h*m*c,this._y=h*m*d-p*u*c,this._z=h*u*c-p*m*d,this._w=h*u*d+p*m*c;break;case"ZXY":this._x=p*u*d-h*m*c,this._y=h*m*d+p*u*c,this._z=h*u*c+p*m*d,this._w=h*u*d-p*m*c;break;case"ZYX":this._x=p*u*d-h*m*c,this._y=h*m*d+p*u*c,this._z=h*u*c-p*m*d,this._w=h*u*d+p*m*c;break;case"YZX":this._x=p*u*d+h*m*c,this._y=h*m*d+p*u*c,this._z=h*u*c-p*m*d,this._w=h*u*d-p*m*c;break;case"XZY":this._x=p*u*d-h*m*c,this._y=h*m*d-p*u*c,this._z=h*u*c+p*m*d,this._w=h*u*d+p*m*c;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],u=t[6],d=t[10],p=i+a+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-i*h,this._z=r*u+o*h+i*l-s*a,this._w=o*u-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,p=Math.sin(t*u)/h;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*h+o*d-a*u,this.y=i+l*u+a*h-r*d,this.z=s+l*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jd.copy(this).projectOnVector(e),this.sub(Jd)}reflect(e){return this.sub(Jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jd=new j,ju=new ci,mn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gi):Gi.fromBufferAttribute(r,o),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),vl.subVectors(this.max,sa),io.subVectors(e.a,sa),so.subVectors(e.b,sa),ro.subVectors(e.c,sa),Ws.subVectors(so,io),Xs.subVectors(ro,so),mr.subVectors(io,ro);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-mr.z,mr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,mr.z,0,-mr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-mr.y,mr.x,0];return!Kd(t,io,so,ro,vl)||(t=[1,0,0,0,1,0,0,0,1],!Kd(t,io,so,ro,vl))?!1:(xl.crossVectors(Ws,Xs),t=[xl.x,xl.y,xl.z],Kd(t,io,so,ro,vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ms=[new j,new j,new j,new j,new j,new j,new j,new j],Gi=new j,gl=new mn,io=new j,so=new j,ro=new j,Ws=new j,Xs=new j,mr=new j,sa=new j,vl=new j,xl=new j,gr=new j;function Kd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gr.fromArray(n,r);let a=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),l=e.dot(gr),h=t.dot(gr),u=i.dot(gr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var Rg=new mn,ra=new j,Qd=new j,vi=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Rg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ra,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(Qd)),this.expandByPoint(ra.copy(e.center).sub(Qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ss=new j,eh=new j,yl=new j,qs=new j,th=new j,bl=new j,nh=new j,Mr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){eh.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),qs.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=qs.dot(this.direction),l=-qs.dot(yl),h=qs.lengthSq(),u=Math.abs(1-o*o),d,p,m,c;if(u>0)if(d=o*l-a,p=o*a-l,c=r*u,d>=0)if(p>=-c)if(p<=c){let y=1/u;d*=y,p*=y,m=d*(d+o*p+2*a)+p*(o*d+p+2*l)+h}else p=r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+h;else p=-r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+h;else p<=-c?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+h):p<=c?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+h):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+h);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(eh).addScaledVector(yl,p),m}intersectSphere(e,t){Ss.subVectors(e.center,this.origin);let i=Ss.dot(this.direction),s=Ss.dot(Ss)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(i=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(i=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,i,s,r){th.subVectors(t,e),bl.subVectors(i,e),nh.crossVectors(th,bl);let o=this.direction.dot(nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qs.subVectors(this.origin,e);let l=a*this.direction.dot(bl.crossVectors(qs,bl));if(l<0)return null;let h=a*this.direction.dot(th.cross(qs));if(h<0||l+h>o)return null;let u=-a*qs.dot(nh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,o,a,l,h,u,d,p,m,c,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,u,d,p,m,c,y,g)}set(e,t,i,s,r,o,a,l,h,u,d,p,m,c,y,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=h,f[6]=u,f[10]=d,f[14]=p,f[3]=m,f[7]=c,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/oo.setFromMatrixColumn(e,0).length(),r=1/oo.setFromMatrixColumn(e,1).length(),o=1/oo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*u,m=o*d,c=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=h,t[1]=m+c*h,t[5]=p-y*h,t[9]=-a*l,t[2]=y-p*h,t[6]=c+m*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,m=l*d,c=h*u,y=h*d;t[0]=p+y*a,t[4]=c*a-m,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-c,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,m=l*d,c=h*u,y=h*d;t[0]=p-y*a,t[4]=-o*d,t[8]=c+m*a,t[1]=m+c*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,m=o*d,c=a*u,y=a*d;t[0]=l*u,t[4]=c*h-m,t[8]=p*h+y,t[1]=l*d,t[5]=y*h+p,t[9]=m*h-c,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*h,c=a*l,y=a*h;t[0]=l*u,t[4]=y-p*d,t[8]=c*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=m*d+c,t[10]=p-y*d}else if(e.order==="XZY"){let p=o*l,m=o*h,c=a*l,y=a*h;t[0]=l*u,t[4]=-d,t[8]=h*u,t[1]=p*d+y,t[5]=o*u,t[9]=m*d-c,t[2]=c*d-m,t[6]=a*u,t[10]=y*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,Ig)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),$s.crossVectors(i,yi),$s.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),$s.crossVectors(i,yi)),$s.normalize(),_l.crossVectors(yi,$s),s[0]=$s.x,s[4]=_l.x,s[8]=yi.x,s[1]=$s.y,s[5]=_l.y,s[9]=yi.y,s[2]=$s.z,s[6]=_l.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],u=i[1],d=i[5],p=i[9],m=i[13],c=i[2],y=i[6],g=i[10],f=i[14],w=i[3],S=i[7],_=i[11],B=i[15],D=s[0],F=s[4],U=s[8],E=s[12],b=s[1],z=s[5],$=s[9],W=s[13],X=s[2],oe=s[6],Y=s[10],ce=s[14],ie=s[3],Ce=s[7],Ae=s[11],Oe=s[15];return r[0]=o*D+a*b+l*X+h*ie,r[4]=o*F+a*z+l*oe+h*Ce,r[8]=o*U+a*$+l*Y+h*Ae,r[12]=o*E+a*W+l*ce+h*Oe,r[1]=u*D+d*b+p*X+m*ie,r[5]=u*F+d*z+p*oe+m*Ce,r[9]=u*U+d*$+p*Y+m*Ae,r[13]=u*E+d*W+p*ce+m*Oe,r[2]=c*D+y*b+g*X+f*ie,r[6]=c*F+y*z+g*oe+f*Ce,r[10]=c*U+y*$+g*Y+f*Ae,r[14]=c*E+y*W+g*ce+f*Oe,r[3]=w*D+S*b+_*X+B*ie,r[7]=w*F+S*z+_*oe+B*Ce,r[11]=w*U+S*$+_*Y+B*Ae,r[15]=w*E+S*W+_*ce+B*Oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],u=e[2],d=e[6],p=e[10],m=e[14],c=e[3],y=e[7],g=e[11],f=e[15];return c*(+r*l*d-s*h*d-r*a*p+i*h*p+s*a*m-i*l*m)+y*(+t*l*m-t*h*p+r*o*p-s*o*m+s*h*u-r*l*u)+g*(+t*h*d-t*a*m-r*o*d+i*o*m+r*a*u-i*h*u)+f*(-s*a*u-t*l*d+t*a*p+s*o*d-i*o*p+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],d=e[9],p=e[10],m=e[11],c=e[12],y=e[13],g=e[14],f=e[15],w=d*g*h-y*p*h+y*l*m-a*g*m-d*l*f+a*p*f,S=c*p*h-u*g*h-c*l*m+o*g*m+u*l*f-o*p*f,_=u*y*h-c*d*h+c*a*m-o*y*m-u*a*f+o*d*f,B=c*d*l-u*y*l-c*a*p+o*y*p+u*a*g-o*d*g,D=t*w+i*S+s*_+r*B;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=w*F,e[1]=(y*p*r-d*g*r-y*s*m+i*g*m+d*s*f-i*p*f)*F,e[2]=(a*g*r-y*l*r+y*s*h-i*g*h-a*s*f+i*l*f)*F,e[3]=(d*l*r-a*p*r-d*s*h+i*p*h+a*s*m-i*l*m)*F,e[4]=S*F,e[5]=(u*g*r-c*p*r+c*s*m-t*g*m-u*s*f+t*p*f)*F,e[6]=(c*l*r-o*g*r-c*s*h+t*g*h+o*s*f-t*l*f)*F,e[7]=(o*p*r-u*l*r+u*s*h-t*p*h-o*s*m+t*l*m)*F,e[8]=_*F,e[9]=(c*d*r-u*y*r-c*i*m+t*y*m+u*i*f-t*d*f)*F,e[10]=(o*y*r-c*a*r+c*i*h-t*y*h-o*i*f+t*a*f)*F,e[11]=(u*a*r-o*d*r-u*i*h+t*d*h+o*i*m-t*a*m)*F,e[12]=B*F,e[13]=(u*y*s-c*d*s+c*i*p-t*y*p-u*i*g+t*d*g)*F,e[14]=(c*a*s-o*y*s-c*i*l+t*y*l+o*i*g-t*a*g)*F,e[15]=(o*d*s-u*a*s+u*i*l-t*d*l-o*i*p+t*a*p)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+i,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,u=o+o,d=a+a,p=r*h,m=r*u,c=r*d,y=o*u,g=o*d,f=a*d,w=l*h,S=l*u,_=l*d,B=i.x,D=i.y,F=i.z;return s[0]=(1-(y+f))*B,s[1]=(m+_)*B,s[2]=(c-S)*B,s[3]=0,s[4]=(m-_)*D,s[5]=(1-(p+f))*D,s[6]=(g+w)*D,s[7]=0,s[8]=(c+S)*F,s[9]=(g-w)*F,s[10]=(1-(p+y))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=oo.set(s[0],s[1],s[2]).length(),o=oo.set(s[4],s[5],s[6]).length(),a=oo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wi.copy(this);let h=1/r,u=1/o,d=1/a;return Wi.elements[0]*=h,Wi.elements[1]*=h,Wi.elements[2]*=h,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=d,Wi.elements[9]*=d,Wi.elements[10]*=d,t.setFromRotationMatrix(Wi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ls){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),m,c;if(a===ls)m=-(o+r)/(o-r),c=-2*o*r/(o-r);else if(a===ga)m=-o/(o-r),c=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=c,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ls){let l=this.elements,h=1/(t-e),u=1/(i-s),d=1/(o-r),p=(t+e)*h,m=(i+s)*u,c,y;if(a===ls)c=(o+r)*d,y=-2*d;else if(a===ga)c=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-c,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},oo=new j,Wi=new St,kg=new j(0,0,0),Ig=new j(1,1,1),$s=new j,_l=new j,yi=new j,Ju=new St,Ku=new ci,Yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,Qu=new j,ao=new ci,Es=new St,wl=new j,oa=new j,Lg=new j,Dg=new ci,ef=new j(1,0,0),tf=new j(0,1,0),nf=new j(0,0,1),sf={type:"added"},Ug={type:"removed"},lo={type:"childadded",child:null},ih={type:"childremoved",child:null},Fn=class n extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Yi,i=new ci,s=new j(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new At}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wl.copy(e):wl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(oa,wl,this.up):Es.lookAt(wl,oa,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(Es),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),lo.child=e,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Es.multiply(e.parent.matrixWorld)),e.applyMatrix4(Es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),m=o(e.animations),c=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),c.length>0&&(i.nodes=c)}return i.object=s,i;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new j(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new j,Ts=new j,sh=new j,As=new j,co=new j,ho=new j,rf=new j,rh=new j,oh=new j,ah=new j,lh=new qt,ch=new qt,dh=new qt,_i=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xi.subVectors(e,t),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xi.subVectors(s,t),Ts.subVectors(i,t),sh.subVectors(e,t);let o=Xi.dot(Xi),a=Xi.dot(Ts),l=Xi.dot(sh),h=Ts.dot(Ts),u=Ts.dot(sh),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(h*l-a*u)*p,c=(o*u-a*l)*p;return r.set(1-m-c,c,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(o,As.y),l.addScaledVector(a,As.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return lh.setScalar(0),ch.setScalar(0),dh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,i),dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(ch,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(e,t,i,s){return Xi.subVectors(i,t),Ts.subVectors(e,t),Xi.cross(Ts).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Xi.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;co.subVectors(s,i),ho.subVectors(r,i),rh.subVectors(e,i);let l=co.dot(rh),h=ho.dot(rh);if(l<=0&&h<=0)return t.copy(i);oh.subVectors(e,s);let u=co.dot(oh),d=ho.dot(oh);if(u>=0&&d<=u)return t.copy(s);let p=l*d-u*h;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(co,o);ah.subVectors(e,r);let m=co.dot(ah),c=ho.dot(ah);if(c>=0&&m<=c)return t.copy(r);let y=m*h-l*c;if(y<=0&&h>=0&&c<=0)return a=h/(h-c),t.copy(i).addScaledVector(ho,a);let g=u*c-m*d;if(g<=0&&d-u>=0&&m-c>=0)return rf.subVectors(r,s),a=(d-u)/(d-u+(m-c)),t.copy(s).addScaledVector(rf,a);let f=1/(g+y+p);return o=y*f,a=p*f,t.copy(i).addScaledVector(co,o).addScaledVector(ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ot.workingColorSpace){if(e=qh(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=hh(o,r,e+1/3),this.g=hh(o,r,e),this.b=hh(o,r,e-1/3)}return Ot.toWorkingColorSpace(this,s),this}setStyle(e,t=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let i=mp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return Ot.fromWorkingColorSpace(ei.copy(this),e),Math.round(It(ei.r*255,0,255))*65536+Math.round(It(ei.g*255,0,255))*256+Math.round(It(ei.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Gn){Ot.fromWorkingColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ys),this.setHSL(Ys.h+e,Ys.s+t,Ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ys),e.getHSL(Ml);let i=ha(Ys.h,Ml.h,t),s=ha(Ys.s,Ml.s,t),r=ha(Ys.l,Ml.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Mt;Mt.NAMES=mp;var Ng=0,Zi=class extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ks,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==ql&&(i.blendDst=this.blendDst),this.blendEquation!==Js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fi=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xn=new j,Sl=new pt,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jl,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var ba=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _a=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Zt=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fg=0,Li=new St,uh=new Fn,uo=new j,bi=new mn,aa=new mn,Un=new j,un=class n extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?_a:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new At().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,i){return Li.makeTranslation(e,t,i),this.applyMatrix4(Li),this}scale(e,t,i){return Li.makeScale(e,t,i),this.applyMatrix4(Li),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(bi.min,aa.min),bi.expandByPoint(Un),Un.addVectors(bi.max,aa.max),bi.expandByPoint(Un)):(bi.expandByPoint(aa.min),bi.expandByPoint(aa.max))}bi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Un.fromBufferAttribute(a,h),l&&(uo.fromBufferAttribute(e,h),Un.add(uo)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new j,l[U]=new j;let h=new j,u=new j,d=new j,p=new pt,m=new pt,c=new pt,y=new j,g=new j;function f(U,E,b){h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,b),p.fromBufferAttribute(r,U),m.fromBufferAttribute(r,E),c.fromBufferAttribute(r,b),u.sub(h),d.sub(h),m.sub(p),c.sub(p);let z=1/(m.x*c.y-c.x*m.y);isFinite(z)&&(y.copy(u).multiplyScalar(c.y).addScaledVector(d,-m.y).multiplyScalar(z),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-c.x).multiplyScalar(z),a[U].add(y),a[E].add(y),a[b].add(y),l[U].add(g),l[E].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,E=w.length;U<E;++U){let b=w[U],z=b.start,$=b.count;for(let W=z,X=z+$;W<X;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let S=new j,_=new j,B=new j,D=new j;function F(U){B.fromBufferAttribute(s,U),D.copy(B);let E=a[U];S.copy(E),S.sub(B.multiplyScalar(B.dot(E))).normalize(),_.crossVectors(D,E);let z=_.dot(l[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,z)}for(let U=0,E=w.length;U<E;++U){let b=w[U],z=b.start,$=b.count;for(let W=z,X=z+$;W<X;W+=3)F(e.getX(W+0)),F(e.getX(W+1)),F(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new j,r=new j,o=new j,a=new j,l=new j,h=new j,u=new j,d=new j;if(e)for(let p=0,m=e.count;p<m;p+=3){let c=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,c),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,c),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,g),a.add(u),l.add(u),h.add(u),i.setXYZ(c,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,l){let h=a.array,u=a.itemSize,d=a.normalized,p=new h.constructor(l.length*u),m=0,c=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*u;for(let f=0;f<u;f++)p[c++]=h[m++]}return new tn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let p=h[u],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,p=h.length;d<p;d++){let m=h[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new St,vr=new Mr,El=new vi,af=new j,Tl=new j,Al=new j,Cl=new j,fh=new j,Rl=new j,lf=new j,kl=new j,jt=class extends Fn{constructor(e=new un,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],d=r[l];u!==0&&(fh.fromBufferAttribute(d,e),o?Rl.addScaledVector(fh,u):Rl.addScaledVector(fh.sub(t),u))}t.add(Rl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(r),vr.copy(e.ray).recast(e.near),!(El.containsPoint(vr.origin)===!1&&(vr.intersectSphere(El,af)===null||vr.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(of.copy(r).invert(),vr.copy(e.ray).applyMatrix4(of),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let c=0,y=p.length;c<y;c++){let g=p[c],f=o[g.materialIndex],w=Math.max(g.start,m.start),S=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=w,B=S;_<B;_+=3){let D=a.getX(_),F=a.getX(_+1),U=a.getX(_+2);s=Il(this,f,e,i,h,u,d,D,F,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let c=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let g=c,f=y;g<f;g+=3){let w=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);s=Il(this,o,e,i,h,u,d,w,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let c=0,y=p.length;c<y;c++){let g=p[c],f=o[g.materialIndex],w=Math.max(g.start,m.start),S=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let _=w,B=S;_<B;_+=3){let D=_,F=_+1,U=_+2;s=Il(this,f,e,i,h,u,d,D,F,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let c=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=c,f=y;g<f;g+=3){let w=g,S=g+1,_=g+2;s=Il(this,o,e,i,h,u,d,w,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Og(n,e,t,i,s,r,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===wi,a),l===null)return null;kl.copy(a),kl.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(kl);return h<t.near||h>t.far?null:{distance:h,point:kl.clone(),object:n}}function Il(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,Tl),n.getVertexPosition(l,Al),n.getVertexPosition(h,Cl);let u=Og(n,e,t,i,Tl,Al,Cl,lf);if(u){let d=new j;_i.getBarycoord(lf,Tl,Al,Cl,d),s&&(u.uv=_i.getInterpolatedAttribute(s,a,l,h,d,new pt)),r&&(u.uv1=_i.getInterpolatedAttribute(r,a,l,h,d,new pt)),o&&(u.normal=_i.getInterpolatedAttribute(o,a,l,h,d,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new j,materialIndex:0};_i.getNormal(Tl,Al,Cl,p.normal),u.face=p,u.barycoord=d}return u}var bo=class n extends un{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],d=[],p=0,m=0;c("z","y","x",-1,-1,i,t,e,o,r,0),c("z","y","x",1,-1,i,t,-e,o,r,1),c("x","z","y",1,1,e,i,t,s,o,2),c("x","z","y",1,-1,e,i,-t,s,o,3),c("x","y","z",1,-1,e,t,i,s,r,4),c("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function c(y,g,f,w,S,_,B,D,F,U,E){let b=_/F,z=B/U,$=_/2,W=B/2,X=D/2,oe=F+1,Y=U+1,ce=0,ie=0,Ce=new j;for(let Ae=0;Ae<Y;Ae++){let Oe=Ae*z-W;for(let Ye=0;Ye<oe;Ye++){let ct=Ye*b-$;Ce[y]=ct*w,Ce[g]=Oe*S,Ce[f]=X,h.push(Ce.x,Ce.y,Ce.z),Ce[y]=0,Ce[g]=0,Ce[f]=D>0?1:-1,u.push(Ce.x,Ce.y,Ce.z),d.push(Ye/F),d.push(1-Ae/U),ce+=1}}for(let Ae=0;Ae<U;Ae++)for(let Oe=0;Oe<F;Oe++){let Ye=p+Oe+oe*Ae,ct=p+Oe+oe*(Ae+1),se=p+(Oe+1)+oe*(Ae+1),ae=p+(Oe+1)+oe*Ae;l.push(Ye,ct,ae),l.push(ct,se,ae),ie+=6}a.addGroup(m,ie,E),m+=ie,p+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Dr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=Dr(n[t]);for(let s in i)e[s]=i[s]}return e}function Bg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Za={clone:Dr,merge:ti},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wa=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ls}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zs=new j,cf=new pt,df=new pt,Nn=class extends wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,cf,df),t.subVectors(df,cf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fo=-90,po=1,ec=class extends Fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(fo,po,e,t);s.layers=this.layers,this.add(s);let r=new Nn(fo,po,e,t);r.layers=this.layers,this.add(r);let o=new Nn(fo,po,e,t);o.layers=this.layers,this.add(o);let a=new Nn(fo,po,e,t);a.layers=this.layers,this.add(a);let l=new Nn(fo,po,e,t);l.layers=this.layers,this.add(l);let h=new Nn(fo,po,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===ls)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,p,m),e.xr.enabled=c,i.texture.needsPMREMUpdate=!0}},Ma=class extends gi{constructor(e,t,i,s,r,o,a,l,h,u){e=e!==void 0?e:[],t=t!==void 0?t:kr,super(e,t,i,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ma(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$i}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bo(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Ls});r.uniforms.tEquirect.value=t;let o=new jt(s,r),a=t.minFilter;return t.minFilter===sr&&(t.minFilter=$i),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};var Ks=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},nc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},li=new j,ji=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var _o=class extends gi{constructor(e=null,t=1,i=1,s,r,o,a,l,h=mi,u=mi,d,p){super(null,o,a,l,h,u,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new St,hf=new St,Pl=[],uf=new mn,Vg=new St,la=new jt,ca=new vi,Ea=class extends jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),uf.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),ca.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),hf.multiplyMatrices(i,mo),la.matrixWorld=hf,la.raycast(e,Pl);for(let o=0,a=Pl.length;o<a;o++){let l=Pl[o];l.instanceId=r,l.object=this,t.push(l)}Pl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _o(new Float32Array(s*this.count),s,this.count,Fc,Si));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ph=new j,Gg=new j,Wg=new At,pi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ph.subVectors(i,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ph),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wg.getNormalMatrix(e),s=this.coplanarPoint(ph).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new vi,Ll=new j,wo=class{constructor(e=new pi,t=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ls){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],c=s[9],y=s[10],g=s[11],f=s[12],w=s[13],S=s[14],_=s[15];if(i[0].setComponents(l-r,p-h,g-m,_-f).normalize(),i[1].setComponents(l+r,p+h,g+m,_+f).normalize(),i[2].setComponents(l+o,p+u,g+c,_+w).normalize(),i[3].setComponents(l-o,p-u,g-c,_-w).normalize(),i[4].setComponents(l-a,p-d,g-y,_-S).normalize(),t===ls)i[5].setComponents(l+a,p+d,g+y,_+S).normalize();else if(t===ga)i[5].setComponents(a,d,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ll.x=s.normal.x>0?e.max.x:e.min.x,Ll.y=s.normal.y>0?e.max.y:e.min.y,Ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mo=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new j,sc=new j,ff=new St,da=new Mr,Dl=new vi,mh=new j,pf=new j,So=class extends Fn{constructor(e=new un,t=new Mo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ic.fromBufferAttribute(t,s-1),sc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ic.distanceTo(sc);e.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;ff.copy(s).invert(),da.copy(e.ray).applyMatrix4(ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),c=Math.min(u.count,o.start+o.count);for(let y=m,g=c-1;y<g;y+=h){let f=u.getX(y),w=u.getX(y+1),S=Ul(this,e,da,l,f,w);S&&t.push(S)}if(this.isLineLoop){let y=u.getX(c-1),g=u.getX(m),f=Ul(this,e,da,l,y,g);f&&t.push(f)}}else{let m=Math.max(0,o.start),c=Math.min(p.count,o.start+o.count);for(let y=m,g=c-1;y<g;y+=h){let f=Ul(this,e,da,l,y,y+1);f&&t.push(f)}if(this.isLineLoop){let y=Ul(this,e,da,l,c-1,m);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ul(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(ic.fromBufferAttribute(o,s),sc.fromBufferAttribute(o,r),t.distanceSqToSegment(ic,sc,mh,pf)>i)return;mh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(mh);if(!(l<e.near||l>e.far))return{distance:l,point:pf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var mf=new j,gf=new j,Ta=class extends So{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)mf.fromBufferAttribute(t,s),gf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mf.distanceTo(gf);e.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Eo=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vf=new St,Sh=new Mr,Nl=new vi,Fl=new j,Aa=class extends Fn{constructor(e=new un,t=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;vf.copy(s).invert(),Sh.copy(e.ray).applyMatrix4(vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let c=p,y=m;c<y;c++){let g=h.getX(c);Fl.fromBufferAttribute(d,g),xf(Fl,g,l,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let c=p,y=m;c<y;c++)Fl.fromBufferAttribute(d,c),xf(Fl,c,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xf(n,e,t,i,s,r,o){let a=Sh.distanceSqToPoint(n);if(a<t){let l=new j;Sh.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yn=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ca=class extends gi{constructor(e,t,i,s,r,o,a,l,h,u=yr){if(u!==yr&&u!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===yr&&(i=rr),i===void 0&&u===_r&&(i=Pr),super(null,s,r,o,a,l,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mi,this.minFilter=l!==void 0?l:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,m=(o-u)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pt:new j);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new j,s=[],r=[],o=[],a=new j,l=new St;for(let m=0;m<=e;m++){let c=m/e;s[m]=this.getTangentAt(c,new j)}r[0]=new j,o[0]=new j;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),p<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let c=Math.acos(It(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,c))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(It(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let c=1;c<=e;c++)r[c].applyMatrix4(l.makeRotationAxis(s[c],m*c)),o[c].crossVectors(s[c],r[c])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ra=class extends Oi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pt){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=h-this.aY;l=p*u-m*d+this.aX,h=p*d+m*u+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends Ra{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,u,d){let p=(o-r)/h-(a-r)/(h+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;p*=u,m*=u,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ol=new j,gh=new jh,vh=new jh,xh=new jh,To=class extends Oi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new j){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(Ol.subVectors(s[0],s[1]).add(s[0]),h=Ol);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ol.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ol),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,c=Math.pow(h.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(u),m);y<1e-4&&(y=1),c<1e-4&&(c=y),g<1e-4&&(g=y),gh.initNonuniformCatmullRom(h.x,d.x,p.x,u.x,c,y,g),vh.initNonuniformCatmullRom(h.y,d.y,p.y,u.y,c,y,g),xh.initNonuniformCatmullRom(h.z,d.z,p.z,u.z,c,y,g)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(h.x,d.x,p.x,u.x,this.tension),vh.initCatmullRom(h.y,d.y,p.y,u.y,this.tension),xh.initCatmullRom(h.z,d.z,p.z,u.z,this.tension));return i.set(gh.calc(l),vh.calc(l),xh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Xg(n,e){let t=1-n;return t*t*e}function qg(n,e){return 2*(1-n)*n*e}function $g(n,e){return n*n*e}function ua(n,e,t,i){return Xg(n,e)+qg(n,t)+$g(n,i)}function Yg(n,e){let t=1-n;return t*t*t*e}function Zg(n,e){let t=1-n;return 3*t*t*n*e}function jg(n,e){return 3*(1-n)*n*n*e}function Jg(n,e){return n*n*n*e}function fa(n,e,t,i,s){return Yg(n,e)+Zg(n,t)+jg(n,i)+Jg(n,s)}var oc=class extends Oi{constructor(e=new pt,t=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pt){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fa(e,s.x,r.x,o.x,a.x),fa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Oi{constructor(e=new j,t=new j,i=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new j){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fa(e,s.x,r.x,o.x,a.x),fa(e,s.y,r.y,o.y,a.y),fa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Oi{constructor(e=new pt,t=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Oi{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Oi{constructor(e=new pt,t=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pt){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Oi{constructor(e=new j,t=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new j){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y),ua(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pt){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(yf(a,l.x,h.x,u.x,d.x),yf(a,l.y,h.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pt().fromArray(s))}return this}},Kg=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:To,CubicBezierCurve:oc,CubicBezierCurve3:ac,EllipseCurve:Ra,LineCurve:lc,LineCurve3:cc,QuadraticBezierCurve:dc,QuadraticBezierCurve3:ka,SplineCurve:hc});var Ao=class n extends un{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],m=[],c=0,y=[],g=i/2,f=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2));function w(){let _=new j,B=new j,D=0,F=(t-e)/i;for(let U=0;U<=r;U++){let E=[],b=U/r,z=b*(t-e)+e;for(let $=0;$<=s;$++){let W=$/s,X=W*l+a,oe=Math.sin(X),Y=Math.cos(X);B.x=z*oe,B.y=-b*i+g,B.z=z*Y,d.push(B.x,B.y,B.z),_.set(oe,F,Y).normalize(),p.push(_.x,_.y,_.z),m.push(W,1-b),E.push(c++)}y.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let b=y[E][U],z=y[E+1][U],$=y[E+1][U+1],W=y[E][U+1];(e>0||E!==0)&&(u.push(b,z,W),D+=3),(t>0||E!==r-1)&&(u.push(z,$,W),D+=3)}h.addGroup(f,D,0),f+=D}function S(_){let B=c,D=new pt,F=new j,U=0,E=_===!0?e:t,b=_===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,g*b,0),p.push(0,b,0),m.push(.5,.5),c++;let z=c;for(let $=0;$<=s;$++){let X=$/s*l+a,oe=Math.cos(X),Y=Math.sin(X);F.x=E*Y,F.y=g*b,F.z=E*oe,d.push(F.x,F.y,F.z),p.push(0,b,0),D.x=oe*.5+.5,D.y=Y*.5*b+.5,m.push(D.x,D.y),c++}for(let $=0;$<s;$++){let W=B+$,X=z+$;_===!0?u.push(X,X+1,W):u.push(X+1,X,W),U+=3}h.addGroup(f,U,_===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ia=class n extends Ao{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bl=new j,zl=new j,yh=new j,Hl=new _i,Sr=class extends un{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(go*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),p={},m=[];for(let c=0;c<l;c+=3){o?(h[0]=o.getX(c),h[1]=o.getX(c+1),h[2]=o.getX(c+2)):(h[0]=c,h[1]=c+1,h[2]=c+2);let{a:y,b:g,c:f}=Hl;if(y.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),f.fromBufferAttribute(a,h[2]),Hl.getNormal(yh),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let w=0;w<3;w++){let S=(w+1)%3,_=d[w],B=d[S],D=Hl[u[w]],F=Hl[u[S]],U=`${_}_${B}`,E=`${B}_${_}`;E in p&&p[E]?(yh.dot(p[E].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(F.x,F.y,F.z)),p[E]=null):U in p||(p[U]={index0:h[w],index1:h[S],normal:yh.clone()})}}for(let c in p)if(p[c]){let{index0:y,index1:g}=p[c];Bl.fromBufferAttribute(a,y),zl.fromBufferAttribute(a,g),m.push(Bl.x,Bl.y,Bl.z),m.push(zl.x,zl.y,zl.z)}this.setAttribute("position",new Zt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ji=class n extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,u=l+1,d=e/a,p=t/l,m=[],c=[],y=[],g=[];for(let f=0;f<u;f++){let w=f*p-o;for(let S=0;S<h;S++){let _=S*d-r;c.push(_,-w,0),y.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){let S=w+h*f,_=w+h*(f+1),B=w+1+h*(f+1),D=w+1+h*f;m.push(S,_,D),m.push(_,B,D)}this.setIndex(m),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Er=class n extends un{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,u=[],d=new j,p=new j,m=[],c=[],y=[],g=[];for(let f=0;f<=i;f++){let w=[],S=f/i,_=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let B=0;B<=t;B++){let D=B/t;d.x=-e*Math.cos(s+D*r)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(s+D*r)*Math.sin(o+S*a),c.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),g.push(D+_,1-S),w.push(h++)}u.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){let S=u[f][w+1],_=u[f][w],B=u[f+1][w],D=u[f+1][w+1];(f!==0||o>0)&&m.push(S,_,D),(f!==i-1||l<Math.PI)&&m.push(_,B,D)}this.setIndex(m),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pa=class n extends un{constructor(e=new ka(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new j,l=new j,h=new pt,u=new j,d=[],p=[],m=[],c=[];y(),this.setIndex(c),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2));function y(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),w(),f()}function g(S){u=e.getPointAt(S/t,u);let _=o.normals[S],B=o.binormals[S];for(let D=0;D<=s;D++){let F=D/s*Math.PI*2,U=Math.sin(F),E=-Math.cos(F);l.x=E*_.x+U*B.x,l.y=E*_.y+U*B.y,l.z=E*_.z+U*B.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let _=1;_<=s;_++){let B=(s+1)*(S-1)+(_-1),D=(s+1)*S+(_-1),F=(s+1)*S+_,U=(s+1)*(S-1)+_;c.push(B,D,U),c.push(D,F,U)}}function w(){for(let S=0;S<=t;S++)for(let _=0;_<=s;_++)h.x=S/t,h.y=_/s,m.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Kg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},La=class extends un{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new j,r=new j;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let h=0,u=l.length;h<u;++h){let d=l[h],p=d.start,m=d.count;for(let c=p,y=p+m;c<y;c+=3)for(let g=0;g<3;g++){let f=a.getX(c+g),w=a.getX(c+(g+1)%3);s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,w),bf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let h=0;h<3;h++){let u=3*a+h,d=3*a+(h+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),bf(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Zt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Qs=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fd,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tr=class extends Qs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Da=class extends Zi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fd,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Co=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ar=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Ar{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:r=e,a=2*t-i;break;case Mh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:o=e,l=2*i-t;break;case Mh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,c=(i-t)/(s-t),y=c*c,g=y*c,f=-p*g+2*p*y-p*c,w=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*c+1,S=(-1-m)*g+(1.5+m)*y+.5*c,_=m*g-m*y;for(let B=0;B!==a;++B)r[B]=f*o[u+B]+w*o[h+B]+S*o[l+B]+_*o[d+B];return r}},pc=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=(i-t)/(s-t),d=1-u;for(let p=0;p!==a;++p)r[p]=o[h+p]*d+o[l+p]*u;return r}},mc=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(t,this.TimeBufferType),this.values=Vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Qg(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)l=!0;else{let d=a*i,p=d-i,m=d+i;for(let c=0;c!==i;++c){let y=t[d+c];if(y!==t[p+c]||y!==t[m+c]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Zl;var er=class extends Bi{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=pa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends Bi{};gc.prototype.ValueTypeName="color";var vc=class extends Bi{};vc.prototype.ValueTypeName="number";var xc=class extends Ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)ci.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ua=class extends Bi{InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Bi{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=pa;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Bi{};yc.prototype.ValueTypeName="vector";var bc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=h.length;d<p;d+=2){let m=h[d],c=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return c}return null}}},gp=new bc,_c=class{constructor(e){this.manager=e!==void 0?e:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=class extends Fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Cr=class extends Na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bh=new St,_f=new j,wf=new j,Eh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ps=class extends wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends Eh{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fa=class extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wc=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Jh="\\[\\]\\.:\\/",ev=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",tv="[^"+Jh.replace("\\.","")+"]",nv=/((?:WC+[\/:])*)/.source.replace("WC",Kh),iv=/(WCOD+)?/.source.replace("WCOD",tv),sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),ov=new RegExp("^"+nv+iv+sv+rv+"$"),av=["material","materials","bones","map"],Ah=class{constructor(e,t,i){let s=i||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},sn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ev,"")}static parseTrackName(e){let t=ov.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);av.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Ah;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var ir=class extends nc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Mf=new St,Rr=class{constructor(e,t,i=0,s=1/0){this.ray=new Mr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mf),this}intersectObject(e,t=!0,i=[]){return Ch(e,this,i,t),i.sort(Sf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ch(e[s],this,i,t);return i.sort(Sf),i}};function Sf(n,e){return n.distance-e.distance}function Ch(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],e,t,!0)}}var Ef=new j,Gl=new j,Oa=class{constructor(e=new j,t=new j){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Ef.subVectors(e,this.start),Gl.subVectors(this.end,this.start);let i=Gl.dot(Gl),r=Gl.dot(Ef)/i;return t&&(r=It(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Qh(n,e,t,i){let s=lv(i);switch(t){case Oh:return n*e;case zh:return n*e;case Hh:return n*e*2;case Fc:return n*e/s.components*s.byteLength;case Oc:return n*e/s.components*s.byteLength;case Vh:return n*e*2/s.components*s.byteLength;case Bc:return n*e*2/s.components*s.byteLength;case Bh:return n*e*3/s.components*s.byteLength;case zi:return n*e*4/s.components*s.byteLength;case zc:return n*e*4/s.components*s.byteLength;case Va:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Wc:return Math.max(n,16)*Math.max(e,8)/4;case Hc:case Gc:return Math.max(n,8)*Math.max(e,8)/2;case Xc:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case td:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ad:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qa:case ld:case cd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gh:case dd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hd:case ud:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lv(n){switch(n){case ds:case Uh:return{byteLength:1,components:1};case Io:case Nh:case Po:return{byteLength:2,components:1};case Uc:case Nc:return{byteLength:2,components:4};case rr:case Dc:case Si:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);function zp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function cv(n){let e=new WeakMap;function t(a,l){let h=a.array,u=a.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,h){let u=l.array,d=l.updateRanges;if(n.bindBuffer(h,a),d.length===0)n.bufferSubData(h,0,u);else{d.sort((m,c)=>m.start-c.start);let p=0;for(let m=1;m<d.length;m++){let c=d[p],y=d[m];y.start<=c.start+c.count+1?c.count=Math.max(c.count,y.start+y.count-c.start):(++p,d[p]=y)}d.length=p+1;for(let m=0,c=d.length;m<c;m++){let y=d[m];n.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hv=`#ifdef USE_ALPHAHASH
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
#endif`,uv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gv=`#ifdef USE_AOMAP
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
#endif`,vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xv=`#ifdef USE_BATCHING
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
#endif`,yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mv=`#ifdef USE_IRIDESCENCE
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
#endif`,Sv=`#ifdef USE_BUMPMAP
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lv=`#define PI 3.141592653589793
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
} // validated`,Dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jv=`#ifdef USE_GRADIENTMAP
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
}`,Kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tx=`uniform bool receiveShadow;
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
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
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
#endif`,lx=`struct PhysicalMaterial {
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
}`,cx=`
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,Tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,R0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,L0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,U0=`#define TOON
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
}`,N0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:dv,alphahash_pars_fragment:hv,alphamap_fragment:uv,alphamap_pars_fragment:fv,alphatest_fragment:pv,alphatest_pars_fragment:mv,aomap_fragment:gv,aomap_pars_fragment:vv,batching_pars_vertex:xv,batching_vertex:yv,begin_vertex:bv,beginnormal_vertex:_v,bsdfs:wv,iridescence_fragment:Mv,bumpmap_pars_fragment:Sv,clipping_planes_fragment:Ev,clipping_planes_pars_fragment:Tv,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Cv,color_fragment:Rv,color_pars_fragment:kv,color_pars_vertex:Iv,color_vertex:Pv,common:Lv,cube_uv_reflection_fragment:Dv,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Nv,displacementmap_vertex:Fv,emissivemap_fragment:Ov,emissivemap_pars_fragment:Bv,colorspace_fragment:zv,colorspace_pars_fragment:Hv,envmap_fragment:Vv,envmap_common_pars_fragment:Gv,envmap_pars_fragment:Wv,envmap_pars_vertex:Xv,envmap_physical_pars_fragment:nx,envmap_vertex:qv,fog_vertex:$v,fog_pars_vertex:Yv,fog_fragment:Zv,fog_pars_fragment:jv,gradientmap_pars_fragment:Jv,lightmap_pars_fragment:Kv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:ex,lights_pars_begin:tx,lights_toon_fragment:ix,lights_toon_pars_fragment:sx,lights_phong_fragment:rx,lights_phong_pars_fragment:ox,lights_physical_fragment:ax,lights_physical_pars_fragment:lx,lights_fragment_begin:cx,lights_fragment_maps:dx,lights_fragment_end:hx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:px,logdepthbuf_vertex:mx,map_fragment:gx,map_pars_fragment:vx,map_particle_fragment:xx,map_particle_pars_fragment:yx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:_x,morphinstance_vertex:wx,morphcolor_vertex:Mx,morphnormal_vertex:Sx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Tx,normal_fragment_begin:Ax,normal_fragment_maps:Cx,normal_pars_fragment:Rx,normal_pars_vertex:kx,normal_vertex:Ix,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Nx,opaque_fragment:Fx,packing:Ox,premultiplied_alpha_fragment:Bx,project_vertex:zx,dithering_fragment:Hx,dithering_pars_fragment:Vx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:qx,shadowmap_vertex:$x,shadowmask_pars_fragment:Yx,skinbase_vertex:Zx,skinning_pars_vertex:jx,skinning_vertex:Jx,skinnormal_vertex:Kx,specularmap_fragment:Qx,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:o0,uv_vertex:a0,worldpos_vertex:l0,background_vert:c0,background_frag:d0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distanceRGBA_vert:v0,distanceRGBA_frag:x0,equirect_vert:y0,equirect_frag:b0,linedashed_vert:_0,linedashed_frag:w0,meshbasic_vert:M0,meshbasic_frag:S0,meshlambert_vert:E0,meshlambert_frag:T0,meshmatcap_vert:A0,meshmatcap_frag:C0,meshnormal_vert:R0,meshnormal_frag:k0,meshphong_vert:I0,meshphong_frag:P0,meshphysical_vert:L0,meshphysical_frag:D0,meshtoon_vert:U0,meshtoon_frag:N0,points_vert:F0,points_frag:O0,shadow_vert:B0,shadow_frag:z0,sprite_vert:H0,sprite_frag:V0},Qe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},hi={basic:{uniforms:ti([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:ti([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:ti([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:ti([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:ti([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:ti([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:ti([Qe.points,Qe.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:ti([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:ti([Qe.common,Qe.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:ti([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:ti([Qe.sprite,Qe.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:ti([Qe.common,Qe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:ti([Qe.lights,Qe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};hi.physical={uniforms:ti([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var pd={r:0,b:0,g:0},Ur=new Yi,G0=new St;function W0(n,e,t,i,s,r,o){let a=new Mt(0),l=r===!0?0:1,h,u,d=null,p=0,m=null;function c(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function y(S){let _=!1,B=c(S);B===null?f(a,l):B&&B.isColor&&(f(B,1),_=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,_){let B=c(_);B&&(B.isCubeTexture||B.mapping===za)?(u===void 0&&(u=new jt(new bo(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Dr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ur.copy(_.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(Ur)),u.material.toneMapped=Ot.getTransfer(B.colorSpace)!==Qt,(d!==B||p!==B.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=B,p=B.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(h===void 0&&(h=new jt(new Ji(2,2),new di({name:"BackgroundMaterial",uniforms:Dr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=B,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Ot.getTransfer(B.colorSpace)!==Qt,B.matrixAutoUpdate===!0&&B.updateMatrix(),h.material.uniforms.uvTransform.value.copy(B.matrix),(d!==B||p!==B.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=B,p=B.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function f(S,_){S.getRGB(pd,Zh(n)),i.buffers.color.setClear(pd.r,pd.g,pd.b,_,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:y,addToRenderList:g,dispose:w}}function X0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(b,z,$,W,X){let oe=!1,Y=d(W,$,z);r!==Y&&(r=Y,h(r.object)),oe=m(b,W,$,X),oe&&c(b,W,$,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,_(b,z,$,W),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function h(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,z,$){let W=$.wireframe===!0,X=i[b.id];X===void 0&&(X={},i[b.id]=X);let oe=X[z.id];oe===void 0&&(oe={},X[z.id]=oe);let Y=oe[W];return Y===void 0&&(Y=p(l()),oe[W]=Y),Y}function p(b){let z=[],$=[],W=[];for(let X=0;X<t;X++)z[X]=0,$[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:W,object:b,attributes:{},index:null}}function m(b,z,$,W){let X=r.attributes,oe=z.attributes,Y=0,ce=$.getAttributes();for(let ie in ce)if(ce[ie].location>=0){let Ae=X[ie],Oe=oe[ie];if(Oe===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(Oe=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(Oe=b.instanceColor)),Ae===void 0||Ae.attribute!==Oe||Oe&&Ae.data!==Oe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function c(b,z,$,W){let X={},oe=z.attributes,Y=0,ce=$.getAttributes();for(let ie in ce)if(ce[ie].location>=0){let Ae=oe[ie];Ae===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(Ae=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(Ae=b.instanceColor));let Oe={};Oe.attribute=Ae,Ae&&Ae.data&&(Oe.data=Ae.data),X[ie]=Oe,Y++}r.attributes=X,r.attributesNum=Y,r.index=W}function y(){let b=r.newAttributes;for(let z=0,$=b.length;z<$;z++)b[z]=0}function g(b){f(b,0)}function f(b,z){let $=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;$[b]=1,W[b]===0&&(n.enableVertexAttribArray(b),W[b]=1),X[b]!==z&&(n.vertexAttribDivisor(b,z),X[b]=z)}function w(){let b=r.newAttributes,z=r.enabledAttributes;for(let $=0,W=z.length;$<W;$++)z[$]!==b[$]&&(n.disableVertexAttribArray($),z[$]=0)}function S(b,z,$,W,X,oe,Y){Y===!0?n.vertexAttribIPointer(b,z,$,X,oe):n.vertexAttribPointer(b,z,$,W,X,oe)}function _(b,z,$,W){y();let X=W.attributes,oe=$.getAttributes(),Y=z.defaultAttributeValues;for(let ce in oe){let ie=oe[ce];if(ie.location>=0){let Ce=X[ce];if(Ce===void 0&&(ce==="instanceMatrix"&&b.instanceMatrix&&(Ce=b.instanceMatrix),ce==="instanceColor"&&b.instanceColor&&(Ce=b.instanceColor)),Ce!==void 0){let Ae=Ce.normalized,Oe=Ce.itemSize,Ye=e.get(Ce);if(Ye===void 0)continue;let ct=Ye.buffer,se=Ye.type,ae=Ye.bytesPerElement,he=se===n.INT||se===n.UNSIGNED_INT||Ce.gpuType===Dc;if(Ce.isInterleavedBufferAttribute){let ye=Ce.data,Fe=ye.stride,ve=Ce.offset;if(ye.isInstancedInterleavedBuffer){for(let fe=0;fe<ie.locationSize;fe++)f(ie.location+fe,ye.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let fe=0;fe<ie.locationSize;fe++)g(ie.location+fe);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let fe=0;fe<ie.locationSize;fe++)S(ie.location+fe,Oe/ie.locationSize,se,Ae,Fe*ae,(ve+Oe/ie.locationSize*fe)*ae,he)}else{if(Ce.isInstancedBufferAttribute){for(let ye=0;ye<ie.locationSize;ye++)f(ie.location+ye,Ce.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ye=0;ye<ie.locationSize;ye++)g(ie.location+ye);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ye=0;ye<ie.locationSize;ye++)S(ie.location+ye,Oe/ie.locationSize,se,Ae,Oe*ae,Oe/ie.locationSize*ye*ae,he)}}else if(Y!==void 0){let Ae=Y[ce];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(ie.location,Ae);break;case 3:n.vertexAttrib3fv(ie.location,Ae);break;case 4:n.vertexAttrib4fv(ie.location,Ae);break;default:n.vertexAttrib1fv(ie.location,Ae)}}}}w()}function B(){U();for(let b in i){let z=i[b];for(let $ in z){let W=z[$];for(let X in W)u(W[X].object),delete W[X];delete z[$]}delete i[b]}}function D(b){if(i[b.id]===void 0)return;let z=i[b.id];for(let $ in z){let W=z[$];for(let X in W)u(W[X].object),delete W[X];delete z[$]}delete i[b.id]}function F(b){for(let z in i){let $=i[z];if($[b.id]===void 0)continue;let W=$[b.id];for(let X in W)u(W[X].object),delete W[X];delete $[b.id]}}function U(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:B,releaseStatesOfGeometry:D,releaseStatesOfProgram:F,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function q0(n,e,t){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function o(h,u,d){d!==0&&(n.drawArraysInstanced(i,h,u,d),t.update(u,i,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let m=0;for(let c=0;c<d;c++)m+=u[c];t.update(m,i,1)}function l(h,u,d,p){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<h.length;c++)o(h[c],u[c],p[c]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,u,0,p,0,d);let c=0;for(let y=0;y<d;y++)c+=u[y]*p[y];t.update(c,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(F){return!(F!==zi&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let U=F===Po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ds&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Si&&!U)}function l(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),c=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=c>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:c,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:B,maxSamples:D}}function Y0(n){let e=this,t=null,i=0,s=!1,r=!1,o=new pi,a=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||i!==0||s;return s=p,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,m){let c=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!s||c===null||c.length===0||r&&!g)r?u(null):h();else{let w=r?0:i,S=w*4,_=f.clippingState||null;l.value=_,_=u(c,p,S,m);for(let B=0;B!==S;++B)_[B]=t[B];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,m,c){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,c!==!0||g===null){let f=m+y*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,_=m;S!==y;++S,_+=4)o.copy(d[S]).applyMatrix4(w,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Z0(n){let e=new WeakMap;function t(o,a){return a===Ic?o.mapping=kr:a===Pc&&(o.mapping=Ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ic||a===Pc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new tc(l.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Uo=4,vp=[.125,.215,.35,.446,.526,.582],Or=20,eu=new Ps,xp=new Mt,tu=null,nu=0,iu=0,su=!1,Fr=(1+Math.sqrt(5))/2,Do=1/Fr,yp=[new j(-Fr,Do,0),new j(Fr,Do,0),new j(-Do,0,Fr),new j(Do,0,Fr),new j(0,Fr,-Do),new j(0,Fr,Do),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],ar=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tu,nu,iu),this._renderer.xr.enabled=su,e.scissorTest=!1,md(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$i,minFilter:$i,generateMipmaps:!1,type:Po,format:zi,colorSpace:Ui,depthBuffer:!1},s=bp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j0(r)),this._blurMaterial=J0(r,e,t)}return s}_compileMaterial(e){let t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,eu)}_sceneToCubeUV(e,t,i,s){let a=new Nn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(xp),u.toneMapping=Mi,u.autoClear=!1;let m=new Fi({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),c=new jt(new bo,m),y=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,y=!0):(m.color.copy(xp),y=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,l[f],0),a.lookAt(h[f],0,0)):w===1?(a.up.set(0,0,l[f]),a.lookAt(0,h[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,h[f]));let S=this._cubeSize;md(s,w*S,f>2?S:0,S,S),u.setRenderTarget(s),y&&u.render(c,a),u.render(e,a)}c.geometry.dispose(),c.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===kr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;md(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,eu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yp[(s-r-1)%yp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new jt(this._lodPlanes[s],h),p=h.uniforms,m=this._sizeLods[i]-1,c=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Or-1),y=r/c,g=isFinite(r)?1+Math.floor(u*y):Or;g>Or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Or}`);let f=[],w=0;for(let F=0;F<Or;++F){let U=F/y,E=Math.exp(-U*U/2);f.push(E),F===0?w+=E:F<g&&(w+=2*E)}for(let F=0;F<f.length;F++)f[F]=f[F]/w;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=c,p.mipInt.value=S-i;let _=this._sizeLods[s],B=3*_*(s>S-Uo?s-S+Uo:0),D=4*(this._cubeSize-_);md(t,B,D,3*_,2*_),l.setRenderTarget(t),l.render(d,eu)}};function j0(n){let e=[],t=[],i=[],s=n,r=n-Uo+1+vp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Uo?l=vp[o-n+Uo-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),u=-h,d=1+h,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,c=6,y=3,g=2,f=1,w=new Float32Array(y*c*m),S=new Float32Array(g*c*m),_=new Float32Array(f*c*m);for(let D=0;D<m;D++){let F=D%3*2/3-1,U=D>2?0:-1,E=[F,U,0,F+2/3,U,0,F+2/3,U+1,0,F,U,0,F+2/3,U+1,0,F,U+1,0];w.set(E,y*c*D),S.set(p,g*c*D);let b=[D,D,D,D,D,D];_.set(b,f*c*D)}let B=new un;B.setAttribute("position",new tn(w,y)),B.setAttribute("uv",new tn(S,g)),B.setAttribute("faceIndex",new tn(_,f)),e.push(B),s>Uo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bp(n,e,t){let i=new Ni(n,e,t);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function md(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function J0(n,e,t){let i=new Float32Array(Or),s=new j(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pu(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function _p(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pu(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function wp(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function pu(){return`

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
	`}function K0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ic||l===Pc,u=l===kr||l===Ir;if(h||u){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ar(n)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return h&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new ar(n)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Q0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ey(n,e,t,i){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let c in p.attributes)e.remove(p.attributes[c]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(d){let p=d.attributes;for(let m in p)e.update(p[m],n.ARRAY_BUFFER)}function h(d){let p=[],m=d.index,c=d.attributes.position,y=0;if(m!==null){let w=m.array;y=m.version;for(let S=0,_=w.length;S<_;S+=3){let B=w[S+0],D=w[S+1],F=w[S+2];p.push(B,D,D,F,F,B)}}else if(c!==void 0){let w=c.array;y=c.version;for(let S=0,_=w.length/3-1;S<_;S+=3){let B=S+0,D=S+1,F=S+2;p.push(B,D,D,F,F,B)}}else return;let g=new(Yh(p)?_a:ba)(p,1);g.version=y;let f=r.get(d);f&&e.remove(f),r.set(d,g)}function u(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ty(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function h(p,m,c){c!==0&&(n.drawElementsInstanced(i,m,r,p*o,c),t.update(m,i,c))}function u(p,m,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,c);let g=0;for(let f=0;f<c;f++)g+=m[f];t.update(g,i,1)}function d(p,m,c,y){if(c===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)h(p[f]/o,m[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,y,0,c);let f=0;for(let w=0;w<c;w++)f+=m[w]*y[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ny(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function iy(n,e,t){let i=new WeakMap,s=new qt;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let E=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,c=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;m===!0&&(S=1),c===!0&&(S=2),y===!0&&(S=3);let _=a.attributes.position.count*S,B=1;_>e.maxTextureSize&&(B=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let D=new Float32Array(_*B*4*d),F=new ya(D,_,B,d);F.type=Si,F.needsUpdate=!0;let U=S*4;for(let b=0;b<d;b++){let z=g[b],$=f[b],W=w[b],X=_*B*4*b;for(let oe=0;oe<z.count;oe++){let Y=oe*U;m===!0&&(s.fromBufferAttribute(z,oe),D[X+Y+0]=s.x,D[X+Y+1]=s.y,D[X+Y+2]=s.z,D[X+Y+3]=0),c===!0&&(s.fromBufferAttribute($,oe),D[X+Y+4]=s.x,D[X+Y+5]=s.y,D[X+Y+6]=s.z,D[X+Y+7]=0),y===!0&&(s.fromBufferAttribute(W,oe),D[X+Y+8]=s.x,D[X+Y+9]=s.y,D[X+Y+10]=s.z,D[X+Y+11]=W.itemSize===4?s.w:1)}}p={count:d,texture:F,size:new pt(_,B)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<h.length;y++)m+=h[y];let c=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",c),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function sy(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var Hp=new gi,Mp=new Ca(1,1),Vp=new ya,Gp=new Ql,Wp=new Ma,Sp=[],Ep=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Cp=new Float32Array(4);function Oo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vd(n,e){let t=Ep[e];t===void 0&&(t=new Int32Array(e),Ep[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ry(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2fv(this.addr,e),kn(t,e)}}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;n.uniform3fv(this.addr,e),kn(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4fv(this.addr,e),kn(t,e)}}function cy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(Rn(t,i))return;Cp.set(i),n.uniformMatrix2fv(this.addr,!1,Cp),kn(t,i)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(Rn(t,i))return;Ap.set(i),n.uniformMatrix3fv(this.addr,!1,Ap),kn(t,i)}}function hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(Rn(t,i))return;Tp.set(i),n.uniformMatrix4fv(this.addr,!1,Tp),kn(t,i)}}function uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2iv(this.addr,e),kn(t,e)}}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3iv(this.addr,e),kn(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4iv(this.addr,e),kn(t,e)}}function gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2uiv(this.addr,e),kn(t,e)}}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3uiv(this.addr,e),kn(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4uiv(this.addr,e),kn(t,e)}}function by(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mp.compareFunction=Wh,r=Mp):r=Hp,t.setTexture2D(e||r,s)}function _y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gp,s)}function wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wp,s)}function My(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vp,s)}function Sy(n){switch(n){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return dy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return vy;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return My}}function Ey(n,e){n.uniform1fv(this.addr,e)}function Ty(n,e){let t=Oo(e,this.size,2);n.uniform2fv(this.addr,t)}function Ay(n,e){let t=Oo(e,this.size,3);n.uniform3fv(this.addr,t)}function Cy(n,e){let t=Oo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ry(n,e){let t=Oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ky(n,e){let t=Oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Iy(n,e){let t=Oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Py(n,e){n.uniform1iv(this.addr,e)}function Ly(n,e){n.uniform2iv(this.addr,e)}function Dy(n,e){n.uniform3iv(this.addr,e)}function Uy(n,e){n.uniform4iv(this.addr,e)}function Ny(n,e){n.uniform1uiv(this.addr,e)}function Fy(n,e){n.uniform2uiv(this.addr,e)}function Oy(n,e){n.uniform3uiv(this.addr,e)}function By(n,e){n.uniform4uiv(this.addr,e)}function zy(n,e,t){let i=this.cache,s=e.length,r=vd(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hp,r[o])}function Hy(n,e,t){let i=this.cache,s=e.length,r=vd(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gp,r[o])}function Vy(n,e,t){let i=this.cache,s=e.length,r=vd(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wp,r[o])}function Gy(n,e,t){let i=this.cache,s=e.length,r=vd(t,s);Rn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vp,r[o])}function Wy(n){switch(n){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Cy;case 35674:return Ry;case 35675:return ky;case 35676:return Iy;case 5124:case 35670:return Py;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Uy;case 5125:return Ny;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}var ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sy(t.type)}},au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wy(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ru=/(\w+)(\])?(\[|\.)?/g;function Rp(n,e){n.seq.push(e),n.map[e.id]=e}function Xy(n,e,t){let i=n.name,s=i.length;for(ru.lastIndex=0;;){let r=ru.exec(i),o=ru.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Rp(t,h===void 0?new ou(a,n,e):new au(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new lu(a),Rp(t,d)),t=d}}}var No=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Xy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function kp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var qy=37297,$y=0;function Yy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ip=new At;function Zy(n){Ot._getMatrix(Ip,Ot.workingColorSpace,n);let e=`mat3( ${Ip.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(n)){case ma:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Yy(n.getShaderSource(e),o)}else return s}function jy(n,e){let t=Zy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jy(n,e){let t;switch(e){case Yf:t="Linear";break;case Zf:t="Reinhard";break;case jf:t="Cineon";break;case ko:t="ACESFilmic";break;case Kf:t="AgX";break;case Qf:t="Neutral";break;case Jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gd=new j;function Ky(){Ot.getLuminanceCoefficients(gd);let n=gd.x.toFixed(4),e=gd.y.toFixed(4),t=gd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function eb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ja(n){return n!==""}function Lp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(n){return n.replace(nb,sb)}var ib=new Map;function sb(n,e){let t=Pt[e];if(t===void 0){let i=ib.get(e);if(i!==void 0)t=Pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return cu(t)}var rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(n){return n.replace(rb,ob)}function ob(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ab(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ro?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function lb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case kr:case Ir:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function db(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lh:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case $f:e="ENVMAP_BLENDING_ADD";break}return e}function hb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ub(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ab(t),h=lb(t),u=cb(t),d=db(t),p=hb(t),m=Qy(t),c=eb(r),y=s.createProgram(),g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ja).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ja).join(`
`),f.length>0&&(f+=`
`)):(g=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),f=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,jy("linearToOutputTexel",t.outputColorSpace),Ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),o=cu(o),o=Lp(o,t),o=Dp(o,t),a=cu(a),a=Lp(a,t),a=Dp(a,t),o=Up(o),a=Up(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+g+o,_=w+f+a,B=kp(s,s.VERTEX_SHADER,S),D=kp(s,s.FRAGMENT_SHADER,_);s.attachShader(y,B),s.attachShader(y,D),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function F(z){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(y).trim(),W=s.getShaderInfoLog(B).trim(),X=s.getShaderInfoLog(D).trim(),oe=!0,Y=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(oe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,B,D);else{let ce=Pp(s,B,"vertex"),ie=Pp(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+$+`
`+ce+`
`+ie)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(W===""||X==="")&&(Y=!1);Y&&(z.diagnostics={runnable:oe,programLog:$,vertexShader:{log:W,prefix:g},fragmentShader:{log:X,prefix:f}})}s.deleteShader(B),s.deleteShader(D),U=new No(s,y),E=tb(s,y)}let U;this.getUniforms=function(){return U===void 0&&F(this),U};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,qy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$y++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=B,this.fragmentShader=D,this}var fb=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hu(e),t.set(e,i)),i}},hu=class{constructor(e){this.id=fb++,this.code=e,this.usedTimes=0}};function pb(n,e,t,i,s,r,o){let a=new yo,l=new du,h=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return h.add(E),E===0?"uv":`uv${E}`}function g(E,b,z,$,W){let X=$.fog,oe=W.geometry,Y=E.isMeshStandardMaterial?$.environment:null,ce=(E.isMeshStandardMaterial?t:e).get(E.envMap||Y),ie=ce&&ce.mapping===za?ce.image.height:null,Ce=c[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let Ae=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Oe=Ae!==void 0?Ae.length:0,Ye=0;oe.morphAttributes.position!==void 0&&(Ye=1),oe.morphAttributes.normal!==void 0&&(Ye=2),oe.morphAttributes.color!==void 0&&(Ye=3);let ct,se,ae,he;if(Ce){let Et=hi[Ce];ct=Et.vertexShader,se=Et.fragmentShader}else ct=E.vertexShader,se=E.fragmentShader,l.update(E),ae=l.getVertexShaderID(E),he=l.getFragmentShaderID(E);let ye=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),ve=W.isInstancedMesh===!0,fe=W.isBatchedMesh===!0,we=!!E.map,xe=!!E.matcap,ut=!!ce,G=!!E.aoMap,Ke=!!E.lightMap,Ze=!!E.bumpMap,N=!!E.normalMap,J=!!E.displacementMap,Ue=!!E.emissiveMap,Pe=!!E.metalnessMap,C=!!E.roughnessMap,T=E.anisotropy>0,H=E.clearcoat>0,ge=E.dispersion>0,re=E.iridescence>0,pe=E.sheen>0,nt=E.transmission>0,He=T&&!!E.anisotropyMap,Be=H&&!!E.clearcoatMap,wt=H&&!!E.clearcoatNormalMap,ze=H&&!!E.clearcoatRoughnessMap,et=re&&!!E.iridescenceMap,ht=re&&!!E.iridescenceThicknessMap,le=pe&&!!E.sheenColorMap,be=pe&&!!E.sheenRoughnessMap,Le=!!E.specularMap,qe=!!E.specularColorMap,Je=!!E.specularIntensityMap,Z=nt&&!!E.transmissionMap,Re=nt&&!!E.thicknessMap,Q=!!E.gradientMap,Me=!!E.alphaMap,ke=E.alphaTest>0,je=!!E.alphaHash,mt=!!E.extensions,Bt=Mi;E.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let Vt={shaderID:Ce,shaderType:E.type,shaderName:E.name,vertexShader:ct,fragmentShader:se,defines:E.defines,customVertexShaderID:ae,customFragmentShaderID:he,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:fe,batchingColor:fe&&W._colorsTexture!==null,instancing:ve,instancingColor:ve&&W.instanceColor!==null,instancingMorph:ve&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ui,alphaToCoverage:!!E.alphaToCoverage,map:we,matcap:xe,envMap:ut,envMapMode:ut&&ce.mapping,envMapCubeUVHeight:ie,aoMap:G,lightMap:Ke,bumpMap:Ze,normalMap:N,displacementMap:p&&J,emissiveMap:Ue,normalMapObjectSpace:N&&E.normalMapType===ip,normalMapTangentSpace:N&&E.normalMapType===fd,metalnessMap:Pe,roughnessMap:C,anisotropy:T,anisotropyMap:He,clearcoat:H,clearcoatMap:Be,clearcoatNormalMap:wt,clearcoatRoughnessMap:ze,dispersion:ge,iridescence:re,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:pe,sheenColorMap:le,sheenRoughnessMap:be,specularMap:Le,specularColorMap:qe,specularIntensityMap:Je,transmission:nt,transmissionMap:Z,thicknessMap:Re,gradientMap:Q,opaque:E.transparent===!1&&E.blending===ks&&E.alphaToCoverage===!1,alphaMap:Me,alphaTest:ke,alphaHash:je,combine:E.combine,mapUv:we&&y(E.map.channel),aoMapUv:G&&y(E.aoMap.channel),lightMapUv:Ke&&y(E.lightMap.channel),bumpMapUv:Ze&&y(E.bumpMap.channel),normalMapUv:N&&y(E.normalMap.channel),displacementMapUv:J&&y(E.displacementMap.channel),emissiveMapUv:Ue&&y(E.emissiveMap.channel),metalnessMapUv:Pe&&y(E.metalnessMap.channel),roughnessMapUv:C&&y(E.roughnessMap.channel),anisotropyMapUv:He&&y(E.anisotropyMap.channel),clearcoatMapUv:Be&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:wt&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:le&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&y(E.sheenRoughnessMap.channel),specularMapUv:Le&&y(E.specularMap.channel),specularColorMapUv:qe&&y(E.specularColorMap.channel),specularIntensityMapUv:Je&&y(E.specularIntensityMap.channel),transmissionMapUv:Z&&y(E.transmissionMap.channel),thicknessMapUv:Re&&y(E.thicknessMap.channel),alphaMapUv:Me&&y(E.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(N||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!oe.attributes.uv&&(we||Me),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Fe,skinning:W.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:Ye,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:we&&E.map.isVideoTexture===!0&&Ot.getTransfer(E.map.colorSpace)===Qt,decodeVideoTextureEmissive:Ue&&E.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(E.emissiveMap.colorSpace)===Qt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===On,flipSided:E.side===bn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:mt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&E.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Vt.vertexUv1s=h.has(1),Vt.vertexUv2s=h.has(2),Vt.vertexUv3s=h.has(3),h.clear(),Vt}function f(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let z in E.defines)b.push(z),b.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(w(b,E),S(b,E),b.push(n.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function w(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function S(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let b=c[E.type],z;if(b){let $=hi[b];z=Za.clone($.uniforms)}else z=E.uniforms;return z}function B(E,b){let z;for(let $=0,W=u.length;$<W;$++){let X=u[$];if(X.cacheKey===b){z=X,++z.usedTimes;break}}return z===void 0&&(z=new ub(n,b,E,r),u.push(z)),z}function D(E){if(--E.usedTimes===0){let b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function F(E){l.remove(E)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:B,releaseProgram:D,releaseShaderCache:F,programs:u,dispose:U}}function mb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Op(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,p,m,c,y,g){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:p,material:m,groupOrder:c,renderOrder:d.renderOrder,z:y,group:g},n[e]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=m,f.groupOrder=c,f.renderOrder=d.renderOrder,f.z=y,f.group=g),e++,f}function a(d,p,m,c,y,g){let f=o(d,p,m,c,y,g);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(d,p,m,c,y,g){let f=o(d,p,m,c,y,g);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function h(d,p){t.length>1&&t.sort(d||gb),i.length>1&&i.sort(p||Fp),s.length>1&&s.sort(p||Fp)}function u(){for(let d=e,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function vb(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Op,n.set(i,[o])):s>=r.length?(o=new Op,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Mt};break;case"SpotLight":t={position:new j,direction:new j,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function yb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bb=0;function _b(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wb(n){let e=new xb,t=yb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new j);let s=new j,r=new St,o=new St;function a(h){let u=0,d=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,c=0,y=0,g=0,f=0,w=0,S=0,_=0,B=0,D=0,F=0;h.sort(_b);for(let E=0,b=h.length;E<b;E++){let z=h[E],$=z.color,W=z.intensity,X=z.distance,oe=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=$.r*W,d+=$.g*W,p+=$.b*W;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(z.sh.coefficients[Y],W);F++}else if(z.isDirectionalLight){let Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ce=z.shadow,ie=t.get(z);ie.shadowIntensity=ce.intensity,ie.shadowBias=ce.bias,ie.shadowNormalBias=ce.normalBias,ie.shadowRadius=ce.radius,ie.shadowMapSize=ce.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=oe,i.directionalShadowMatrix[m]=z.shadow.matrix,w++}i.directional[m]=Y,m++}else if(z.isSpotLight){let Y=e.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy($).multiplyScalar(W),Y.distance=X,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,i.spot[y]=Y;let ce=z.shadow;if(z.map&&(i.spotLightMap[B]=z.map,B++,ce.updateMatrices(z),z.castShadow&&D++),i.spotLightMatrix[y]=ce.matrix,z.castShadow){let ie=t.get(z);ie.shadowIntensity=ce.intensity,ie.shadowBias=ce.bias,ie.shadowNormalBias=ce.normalBias,ie.shadowRadius=ce.radius,ie.shadowMapSize=ce.mapSize,i.spotShadow[y]=ie,i.spotShadowMap[y]=oe,_++}y++}else if(z.isRectAreaLight){let Y=e.get(z);Y.color.copy($).multiplyScalar(W),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),i.rectArea[g]=Y,g++}else if(z.isPointLight){let Y=e.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){let ce=z.shadow,ie=t.get(z);ie.shadowIntensity=ce.intensity,ie.shadowBias=ce.bias,ie.shadowNormalBias=ce.normalBias,ie.shadowRadius=ce.radius,ie.shadowMapSize=ce.mapSize,ie.shadowCameraNear=ce.camera.near,ie.shadowCameraFar=ce.camera.far,i.pointShadow[c]=ie,i.pointShadowMap[c]=oe,i.pointShadowMatrix[c]=z.shadow.matrix,S++}i.point[c]=Y,c++}else if(z.isHemisphereLight){let Y=e.get(z);Y.skyColor.copy(z.color).multiplyScalar(W),Y.groundColor.copy(z.groundColor).multiplyScalar(W),i.hemi[f]=Y,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qe.LTC_FLOAT_1,i.rectAreaLTC2=Qe.LTC_FLOAT_2):(i.rectAreaLTC1=Qe.LTC_HALF_1,i.rectAreaLTC2=Qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let U=i.hash;(U.directionalLength!==m||U.pointLength!==c||U.spotLength!==y||U.rectAreaLength!==g||U.hemiLength!==f||U.numDirectionalShadows!==w||U.numPointShadows!==S||U.numSpotShadows!==_||U.numSpotMaps!==B||U.numLightProbes!==F)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=g,i.point.length=c,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+B-D,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=F,U.directionalLength=m,U.pointLength=c,U.spotLength=y,U.rectAreaLength=g,U.hemiLength=f,U.numDirectionalShadows=w,U.numPointShadows=S,U.numSpotShadows=_,U.numSpotMaps=B,U.numLightProbes=F,i.version=bb++)}function l(h,u){let d=0,p=0,m=0,c=0,y=0,g=u.matrixWorldInverse;for(let f=0,w=h.length;f<w;f++){let S=h[f];if(S.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(S.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let _=i.rectArea[c];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),c++}else if(S.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function Bp(n){let e=new wb(n),t=[],i=[];function s(u){h.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Mb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bp(n),e.set(s,[a])):r>=o.length?(a=new Bp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eb=`uniform sampler2D shadow_pass;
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
}`;function Tb(n,e,t){let i=new wo,s=new pt,r=new pt,o=new qt,a=new Co({depthPacking:np}),l=new uc,h={},u=t.maxTextureSize,d={[wi]:bn,[bn]:wi,[On]:On},p=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Sb,fragmentShader:Eb}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let c=new un;c.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new jt(c,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let f=this.type;this.render=function(D,F,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let E=n.getRenderTarget(),b=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),$=n.state;$.setBlending(Ls),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let W=f!==cs&&this.type===cs,X=f===cs&&this.type!==cs;for(let oe=0,Y=D.length;oe<Y;oe++){let ce=D[oe],ie=ce.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let Ce=ie.getFrameExtents();if(s.multiply(Ce),r.copy(ie.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Ce.x),s.x=r.x*Ce.x,ie.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Ce.y),s.y=r.y*Ce.y,ie.mapSize.y=r.y)),ie.map===null||W===!0||X===!0){let Oe=this.type!==cs?{minFilter:mi,magFilter:mi}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Ni(s.x,s.y,Oe),ie.map.texture.name=ce.name+".shadowMap",ie.camera.updateProjectionMatrix()}n.setRenderTarget(ie.map),n.clear();let Ae=ie.getViewportCount();for(let Oe=0;Oe<Ae;Oe++){let Ye=ie.getViewport(Oe);o.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),$.viewport(o),ie.updateMatrices(ce,Oe),i=ie.getFrustum(),_(F,U,ie.camera,ce,this.type)}ie.isPointLightShadow!==!0&&this.type===cs&&w(ie,U),ie.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(E,b,z)};function w(D,F){let U=e.update(y);p.defines.VSM_SAMPLES!==D.blurSamples&&(p.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Ni(s.x,s.y)),p.uniforms.shadow_pass.value=D.map.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(F,null,U,p,y,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(F,null,U,m,y,null)}function S(D,F,U,E){let b=null,z=U.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(z!==void 0)b=z;else if(b=U.isPointLight===!0?l:a,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let $=b.uuid,W=F.uuid,X=h[$];X===void 0&&(X={},h[$]=X);let oe=X[W];oe===void 0&&(oe=b.clone(),X[W]=oe,F.addEventListener("dispose",B)),b=oe}if(b.visible=F.visible,b.wireframe=F.wireframe,E===cs?b.side=F.shadowSide!==null?F.shadowSide:F.side:b.side=F.shadowSide!==null?F.shadowSide:d[F.side],b.alphaMap=F.alphaMap,b.alphaTest=F.alphaTest,b.map=F.map,b.clipShadows=F.clipShadows,b.clippingPlanes=F.clippingPlanes,b.clipIntersection=F.clipIntersection,b.displacementMap=F.displacementMap,b.displacementScale=F.displacementScale,b.displacementBias=F.displacementBias,b.wireframeLinewidth=F.wireframeLinewidth,b.linewidth=F.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=n.properties.get(b);$.light=U}return b}function _(D,F,U,E,b){if(D.visible===!1)return;if(D.layers.test(F.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===cs)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,D.matrixWorld);let W=e.update(D),X=D.material;if(Array.isArray(X)){let oe=W.groups;for(let Y=0,ce=oe.length;Y<ce;Y++){let ie=oe[Y],Ce=X[ie.materialIndex];if(Ce&&Ce.visible){let Ae=S(D,Ce,E,b);D.onBeforeShadow(n,D,F,U,W,Ae,ie),n.renderBufferDirect(U,null,W,Ae,D,ie),D.onAfterShadow(n,D,F,U,W,Ae,ie)}}}else if(X.visible){let oe=S(D,X,E,b);D.onBeforeShadow(n,D,F,U,W,oe,null),n.renderBufferDirect(U,null,W,oe,D,null),D.onAfterShadow(n,D,F,U,W,oe,null)}}let $=D.children;for(let W=0,X=$.length;W<X;W++)_($[W],F,U,E,b)}function B(D){D.target.removeEventListener("dispose",B);for(let U in h){let E=h[U],b=D.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var Ab={[Sc]:Ec,[Tc]:Rc,[Ac]:kc,[br]:Cc,[Ec]:Sc,[Rc]:Tc,[kc]:Ac,[Cc]:br};function Cb(n,e){function t(){let Z=!1,Re=new qt,Q=null,Me=new qt(0,0,0,0);return{setMask:function(ke){Q!==ke&&!Z&&(n.colorMask(ke,ke,ke,ke),Q=ke)},setLocked:function(ke){Z=ke},setClear:function(ke,je,mt,Bt,Vt){Vt===!0&&(ke*=Bt,je*=Bt,mt*=Bt),Re.set(ke,je,mt,Bt),Me.equals(Re)===!1&&(n.clearColor(ke,je,mt,Bt),Me.copy(Re))},reset:function(){Z=!1,Q=null,Me.set(-1,0,0,0)}}}function i(){let Z=!1,Re=!1,Q=null,Me=null,ke=null;return{setReversed:function(je){if(Re!==je){let mt=e.get("EXT_clip_control");Re?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);let Bt=ke;ke=null,this.setClear(Bt)}Re=je},getReversed:function(){return Re},setTest:function(je){je?ye(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(je){Q!==je&&!Z&&(n.depthMask(je),Q=je)},setFunc:function(je){if(Re&&(je=Ab[je]),Me!==je){switch(je){case Sc:n.depthFunc(n.NEVER);break;case Ec:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case Ac:n.depthFunc(n.EQUAL);break;case Cc:n.depthFunc(n.GEQUAL);break;case Rc:n.depthFunc(n.GREATER);break;case kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=je}},setLocked:function(je){Z=je},setClear:function(je){ke!==je&&(Re&&(je=1-je),n.clearDepth(je),ke=je)},reset:function(){Z=!1,Q=null,Me=null,ke=null,Re=!1}}}function s(){let Z=!1,Re=null,Q=null,Me=null,ke=null,je=null,mt=null,Bt=null,Vt=null;return{setTest:function(Et){Z||(Et?ye(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Et){Re!==Et&&!Z&&(n.stencilMask(Et),Re=Et)},setFunc:function(Et,rn,Gt){(Q!==Et||Me!==rn||ke!==Gt)&&(n.stencilFunc(Et,rn,Gt),Q=Et,Me=rn,ke=Gt)},setOp:function(Et,rn,Gt){(je!==Et||mt!==rn||Bt!==Gt)&&(n.stencilOp(Et,rn,Gt),je=Et,mt=rn,Bt=Gt)},setLocked:function(Et){Z=Et},setClear:function(Et){Vt!==Et&&(n.clearStencil(Et),Vt=Et)},reset:function(){Z=!1,Re=null,Q=null,Me=null,ke=null,je=null,mt=null,Bt=null,Vt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,h=new WeakMap,u={},d={},p=new WeakMap,m=[],c=null,y=!1,g=null,f=null,w=null,S=null,_=null,B=null,D=null,F=new Mt(0,0,0),U=0,E=!1,b=null,z=null,$=null,W=null,X=null,oe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ce=0,ie=n.getParameter(n.VERSION);ie.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ie)[1]),Y=ce>=1):ie.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),Y=ce>=2);let Ce=null,Ae={},Oe=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),ct=new qt().fromArray(Oe),se=new qt().fromArray(Ye);function ae(Z,Re,Q,Me){let ke=new Uint8Array(4),je=n.createTexture();n.bindTexture(Z,je),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let mt=0;mt<Q;mt++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,ke):n.texImage2D(Re+mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ke);return je}let he={};he[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(br),Ze(!1),N(Rh),ye(n.CULL_FACE),G(Ls);function ye(Z){u[Z]!==!0&&(n.enable(Z),u[Z]=!0)}function Fe(Z){u[Z]!==!1&&(n.disable(Z),u[Z]=!1)}function ve(Z,Re){return d[Z]!==Re?(n.bindFramebuffer(Z,Re),d[Z]=Re,Z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Re),Z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function fe(Z,Re){let Q=m,Me=!1;if(Z){Q=p.get(Re),Q===void 0&&(Q=[],p.set(Re,Q));let ke=Z.textures;if(Q.length!==ke.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let je=0,mt=ke.length;je<mt;je++)Q[je]=n.COLOR_ATTACHMENT0+je;Q.length=ke.length,Me=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,Me=!0);Me&&n.drawBuffers(Q)}function we(Z){return c!==Z?(n.useProgram(Z),c=Z,!0):!1}let xe={[Js]:n.FUNC_ADD,[Rf]:n.FUNC_SUBTRACT,[kf]:n.FUNC_REVERSE_SUBTRACT};xe[If]=n.MIN,xe[Pf]=n.MAX;let ut={[Lf]:n.ZERO,[Df]:n.ONE,[Uf]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[Hf]:n.SRC_ALPHA_SATURATE,[Bf]:n.DST_COLOR,[Ff]:n.DST_ALPHA,[Nf]:n.ONE_MINUS_SRC_COLOR,[ql]:n.ONE_MINUS_SRC_ALPHA,[zf]:n.ONE_MINUS_DST_COLOR,[Of]:n.ONE_MINUS_DST_ALPHA,[Vf]:n.CONSTANT_COLOR,[Gf]:n.ONE_MINUS_CONSTANT_COLOR,[Wf]:n.CONSTANT_ALPHA,[Xf]:n.ONE_MINUS_CONSTANT_ALPHA};function G(Z,Re,Q,Me,ke,je,mt,Bt,Vt,Et){if(Z===Ls){y===!0&&(Fe(n.BLEND),y=!1);return}if(y===!1&&(ye(n.BLEND),y=!0),Z!==Cf){if(Z!==g||Et!==E){if((f!==Js||_!==Js)&&(n.blendEquation(n.FUNC_ADD),f=Js,_=Js),Et)switch(Z){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ba:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ba:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}w=null,S=null,B=null,D=null,F.set(0,0,0),U=0,g=Z,E=Et}return}ke=ke||Re,je=je||Q,mt=mt||Me,(Re!==f||ke!==_)&&(n.blendEquationSeparate(xe[Re],xe[ke]),f=Re,_=ke),(Q!==w||Me!==S||je!==B||mt!==D)&&(n.blendFuncSeparate(ut[Q],ut[Me],ut[je],ut[mt]),w=Q,S=Me,B=je,D=mt),(Bt.equals(F)===!1||Vt!==U)&&(n.blendColor(Bt.r,Bt.g,Bt.b,Vt),F.copy(Bt),U=Vt),g=Z,E=!1}function Ke(Z,Re){Z.side===On?Fe(n.CULL_FACE):ye(n.CULL_FACE);let Q=Z.side===bn;Re&&(Q=!Q),Ze(Q),Z.blending===ks&&Z.transparent===!1?G(Ls):G(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Me=Z.stencilWrite;a.setTest(Me),Me&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ue(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(Z){b!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),b=Z)}function N(Z){Z!==Tf?(ye(n.CULL_FACE),Z!==z&&(Z===Rh?n.cullFace(n.BACK):Z===Af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),z=Z}function J(Z){Z!==$&&(Y&&n.lineWidth(Z),$=Z)}function Ue(Z,Re,Q){Z?(ye(n.POLYGON_OFFSET_FILL),(W!==Re||X!==Q)&&(n.polygonOffset(Re,Q),W=Re,X=Q)):Fe(n.POLYGON_OFFSET_FILL)}function Pe(Z){Z?ye(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function C(Z){Z===void 0&&(Z=n.TEXTURE0+oe-1),Ce!==Z&&(n.activeTexture(Z),Ce=Z)}function T(Z,Re,Q){Q===void 0&&(Ce===null?Q=n.TEXTURE0+oe-1:Q=Ce);let Me=Ae[Q];Me===void 0&&(Me={type:void 0,texture:void 0},Ae[Q]=Me),(Me.type!==Z||Me.texture!==Re)&&(Ce!==Q&&(n.activeTexture(Q),Ce=Q),n.bindTexture(Z,Re||he[Z]),Me.type=Z,Me.texture=Re)}function H(){let Z=Ae[Ce];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ge(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function nt(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function He(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function wt(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ze(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function et(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ht(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(Z){ct.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),ct.copy(Z))}function be(Z){se.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),se.copy(Z))}function Le(Z,Re){let Q=h.get(Re);Q===void 0&&(Q=new WeakMap,h.set(Re,Q));let Me=Q.get(Z);Me===void 0&&(Me=n.getUniformBlockIndex(Re,Z.name),Q.set(Z,Me))}function qe(Z,Re){let Me=h.get(Re).get(Z);l.get(Re)!==Me&&(n.uniformBlockBinding(Re,Me,Z.__bindingPointIndex),l.set(Re,Me))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Ce=null,Ae={},d={},p=new WeakMap,m=[],c=null,y=!1,g=null,f=null,w=null,S=null,_=null,B=null,D=null,F=new Mt(0,0,0),U=0,E=!1,b=null,z=null,$=null,W=null,X=null,ct.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:Fe,bindFramebuffer:ve,drawBuffers:fe,useProgram:we,setBlending:G,setMaterial:Ke,setFlipSided:Ze,setCullFace:N,setLineWidth:J,setPolygonOffset:Ue,setScissorTest:Pe,activeTexture:C,bindTexture:T,unbindTexture:H,compressedTexImage2D:ge,compressedTexImage3D:re,texImage2D:et,texImage3D:ht,updateUBOMapping:Le,uniformBlockBinding:qe,texStorage2D:wt,texStorage3D:ze,texSubImage2D:pe,texSubImage3D:nt,compressedTexSubImage2D:He,compressedTexSubImage3D:Be,scissor:le,viewport:be,reset:Je}}function Rb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,u=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(C,T){return m?new OffscreenCanvas(C,T):va("canvas")}function y(C,T,H){let ge=1,re=Pe(C);if((re.width>H||re.height>H)&&(ge=H/Math.max(re.width,re.height)),ge<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(ge*re.width),nt=Math.floor(ge*re.height);d===void 0&&(d=c(pe,nt));let He=T?c(pe,nt):d;return He.width=pe,He.height=nt,He.getContext("2d").drawImage(C,0,0,pe,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+pe+"x"+nt+")."),He}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,T,H,ge,re=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe=T;if(T===n.RED&&(H===n.FLOAT&&(pe=n.R32F),H===n.HALF_FLOAT&&(pe=n.R16F),H===n.UNSIGNED_BYTE&&(pe=n.R8)),T===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.R8UI),H===n.UNSIGNED_SHORT&&(pe=n.R16UI),H===n.UNSIGNED_INT&&(pe=n.R32UI),H===n.BYTE&&(pe=n.R8I),H===n.SHORT&&(pe=n.R16I),H===n.INT&&(pe=n.R32I)),T===n.RG&&(H===n.FLOAT&&(pe=n.RG32F),H===n.HALF_FLOAT&&(pe=n.RG16F),H===n.UNSIGNED_BYTE&&(pe=n.RG8)),T===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.RG8UI),H===n.UNSIGNED_SHORT&&(pe=n.RG16UI),H===n.UNSIGNED_INT&&(pe=n.RG32UI),H===n.BYTE&&(pe=n.RG8I),H===n.SHORT&&(pe=n.RG16I),H===n.INT&&(pe=n.RG32I)),T===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),H===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),H===n.UNSIGNED_INT&&(pe=n.RGB32UI),H===n.BYTE&&(pe=n.RGB8I),H===n.SHORT&&(pe=n.RGB16I),H===n.INT&&(pe=n.RGB32I)),T===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),H===n.UNSIGNED_INT&&(pe=n.RGBA32UI),H===n.BYTE&&(pe=n.RGBA8I),H===n.SHORT&&(pe=n.RGBA16I),H===n.INT&&(pe=n.RGBA32I)),T===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),T===n.RGBA){let nt=re?ma:Ot.getTransfer(ge);H===n.FLOAT&&(pe=n.RGBA32F),H===n.HALF_FLOAT&&(pe=n.RGBA16F),H===n.UNSIGNED_BYTE&&(pe=nt===Qt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function _(C,T){let H;return C?T===null||T===rr||T===Pr?H=n.DEPTH24_STENCIL8:T===Si?H=n.DEPTH32F_STENCIL8:T===Io&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rr||T===Pr?H=n.DEPTH_COMPONENT24:T===Si?H=n.DEPTH_COMPONENT32F:T===Io&&(H=n.DEPTH_COMPONENT16),H}function B(C,T){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==mi&&C.minFilter!==$i?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function D(C){let T=C.target;T.removeEventListener("dispose",D),U(T),T.isVideoTexture&&u.delete(T)}function F(C){let T=C.target;T.removeEventListener("dispose",F),b(T)}function U(C){let T=i.get(C);if(T.__webglInit===void 0)return;let H=C.source,ge=p.get(H);if(ge){let re=ge[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&E(C),Object.keys(ge).length===0&&p.delete(H)}i.remove(C)}function E(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let H=C.source,ge=p.get(H);delete ge[T.__cacheKey],o.memory.textures--}function b(C){let T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(T.__webglFramebuffer[ge]))for(let re=0;re<T.__webglFramebuffer[ge].length;re++)n.deleteFramebuffer(T.__webglFramebuffer[ge][re]);else n.deleteFramebuffer(T.__webglFramebuffer[ge]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ge])}else{if(Array.isArray(T.__webglFramebuffer))for(let ge=0;ge<T.__webglFramebuffer.length;ge++)n.deleteFramebuffer(T.__webglFramebuffer[ge]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ge=0;ge<T.__webglColorRenderbuffer.length;ge++)T.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ge]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=C.textures;for(let ge=0,re=H.length;ge<re;ge++){let pe=i.get(H[ge]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(H[ge])}i.remove(C)}let z=0;function $(){z=0}function W(){let C=z;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function X(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function oe(C,T){let H=i.get(C);if(C.isVideoTexture&&J(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let ge=C.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(H,C,T);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+T)}function Y(C,T){let H=i.get(C);if(C.version>0&&H.__version!==C.version){se(H,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+T)}function ce(C,T){let H=i.get(C);if(C.version>0&&H.__version!==C.version){se(H,C,T);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+T)}function ie(C,T){let H=i.get(C);if(C.version>0&&H.__version!==C.version){ae(H,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+T)}let Ce={[$l]:n.REPEAT,[js]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},Ae={[mi]:n.NEAREST,[ep]:n.NEAREST_MIPMAP_NEAREST,[Ha]:n.NEAREST_MIPMAP_LINEAR,[$i]:n.LINEAR,[Lc]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},Oe={[sp]:n.NEVER,[dp]:n.ALWAYS,[rp]:n.LESS,[Wh]:n.LEQUAL,[op]:n.EQUAL,[cp]:n.GEQUAL,[ap]:n.GREATER,[lp]:n.NOTEQUAL};function Ye(C,T){if(T.type===Si&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===$i||T.magFilter===Lc||T.magFilter===Ha||T.magFilter===sr||T.minFilter===$i||T.minFilter===Lc||T.minFilter===Ha||T.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ce[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ce[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ce[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ae[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ae[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mi||T.minFilter!==Ha&&T.minFilter!==sr||T.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ct(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D));let ge=T.source,re=p.get(ge);re===void 0&&(re={},p.set(ge,re));let pe=X(T);if(pe!==C.__cacheKey){re[pe]===void 0&&(re[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),re[pe].usedTimes++;let nt=re[C.__cacheKey];nt!==void 0&&(re[C.__cacheKey].usedTimes--,nt.usedTimes===0&&E(T)),C.__cacheKey=pe,C.__webglTexture=re[pe].texture}return H}function se(C,T,H){let ge=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ge=n.TEXTURE_3D);let re=ct(C,T),pe=T.source;t.bindTexture(ge,C.__webglTexture,n.TEXTURE0+H);let nt=i.get(pe);if(pe.version!==nt.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let He=Ot.getPrimaries(Ot.workingColorSpace),Be=T.colorSpace===Ds?null:Ot.getPrimaries(T.colorSpace),wt=T.colorSpace===Ds||He===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ze=y(T.image,!1,s.maxTextureSize);ze=Ue(T,ze);let et=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),le=S(T.internalFormat,et,ht,T.colorSpace,T.isVideoTexture);Ye(ge,T);let be,Le=T.mipmaps,qe=T.isVideoTexture!==!0,Je=nt.__version===void 0||re===!0,Z=pe.dataReady,Re=B(T,ze);if(T.isDepthTexture)le=_(T.format===_r,T.type),Je&&(qe?t.texStorage2D(n.TEXTURE_2D,1,le,ze.width,ze.height):t.texImage2D(n.TEXTURE_2D,0,le,ze.width,ze.height,0,et,ht,null));else if(T.isDataTexture)if(Le.length>0){qe&&Je&&t.texStorage2D(n.TEXTURE_2D,Re,le,Le[0].width,Le[0].height);for(let Q=0,Me=Le.length;Q<Me;Q++)be=Le[Q],qe?Z&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,be.width,be.height,et,ht,be.data):t.texImage2D(n.TEXTURE_2D,Q,le,be.width,be.height,0,et,ht,be.data);T.generateMipmaps=!1}else qe?(Je&&t.texStorage2D(n.TEXTURE_2D,Re,le,ze.width,ze.height),Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze.width,ze.height,et,ht,ze.data)):t.texImage2D(n.TEXTURE_2D,0,le,ze.width,ze.height,0,et,ht,ze.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qe&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,le,Le[0].width,Le[0].height,ze.depth);for(let Q=0,Me=Le.length;Q<Me;Q++)if(be=Le[Q],T.format!==zi)if(et!==null)if(qe){if(Z)if(T.layerUpdates.size>0){let ke=Qh(be.width,be.height,T.format,T.type);for(let je of T.layerUpdates){let mt=be.data.subarray(je*ke/be.data.BYTES_PER_ELEMENT,(je+1)*ke/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,je,be.width,be.height,1,et,mt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,be.width,be.height,ze.depth,et,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,le,be.width,be.height,ze.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,be.width,be.height,ze.depth,et,ht,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,le,be.width,be.height,ze.depth,0,et,ht,be.data)}else{qe&&Je&&t.texStorage2D(n.TEXTURE_2D,Re,le,Le[0].width,Le[0].height);for(let Q=0,Me=Le.length;Q<Me;Q++)be=Le[Q],T.format!==zi?et!==null?qe?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,be.width,be.height,et,be.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?Z&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,be.width,be.height,et,ht,be.data):t.texImage2D(n.TEXTURE_2D,Q,le,be.width,be.height,0,et,ht,be.data)}else if(T.isDataArrayTexture)if(qe){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,le,ze.width,ze.height,ze.depth),Z)if(T.layerUpdates.size>0){let Q=Qh(ze.width,ze.height,T.format,T.type);for(let Me of T.layerUpdates){let ke=ze.data.subarray(Me*Q/ze.data.BYTES_PER_ELEMENT,(Me+1)*Q/ze.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,ze.width,ze.height,1,et,ht,ke)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ze.width,ze.height,ze.depth,et,ht,ze.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,ze.width,ze.height,ze.depth,0,et,ht,ze.data);else if(T.isData3DTexture)qe?(Je&&t.texStorage3D(n.TEXTURE_3D,Re,le,ze.width,ze.height,ze.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ze.width,ze.height,ze.depth,et,ht,ze.data)):t.texImage3D(n.TEXTURE_3D,0,le,ze.width,ze.height,ze.depth,0,et,ht,ze.data);else if(T.isFramebufferTexture){if(Je)if(qe)t.texStorage2D(n.TEXTURE_2D,Re,le,ze.width,ze.height);else{let Q=ze.width,Me=ze.height;for(let ke=0;ke<Re;ke++)t.texImage2D(n.TEXTURE_2D,ke,le,Q,Me,0,et,ht,null),Q>>=1,Me>>=1}}else if(Le.length>0){if(qe&&Je){let Q=Pe(Le[0]);t.texStorage2D(n.TEXTURE_2D,Re,le,Q.width,Q.height)}for(let Q=0,Me=Le.length;Q<Me;Q++)be=Le[Q],qe?Z&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,et,ht,be):t.texImage2D(n.TEXTURE_2D,Q,le,et,ht,be);T.generateMipmaps=!1}else if(qe){if(Je){let Q=Pe(ze);t.texStorage2D(n.TEXTURE_2D,Re,le,Q.width,Q.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,et,ht,ze)}else t.texImage2D(n.TEXTURE_2D,0,le,et,ht,ze);g(T)&&f(ge),nt.__version=pe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ae(C,T,H){if(T.image.length!==6)return;let ge=ct(C,T),re=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let pe=i.get(re);if(re.version!==pe.__version||ge===!0){t.activeTexture(n.TEXTURE0+H);let nt=Ot.getPrimaries(Ot.workingColorSpace),He=T.colorSpace===Ds?null:Ot.getPrimaries(T.colorSpace),Be=T.colorSpace===Ds||nt===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,ze=T.image[0]&&T.image[0].isDataTexture,et=[];for(let Me=0;Me<6;Me++)!wt&&!ze?et[Me]=y(T.image[Me],!0,s.maxCubemapSize):et[Me]=ze?T.image[Me].image:T.image[Me],et[Me]=Ue(T,et[Me]);let ht=et[0],le=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Le=S(T.internalFormat,le,be,T.colorSpace),qe=T.isVideoTexture!==!0,Je=pe.__version===void 0||ge===!0,Z=re.dataReady,Re=B(T,ht);Ye(n.TEXTURE_CUBE_MAP,T);let Q;if(wt){qe&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Le,ht.width,ht.height);for(let Me=0;Me<6;Me++){Q=et[Me].mipmaps;for(let ke=0;ke<Q.length;ke++){let je=Q[ke];T.format!==zi?le!==null?qe?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke,0,0,je.width,je.height,le,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke,Le,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke,0,0,je.width,je.height,le,be,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke,Le,je.width,je.height,0,le,be,je.data)}}}else{if(Q=T.mipmaps,qe&&Je){Q.length>0&&Re++;let Me=Pe(et[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Le,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ze){qe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,et[Me].width,et[Me].height,le,be,et[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Le,et[Me].width,et[Me].height,0,le,be,et[Me].data);for(let ke=0;ke<Q.length;ke++){let mt=Q[ke].image[Me].image;qe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke+1,0,0,mt.width,mt.height,le,be,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke+1,Le,mt.width,mt.height,0,le,be,mt.data)}}else{qe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,le,be,et[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Le,le,be,et[Me]);for(let ke=0;ke<Q.length;ke++){let je=Q[ke];qe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke+1,0,0,le,be,je.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ke+1,Le,le,be,je.image[Me])}}}g(T)&&f(n.TEXTURE_CUBE_MAP),pe.__version=re.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function he(C,T,H,ge,re,pe){let nt=r.convert(H.format,H.colorSpace),He=r.convert(H.type),Be=S(H.internalFormat,nt,He,H.colorSpace),wt=i.get(T),ze=i.get(H);if(ze.__renderTarget=T,!wt.__hasExternalTextures){let et=Math.max(1,T.width>>pe),ht=Math.max(1,T.height>>pe);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,pe,Be,et,ht,T.depth,0,nt,He,null):t.texImage2D(re,pe,Be,et,ht,0,nt,He,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),N(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,re,ze.__webglTexture,0,Ze(T)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,re,ze.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(C,T,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let ge=T.depthTexture,re=ge&&ge.isDepthTexture?ge.type:null,pe=_(T.stencilBuffer,re),nt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=Ze(T);N(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,pe,T.width,T.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,pe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,C)}else{let ge=T.textures;for(let re=0;re<ge.length;re++){let pe=ge[re],nt=r.convert(pe.format,pe.colorSpace),He=r.convert(pe.type),Be=S(pe.internalFormat,nt,He,pe.colorSpace),wt=Ze(T);H&&N(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,Be,T.width,T.height):N(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,Be,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Be,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=i.get(T.depthTexture);ge.__renderTarget=T,(!ge.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),oe(T.depthTexture,0);let re=ge.__webglTexture,pe=Ze(T);if(T.depthTexture.format===yr)N(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(T.depthTexture.format===_r)N(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ve(C){let T=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ge=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ge){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ge.removeEventListener("dispose",re)};ge.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ge}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Fe(T.__webglFramebuffer,C)}else if(H){T.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ge]),T.__webglDepthbuffer[ge]===void 0)T.__webglDepthbuffer[ge]=n.createRenderbuffer(),ye(T.__webglDepthbuffer[ge],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ye(T.__webglDepthbuffer,C,!1);else{let ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(C,T,H){let ge=i.get(C);T!==void 0&&he(ge.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ve(C)}function we(C){let T=C.texture,H=i.get(C),ge=i.get(T);C.addEventListener("dispose",F);let re=C.textures,pe=C.isWebGLCubeRenderTarget===!0,nt=re.length>1;if(nt||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=T.version,o.memory.textures++),pe){H.__webglFramebuffer=[];for(let He=0;He<6;He++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[He]=[];for(let Be=0;Be<T.mipmaps.length;Be++)H.__webglFramebuffer[He][Be]=n.createFramebuffer()}else H.__webglFramebuffer[He]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let He=0;He<T.mipmaps.length;He++)H.__webglFramebuffer[He]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(nt)for(let He=0,Be=re.length;He<Be;He++){let wt=i.get(re[He]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&N(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let He=0;He<re.length;He++){let Be=re[He];H.__webglColorRenderbuffer[He]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[He]);let wt=r.convert(Be.format,Be.colorSpace),ze=r.convert(Be.type),et=S(Be.internalFormat,wt,ze,Be.colorSpace,C.isXRRenderTarget===!0),ht=Ze(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,H.__webglColorRenderbuffer[He])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,T);for(let He=0;He<6;He++)if(T.mipmaps&&T.mipmaps.length>0)for(let Be=0;Be<T.mipmaps.length;Be++)he(H.__webglFramebuffer[He][Be],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Be);else he(H.__webglFramebuffer[He],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0);g(T)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(nt){for(let He=0,Be=re.length;He<Be;He++){let wt=re[He],ze=i.get(wt);t.bindTexture(n.TEXTURE_2D,ze.__webglTexture),Ye(n.TEXTURE_2D,wt),he(H.__webglFramebuffer,C,wt,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,0),g(wt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let He=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(He=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(He,ge.__webglTexture),Ye(He,T),T.mipmaps&&T.mipmaps.length>0)for(let Be=0;Be<T.mipmaps.length;Be++)he(H.__webglFramebuffer[Be],C,T,n.COLOR_ATTACHMENT0,He,Be);else he(H.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,He,0);g(T)&&f(He),t.unbindTexture()}C.depthBuffer&&ve(C)}function xe(C){let T=C.textures;for(let H=0,ge=T.length;H<ge;H++){let re=T[H];if(g(re)){let pe=w(C),nt=i.get(re).__webglTexture;t.bindTexture(pe,nt),f(pe),t.unbindTexture()}}}let ut=[],G=[];function Ke(C){if(C.samples>0){if(N(C)===!1){let T=C.textures,H=C.width,ge=C.height,re=n.COLOR_BUFFER_BIT,pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=i.get(C),He=T.length>1;if(He)for(let Be=0;Be<T.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),He){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[Be]);let wt=i.get(T[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,H,ge,0,0,H,ge,re,n.NEAREST),l===!0&&(ut.length=0,G.length=0,ut.push(n.COLOR_ATTACHMENT0+Be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ut.push(pe),G.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),He)for(let Be=0;Be<T.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,nt.__webglColorRenderbuffer[Be]);let wt=i.get(T[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,wt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ze(C){return Math.min(s.maxSamples,C.samples)}function N(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function J(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Ue(C,T){let H=C.colorSpace,ge=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ui&&H!==Ds&&(Ot.getTransfer(H)===Qt?(ge!==zi||re!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Pe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=$,this.setTexture2D=oe,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=ie,this.rebindTextures=fe,this.setupRenderTarget=we,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=N}function kb(n,e){function t(i,s=Ds){let r,o=Ot.getTransfer(s);if(i===ds)return n.UNSIGNED_BYTE;if(i===Uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.BYTE;if(i===Nh)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===Dc)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===Po)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===Bh)return n.RGB;if(i===zi)return n.RGBA;if(i===zh)return n.LUMINANCE;if(i===Hh)return n.LUMINANCE_ALPHA;if(i===yr)return n.DEPTH_COMPONENT;if(i===_r)return n.DEPTH_STENCIL;if(i===Fc)return n.RED;if(i===Oc)return n.RED_INTEGER;if(i===Vh)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===zc)return n.RGBA_INTEGER;if(i===Va||i===Ga||i===Wa||i===Xa)if(o===Qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Vc||i===Gc||i===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===qc||i===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xc||i===qc)return o===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$c)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yc||i===Zc||i===jc||i===Jc||i===Kc||i===Qc||i===ed||i===td||i===nd||i===id||i===sd||i===rd||i===od||i===ad)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ed)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===td)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nd)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===id)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sd)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rd)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===od)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ad)return o===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===ld||i===cd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return o===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ld)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===dd||i===hd||i===ud)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ib={type:"move"},Ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),f=this._getHandJoint(h,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,c=.005;h.inputState.pinching&&p>m+c?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=m-c&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ib)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new gi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new di({vertexShader:Pb,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Is{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,d=null,p=null,m=null,c=null,y=new uu,g=t.getContextAttributes(),f=null,w=null,S=[],_=[],B=new pt,D=null,F=new Nn;F.viewport=new qt;let U=new Nn;U.viewport=new qt;let E=[F,U],b=new wc,z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ae=S[se];return ae===void 0&&(ae=new Ja,S[se]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(se){let ae=S[se];return ae===void 0&&(ae=new Ja,S[se]=ae),ae.getGripSpace()},this.getHand=function(se){let ae=S[se];return ae===void 0&&(ae=new Ja,S[se]=ae),ae.getHandSpace()};function W(se){let ae=_.indexOf(se.inputSource);if(ae===-1)return;let he=S[ae];he!==void 0&&(he.update(se.inputSource,se.frame,h||o),he.dispatchEvent({type:se.type,data:se.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",oe);for(let se=0;se<S.length;se++){let ae=_[se];ae!==null&&(_[se]=null,S[se].disconnect(ae))}z=null,$=null,y.reset(),e.setRenderTarget(f),m=null,p=null,d=null,s=null,w=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",oe),g.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Ni(m.framebufferWidth,m.framebufferHeight,{format:zi,type:ds,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ae=null,he=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?_r:yr,he=g.stencil?Pr:rr);let Fe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=new XRWebGLBinding(s,t),p=d.createProjectionLayer(Fe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new Ni(p.textureWidth,p.textureHeight,{format:zi,type:ds,depthTexture:new Ca(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function oe(se){for(let ae=0;ae<se.removed.length;ae++){let he=se.removed[ae],ye=_.indexOf(he);ye>=0&&(_[ye]=null,S[ye].disconnect(he))}for(let ae=0;ae<se.added.length;ae++){let he=se.added[ae],ye=_.indexOf(he);if(ye===-1){for(let ve=0;ve<S.length;ve++)if(ve>=_.length){_.push(he),ye=ve;break}else if(_[ve]===null){_[ve]=he,ye=ve;break}if(ye===-1)break}let Fe=S[ye];Fe&&Fe.connect(he)}}let Y=new j,ce=new j;function ie(se,ae,he){Y.setFromMatrixPosition(ae.matrixWorld),ce.setFromMatrixPosition(he.matrixWorld);let ye=Y.distanceTo(ce),Fe=ae.projectionMatrix.elements,ve=he.projectionMatrix.elements,fe=Fe[14]/(Fe[10]-1),we=Fe[14]/(Fe[10]+1),xe=(Fe[9]+1)/Fe[5],ut=(Fe[9]-1)/Fe[5],G=(Fe[8]-1)/Fe[0],Ke=(ve[8]+1)/ve[0],Ze=fe*G,N=fe*Ke,J=ye/(-G+Ke),Ue=J*-G;if(ae.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Ue),se.translateZ(J),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Fe[10]===-1)se.projectionMatrix.copy(ae.projectionMatrix),se.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Pe=fe+J,C=we+J,T=Ze-Ue,H=N+(ye-Ue),ge=xe*we/C*Pe,re=ut*we/C*Pe;se.projectionMatrix.makePerspective(T,H,ge,re,Pe,C),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Ce(se,ae){ae===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ae.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ae=se.near,he=se.far;y.texture!==null&&(y.depthNear>0&&(ae=y.depthNear),y.depthFar>0&&(he=y.depthFar)),b.near=U.near=F.near=ae,b.far=U.far=F.far=he,(z!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,$=b.far),F.layers.mask=se.layers.mask|2,U.layers.mask=se.layers.mask|4,b.layers.mask=F.layers.mask|U.layers.mask;let ye=se.parent,Fe=b.cameras;Ce(b,ye);for(let ve=0;ve<Fe.length;ve++)Ce(Fe[ve],ye);Fe.length===2?ie(b,F,U):b.projectionMatrix.copy(F.projectionMatrix),Ae(se,b,ye)};function Ae(se,ae,he){he===null?se.matrix.copy(ae.matrixWorld):(se.matrix.copy(he.matrixWorld),se.matrix.invert(),se.matrix.multiply(ae.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ae.projectionMatrix),se.projectionMatrixInverse.copy(ae.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=xo*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(se){l=se,p!==null&&(p.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let Oe=null;function Ye(se,ae){if(u=ae.getViewerPose(h||o),c=ae,u!==null){let he=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let ye=!1;he.length!==b.cameras.length&&(b.cameras.length=0,ye=!0);for(let ve=0;ve<he.length;ve++){let fe=he[ve],we=null;if(m!==null)we=m.getViewport(fe);else{let ut=d.getViewSubImage(p,fe);we=ut.viewport,ve===0&&(e.setRenderTargetTextures(w,ut.colorTexture,p.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(w))}let xe=E[ve];xe===void 0&&(xe=new Nn,xe.layers.enable(ve),xe.viewport=new qt,E[ve]=xe),xe.matrix.fromArray(fe.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(fe.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(we.x,we.y,we.width,we.height),ve===0&&(b.matrix.copy(xe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ye===!0&&b.cameras.push(xe)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let ve=d.getDepthInformation(he[0]);ve&&ve.isValid&&ve.texture&&y.init(e,ve,s.renderState)}}for(let he=0;he<S.length;he++){let ye=_[he],Fe=S[he];ye!==null&&Fe!==void 0&&Fe.update(ye,ae,h||o)}Oe&&Oe(se,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),c=null}let ct=new zp;ct.setAnimationLoop(Ye),this.setAnimationLoop=function(se){Oe=se},this.dispose=function(){}}},Nr=new Yi,Db=new St;function Ub(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Zh(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),c(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,w,S):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===bn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===bn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,_=w.envMapRotation;S&&(g.envMap.value=S,Nr.copy(_),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),g.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(Nr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,w,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function c(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let _=S.program;i.uniformBlockBinding(w,_)}function h(w,S){let _=s[w.id];_===void 0&&(c(w),_=u(w),s[w.id]=_,w.addEventListener("dispose",g));let B=S.program;i.updateUBOMapping(w,B);let D=e.render.frame;r[w.id]!==D&&(p(w),r[w.id]=D)}function u(w){let S=d();w.__bindingPointIndex=S;let _=n.createBuffer(),B=w.__size,D=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,B,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let S=s[w.id],_=w.uniforms,B=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let D=0,F=_.length;D<F;D++){let U=Array.isArray(_[D])?_[D]:[_[D]];for(let E=0,b=U.length;E<b;E++){let z=U[E];if(m(z,D,E,B)===!0){let $=z.__offset,W=Array.isArray(z.value)?z.value:[z.value],X=0;for(let oe=0;oe<W.length;oe++){let Y=W[oe],ce=y(Y);typeof Y=="number"||typeof Y=="boolean"?(z.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,$+X,z.__data)):Y.isMatrix3?(z.__data[0]=Y.elements[0],z.__data[1]=Y.elements[1],z.__data[2]=Y.elements[2],z.__data[3]=0,z.__data[4]=Y.elements[3],z.__data[5]=Y.elements[4],z.__data[6]=Y.elements[5],z.__data[7]=0,z.__data[8]=Y.elements[6],z.__data[9]=Y.elements[7],z.__data[10]=Y.elements[8],z.__data[11]=0):(Y.toArray(z.__data,X),X+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,S,_,B){let D=w.value,F=S+"_"+_;if(B[F]===void 0)return typeof D=="number"||typeof D=="boolean"?B[F]=D:B[F]=D.clone(),!0;{let U=B[F];if(typeof D=="number"||typeof D=="boolean"){if(U!==D)return B[F]=D,!0}else if(U.equals(D)===!1)return U.copy(D),!0}return!1}function c(w){let S=w.uniforms,_=0,B=16;for(let F=0,U=S.length;F<U;F++){let E=Array.isArray(S[F])?S[F]:[S[F]];for(let b=0,z=E.length;b<z;b++){let $=E[b],W=Array.isArray($.value)?$.value:[$.value];for(let X=0,oe=W.length;X<oe;X++){let Y=W[X],ce=y(Y),ie=_%B,Ce=ie%ce.boundary,Ae=ie+Ce;_+=Ce,Ae!==0&&B-Ae<ce.storage&&(_+=B-Ae),$.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=_,_+=ce.storage}}}let D=_%B;return D>0&&(_+=B-D),w.__size=_,w.__cache={},this}function y(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:h,dispose:f}}var Fo=class{constructor(e={}){let{canvas:t=hp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let c=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=Mi,this.toneMappingExposure=1;let _=this,B=!1,D=0,F=0,U=null,E=-1,b=null,z=new qt,$=new qt,W=null,X=new Mt(0),oe=0,Y=t.width,ce=t.height,ie=1,Ce=null,Ae=null,Oe=new qt(0,0,Y,ce),Ye=new qt(0,0,Y,ce),ct=!1,se=new wo,ae=!1,he=!1,ye=new St,Fe=new St,ve=new j,fe=new qt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function ut(){return U===null?ie:1}let G=i;function Ke(P,te){return t.getContext(P,te)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mc}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",je,!1),G===null){let te="webgl2";if(G=Ke(te,P),G===null)throw Ke(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ze,N,J,Ue,Pe,C,T,H,ge,re,pe,nt,He,Be,wt,ze,et,ht,le,be,Le,qe,Je,Z;function Re(){Ze=new Q0(G),Ze.init(),qe=new kb(G,Ze),N=new $0(G,Ze,e,qe),J=new Cb(G,Ze),N.reverseDepthBuffer&&p&&J.buffers.depth.setReversed(!0),Ue=new ny(G),Pe=new mb,C=new Rb(G,Ze,J,Pe,N,qe,Ue),T=new Z0(_),H=new K0(_),ge=new cv(G),Je=new X0(G,ge),re=new ey(G,ge,Ue,Je),pe=new sy(G,re,ge,Ue),le=new iy(G,N,C),ze=new Y0(Pe),nt=new pb(_,T,H,Ze,N,Je,ze),He=new Ub(_,Pe),Be=new vb,wt=new Mb(Ze),ht=new W0(_,T,H,J,pe,m,l),et=new Tb(_,pe,N),Z=new Nb(G,Ue,N,J),be=new q0(G,Ze,Ue),Le=new ty(G,Ze,Ue),Ue.programs=nt.programs,_.capabilities=N,_.extensions=Ze,_.properties=Pe,_.renderLists=Be,_.shadowMap=et,_.state=J,_.info=Ue}Re();let Q=new fu(_,G);this.xr=Q,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=Ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(P){P!==void 0&&(ie=P,this.setSize(Y,ce,!1))},this.getSize=function(P){return P.set(Y,ce)},this.setSize=function(P,te,ue=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=P,ce=te,t.width=Math.floor(P*ie),t.height=Math.floor(te*ie),ue===!0&&(t.style.width=P+"px",t.style.height=te+"px"),this.setViewport(0,0,P,te)},this.getDrawingBufferSize=function(P){return P.set(Y*ie,ce*ie).floor()},this.setDrawingBufferSize=function(P,te,ue){Y=P,ce=te,ie=ue,t.width=Math.floor(P*ue),t.height=Math.floor(te*ue),this.setViewport(0,0,P,te)},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(Oe)},this.setViewport=function(P,te,ue,M){P.isVector4?Oe.set(P.x,P.y,P.z,P.w):Oe.set(P,te,ue,M),J.viewport(z.copy(Oe).multiplyScalar(ie).round())},this.getScissor=function(P){return P.copy(Ye)},this.setScissor=function(P,te,ue,M){P.isVector4?Ye.set(P.x,P.y,P.z,P.w):Ye.set(P,te,ue,M),J.scissor($.copy(Ye).multiplyScalar(ie).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(P){J.setScissorTest(ct=P)},this.setOpaqueSort=function(P){Ce=P},this.setTransparentSort=function(P){Ae=P},this.getClearColor=function(P){return P.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(P=!0,te=!0,ue=!0){let M=0;if(P){let I=!1;if(U!==null){let K=U.texture.format;I=K===zc||K===Bc||K===Oc}if(I){let K=U.texture.type,me=K===ds||K===rr||K===Io||K===Pr||K===Uc||K===Nc,De=ht.getClearColor(),Ie=ht.getClearAlpha(),$e=De.r,ot=De.g,at=De.b;me?(c[0]=$e,c[1]=ot,c[2]=at,c[3]=Ie,G.clearBufferuiv(G.COLOR,0,c)):(y[0]=$e,y[1]=ot,y[2]=at,y[3]=Ie,G.clearBufferiv(G.COLOR,0,y))}else M|=G.COLOR_BUFFER_BIT}te&&(M|=G.DEPTH_BUFFER_BIT),ue&&(M|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(M)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",je,!1),ht.dispose(),Be.dispose(),wt.dispose(),Pe.dispose(),T.dispose(),H.dispose(),pe.dispose(),Je.dispose(),Z.dispose(),nt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",gs),Q.removeEventListener("sessionend",Ti),Zn.stop()};function Me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let P=Ue.autoReset,te=et.enabled,ue=et.autoUpdate,M=et.needsUpdate,I=et.type;Re(),Ue.autoReset=P,et.enabled=te,et.autoUpdate=ue,et.needsUpdate=M,et.type=I}function je(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function mt(P){let te=P.target;te.removeEventListener("dispose",mt),Bt(te)}function Bt(P){Vt(P),Pe.remove(P)}function Vt(P){let te=Pe.get(P).programs;te!==void 0&&(te.forEach(function(ue){nt.releaseProgram(ue)}),P.isShaderMaterial&&nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,te,ue,M,I,K){te===null&&(te=we);let me=I.isMesh&&I.matrixWorld.determinant()<0,De=ii(P,te,ue,M,I);J.setMaterial(M,me);let Ie=ue.index,$e=1;if(M.wireframe===!0){if(Ie=re.getWireframeAttribute(ue),Ie===void 0)return;$e=2}let ot=ue.drawRange,at=ue.attributes.position,Rt=ot.start*$e,vt=(ot.start+ot.count)*$e;K!==null&&(Rt=Math.max(Rt,K.start*$e),vt=Math.min(vt,(K.start+K.count)*$e)),Ie!==null?(Rt=Math.max(Rt,0),vt=Math.min(vt,Ie.count)):at!=null&&(Rt=Math.max(Rt,0),vt=Math.min(vt,at.count));let Wt=vt-Rt;if(Wt<0||Wt===1/0)return;Je.setup(I,M,De,ue,Ie);let $t,kt=be;if(Ie!==null&&($t=ge.get(Ie),kt=Le,kt.setIndex($t)),I.isMesh)M.wireframe===!0?(J.setLineWidth(M.wireframeLinewidth*ut()),kt.setMode(G.LINES)):kt.setMode(G.TRIANGLES);else if(I.isLine){let gt=M.linewidth;gt===void 0&&(gt=1),J.setLineWidth(gt*ut()),I.isLineSegments?kt.setMode(G.LINES):I.isLineLoop?kt.setMode(G.LINE_LOOP):kt.setMode(G.LINE_STRIP)}else I.isPoints?kt.setMode(G.POINTS):I.isSprite&&kt.setMode(G.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)kt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))kt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let gt=I._multiDrawStarts,hn=I._multiDrawCounts,Lt=I._multiDrawCount,In=Ie?ge.get(Ie).bytesPerElement:1,zn=Pe.get(M).currentProgram.getUniforms();for(let En=0;En<Lt;En++)zn.setValue(G,"_gl_DrawID",En),kt.render(gt[En]/In,hn[En])}else if(I.isInstancedMesh)kt.renderInstances(Rt,Wt,I.count);else if(ue.isInstancedBufferGeometry){let gt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,hn=Math.min(ue.instanceCount,gt);kt.renderInstances(Rt,Wt,hn)}else kt.render(Rt,Wt)};function Et(P,te,ue){P.transparent===!0&&P.side===On&&P.forceSinglePass===!1?(P.side=bn,P.needsUpdate=!0,Sn(P,te,ue),P.side=wi,P.needsUpdate=!0,Sn(P,te,ue),P.side=On):Sn(P,te,ue)}this.compile=function(P,te,ue=null){ue===null&&(ue=P),f=wt.get(ue),f.init(te),S.push(f),ue.traverseVisible(function(I){I.isLight&&I.layers.test(te.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),P!==ue&&P.traverseVisible(function(I){I.isLight&&I.layers.test(te.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();let M=new Set;return P.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let K=I.material;if(K)if(Array.isArray(K))for(let me=0;me<K.length;me++){let De=K[me];Et(De,ue,I),M.add(De)}else Et(K,ue,I),M.add(K)}),S.pop(),f=null,M},this.compileAsync=function(P,te,ue=null){let M=this.compile(P,te,ue);return new Promise(I=>{function K(){if(M.forEach(function(me){Pe.get(me).currentProgram.isReady()&&M.delete(me)}),M.size===0){I(P);return}setTimeout(K,10)}Ze.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let rn=null;function Gt(P){rn&&rn(P)}function gs(){Zn.stop()}function Ti(){Zn.start()}let Zn=new zp;Zn.setAnimationLoop(Gt),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(P){rn=P,Q.setAnimationLoop(P),P===null?Zn.stop():Zn.start()},Q.addEventListener("sessionstart",gs),Q.addEventListener("sessionend",Ti),this.render=function(P,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(te),te=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,te,U),f=wt.get(P,S.length),f.init(te),S.push(f),Fe.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),se.setFromProjectionMatrix(Fe),he=this.localClippingEnabled,ae=ze.init(this.clippingPlanes,he),g=Be.get(P,w.length),g.init(),w.push(g),Q.enabled===!0&&Q.isPresenting===!0){let K=_.xr.getDepthSensingMesh();K!==null&&en(K,te,-1/0,_.sortObjects)}en(P,te,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Ce,Ae),xe=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,xe&&ht.addToRenderList(g,P),this.info.render.frame++,ae===!0&&ze.beginShadows();let ue=f.state.shadowsArray;et.render(ue,P,te),ae===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let M=g.opaque,I=g.transmissive;if(f.setupLights(),te.isArrayCamera){let K=te.cameras;if(I.length>0)for(let me=0,De=K.length;me<De;me++){let Ie=K[me];Mn(M,I,P,Ie)}xe&&ht.render(P);for(let me=0,De=K.length;me<De;me++){let Ie=K[me];fn(g,P,Ie,Ie.viewport)}}else I.length>0&&Mn(M,I,P,te),xe&&ht.render(P),fn(g,P,te);U!==null&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),P.isScene===!0&&P.onAfterRender(_,P,te),Je.resetDefaultState(),E=-1,b=null,S.pop(),S.length>0?(f=S[S.length-1],ae===!0&&ze.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function en(P,te,ue,M){if(P.visible===!1)return;if(P.layers.test(te.layers)){if(P.isGroup)ue=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(te);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||se.intersectsSprite(P)){M&&fe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Fe);let me=pe.update(P),De=P.material;De.visible&&g.push(P,me,De,ue,fe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||se.intersectsObject(P))){let me=pe.update(P),De=P.material;if(M&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),fe.copy(P.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),fe.copy(me.boundingSphere.center)),fe.applyMatrix4(P.matrixWorld).applyMatrix4(Fe)),Array.isArray(De)){let Ie=me.groups;for(let $e=0,ot=Ie.length;$e<ot;$e++){let at=Ie[$e],Rt=De[at.materialIndex];Rt&&Rt.visible&&g.push(P,me,Rt,ue,fe.z,at)}}else De.visible&&g.push(P,me,De,ue,fe.z,null)}}let K=P.children;for(let me=0,De=K.length;me<De;me++)en(K[me],te,ue,M)}function fn(P,te,ue,M){let I=P.opaque,K=P.transmissive,me=P.transparent;f.setupLightsView(ue),ae===!0&&ze.setGlobalState(_.clippingPlanes,ue),M&&J.viewport(z.copy(M)),I.length>0&&fi(I,te,ue),K.length>0&&fi(K,te,ue),me.length>0&&fi(me,te,ue),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Mn(P,te,ue,M){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[M.id]===void 0&&(f.state.transmissionRenderTarget[M.id]=new Ni(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?Po:ds,minFilter:sr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let K=f.state.transmissionRenderTarget[M.id],me=M.viewport||z;K.setSize(me.z,me.w);let De=_.getRenderTarget();_.setRenderTarget(K),_.getClearColor(X),oe=_.getClearAlpha(),oe<1&&_.setClearColor(16777215,.5),_.clear(),xe&&ht.render(ue);let Ie=_.toneMapping;_.toneMapping=Mi;let $e=M.viewport;if(M.viewport!==void 0&&(M.viewport=void 0),f.setupLightsView(M),ae===!0&&ze.setGlobalState(_.clippingPlanes,M),fi(P,ue,M),C.updateMultisampleRenderTarget(K),C.updateRenderTargetMipmap(K),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let at=0,Rt=te.length;at<Rt;at++){let vt=te[at],Wt=vt.object,$t=vt.geometry,kt=vt.material,gt=vt.group;if(kt.side===On&&Wt.layers.test(M.layers)){let hn=kt.side;kt.side=bn,kt.needsUpdate=!0,jn(Wt,ue,M,$t,kt,gt),kt.side=hn,kt.needsUpdate=!0,ot=!0}}ot===!0&&(C.updateMultisampleRenderTarget(K),C.updateRenderTargetMipmap(K))}_.setRenderTarget(De),_.setClearColor(X,oe),$e!==void 0&&(M.viewport=$e),_.toneMapping=Ie}function fi(P,te,ue){let M=te.isScene===!0?te.overrideMaterial:null;for(let I=0,K=P.length;I<K;I++){let me=P[I],De=me.object,Ie=me.geometry,$e=M===null?me.material:M,ot=me.group;De.layers.test(ue.layers)&&jn(De,te,ue,Ie,$e,ot)}}function jn(P,te,ue,M,I,K){P.onBeforeRender(_,te,ue,M,I,K),P.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),I.onBeforeRender(_,te,ue,M,P,K),I.transparent===!0&&I.side===On&&I.forceSinglePass===!1?(I.side=bn,I.needsUpdate=!0,_.renderBufferDirect(ue,te,M,I,P,K),I.side=wi,I.needsUpdate=!0,_.renderBufferDirect(ue,te,M,I,P,K),I.side=On):_.renderBufferDirect(ue,te,M,I,P,K),P.onAfterRender(_,te,ue,M,I,K)}function Sn(P,te,ue){te.isScene!==!0&&(te=we);let M=Pe.get(P),I=f.state.lights,K=f.state.shadowsArray,me=I.state.version,De=nt.getParameters(P,I.state,K,te,ue),Ie=nt.getProgramCacheKey(De),$e=M.programs;M.environment=P.isMeshStandardMaterial?te.environment:null,M.fog=te.fog,M.envMap=(P.isMeshStandardMaterial?H:T).get(P.envMap||M.environment),M.envMapRotation=M.environment!==null&&P.envMap===null?te.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",mt),$e=new Map,M.programs=$e);let ot=$e.get(Ie);if(ot!==void 0){if(M.currentProgram===ot&&M.lightsStateVersion===me)return ni(P,De),ot}else De.uniforms=nt.getUniforms(P),P.onBeforeCompile(De,_),ot=nt.acquireProgram(De,Ie),$e.set(Ie,ot),M.uniforms=De.uniforms;let at=M.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(at.clippingPlanes=ze.uniform),ni(P,De),M.needsLights=Hi(P),M.lightsStateVersion=me,M.needsLights&&(at.ambientLightColor.value=I.state.ambient,at.lightProbe.value=I.state.probe,at.directionalLights.value=I.state.directional,at.directionalLightShadows.value=I.state.directionalShadow,at.spotLights.value=I.state.spot,at.spotLightShadows.value=I.state.spotShadow,at.rectAreaLights.value=I.state.rectArea,at.ltc_1.value=I.state.rectAreaLTC1,at.ltc_2.value=I.state.rectAreaLTC2,at.pointLights.value=I.state.point,at.pointLightShadows.value=I.state.pointShadow,at.hemisphereLights.value=I.state.hemi,at.directionalShadowMap.value=I.state.directionalShadowMap,at.directionalShadowMatrix.value=I.state.directionalShadowMatrix,at.spotShadowMap.value=I.state.spotShadowMap,at.spotLightMatrix.value=I.state.spotLightMatrix,at.spotLightMap.value=I.state.spotLightMap,at.pointShadowMap.value=I.state.pointShadowMap,at.pointShadowMatrix.value=I.state.pointShadowMatrix),M.currentProgram=ot,M.uniformsList=null,ot}function Qi(P){if(P.uniformsList===null){let te=P.currentProgram.getUniforms();P.uniformsList=No.seqWithValue(te.seq,P.uniforms)}return P.uniformsList}function ni(P,te){let ue=Pe.get(P);ue.outputColorSpace=te.outputColorSpace,ue.batching=te.batching,ue.batchingColor=te.batchingColor,ue.instancing=te.instancing,ue.instancingColor=te.instancingColor,ue.instancingMorph=te.instancingMorph,ue.skinning=te.skinning,ue.morphTargets=te.morphTargets,ue.morphNormals=te.morphNormals,ue.morphColors=te.morphColors,ue.morphTargetsCount=te.morphTargetsCount,ue.numClippingPlanes=te.numClippingPlanes,ue.numIntersection=te.numClipIntersection,ue.vertexAlphas=te.vertexAlphas,ue.vertexTangents=te.vertexTangents,ue.toneMapping=te.toneMapping}function ii(P,te,ue,M,I){te.isScene!==!0&&(te=we),C.resetTextureUnits();let K=te.fog,me=M.isMeshStandardMaterial?te.environment:null,De=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ui,Ie=(M.isMeshStandardMaterial?H:T).get(M.envMap||me),$e=M.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,ot=!!ue.attributes.tangent&&(!!M.normalMap||M.anisotropy>0),at=!!ue.morphAttributes.position,Rt=!!ue.morphAttributes.normal,vt=!!ue.morphAttributes.color,Wt=Mi;M.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Wt=_.toneMapping);let $t=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,kt=$t!==void 0?$t.length:0,gt=Pe.get(M),hn=f.state.lights;if(ae===!0&&(he===!0||P!==b)){let pn=P===b&&M.id===E;ze.setState(M,P,pn)}let Lt=!1;M.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==hn.state.version||gt.outputColorSpace!==De||I.isBatchedMesh&&gt.batching===!1||!I.isBatchedMesh&&gt.batching===!0||I.isBatchedMesh&&gt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&gt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&gt.instancing===!1||!I.isInstancedMesh&&gt.instancing===!0||I.isSkinnedMesh&&gt.skinning===!1||!I.isSkinnedMesh&&gt.skinning===!0||I.isInstancedMesh&&gt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&gt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&gt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&gt.instancingMorph===!1&&I.morphTexture!==null||gt.envMap!==Ie||M.fog===!0&&gt.fog!==K||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==ze.numPlanes||gt.numIntersection!==ze.numIntersection)||gt.vertexAlphas!==$e||gt.vertexTangents!==ot||gt.morphTargets!==at||gt.morphNormals!==Rt||gt.morphColors!==vt||gt.toneMapping!==Wt||gt.morphTargetsCount!==kt)&&(Lt=!0):(Lt=!0,gt.__version=M.version);let In=gt.currentProgram;Lt===!0&&(In=Sn(M,te,I));let zn=!1,En=!1,on=!1,Nt=In.getUniforms(),an=gt.uniforms;if(J.useProgram(In.program)&&(zn=!0,En=!0,on=!0),M.id!==E&&(E=M.id,En=!0),zn||b!==P){J.buffers.depth.getReversed()?(ye.copy(P.projectionMatrix),fp(ye),pp(ye),Nt.setValue(G,"projectionMatrix",ye)):Nt.setValue(G,"projectionMatrix",P.projectionMatrix),Nt.setValue(G,"viewMatrix",P.matrixWorldInverse);let gn=Nt.map.cameraPosition;gn!==void 0&&gn.setValue(G,ve.setFromMatrixPosition(P.matrixWorld)),N.logarithmicDepthBuffer&&Nt.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(M.isMeshPhongMaterial||M.isMeshToonMaterial||M.isMeshLambertMaterial||M.isMeshBasicMaterial||M.isMeshStandardMaterial||M.isShaderMaterial)&&Nt.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,En=!0,on=!0)}if(I.isSkinnedMesh){Nt.setOptional(G,I,"bindMatrix"),Nt.setOptional(G,I,"bindMatrixInverse");let pn=I.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Nt.setValue(G,"boneTexture",pn.boneTexture,C))}I.isBatchedMesh&&(Nt.setOptional(G,I,"batchingTexture"),Nt.setValue(G,"batchingTexture",I._matricesTexture,C),Nt.setOptional(G,I,"batchingIdTexture"),Nt.setValue(G,"batchingIdTexture",I._indirectTexture,C),Nt.setOptional(G,I,"batchingColorTexture"),I._colorsTexture!==null&&Nt.setValue(G,"batchingColorTexture",I._colorsTexture,C));let ln=ue.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&le.update(I,ue,In),(En||gt.receiveShadow!==I.receiveShadow)&&(gt.receiveShadow=I.receiveShadow,Nt.setValue(G,"receiveShadow",I.receiveShadow)),M.isMeshGouraudMaterial&&M.envMap!==null&&(an.envMap.value=Ie,an.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),M.isMeshStandardMaterial&&M.envMap===null&&te.environment!==null&&(an.envMapIntensity.value=te.environmentIntensity),En&&(Nt.setValue(G,"toneMappingExposure",_.toneMappingExposure),gt.needsLights&&Jn(an,on),K&&M.fog===!0&&He.refreshFogUniforms(an,K),He.refreshMaterialUniforms(an,M,ie,ce,f.state.transmissionRenderTarget[P.id]),No.upload(G,Qi(gt),an,C)),M.isShaderMaterial&&M.uniformsNeedUpdate===!0&&(No.upload(G,Qi(gt),an,C),M.uniformsNeedUpdate=!1),M.isSpriteMaterial&&Nt.setValue(G,"center",I.center),Nt.setValue(G,"modelViewMatrix",I.modelViewMatrix),Nt.setValue(G,"normalMatrix",I.normalMatrix),Nt.setValue(G,"modelMatrix",I.matrixWorld),M.isShaderMaterial||M.isRawShaderMaterial){let pn=M.uniformsGroups;for(let gn=0,si=pn.length;gn<si;gn++){let Ai=pn[gn];Z.update(Ai,In),Z.bind(Ai,In)}}return In}function Jn(P,te){P.ambientLightColor.needsUpdate=te,P.lightProbe.needsUpdate=te,P.directionalLights.needsUpdate=te,P.directionalLightShadows.needsUpdate=te,P.pointLights.needsUpdate=te,P.pointLightShadows.needsUpdate=te,P.spotLights.needsUpdate=te,P.spotLightShadows.needsUpdate=te,P.rectAreaLights.needsUpdate=te,P.hemisphereLights.needsUpdate=te}function Hi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,te,ue){Pe.get(P.texture).__webglTexture=te,Pe.get(P.depthTexture).__webglTexture=ue;let M=Pe.get(P);M.__hasExternalTextures=!0,M.__autoAllocateDepthBuffer=ue===void 0,M.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),M.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,te){let ue=Pe.get(P);ue.__webglFramebuffer=te,ue.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(P,te=0,ue=0){U=P,D=te,F=ue;let M=!0,I=null,K=!1,me=!1;if(P){let Ie=Pe.get(P);if(Ie.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(G.FRAMEBUFFER,null),M=!1;else if(Ie.__webglFramebuffer===void 0)C.setupRenderTarget(P);else if(Ie.__hasExternalTextures)C.rebindTextures(P,Pe.get(P.texture).__webglTexture,Pe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let at=P.depthTexture;if(Ie.__boundDepthTexture!==at){if(at!==null&&Pe.has(at)&&(P.width!==at.image.width||P.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(P)}}let $e=P.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(me=!0);let ot=Pe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ot[te])?I=ot[te][ue]:I=ot[te],K=!0):P.samples>0&&C.useMultisampledRTT(P)===!1?I=Pe.get(P).__webglMultisampledFramebuffer:Array.isArray(ot)?I=ot[ue]:I=ot,z.copy(P.viewport),$.copy(P.scissor),W=P.scissorTest}else z.copy(Oe).multiplyScalar(ie).floor(),$.copy(Ye).multiplyScalar(ie).floor(),W=ct;if(J.bindFramebuffer(G.FRAMEBUFFER,I)&&M&&J.drawBuffers(P,I),J.viewport(z),J.scissor($),J.setScissorTest(W),K){let Ie=Pe.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie.__webglTexture,ue)}else if(me){let Ie=Pe.get(P.texture),$e=te||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.__webglTexture,ue||0,$e)}E=-1},this.readRenderTargetPixels=function(P,te,ue,M,I,K,me){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&me!==void 0&&(De=De[me]),De){J.bindFramebuffer(G.FRAMEBUFFER,De);try{let Ie=P.texture,$e=Ie.format,ot=Ie.type;if(!N.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!N.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=P.width-M&&ue>=0&&ue<=P.height-I&&G.readPixels(te,ue,M,I,qe.convert($e),qe.convert(ot),K)}finally{let Ie=U!==null?Pe.get(U).__webglFramebuffer:null;J.bindFramebuffer(G.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(P,te,ue,M,I,K,me){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&me!==void 0&&(De=De[me]),De){let Ie=P.texture,$e=Ie.format,ot=Ie.type;if(!N.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=P.width-M&&ue>=0&&ue<=P.height-I){J.bindFramebuffer(G.FRAMEBUFFER,De);let at=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.bufferData(G.PIXEL_PACK_BUFFER,K.byteLength,G.STREAM_READ),G.readPixels(te,ue,M,I,qe.convert($e),qe.convert(ot),0);let Rt=U!==null?Pe.get(U).__webglFramebuffer:null;J.bindFramebuffer(G.FRAMEBUFFER,Rt);let vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await up(G,vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,K),G.deleteBuffer(at),G.deleteSync(vt),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,te=null,ue=0){P.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,P=arguments[1]);let M=Math.pow(2,-ue),I=Math.floor(P.image.width*M),K=Math.floor(P.image.height*M),me=te!==null?te.x:0,De=te!==null?te.y:0;C.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,ue,0,0,me,De,I,K),J.unbindTexture()};let es=G.createFramebuffer(),Vi=G.createFramebuffer();this.copyTextureToTexture=function(P,te,ue=null,M=null,I=0,K=null){P.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),M=arguments[0]||null,P=arguments[1],te=arguments[2],K=arguments[3]||0,ue=null),K===null&&(I!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=I,I=0):K=0);let me,De,Ie,$e,ot,at,Rt,vt,Wt,$t=P.isCompressedTexture?P.mipmaps[K]:P.image;if(ue!==null)me=ue.max.x-ue.min.x,De=ue.max.y-ue.min.y,Ie=ue.isBox3?ue.max.z-ue.min.z:1,$e=ue.min.x,ot=ue.min.y,at=ue.isBox3?ue.min.z:0;else{let ln=Math.pow(2,-I);me=Math.floor($t.width*ln),De=Math.floor($t.height*ln),P.isDataArrayTexture?Ie=$t.depth:P.isData3DTexture?Ie=Math.floor($t.depth*ln):Ie=1,$e=0,ot=0,at=0}M!==null?(Rt=M.x,vt=M.y,Wt=M.z):(Rt=0,vt=0,Wt=0);let kt=qe.convert(te.format),gt=qe.convert(te.type),hn;te.isData3DTexture?(C.setTexture3D(te,0),hn=G.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(C.setTexture2DArray(te,0),hn=G.TEXTURE_2D_ARRAY):(C.setTexture2D(te,0),hn=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,te.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,te.unpackAlignment);let Lt=G.getParameter(G.UNPACK_ROW_LENGTH),In=G.getParameter(G.UNPACK_IMAGE_HEIGHT),zn=G.getParameter(G.UNPACK_SKIP_PIXELS),En=G.getParameter(G.UNPACK_SKIP_ROWS),on=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,$t.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$t.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),G.pixelStorei(G.UNPACK_SKIP_ROWS,ot),G.pixelStorei(G.UNPACK_SKIP_IMAGES,at);let Nt=P.isDataArrayTexture||P.isData3DTexture,an=te.isDataArrayTexture||te.isData3DTexture;if(P.isDepthTexture){let ln=Pe.get(P),pn=Pe.get(te),gn=Pe.get(ln.__renderTarget),si=Pe.get(pn.__renderTarget);J.bindFramebuffer(G.READ_FRAMEBUFFER,gn.__webglFramebuffer),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let Ai=0;Ai<Ie;Ai++)Nt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,I,at+Ai),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(te).__webglTexture,K,Wt+Ai)),G.blitFramebuffer($e,ot,me,De,Rt,vt,me,De,G.DEPTH_BUFFER_BIT,G.NEAREST);J.bindFramebuffer(G.READ_FRAMEBUFFER,null),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(I!==0||P.isRenderTargetTexture||Pe.has(P)){let ln=Pe.get(P),pn=Pe.get(te);J.bindFramebuffer(G.READ_FRAMEBUFFER,es),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,Vi);for(let gn=0;gn<Ie;gn++)Nt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ln.__webglTexture,I,at+gn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ln.__webglTexture,I),an?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,K,Wt+gn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,K),I!==0?G.blitFramebuffer($e,ot,me,De,Rt,vt,me,De,G.COLOR_BUFFER_BIT,G.NEAREST):an?G.copyTexSubImage3D(hn,K,Rt,vt,Wt+gn,$e,ot,me,De):G.copyTexSubImage2D(hn,K,Rt,vt,$e,ot,me,De);J.bindFramebuffer(G.READ_FRAMEBUFFER,null),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else an?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(hn,K,Rt,vt,Wt,me,De,Ie,kt,gt,$t.data):te.isCompressedArrayTexture?G.compressedTexSubImage3D(hn,K,Rt,vt,Wt,me,De,Ie,kt,$t.data):G.texSubImage3D(hn,K,Rt,vt,Wt,me,De,Ie,kt,gt,$t):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,K,Rt,vt,me,De,kt,gt,$t.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,K,Rt,vt,$t.width,$t.height,kt,$t.data):G.texSubImage2D(G.TEXTURE_2D,K,Rt,vt,me,De,kt,gt,$t);G.pixelStorei(G.UNPACK_ROW_LENGTH,Lt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,In),G.pixelStorei(G.UNPACK_SKIP_PIXELS,zn),G.pixelStorei(G.UNPACK_SKIP_ROWS,En),G.pixelStorei(G.UNPACK_SKIP_IMAGES,on),K===0&&te.generateMipmaps&&G.generateMipmap(hn),J.unbindTexture()},this.copyTextureToTexture3D=function(P,te,ue=null,M=null,I=0){return P.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ue=arguments[0]||null,M=arguments[1]||null,P=arguments[2],te=arguments[3],I=arguments[4]||0),Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,te,ue,M,I)},this.initRenderTarget=function(P){Pe.get(P).__webglFramebuffer===void 0&&C.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),J.unbindTexture()},this.resetState=function(){D=0,F=0,U=null,J.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var Xp=new mn,xd=new j,Ki=class extends Fa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Zt(e,3)),this.setAttribute("uv",new Zt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new ir(t,6,1);return this.setAttribute("instanceStart",new ji(i,3,0)),this.setAttribute("instanceEnd",new ji(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new ir(t,6,1);return this.setAttribute("instanceColorStart",new ji(i,3,0)),this.setAttribute("instanceColorEnd",new ji(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new La(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Xp.setFromBufferAttribute(t),this.boundingBox.union(Xp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)xd.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xd)),xd.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(xd));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Qe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};hi.line={uniforms:Za.merge([Qe.common,Qe.fog,Qe.line]),vertexShader:`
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
		`};var lr=class extends di{constructor(e){super({type:"LineMaterial",uniforms:Za.clone(hi.line.uniforms),vertexShader:hi.line.vertexShader,fragmentShader:hi.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var mu=new qt,qp=new j,$p=new j,Wn=new qt,Xn=new qt,hs=new qt,gu=new j,vu=new St,qn=new Oa,Yp=new j,yd=new mn,bd=new vi,us=new qt,fs,Br;function Zp(n,e,t){return us.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),us.multiplyScalar(1/us.w),us.x=Br/t.width,us.y=Br/t.height,us.applyMatrix4(n.projectionMatrixInverse),us.multiplyScalar(1/us.w),Math.abs(Math.max(us.x,us.y))}function Fb(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){qn.start.fromBufferAttribute(s,a),qn.end.fromBufferAttribute(r,a),qn.applyMatrix4(t);let h=new j,u=new j;fs.distanceSqToSegment(qn.start,qn.end,u,h),u.distanceTo(h)<Br*.5&&e.push({point:u,pointOnLine:h,distance:fs.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function Ob(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,h=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),d=-e.near;fs.at(1,hs),hs.w=1,hs.applyMatrix4(e.matrixWorldInverse),hs.applyMatrix4(i),hs.multiplyScalar(1/hs.w),hs.x*=r.x/2,hs.y*=r.y/2,hs.z=0,gu.copy(hs),vu.multiplyMatrices(e.matrixWorldInverse,o);for(let p=0,m=u;p<m;p++){if(Wn.fromBufferAttribute(l,p),Xn.fromBufferAttribute(h,p),Wn.w=1,Xn.w=1,Wn.applyMatrix4(vu),Xn.applyMatrix4(vu),Wn.z>d&&Xn.z>d)continue;if(Wn.z>d){let S=Wn.z-Xn.z,_=(Wn.z-d)/S;Wn.lerp(Xn,_)}else if(Xn.z>d){let S=Xn.z-Wn.z,_=(Xn.z-d)/S;Xn.lerp(Wn,_)}Wn.applyMatrix4(i),Xn.applyMatrix4(i),Wn.multiplyScalar(1/Wn.w),Xn.multiplyScalar(1/Xn.w),Wn.x*=r.x/2,Wn.y*=r.y/2,Xn.x*=r.x/2,Xn.y*=r.y/2,qn.start.copy(Wn),qn.start.z=0,qn.end.copy(Xn),qn.end.z=0;let y=qn.closestPointToPointParameter(gu,!0);qn.at(y,Yp);let g=$h.lerp(Wn.z,Xn.z,y),f=g>=-1&&g<=1,w=gu.distanceTo(Yp)<Br*.5;if(f&&w){qn.start.fromBufferAttribute(l,p),qn.end.fromBufferAttribute(h,p),qn.start.applyMatrix4(o),qn.end.applyMatrix4(o);let S=new j,_=new j;fs.distanceSqToSegment(qn.start,qn.end,_,S),t.push({point:_,pointOnLine:S,distance:fs.origin.distanceTo(_),object:n,face:null,faceIndex:p,uv:null,uv1:null})}}}var ps=class extends jt{constructor(e=new Ki,t=new lr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)qp.fromBufferAttribute(t,o),$p.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+qp.distanceTo($p);let r=new ir(s,2,1);return e.setAttribute("instanceDistanceStart",new ji(r,1,0)),e.setAttribute("instanceDistanceEnd",new ji(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;fs=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Br=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),bd.copy(a.boundingSphere).applyMatrix4(o);let h;if(i)h=Br*.5;else{let d=Math.max(s.near,bd.distanceToPoint(fs.origin));h=Zp(s,d,l.resolution)}if(bd.radius+=h,fs.intersectsSphere(bd)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),yd.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=Br*.5;else{let d=Math.max(s.near,yd.distanceToPoint(fs.origin));u=Zp(s,d,l.resolution)}yd.expandByScalar(u),fs.intersectsBox(yd)!==!1&&(i?Fb(this,t):Ob(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(mu),this.material.uniforms.resolution.value.set(mu.z,mu.w))}};var Qp=180/Math.PI,zr=1e-4,jp=n=>n.kind==="face"&&(n.type==="c"||n.type==="k"||n.type==="t")||n.kind==="edge"&&n.type==="c"?{o:n.o,d:n.d}:null,yu=n=>n.kind==="point"?n.p:n.kind==="face"&&n.type==="s"||n.kind==="edge"&&n.type==="c"?n.o:null,Qa=n=>n.kind==="face"&&(n.type==="c"||n.type==="s")||n.kind==="edge"&&n.type==="c"?n.r:n.kind==="point"?0:null,Jp=n=>n.kind==="face"&&n.type==="p"?{o:n.o,n:n.n}:null,Kp=n=>n.kind==="edge"&&n.type==="l"?{o:n.a,d:n.b.clone().sub(n.a).normalize()}:null;function wd(n,e){let t=n.o.clone().sub(e.o),i=new j().crossVectors(n.d,e.d),s=i.length();return s<zr?t.sub(n.d.clone().multiplyScalar(t.dot(n.d))).length():Math.abs(t.dot(i))/s}var Bb=(n,e)=>{let t=n.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},_d=(n,e)=>Math.acos(Math.min(1,Math.abs(n.dot(e))))*Qp;function bu(n,e,t){let i=1/0,s=-1/0,r=n.pts;if(!r||!r.length){let a=(yu(n)||t).clone().sub(t).dot(e);return[a,a]}for(let o=0;o<r.length;o+=3){let a=(r[o]-t.x)*e.x+(r[o+1]-t.y)*e.y+(r[o+2]-t.z)*e.z;a<i&&(i=a),a>s&&(s=a)}return[i,s]}function em(n,e){let t=n.length/3,i=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*i/4e6))),r=1/0,o=0,a=0;for(let u=0;u<t;u+=s){let d=n[3*u],p=n[3*u+1],m=n[3*u+2];for(let c=0;c<i;c+=s){let y=e[3*c]-d,g=e[3*c+1]-p,f=e[3*c+2]-m,w=y*y+g*g+f*f;w<r&&(r=w,o=u,a=c)}}let l=new j(n[3*o],n[3*o+1],n[3*o+2]),h=new j(e[3*a],e[3*a+1],e[3*a+2]);return{d:Math.sqrt(r),p:l,q:h,approx:s>1}}var zb={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function el(n){if(n.kind==="part")return"Part";if(n.kind==="point")return"Point";if(n.kind==="edge")return n.type==="c"?Math.abs(n.length-2*Math.PI*n.r)<.001*n.r?"Circle":"Arc":n.type==="l"?"Line":"Edge";let e=zb[n.type]||"Face";return(n.type==="c"||n.type==="k"||n.type==="s")&&n.inner?e+" (hole)":e}function Hb(n){let e=[];if(n.kind==="part")return n.volume&&e.push(["Volume",n.volume,"\xB3"]),n.area&&e.push(["Surface area",n.area,"\xB2"]),n.size&&e.push(["Size",n.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(n.kind==="point")return[["x",n.p.x,""],["y",n.p.y,""],["z",n.p.z,""]];if(n.kind==="edge"){if(n.type==="c"){let t=Math.abs(n.length-2*Math.PI*n.r)<.001*n.r;e.push(["Diameter",2*n.r],["Radius",n.r]),t||e.push(["Arc length",n.length])}else e.push(["Length",n.length]);return e}if(n.type==="c"&&e.push(["Diameter",2*n.r]),n.type==="s"&&e.push(["Diameter",2*n.r]),n.type==="k"&&e.push(["Half-angle",n.half*Qp,"\xB0"]),n.type==="t"&&e.push(["Major radius",n.R],["Minor radius",n.r]),e.push(["Area",n.area,"\xB2"]),n.type==="c"&&n.pts){let[t,i]=bu(n,n.d,n.o);e.push(["Length along axis",i-t])}return e}function Vb(n,e,t,i){let s=wd(t,i),r=Qa(n),o=Qa(e),a,l=s+r+o;s>=r+o?a=s-r-o:s<=Math.abs(r-o)?a=Math.abs(r-o)-s:a=0;let[h,u]=bu(n,t.d,t.o),[d,p]=bu(e,t.d,t.o),m=Math.max(0,d-u,h-p),c=Math.max(Math.abs(p-h),Math.abs(u-d)),y=[["Centre distance",s]];return m>1e-6&&y.push(["Axial gap",m]),y.unshift(["Minimum distance",Math.hypot(a,m)]),y.push(["Maximum distance",Math.hypot(l,c)]),y}function Gb(n,e){let t=Jp(n),i=Jp(e),s=jp(n),r=jp(e),o=Kp(n),a=Kp(e),l=yu(n),h=yu(e);if(t&&i)return Math.abs(t.n.dot(i.n))>1-zr?[["Distance",Math.abs(i.o.clone().sub(t.o).dot(t.n))]]:[["Angle",_d(t.n,i.n),"\xB0"],...Ka(n,e)];let u=t||i,d=t?r||a:s||o,p=t?e:n;if(u&&d){let g=Math.abs(d.d.dot(u.n));if(g<zr){let f=Math.abs(d.o.clone().sub(u.o).dot(u.n)),w=Qa(p);return w?[["Minimum distance",Math.max(0,f-w)],["Centre distance",f],["Maximum distance",f+w]]:[["Distance",f]]}return g>1-zr&&p.kind==="edge"&&p.type==="c"?[["Distance",Math.abs(p.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-_d(d.d,u.n),"\xB0"],...Ka(n,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-zr?Vb(n,e,s,r):[["Angle between axes",_d(s.d,r.d),"\xB0"],["Axis distance",wd(s,r)],...Ka(n,e)];let m=g=>g.kind==="point"?g.p:null,c=m(n),y=m(e);if(c&&(r||a)||y&&(s||o)){let g=c||y,f=c?r||a:s||o,w=c?e:n,S=Bb(g,f),_=Qa(w);return _?[["Minimum distance",Math.abs(S-_)],["Distance to axis",S],["Maximum distance",S+_]]:[["Distance",S]]}if(c&&i||y&&t){let g=c||y,f=t||i;return[["Distance",Math.abs(g.clone().sub(f.o).dot(f.n))]]}if(o&&a)return Math.abs(o.d.dot(a.d))>1-zr?[["Distance",wd(o,a)]]:[["Angle",_d(o.d,a.d),"\xB0"],...Ka(n,e)];if(o&&r||a&&s){let g=o||a,f=s||r;if(Math.abs(g.d.dot(f.d))>1-zr){let w=s?n:e,S=wd(g,f);return[["Minimum distance",Math.max(0,S-Qa(w))],["Distance to axis",S]]}}if(l&&h){let g=[["Centre distance",l.distanceTo(h)]],f=h.clone().sub(l);return g.push(["\u0394x",f.x],["\u0394y",f.y],["\u0394z",f.z]),g}return Ka(n,e)}function Ka(n,e){if(!n.pts||!e.pts)return[];let t=em(n.pts,e.pts),i=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",i.x],["\u0394y",i.y],["\u0394z",i.z]]}function _u(n){if(!n.length)return{rows:[]};if(n.length===1)return{rows:Hb(n[0])};if(n.length===2){let s=Gb(n[0],n[1]),r=null,[o,a]=n;if(o.kind==="point"&&a.kind==="point"){r=[o.p,a.p];let l=a.p.clone().sub(o.p);return{rows:[["Distance",l.length()],["\u0394x",l.x],["\u0394y",l.y],["\u0394z",l.z]],line:r}}if(s.some(l=>/^Minimum/.test(l[0]))&&o.pts&&a.pts){let l=em(o.pts,a.pts);l.d>1e-6&&(r=[l.p,l.q])}return{rows:s,line:r}}let e=n.filter(s=>s.kind==="face"),t=n.filter(s=>s.kind==="edge"),i=[];return e.length&&i.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&i.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:i}}function tm(n,e){let t=0,i=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let o=0;o<n.length;o+=3)for(let a=0;a<3;a++)s[a]=Math.min(s[a],n[o+a]),r[a]=Math.max(r[a],n[o+a]);for(let o=0;o<e.length;o+=3){let a=e[o]*3,l=e[o+1]*3,h=e[o+2]*3,u=n[a],d=n[a+1],p=n[a+2],m=n[l],c=n[l+1],y=n[l+2],g=n[h],f=n[h+1],w=n[h+2];t+=(u*(c*w-y*f)-d*(m*w-y*g)+p*(m*f-c*g))/6;let S=m-u,_=c-d,B=y-p,D=g-u,F=f-d,U=w-p;i+=Math.hypot(_*U-B*F,B*D-S*U,S*F-_*D)/2}return{volume:Math.abs(t),area:i,size:[0,1,2].map(o=>r[o]-s[o])}}var zo=n=>(n.p.g||"")+"/"+(n.label||n.p.n),Bo=n=>(n.p.g?n.p.g+"/":"")+n.p.n,nm=n=>[Bo(n),zo(n).replace(/^\//,"")];function im(n){let e={},t={};for(let i of n)e[Bo(i)]=(e[Bo(i)]||0)+1;for(let i of n){let s=Bo(i);t[s]=(t[s]||0)+1,i.label=e[s]>1?`${i.p.n} <${t[s]}>`:i.p.n}}function sm(n){let e=n.map(t=>{let i=t[0]==="!";return[i,new RegExp("^"+(i?t.slice(1):t).replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$","is")]});return(...t)=>{let i=!1;for(let[s,r]of e)t.some(o=>o&&r.test(o))&&(i=!s);return i}}var ft=j,Hr=Math.PI,Md=30*Hr/180;function Wb(n,e){let t=n.length/3,i=new Int32Array(n.buffer,n.byteOffset,n.length),s=16;for(;s<t*2;)s*=2;let r=new Int32Array(s).fill(-1),o=new Uint32Array(t),a=0;for(let l=0;l<t;l++){let h=i[3*l],u=i[3*l+1],d=i[3*l+2],p=Math.imul(Math.imul(Math.imul(h,73856093)^u,19349663)^d,83492791);for(p=(p^p>>>15)&s-1;r[p]>=0;p=p+1&s-1){let m=r[p];if(i[3*m]===h&&i[3*m+1]===u&&i[3*m+2]===d)break}r[p]<0?r[p]=l:a++,o[l]=r[p]}return a?Uint32Array.from(e,l=>o[l]):e}function Xb(n,e,t=null,i=null){let s=Wb(n,e),r=s.length/3,o=n.length/3,a=new Float32Array(r*3),l=new Float32Array(r*3),h=Math.cos(35*Hr/180);for(let U=0;U<r;U++){let E=s[3*U]*3,b=s[3*U+1]*3,z=s[3*U+2]*3,$=n[b]-n[E],W=n[b+1]-n[E+1],X=n[b+2]-n[E+2],oe=n[z]-n[E],Y=n[z+1]-n[E+1],ce=n[z+2]-n[E+2],ie=W*ce-X*Y,Ce=X*oe-$*ce,Ae=$*Y-W*oe,Oe=Math.hypot(ie,Ce,Ae)||1;a[3*U]=ie,a[3*U+1]=Ce,a[3*U+2]=Ae,l[3*U]=ie/Oe,l[3*U+1]=Ce/Oe,l[3*U+2]=Ae/Oe}let u=new Uint32Array(o+1);for(let U=0;U<s.length;U++)u[s[U]+1]++;for(let U=0;U<o;U++)u[U+1]+=u[U];let d=u.slice(0,o),p=new Uint32Array(s.length);for(let U=0;U<s.length;U++)p[d[s[U]]++]=U;let m=t?new Int32Array(r).fill(-1):null,c=[0,0,0];t&&t.forEach((U,E)=>{U.v?.length&&m.fill(E,U.t0,U.t0+U.n)});let y=(U,E)=>{let b=l[3*U],z=l[3*U+1],$=l[3*U+2],W=m&&m[U]>=0?t[m[U]]:null,X=0,oe=0,Y=0;if(W){let ce=W.v,ie=n[3*E]-ce[0],Ce=n[3*E+1]-ce[1],Ae=n[3*E+2]-ce[2];if(W.type==="p")X=ce[3],oe=ce[4],Y=ce[5];else if(W.type==="s")X=ie,oe=Ce,Y=Ae;else{let ct=ie*ce[3]+Ce*ce[4]+Ae*ce[5];X=ie-ct*ce[3],oe=Ce-ct*ce[4],Y=Ae-ct*ce[5];let se=Math.hypot(X,oe,Y);if(se<.001)X=oe=Y=0;else if(W.type==="k"){let ae=Math.sign(ct)*Math.sin(Math.abs(ce[6])),he=Math.cos(ce[6])/se;X=X*he-ae*ce[3],oe=oe*he-ae*ce[4],Y=Y*he-ae*ce[5]}else if(W.type==="t"){let ae=ce[6]/se;X=ie-X*ae,oe=Ce-oe*ae,Y=Ae-Y*ae}}let Oe=Math.hypot(X,oe,Y),Ye=Oe&&(X*b+oe*z+Y*$)/Oe;if(Math.abs(Ye)>.5){let ct=Math.sign(Ye)/Oe;return c[0]=X*ct,c[1]=oe*ct,c[2]=Y*ct,c}}return c[0]=b,c[1]=z,c[2]=$,c},g=U=>{let E=U-U%3,b=s[U]*3,z=s[E+(U+1)%3]*3,$=s[E+(U+2)%3]*3,W=n[z]-n[b],X=n[z+1]-n[b+1],oe=n[z+2]-n[b+2],Y=n[$]-n[b],ce=n[$+1]-n[b+1],ie=n[$+2]-n[b+2];return Math.atan2(Math.hypot(X*ie-oe*ce,oe*Y-W*ie,W*ce-X*Y),W*Y+X*ce+oe*ie)},f=new Uint32Array(s.length),w=[],S=[],_=new Float32Array(Math.max(9,o*3*1.5)|0),B=new Float32Array(_.length),D=0;for(let U=0;U<o;U++){w.length=0,S.length=0;let E=D;for(let b=u[U];b<u[U+1];b++){let z=p[b],$=z/3|0,W=0;for(;W<w.length;W++){let Y=w[W];if(l[3*$]*l[3*Y]+l[3*$+1]*l[3*Y+1]+l[3*$+2]*l[3*Y+2]>=h)break}W===w.length&&(w.push($),S.push(0,0,0));let X=g(z),oe=y($,U);S[3*W]+=X*oe[0],S[3*W+1]+=X*oe[1],S[3*W+2]+=X*oe[2],f[z]=E+W}if((D+w.length)*3>_.length){let b=z=>{let $=new Float32Array(z.length*2);return $.set(z),$};_=b(_),B=b(B)}for(let b=0;b<w.length;b++){let z=S[3*b],$=S[3*b+1],W=S[3*b+2],X=Math.hypot(z,$,W)||1,oe=3*D++;_[oe]=n[3*U],_[oe+1]=n[3*U+1],_[oe+2]=n[3*U+2],B[oe]=z/X,B[oe+1]=$/X,B[oe+2]=W/X,i?.push(U)}}let F=new un;return F.setAttribute("position",new tn(_.slice(0,3*D),3)),F.setAttribute("normal",new tn(B.slice(0,3*D),3)),F.setIndex(new tn(D>65535?f:Uint16Array.from(f),1)),F.computeBoundingSphere(),F}function tl(n){return new Ki().setPositions(n)}var rm=new Ki,nl=["#2c4a9a","#3b7dc4","#4fb0c6","#7cc79a","#c5dc7a","#f2e36b","#f5b14c","#ee8a3a"],wu="#b3122e";function om(n){return n._g?n._g:n._g=n.meshes.map(e=>{let t=e.edges?tl(e.edges):null,i=()=>t||(t=(()=>{let r=new un;return r.setAttribute("position",new tn(e.pos,3)),r.setIndex(new tn(e.idx,1)),e.crease=new Sr(r,e.res?50:30).attributes.position.array,tl(e.crease)})()),s=e.res?[]:null;return{geom:Xb(e.pos,e.idx,e.faces,s),from:s,edgesOf:i,soft:e.soft?tl(e.soft):null}})}function Sd(n){if(n._faces)return n._faces;let e=n.idx.length/3,t=new Int32Array(e);if(n.faces)return n.faces.forEach((d,p)=>t.fill(p,d.t0,d.t0+d.n)),n._faces={list:n.faces,tri:t,cad:!0};let i=n.pos,s=n.idx,r=new Float32Array(e*3),o=new Float32Array(e);for(let d=0;d<e;d++){let p=s[3*d]*3,m=s[3*d+1]*3,c=s[3*d+2]*3,y=i[m]-i[p],g=i[m+1]-i[p+1],f=i[m+2]-i[p+2],w=i[c]-i[p],S=i[c+1]-i[p+1],_=i[c+2]-i[p+2],B=g*_-f*S,D=f*w-y*_,F=y*S-g*w,U=Math.hypot(B,D,F)||1;r[3*d]=B/U,r[3*d+1]=D/U,r[3*d+2]=F/U,o[d]=U/2}let a=new Map;for(let d=0;d<e;d++)for(let p=0;p<3;p++){let m=s[3*d+p],c=s[3*d+(p+1)%3],y=m<c?m*4294967296+c:c*4294967296+m,g=a.get(y);g?g.push(d):a.set(y,[d])}t.fill(-1);let l=[],h=Math.cos(30*Hr/180),u=[];for(let d=0;d<e;d++){if(t[d]>=0)continue;let p=l.length,m=[],c=!0,y=0;for(t[d]=p,u.push(d);u.length;){let f=u.pop();m.push(f),y+=o[f],r[3*f]*r[3*d]+r[3*f+1]*r[3*d+1]+r[3*f+2]*r[3*d+2]<.99995&&(c=!1);for(let w=0;w<3;w++){let S=s[3*f+w],_=s[3*f+(w+1)%3],B=S<_?S*4294967296+_:_*4294967296+S;for(let D of a.get(B))t[D]<0&&r[3*f]*r[3*D]+r[3*f+1]*r[3*D+1]+r[3*f+2]*r[3*D+2]>=h&&(t[D]=p,u.push(D))}}let g=s[3*d]*3;l.push(c?{tris:Uint32Array.from(m),type:"p",size:y,v:[i[g],i[g+1],i[g+2],r[3*d],r[3*d+1],r[3*d+2]]}:{tris:Uint32Array.from(m),type:"o",size:y,v:[]})}return n._faces={list:l,tri:t,cad:!1}}function am(n,e){if(n.tris)for(let t of n.tris)e(t);else for(let t=n.t0;t<n.t0+n.n;t++)e(t)}var lm={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},qb=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],$b=n=>lm[n.mat]||lm[(qb.find(e=>e[0].test(n.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function Ed(n,e={}){Ot.enabled=!1;let t=new Fo({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=Ui,t.localClippingEnabled=!0;let i=t.domElement;i.tabIndex=0,i.style.display="block",i.style.width=i.style.height="100%",i.style.outline="none",i.style.touchAction="none",n.insertBefore(i,n.firstChild);let s=new Ks,r=new Nn(30,1,.1,5e3),o=new Ps(-1,1,1,-1,.1,5e3),a=r,l={hemi:.52*Hr,sun:.72*Hr,fill:.2*Hr},h=new Cr(16777215,7038560,l.hemi),u=new nr(16775923,l.sun),d=new nr(14674175,l.fill);s.add(h,u,u.target,d,d.target),t.shadowMap.type=Ro,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.04;let p=new pi(new ft(0,0,-1),1e9),m=new yn,c=new yn,y=new yn;s.add(m,c,y);let g={value:0},f={value:0},w={value:0},S=x=>{let k=new Qs(Object.assign({metalness:.15,roughness:.42,side:On,clippingPlanes:[p],polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:1},x));return k.onBeforeCompile=A=>{Object.assign(A.uniforms,{faceK:g,faceC:f,faceHi:w}),A.vertexShader=`uniform float faceK, faceC, faceHi;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { vec3 nv = normalize( normalMatrix * normal ); vec4 q = mvPosition;
        q.z -= min( faceHi, ( faceC - faceK * q.z ) * length( nv.xy ) / max( abs( nv.z ), 0.02 ) );
        q = projectionMatrix * q; gl_Position.z = q.z / q.w * gl_Position.w; }`),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`{ float top = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
        if ( top > 0.8 ) outgoingLight *= ( 0.8 + 0.2 * ( 1.0 - exp( ( 0.8 - top ) * 5.0 ) ) ) / top; }
      #include <opaque_fragment>`)},k},_={lo:{value:0},hi:{value:1},amp:{value:0}},B=new Map;function D(x){if(B.has(x))return B.get(x);let k=S({color:"#ffffff",metalness:0,roughness:.8}),A=k.onBeforeCompile;return B.set(x,k),k.customProgramCacheKey=()=>"cv-result",k.onBeforeCompile=V=>{A(V),Object.assign(V.uniforms,{rLo:_.lo,rHi:_.hi,rLim:{value:x},rAmp:_.amp}),V.vertexShader=`attribute float rv; attribute vec3 rd; uniform float rAmp; varying float vRv;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRv = rv; transformed += rAmp * rd;`);let de=nl.length-1,Se=We=>{let Ge=new Mt(We);return`vec3(${[Ge.r,Ge.g,Ge.b].map(Ve=>Ve.toFixed(5)).join()})`};V.fragmentShader=`uniform float rLo, rHi, rLim; varying float vRv;
      vec3 ramp( float t ) { vec3 c = ${Se(nl[0])}; ${nl.slice(1).map((We,Ge)=>`c = mix( c, ${Se(We)}, clamp( t * ${de}.0 - ${Ge}.0, 0.0, 1.0 ) );`).join(" ")} return c; }
      `+V.fragmentShader.replace("#include <opaque_fragment>",`{ float lit = clamp( dot( outgoingLight, vec3( 0.3333 ) ), 0.0, 1.0 );
        outgoingLight = ( vRv > rLim ? ${Se(wu)} : ramp( clamp( ( vRv - rLo ) / ( rHi - rLo ), 0.0, 1.0 ) ) ) * mix( 0.62, 1.04, lit ); }
      #include <opaque_fragment>`)},k}let F=()=>t.getPixelRatio(),U=.06,E={value:0},b={value:0},z={value:0},$=x=>{let k=new lr(Object.assign({side:On,color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[p]},x));return k.onBeforeCompile=A=>{Object.assign(A.uniforms,{lineBias:E,lineK:b,lineHi:z}),A.vertexShader=`uniform float lineBias, lineK, lineHi;
`+A.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += min(lineHi, lineBias - lineK * start.z); end.z += min(lineHi, lineBias - lineK * end.z);")},k},W=$({transparent:!1}),X=$({transparent:!1}),oe=new Map,Y=[W,X],ce=(x,k)=>Object.assign(k,{stencilWrite:!0,stencilRef:x,stencilFuncMask:x,stencilWriteMask:x,stencilFunc:Lo,stencilFail:Di,stencilZFail:Di,stencilZPass:or}),ie=new Mt("#4c5c62"),Ce=new Map;function Ae(x){let k=x.toFixed(3),A=Ce.get(k);if(A)return A;let V=de=>{let Se=S({color:"#ffffff",transparent:!0,...de}),We=Se.onBeforeCompile;return Se.customProgramCacheKey=()=>"cv-glass",Se.onBeforeCompile=Ge=>{We(Ge),Object.assign(Ge.uniforms,{gOp:{value:x},gCol:{value:ie}}),Ge.fragmentShader=`uniform float gOp; uniform vec3 gCol;
`+Ge.fragmentShader.replace("#include <opaque_fragment>",`{ float turn = 1.0 - abs( dot( normalize( vViewPosition ), normal ) );
          outgoingLight = gCol; diffuseColor.a = gOp * ( 0.55 + 3.2 * turn * turn * turn ); }
        #include <opaque_fragment>`)},Se};return A={pre:V({colorWrite:!1,depthWrite:!0}),face:ce(64,V({depthWrite:!1})),line:ce(128,$({color:ie,opacity:Math.min(.75,.1+3.6*x)}))},Y.push(A.line),oe.set(A.line,.9),A.line.resolution.copy(W.resolution),A.line.linewidth=.9*F(),Ce.set(k,A),A}let Oe=S({color:3126106}),Ye=S({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),ct=(x,k)=>new Fi({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:wr,side:x,clippingPlanes:[p],stencilFail:k,stencilZFail:k,stencilZPass:k}),se=ct(bn,$a),ae=ct(wi,Ya),he=new Ji(1,1),ye=$({transparent:!1,depthWrite:!0,clippingPlanes:[]});Y.push(ye);let Fe=new ps(new Ki,ye),ve=new ps(new Ki,X);for(let x of[Fe,ve])x.renderOrder=1e7,x.frustumCulled=!1,x.visible=!1,s.add(x);let fe=new yn;s.add(fe);let we=(x,k)=>S({color:x,emissive:x,emissiveIntensity:.35,transparent:!0,opacity:k,depthWrite:!1,polygonOffsetUnits:-4}),xe=we(15764480,.85),ut=we(16101441,.45),G=we(16761963,.32),Ke=$({color:15227148,transparent:!1}),Ze=$({color:16097024,transparent:!1});Y.push(Ke,Ze);let N={under:!1,edges:e.edges!==!1,tangent:e.tangent===!0,photo:!1,ortho:!1,explode:0,bend:!1,result:-1,axis:"off",normal:new ft(1,0,0),at:0,flip:!1,preset:-1},J={target:new ft,dist:100,q:new ci,R:50,C:new ft},Ue=new mn,Pe=new ft,C=[],T=null,H=[],ge=null,re=!0,pe=[-1,1],nt=!1,He={},Be=(x,k)=>(He[x]||[]).forEach(A=>A(k)),wt=()=>{re=!0,Be("change")};function ze(){let x=getComputedStyle(n),k=(A,V)=>x.getPropertyValue(A).trim()||V;s.background=new Mt(e.background||k("--cv-view","#dfe3e8")),W.color.set(k("--cv-edge","#2b3033")),X.color.set(k("--cv-soft-edge","#9aa3a8")),ye.color.set(k("--cv-cut","#000000")),ie.set(le(s.background)<.25?"#b4c6cc":"#43535a");for(let A of Ce.values())A.line.color.copy(ie);Le(),Be("theme")}let et=.42,ht=.27,le=x=>.2126*x.r+.7152*x.g+.0722*x.b;function be(x,k){let A=new Mt(x),V=le(A);if(!k||V>=et)return A;let de=ht+V*(et-ht)/et-V;return A.setRGB(Math.min(1,A.r+de),Math.min(1,A.g+de),Math.min(1,A.b+de))}function Le(){let x=le(s.background)<.25;for(let k of H)k.sm.color.copy(be(k.p.c,x)),k.vc&&(k.vcM.color.copy(be(k.vc,x&&!N.photo)),N.photo&&k.vcM.color.convertSRGBToLinear()),k.capMat.color.copy(be(k.vc||k.p.c,x&&!N.photo)).multiplyScalar(.92),N.photo&&k.capMat.color.convertSRGBToLinear();re=!0}let qe=null;function Je(){let x=new Ks,k=new Er(100,32,16),A=k.attributes.position,V=[];for(let Ge=0;Ge<A.count;Ge++){let Ve=.5+.5*A.getZ(Ge)/100;V.push(.16+.5*Ve,.17+.5*Ve,.19+.52*Ve)}k.setAttribute("color",new Zt(V,3)),x.add(new jt(k,new Fi({vertexColors:!0,side:bn})));let de=(Ge,Ve,Te,Xe,dt,yt)=>{let rt=new jt(new Ji(Ge,Ve),new Fi({color:new Mt(yt,yt,yt),side:On}));rt.position.set(Te,Xe,dt),rt.lookAt(0,0,0),x.add(rt)};de(60,40,0,40,70,6),de(40,30,-70,-30,20,3),de(40,30,75,-20,10,2.5),de(80,20,0,60,-60,1.2);let Se=new ar(t),We=Se.fromScene(x,.035).texture;return Se.dispose(),We}function Z(x){let[k,A,V]=$b(x);return new Tr({color:new Mt(k||x.c).convertSRGBToLinear(),metalness:A,roughness:V,clearcoat:A?0:.25,clearcoatRoughness:.4,transparent:x.a<1,opacity:x.a,depthWrite:x.a>=1,side:On,clippingPlanes:[p],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Re(x){N.photo=!!x,x&&!qe&&(qe=Je()),t.toneMapping=x?ko:Mi,t.toneMappingExposure=.85,t.outputColorSpace=x?Gn:Ui,t.shadowMap.enabled=x,s.environment=x?qe:null,u.castShadow=x,u.intensity=x?1.5:l.sun,h.intensity=x?.25:l.hemi,d.intensity=x?0:l.fill;for(let k of H)x&&!k.pm&&(k.pm=Z(k.p)),k.base=x?k.pm:k.sm,k.mat!==Oe&&(k.mat=k.base),k.mesh.material=k.mat,k.mesh.castShadow=k.mesh.receiveShadow=x&&k.p.a>=1;Le(),s.traverse(k=>{k.material&&(k.material.needsUpdate=!0)}),Ft(),ke()}let Q={l:0,r:0,t:0,b:0};function Me(x={}){Object.assign(Q,{l:0,r:0,t:0,b:0},x),ke()}function ke(){let x=n.clientWidth||1,k=n.clientHeight||1,A=x/k,V=new ft(0,0,1).applyQuaternion(J.q),de=J.dist*Math.tan(Md/2),Se=J.R*(1+1.3*N.explode)*(M()||I()?2:1);a=N.ortho?o:r;let We=J.target.distanceTo(J.C),Ge=N.ortho?Math.max(J.dist,4*Se+We):J.dist;a.position.copy(J.target).addScaledVector(V,Ge),a.quaternion.copy(J.q);let Ve=Ge+V.dot(new ft().subVectors(J.target,J.C));N.ortho?Object.assign(o,{left:-de*A,right:de*A,top:de,bottom:-de,near:Math.max(.01,Ve-3*Se),far:Ve+4*Se}):Object.assign(r,{aspect:A,near:Ve>3.2*Se?Ve-3*Se:Math.max(.05,Math.min(Ge,Math.max(Ve,0))/300),far:Ve+4*Se}),Q.r||Q.l||Q.t||Q.b?a.setViewOffset(x,k,(Q.r-Q.l)/2,(Q.b-Q.t)/2,x,k):a.view&&a.clearViewOffset(),a.updateProjectionMatrix(),a.updateMatrixWorld();let Te=3*2*Math.tan(Md/2)/k;if(E.value=N.ortho?Te*J.dist:0,b.value=N.ortho?0:Te,z.value=Math.min(.004*Se,U),f.value=E.value/3,g.value=b.value/3,w.value=5*z.value,u.position.copy(a.position).addScaledVector(new ft().setFromMatrixColumn(a.matrixWorld,0),-.4*Ge).addScaledVector(new ft().setFromMatrixColumn(a.matrixWorld,1),.6*Ge),u.target.position.copy(J.target),u.target.updateMatrixWorld(),d.position.copy(a.position).addScaledVector(new ft().setFromMatrixColumn(a.matrixWorld,0),.7*Ge).addScaledVector(new ft().setFromMatrixColumn(a.matrixWorld,1),-.3*Ge),d.target.position.copy(J.target),d.target.updateMatrixWorld(),N.photo){let Xe=u.shadow.camera;Xe.left=Xe.bottom=-1.3*Se,Xe.right=Xe.top=1.3*Se,Xe.near=.1,Xe.far=2*Ge+6*Se,Xe.updateProjectionMatrix()}wt()}let je=()=>2*J.dist*Math.tan(Md/2)/(n.clientHeight||1),mt=x=>new ft().setFromMatrixColumn(a.matrixWorld,x);function Bt(x,k,A){let V=je();if(A&&!N.ortho){let de=new ft().subVectors(A,a.position).dot(mt(2))*-1;de>0&&(V*=de/J.dist)}J.target.addScaledVector(mt(0),-x*V).addScaledVector(mt(1),k*V),ke()}function Vt(x,k,A,V){if(V){let yt=Math.min(Math.max(J.dist*x,J.R*.002),J.R*30),rt=yt/J.dist;J.target.sub(V).multiplyScalar(rt).add(V),J.dist=yt,ke();return}let de=i.getBoundingClientRect(),Se=de.left+(de.width+Q.l-Q.r)/2,We=de.top+(de.height+Q.t-Q.b)/2,Ge=(k??Se)-Se,Ve=(A??We)-We,Te=Math.min(Math.max(J.dist*x,J.R*.01),J.R*30),Xe=1-Te/J.dist,dt=je();J.target.addScaledVector(mt(0),Ge*dt*Xe).addScaledVector(mt(1),-Ve*dt*Xe),J.dist=Te,ke()}let Et=[new ft(1,0,0),new ft(0,1,0),new ft(0,0,1)],rn=new ci,Gt=new ci;function gs(x,k,A){Gt.copy(J.q).invert(),J.q.multiply(rn.setFromAxisAngle(Et[1],x)).multiply(rn.setFromAxisAngle(Et[0],k)).normalize(),A&&J.target.sub(A).applyQuaternion(Gt.premultiply(J.q)).add(A),ke()}function Ti(x){J.q.multiply(rn.setFromAxisAngle(Et[2],x)).normalize(),ke()}function Zn(x,k,A){J.q.setFromRotationMatrix(new St().makeBasis(x,k,A))}let en={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function fn(x,k){let A=new ft(...x).normalize(),V=new ft(...k||(Math.abs(A.z)>.99?[0,A.z>0?1:-1,0]:[0,0,1]));Math.abs(A.z)>.99&&!k&&V.set(0,1,0);let de=new ft().crossVectors(V,A).normalize();V.crossVectors(A,de),Zn(de,V,A)}function Mn(x,k){if(Array.isArray(x))fn(x);else if(en[x])fn(en[x]);else return!1;return k?ke():jn(),!0}function fi(){let x=new St().makeRotationFromQuaternion(J.q),k=(Se,We)=>{let Ge=-1;for(let Ve=0;Ve<3;Ve++)Ve!==We&&(Ge<0||Math.abs(Se.getComponent(Ve))>Math.abs(Se.getComponent(Ge)))&&(Ge=Ve);return[new ft().setComponent(Ge,Se.getComponent(Ge)<0?-1:1),Ge]},[A,V]=k(new ft().setFromMatrixColumn(x,2),-1),[de]=k(new ft().setFromMatrixColumn(x,1),V);Zn(new ft().crossVectors(de,A),de,A),ke()}function jn(x){let k=x?new Set(Ie(x)):null;m.updateMatrixWorld(!0),Ue.makeEmpty();for(let st of H)st.holder.visible&&(!k||k.has(st.k))&&Ue.expandByObject(st.mesh);Ue.isEmpty()&&Ue.setFromObject(m),Ue.isEmpty()&&Ue.set(new ft(-50,-50,-50),new ft(50,50,50)),J.target.copy(Ue.getCenter(new ft));let A=n.clientHeight||1,V=Math.max(80,(n.clientWidth||1)-Q.l-Q.r),de=Math.max(80,A-Q.t-Q.b),Se=V/de,We=new St().makeRotationFromQuaternion(J.q),Ge=new ft().setFromMatrixColumn(We,0),Ve=new ft().setFromMatrixColumn(We,1),Te=new ft().setFromMatrixColumn(We,2),Xe=Math.tan(Md/2)*de/A,dt=1.08,yt=new ft,rt=0;for(let st=0;st<8;st++){yt.set(st&1?Ue.max.x:Ue.min.x,st&2?Ue.max.y:Ue.min.y,st&4?Ue.max.z:Ue.min.z).sub(J.target);let tt=Math.max(Math.abs(yt.dot(Ve)),Math.abs(yt.dot(Ge))/Se)*dt;rt=Math.max(rt,N.ortho?tt/Xe:tt/Xe+yt.dot(Te))}J.dist=Math.max(rt,.001),ke()}let Sn=()=>[Math.max(80,(n.clientWidth||1)-Q.l-Q.r),Math.max(80,(n.clientHeight||1)-Q.t-Q.b)],Qi=()=>Math.min(...Sn())*je();function ni(x,k){J.target.set(...x),J.dist*=k/Qi(),ke()}let ii=null,Jn=null;function Hi(x=!1){let k=p.normal.clone().negate(),A=new ft,V=new ft;Math.abs(k.z)<.7?(V.set(0,0,1),A.crossVectors(V,k).normalize(),V.crossVectors(k,A)):(V.set(0,1,0),A.crossVectors(V,k).normalize(),V.crossVectors(k,A)),Zn(A,V,k),Jn=J.q.clone(),N.ortho=!0,x?jn():ke()}function es(x,k,A){if(!k)return A.set(0,0,0);let V=x.p.e;return Array.isArray(V)?A.set(V[0],V[1],V[2]).multiplyScalar(k):A.copy(x.center).sub(Pe).multiplyScalar(1.2*k)}function Vi(x,k){for(let Te of[m,c,y])for(;Te.children.length;)Te.remove(Te.children[0]);let A=new Map(H.map(Te=>[Te.p.n,Te.on]));H=[],Nt=[],ge=null,Xt=[],Ln=null,Tn();let V=om(x),de={};C=[];let Se=new Map;for(let Te of x.bodies||[]){let Xe=Te.joint||null,dt={n:Te.n,N:null,parent:Se.get(Te.parent)||null,joint:Xe,q:Xe?Xe.home??0:0,M:new St,kids:[]};Xe&&(dt.o=new ft(...Xe.o),dt.d=new ft(...Xe.d).normalize()),C.push(dt),Se.set(Te.n,dt),dt.parent?.kids.push(dt)}gt(!1),x.parts.forEach((Te,Xe)=>{let dt=Te.c+"|"+Te.a,yt=de[dt]||(de[dt]=S({color:Te.c,transparent:Te.a<1,opacity:Te.a,depthWrite:Te.a>=1})),rt=new yn,st=new yn,tt=V[Te.m],bt=x.meshes[Te.m].pos;if(Te.x){st.matrixAutoUpdate=!1,st.matrix.set(...Te.x);let nn=bt,ai=Te.x;bt=new Float32Array(nn.length);for(let Pi=0;Pi<nn.length;Pi+=3){let v=nn[Pi],R=nn[Pi+1],L=nn[Pi+2];bt[Pi]=ai[0]*v+ai[1]*R+ai[2]*L+ai[3],bt[Pi+1]=ai[4]*v+ai[5]*R+ai[6]*L+ai[7],bt[Pi+2]=ai[8]*v+ai[9]*R+ai[10]*L+ai[11]}}let Dt=N.photo?Z(Te):null,dn=Dt||yt,xt=new jt(tt.geom,dn);xt.renderOrder=Te.a<1?2:0,xt.castShadow=xt.receiveShadow=N.photo&&Te.a>=1;let Ht=new ps(rm,W),Yt=tt.soft?new ps(tt.soft,X):null;Ht.frustumCulled=!1,Ht.renderOrder=1,Yt&&(Yt.frustumCulled=!1,Yt.renderOrder=1);let Dn=new jt(tt.geom,se),oi=new jt(tt.geom,ae),ki=(Te.t?Xe+x.parts.length:Xe)*3;Dn.renderOrder=ki+1,oi.renderOrder=ki+2;let _s=new Fi({color:Te.c,transparent:Te.a<1,opacity:Te.a<1?.3:1,depthWrite:Te.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Lo,stencilFail:or,stencilZFail:or,stencilZPass:or,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:On,toneMapped:!1}),Ii=new jt(he,_s);Ii.renderOrder=ki+3,Ii.onAfterRender=nn=>nn.clearStencil(),Ii.frustumCulled=!1,st.add(xt,Ht,Dn,oi),Yt&&st.add(Yt),rt.add(st),m.add(rt),c.add(Ii);let os=new ft(1/0,1/0,1/0),as=new ft(-1/0,-1/0,-1/0);for(let nn=0;nn<bt.length;nn+=3)os.min(new ft(bt[nn],bt[nn+1],bt[nn+2])),as.max(new ft(bt[nn],bt[nn+1],bt[nn+2]));H.push({k:Xe,p:Te,g:tt,holder:rt,inner:st,mesh:xt,line:Ht,soft:Yt,sb:Dn,sf:oi,cap:Ii,capMat:_s,mat:dn,base:dn,sm:yt,pm:Dt,world:bt,idx:x.meshes[Te.m].idx,src:x.meshes[Te.m],center:os.clone().add(as).multiplyScalar(.5),lo:os,hi:as,off:new ft,on:k&&A.has(Te.n)?A.get(Te.n):Te.o!==0})});for(let Te of H)Te.body=Se.get(Te.p.k)||null,Te.holder.matrixAutoUpdate=!1;let We=new Set(H.map(Te=>Te.p.g+`
`+(Te.body?.n??"")));for(let Te of H){let Xe=Te.body?.parent;Te.listedWith=Xe&&Te.p.g&&We.has(Te.p.g+`
`+Xe.n)?Xe:Te.body}im(H),Le(),ue(),m.updateMatrixWorld(!0);let Ge=new mn;for(let Te of H)Ge.expandByPoint(Te.lo),Ge.expandByPoint(Te.hi);Ge.isEmpty()&&Ge.set(new ft(-1,-1,-1),new ft(1,1,1)),Ge.getCenter(Pe);let Ve=Ge.getSize(new ft).length()||100;J.C.copy(Pe),J.R=Ve/2,he.dispose(),he=new Ji(Ve*3,Ve*3);for(let Te of H)Te.cap.geometry=he;U=.06*({m:.001,cm:.1,in:1/25.4,inch:1/25.4}[x.units]||1),T=x,N.result=x.results?.length?Math.min(k&&N.result>=0?N.result:0,x.results.length-1):-1,N.result>=0&&hr(N.result),x._tris=x.parts.reduce((Te,Xe)=>Te+(x.meshes[Xe.m]?.idx.length||0)/3,0),k?Ft():(ii=null,N.axis="off",N.preset=-1,N.explode=0,Ft(),Mn("iso")),Be("load",x)}let P=new St,te=new St;function ue(){for(let x of C){if(x.M.copy(x.parent?x.parent.M:P.identity()),!x.joint){x.N&&x.M.multiply(x.N);continue}let k=x.q-(x.joint.home??0);x.joint.type==="slide"?x.M.multiply(te.makeTranslation(x.d.x*k,x.d.y*k,x.d.z*k)):x.M.multiply(te.makeTranslation(x.o.x,x.o.y,x.o.z)).multiply(P.makeRotationAxis(x.d,k*Math.PI/180)).multiply(te.makeTranslation(-x.o.x,-x.o.y,-x.o.z)),x.N&&x.M.multiply(x.N)}}let M=()=>C.some(x=>x.joint&&x.q!==(x.joint.home??0)),I=()=>C.some(x=>x.N);function K(x,k){let A=typeof x=="number"?C.filter(de=>de.joint)[x]:C.find(de=>de.n===x||de.joint?.n===x);if(!A?.joint)return!1;let V=A.joint;return A.q=Math.min(V.hi??1/0,Math.max(V.lo??-1/0,+k||0)),ue(),Ft(),ke(),Be("pose",A),!0}let me=!1;function De(x){let k=M();for(let A of C)A.joint&&x[A.n]!==void 0&&(A.q=Math.min(A.joint.hi??1/0,Math.max(A.joint.lo??-1/0,+x[A.n]||0)));me=!0;try{ue(),Ft(),k!==M()&&ke()}finally{me=!1}Be("pose",null)}function Ie(x){if(x==null)return[];let k=[].concat(x),A=k.filter(We=>typeof We=="number"),V=k.filter(We=>typeof We=="string"),de=V.length?sm(V):null,Se=new Set(A);return H.filter(We=>Se.has(We.k)||de&&de(...nm(We))).map(We=>We.k)}function $e(x,k=.08,A){let V=new Set(Ie(x));for(let de of Ie(A))V.delete(de);for(let de of H)de.gh=V.has(de.k)?Math.max(.005,+k||.08):0;return Ft(),Tn(),[...V]}function ot(){if(H.some(x=>x.gh)){for(let x of H)x.gh=0;Ft(),Tn()}}function at(x,{bare:k=[]}={}){let A=new Set(Ie(k)),V=new Map;for(let[de,Se]of Object.entries(x||{}))for(let We of Ie(/^\d+$/.test(de)?+de:de))V.set(We,Se);for(let de of H)de.vc=V.get(de.k)||"",de.noLine=!!(de.vc&&A.has(de.k)),de.vc&&!de.vcM&&(de.vcM=S({color:de.vc,metalness:.05,roughness:.6}));Le(),Ft()}function Rt(x){let k=I();for(let V of C){let de=x?.[V.n];V.N=de?de.isMatrix4?de.clone():new St().set(...de):null}let A=me;me=!0;try{ue(),Ft(),k!==I()&&ke()}finally{me=A}}let vt=new Map,Wt=new yn;s.add(Wt);function $t(x,{on:k,keep:A=!1}={}){let V=typeof k=="string"?C.find(Se=>Se.n===k):null,de=Wt;return typeof k=="string"&&!V&&console.warn(`cadview: addLayer: no body "${k}"`),typeof k=="number"&&H[k]?de=H[k].inner:V&&(de=new yn,de.matrixAutoUpdate=!1,de.matrix.copy(V.M),Wt.add(de)),de.add(x),vt.set(x,{body:V,holder:de}),re=!0,()=>{vt.delete(x)&&(de.remove(x),V&&Wt.remove(de),re=!0,A||x.traverse(Se=>{Se.geometry&&!H.some(We=>We.g.geom===Se.geometry)&&Se.geometry.dispose(),[].concat(Se.material||[]).forEach(We=>We.dispose())}))}}function kt(){for(let x of[...vt.keys()]){let{body:k,holder:A}=vt.get(x);A.remove(x),k&&Wt.remove(A),vt.delete(x)}re=!0}function gt(x=!0){if(kt(),!!x){for(let k of C)k.N=null;for(let k of H)k.vc="";Le(),ue(),Ft(),ke()}}function hn(x){let k=H.map(de=>de.vc),A=C.map(de=>de.N),V=[...vt.keys()].map(de=>[de,de.visible]);for(let de of H)de.vc="";for(let de of C)de.N=null;for(let[de]of V)de.visible=!1;Le(),ue();try{return x()}finally{H.forEach((de,Se)=>{de.vc=k[Se]}),C.forEach((de,Se)=>{de.N=A[Se]});for(let[de,Se]of V)de.visible=Se;Le(),ue(),Ft()}}let Lt=new Set,In=0,zn=0;function En(x){Lt.add(x);let k=A=>{if(zn=0,nt||!Lt.size)return;let V=Math.min(.1,Math.max(0,(A-In)/1e3)),de=me;In=A,me=!0;try{for(let Se of[...Lt])Se(V)===!0&&(re=!0)}finally{me=de}zn=requestAnimationFrame(k)};return zn||(In=performance.now(),zn=requestAnimationFrame(k)),()=>Lt.delete(x)}let on=x=>!!x&&!!x.on!==N.under,Nt=[],an=new Map,ln=x=>on(x)&&!x.see&&!x.vg&&!x.gh;function pn(x){let k=an.get(x.mat);return k||(k=x.mat.clone(),Object.assign(k,{transparent:!0,opacity:.07,depthWrite:!1}),an.set(x.mat,k)),k}function gn(x,k,A=!1){if(A){let V=Nt.pop();if(!V)return!1;V.vg=!1}else{let V=Pn(x,k);if(!V)return!1;V.it.vg=!0,Nt.push(V.it)}return Ft(),Tn(),ur(Zo(x,k)),!0}function si(){if(Nt.length){for(let x of Nt)x.vg=!1;Nt=[];for(let x of an.values())x.dispose();an.clear(),Ft(),Tn()}}function Ai(x){return x.seeM&&x.seeFor===x.mat||(x.seeM?.dispose(),x.seeFor=x.mat,x.seeM=x.mat.clone(),Object.assign(x.seeM,{transparent:!0,opacity:.15,depthWrite:!1})),x.seeM}let Yr=x=>{let k=T.results[N.result];return k.limits?.[x.p.m]??k.limit??1e30},vs=x=>N.result>=0&&!!x.src.res?.[N.result];function hr(x){let k=T?.results?.[x];if(N.result=k?x:-1,k){_.lo.value=k.lo,_.hi.value=k.hi;let A=new Set;for(let V of H){let de=V.src.res?.[x],Se=V.g;if(!de||A.has(Se))continue;A.add(Se);let We=Se.geom.getAttribute("rv")||Se.geom.setAttribute("rv",new tn(new Float32Array(Se.from.length),1)).getAttribute("rv");for(let Te=0;Te<Se.from.length;Te++)We.array[Te]=de[Se.from[Te]];We.needsUpdate=!0;let Ge=Se.geom.getAttribute("rd")||Se.geom.setAttribute("rd",new tn(new Float32Array(3*Se.from.length),3)).getAttribute("rd"),Ve=V.src.mov?.[x];for(let Te=0;Te<Se.from.length;Te++)for(let Xe=0;Xe<3;Xe++)Ge.array[3*Te+Xe]=Ve?Ve[3*Se.from[Te]+Xe]:0;Ge.needsUpdate=!0}}return k?.bends||(N.bend=!1),_.amp.value=N.bend?k.amp||1:0,Ft(),N.result}function Us(x){return N.bend=!!x,hr(N.result),N.bend}function Gd(x,k){if(N.result<0)return null;let A=Pn(x,k);if(!A||!vs(A.it)||!A.h.face||N.axis!=="off"&&A.h.face.normal.clone().transformDirection(A.it.mesh.matrixWorld).dot(Hn.ray.direction)>0)return null;let V=A.it.g.geom,de=V.getAttribute("position"),Se=V.getAttribute("rv"),We=A.h.face,Ge=A.it.mesh.worldToLocal(A.h.point.clone()),Ve=new ft,Te=[We.a,We.b,We.c].map(Xe=>new ft().fromBufferAttribute(de,Xe));return _i.getBarycoord(Ge,...Te,Ve)?Ve.x*Se.getX(We.a)+Ve.y*Se.getX(We.b)+Ve.z*Se.getX(We.c):null}function Ft(){let x=N.axis!=="off";N.under&&H.every(A=>A.on)&&(N.under=!1,Be("side","empty"));for(let A of H){es(A,N.explode,A.off),A.holder.matrix.makeTranslation(A.off.x,A.off.y,A.off.z),A.body&&A.holder.matrix.premultiply(A.body.M),A.holder.matrixWorldNeedsUpdate=!0,A.holder.visible=on(A);let V=A.gh&&!A.vg?Ae(A.gh):null;A.mesh.material=A.vg?pn(A):V?V.face:A.see?Ai(A):A.vc?A.vcM:vs(A)?D(Yr(A)):A.mat,V&&!A.gp&&(A.gp=new jt(A.g.geom,V.pre),A.gp.renderOrder=20,A.inner.add(A.gp)),A.gp&&(A.gp.visible=!!V,V&&(A.gp.material=V.pre)),A.mesh.renderOrder=V?21:A.p.a<1?2:0,A.line.material=V?V.line:W,A.line.renderOrder=V?22:1,A.line.visible=V?!N.photo:N.edges&&!N.photo&&A.p.a>=1&&!A.see&&!A.vg&&!(A.vc&&A.noLine)&&!(N.bend&&vs(A)),A.line.visible&&A.line.geometry===rm&&(A.line.geometry=A.g.edgesOf()),A.soft&&(A.soft.visible=A.line.visible&&N.tangent&&!V),A.sb.visible=A.sf.visible=x&&ln(A),A.cap.visible=x&&ln(A)}for(let{body:A,holder:V}of vt.values())A&&(V.matrix.copy(A.M),V.matrixWorldNeedsUpdate=!0);(Xt.some(A=>!on(H[A.k]))||Ln&&!on(H[Ln.k]))&&(Xt=Xt.filter(A=>on(H[A.k])),Ln&&!on(H[Ln.k])&&(Ln=null),Tn(),Be("selection",Xt));let k=new Map(H.map(A=>[A.p.n,on(A)]));for(let A of y.children)A.visible=k.has(A.userData.n)?k.get(A.userData.n):!N.under;if(!x)p.normal.set(0,0,-1),p.constant=1e9,Fe.visible=ve.visible=!1;else{m.updateMatrixWorld(!0);let A=new mn().setFromObject(m),V=N.normal,de=1/0,Se=-1/0;for(let Xe=0;Xe<8;Xe++){let dt=V.x*(Xe&1?A.max.x:A.min.x)+V.y*(Xe&2?A.max.y:A.min.y)+V.z*(Xe&4?A.max.z:A.min.z);de=Math.min(de,dt),Se=Math.max(Se,dt)}pe=[de-.5,Se+.5];let We=Math.min(Math.max(N.at,pe[0]),pe[1]),Ge=N.flip?-1:1;p.normal.copy(V).multiplyScalar(Ge),p.constant=-Ge*We;let Ve=V.clone().multiplyScalar(We),Te=Ve.clone().add(p.normal);for(let Xe of H)Xe.cap.position.copy(Ve),Xe.cap.lookAt(Te);cancelAnimationFrame(Zr),Zr=requestAnimationFrame(()=>Ns(We))}wt()}let Zr=0,jr=new Float32Array(0),Wd=new St,ts=new ft;function Ns(x){let k=(A,V)=>{A.geometry.dispose(),A.geometry=tl(V.slice()),A.visible=N.axis!=="off"&&V.length>0};jr=ns(x,A=>on(A)&&!A.gh),k(Fe,jr),k(ve,H.some(A=>A.gh)?ns(x,A=>on(A)&&A.gh):new Float32Array(0)),re=!0}function ns(x,k){let A=N.normal,V=new Float32Array(65536),de=0,Se=(Ve,Te,Xe,dt,yt,rt)=>{let st=dt/(dt-yt);V[de++]=Ve[Te]+(Ve[Xe]-Ve[Te])*st+rt.x,V[de++]=Ve[Te+1]+(Ve[Xe+1]-Ve[Te+1])*st+rt.y,V[de++]=Ve[Te+2]+(Ve[Xe+2]-Ve[Te+2])*st+rt.z},We=new St,Ge=new ft;for(let Ve of H){if(!k(Ve))continue;let Te=Ve.holder.matrix;We.copy(Te).invert(),Ge.copy(A).transformDirection(We);let Xe=Ge.x,dt=Ge.y,yt=Ge.z,rt=new ft().setFromMatrixPosition(Te),st=de,tt=Ve.world,bt=Ve.idx,Dt={x:0,y:0,z:0},dn=x-A.dot(rt);for(let xt=0;xt<bt.length;xt+=3){let Ht=bt[xt]*3,Yt=bt[xt+1]*3,Dn=bt[xt+2]*3,oi=tt[Ht]*Xe+tt[Ht+1]*dt+tt[Ht+2]*yt-dn,ki=tt[Yt]*Xe+tt[Yt+1]*dt+tt[Yt+2]*yt-dn,_s=tt[Dn]*Xe+tt[Dn+1]*dt+tt[Dn+2]*yt-dn,Ii=oi>0,os=ki>0,as=_s>0;if(!(Ii===os&&os===as)){if(de+9>V.length){let nn=new Float32Array(V.length*2);nn.set(V),V=nn}Ii!==os&&Se(tt,Ht,Yt,oi,ki,Dt),os!==as&&Se(tt,Yt,Dn,ki,_s,Dt),as!==Ii&&Se(tt,Dn,Ht,_s,oi,Dt)}}if(!Te.equals(Wd))for(let xt=st;xt<de;xt+=3)ts.set(V[xt],V[xt+1],V[xt+2]).applyMatrix4(Te),V[xt]=ts.x,V[xt+1]=ts.y,V[xt+2]=ts.z}return V.subarray(0,de)}function Fs(x){if(!x||x.axis==="off"){let k=ii,A=N.axis!=="off"&&k&&Jn&&J.q.angleTo(Jn)<.001;ii=null,N.axis="off",N.preset=-1,A&&(J.q.copy(k.q),J.target.copy(k.t),J.dist=k.d,N.ortho=k.o),Ft(),A&&ke();return}N.axis==="off"&&(ii={q:J.q.clone(),t:J.target.clone(),d:J.dist,o:N.ortho},Jn=null),x.normal?(N.normal.set(...x.normal).normalize(),N.axis="n"):(N.axis=x.axis,N.normal.copy(Et["xyz".indexOf(x.axis)])),N.at=x.at??0,N.preset=x.preset??-1,N.flip=x.flip??N.normal.z>.9,Ft(),x.face!==!1&&Hi(!0)}function Xd(x){let k=T?.views?.[x];if(!k)return!1;let A=T.out===-1?-1:1;if(k.normal)Fs({normal:k.normal,at:k.at||0,flip:k.flip,preset:x});else if(k.k==="c")Fs({normal:[0,0,1],at:k.z,flip:A>=0,preset:x});else{let V=(k.deg??90)*Hr/180;Fs({normal:[Math.sin(V),-Math.cos(V),0],at:0,flip:A<=0,preset:x})}return!0}let Hn=new Rr;function Pn(x,k,A=!1){let V=i.getBoundingClientRect();Hn.setFromCamera({x:(x-V.left)/V.width*2-1,y:-(k-V.top)/V.height*2+1},a);let de=H.filter(Ve=>ln(Ve)||A&&Ve.vg),Se=Hn.intersectObjects(de.map(Ve=>Ve.mesh),!1).filter(Ve=>p.distanceToPoint(Ve.point)>=-1e-6),We=Ve=>de.find(Te=>Te.mesh===Ve.object),Ge=Se.find(Ve=>We(Ve).p.a>=1)||Se[0];return Ge?{h:Ge,it:We(Ge)}:null}function qd(x){typeof x=="string"&&(x=H.find(k=>k.p.n===x)||null),typeof x=="number"&&(x=H[x]||null),xi(x?[{k:x.k,kind:"part"}]:[])}let Xt=[],Ln=null,Ci=[],$o=(x,k)=>x&&k&&x.k===k.k&&x.kind===k.kind&&x.i===k.i&&(x.kind!=="point"||x.p.every((A,V)=>Math.abs(A-k.p[V])<1e-6)),Jr=x=>{if(x._segs)return x._segs;let k=x.edges||x.crease||new Float32Array(0),A=x.soft||new Float32Array(0),V=new Float32Array(k.length+A.length);return V.set(k),V.set(A,k.length),x._segs=V},Kr=(x,k)=>{let A=x.edgeInfo;if(!A)return-1;let V=0,de=A.length-1;for(;V<de;){let Se=V+de+1>>1;A[Se].t0<=k?V=Se:de=Se-1}return V},Yo=new St,ri=new ft,Os=new ft;function Zo(x,k){let A=Pn(x,k);if(!A)return null;let V=A.it,de=V.src,Se=i.getBoundingClientRect(),We=x-Se.left,Ge=k-Se.top,Ve=A.h.face&&A.h.face.normal.clone().transformDirection(V.mesh.matrixWorld).dot(Hn.ray.direction)>0;if(N.axis!=="off"&&Ve)return{k:V.k,kind:"part",cut:!0};let Te=Jr(de),Xe=V.mesh.matrixWorld,dt=A.h.distance+.01*J.R;Yo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(Xe);let yt=(xt,Ht)=>(ri.set(Te[xt],Te[xt+1],Te[xt+2]).applyMatrix4(Yo),Ht[0]=(ri.x+1)/2*Se.width,Ht[1]=(1-ri.y)/2*Se.height,ri.z<=1),rt=xt=>(Os.set(Te[xt],Te[xt+1],Te[xt+2]).applyMatrix4(Xe),Os.distanceTo(Hn.ray.origin)<=dt&&p.distanceToPoint(Os)>=-1e-6),st={d:5,s:-1,end:null},tt=[0,0],bt=[0,0],Dt=N.tangent?Te.length:(de.edges||de.crease||Te).length;if(de.edgeInfo){for(let xt of de.edgeInfo)for(let Ht of[xt.t0*6,(xt.t0+xt.n)*6-3]){if(Ht>=Dt||!yt(Ht,tt))continue;let Yt=Math.hypot(tt[0]-We,tt[1]-Ge);Yt<7&&(!st.end||Yt<st.dEnd)&&rt(Ht)&&(Os.set(Te[Ht],Te[Ht+1],Te[Ht+2]).applyMatrix4(Xe),st.end=Os.toArray().map(Dn=>+Dn.toFixed(5)),st.dEnd=Yt)}if(st.end)return{k:V.k,kind:"point",p:st.end};for(let xt=0;xt<Dt;xt+=6){if(!yt(xt,tt)||!yt(xt+3,bt))continue;let Ht=bt[0]-tt[0],Yt=bt[1]-tt[1],Dn=Ht*Ht+Yt*Yt,oi=Dn?Math.max(0,Math.min(1,((We-tt[0])*Ht+(Ge-tt[1])*Yt)/Dn)):0,ki=Math.hypot(tt[0]+oi*Ht-We,tt[1]+oi*Yt-Ge);ki<st.d&&(rt(xt)||rt(xt+3))&&(st={d:ki,s:xt/6})}if(st.s>=0)return{k:V.k,kind:"edge",i:Kr(de,st.s)}}let dn=Sd(de);return{k:V.k,kind:"face",i:dn.tri[A.h.faceIndex]}}function Qr(x){let k=H[x.k];if(!k)return null;let A=k.src,V=k.mesh.matrixWorld,de=k.p.n,Se=(rt,st=0)=>new ft(rt[st],rt[st+1],rt[st+2]).applyMatrix4(V),We=(rt,st)=>new ft(rt[st],rt[st+1],rt[st+2]).transformDirection(V),Ge=(rt,st)=>{let tt=new Float32Array(st.length*3);return st.forEach((bt,Dt)=>{ri.set(rt[3*bt],rt[3*bt+1],rt[3*bt+2]).applyMatrix4(V),tt[3*Dt]=ri.x,tt[3*Dt+1]=ri.y,tt[3*Dt+2]=ri.z}),tt};if(x.kind==="point")return{kind:"point",name:de,p:new ft(...x.p)};if(x.kind==="part"){let rt=A.pos,st=new Float32Array(rt.length);for(let tt=0;tt<rt.length;tt+=3)ri.set(rt[tt],rt[tt+1],rt[tt+2]).applyMatrix4(V),st[tt]=ri.x,st[tt+1]=ri.y,st[tt+2]=ri.z;return{kind:"part",name:de,...tm(st,A.idx),pts:st}}if(x.kind==="face"){let rt=Sd(A).list[x.i];if(!rt)return null;let st=new Set;am(rt,Dt=>{st.add(A.idx[3*Dt]),st.add(A.idx[3*Dt+1]),st.add(A.idx[3*Dt+2])});let tt=rt.v,bt={kind:"face",name:de,type:rt.type,area:rt.size,pts:Ge(A.pos,[...st])};return rt.type==="p"?Object.assign(bt,{o:Se(tt),n:We(tt,3)}):rt.type==="c"?Object.assign(bt,{o:Se(tt),d:We(tt,3),r:tt[6],inner:!!tt[7]}):rt.type==="k"?Object.assign(bt,{o:Se(tt),d:We(tt,3),half:tt[6],inner:!!tt[7]}):rt.type==="s"?Object.assign(bt,{o:Se(tt),r:tt[3],inner:!!tt[4]}):rt.type==="t"&&Object.assign(bt,{o:Se(tt),d:We(tt,3),R:tt[6],r:tt[7]}),bt}let Ve=A.edgeInfo?.[x.i];if(!Ve)return null;let Te=Jr(A),Xe=[];for(let rt=Ve.t0;rt<Ve.t0+Ve.n;rt++)Xe.push(2*rt,2*rt+1);let dt=Ve.v,yt={kind:"edge",name:de,type:Ve.type,length:Ve.size,pts:Ge(Te,Xe)};return Ve.type==="l"?Object.assign(yt,{a:Se(dt),b:Se(dt,3)}):Ve.type==="c"&&Object.assign(yt,{o:Se(dt),d:We(dt,3),r:dt[6]}),yt}function cn(x,k){let A=H[x.k];if(!on(A)||A.vg||A.gh)return null;if(x.kind==="part"){let V=new jt(A.g.geom,k?ut:xe);return V.renderOrder=5,[A,V]}if(x.kind==="face"){let V=Sd(A.src).list[x.i];if(!V)return null;let de=A.g.geom,Se=de.index.array,We=V.tris?V.tris.length:V.n,Ge=new Uint32Array(We*3),Ve=0;am(V,dt=>{Ge[Ve++]=Se[3*dt],Ge[Ve++]=Se[3*dt+1],Ge[Ve++]=Se[3*dt+2]});let Te=new un;Te.setAttribute("position",de.attributes.position),Te.setAttribute("normal",de.attributes.normal),Te.setIndex(new tn(Ge,1));let Xe=new jt(Te,k?ut:xe);return Xe.renderOrder=5,Xe.userData.own=!0,[A,Xe]}if(x.kind==="edge"){let V=A.src.edgeInfo?.[x.i];if(!V)return null;let de=new ps(tl(Jr(A.src).slice(V.t0*6,(V.t0+V.n)*6)),k?Ze:Ke);return de.renderOrder=6,de.frustumCulled=!1,de.userData.own=!0,[A,de]}return null}function Tn(){for(let k of Ci)if(k.parent?.remove(k),k.userData.own){let A=k.geometry;A.index&&(A.deleteAttribute("position"),A.deleteAttribute("normal")),A.dispose()}Ci.length=0;let x=new Set(Xt.filter(k=>k.kind!=="part").map(k=>k.k));for(let k of Xt)k.kind==="part"&&x.delete(k.k);for(let k of x){let A=H[k];if(on(A)&&!A.vg&&!A.gh&&!vs(A)){let V=new jt(A.g.geom,G);V.renderOrder=4,A.inner.add(V),Ci.push(V)}}for(let[k,A]of[...Xt.map(V=>[V,!1]),...Ln&&!(Ln.kind==="face"&&vs(H[Ln.k]))&&!Xt.some(V=>$o(V,Ln))?[[Ln,!0]]:[]]){let V=cn(k,A);V&&(V[0].inner.add(V[1]),Ci.push(V[1]))}ge=Xt.length===1&&Xt[0].kind==="part"?H[Xt[0].k]:null,re=!0}function xi(x){Xt=x.filter(A=>H[A.k]),Tn(),Be("selection",Xt);let k=Xt.length?H[Xt[Xt.length-1].k]:null;Be("select",k?{name:k.p.n,group:k.p.g,index:k.k}:null)}function ll(x){if(!x)return;let k=Xt.findIndex(A=>$o(A,x));xi(k>=0?Xt.filter((A,V)=>V!==k):[...Xt,x])}function ur(x){$o(x,Ln)||!x&&!Ln||(Ln=x,Tn(),Be("hover",x))}let jo=x=>{let k=i.getBoundingClientRect(),A=x.clone().project(a);return[(A.x+1)/2*k.width,(1-A.y)/2*k.height]};function cl(x,k,A){let V=i.getBoundingClientRect(),de=x-V.left,Se=k-V.top,We=Pn(x,k),Ge=null,Ve=!1,Te=!1;if(N.axis!=="off"&&We){let Xe=Hn.ray.intersectPlane(p,new ft);Xe&&Xe.distanceTo(Hn.ray.origin)<We.h.distance-1e-6&&We.h.face.normal.clone().transformDirection(We.h.object.matrixWorld).dot(Hn.ray.direction)>0&&(Ge=Xe,Ve=!0)}if(!Ge&&We&&(Ge=We.h.point.clone()),!Ge)return null;if(!A){let Xe=10,dt=null,yt=12*je(),rt=bt=>{let[Dt,dn]=jo(bt),xt=Math.hypot(Dt-de,dn-Se);xt<Xe&&(Xe=xt,dt=bt)};if(We&&!Ve){let bt=We.h.object.geometry.attributes.position,Dt=We.h.face;for(let dn of[Dt.a,Dt.b,Dt.c])rt(new ft().fromBufferAttribute(bt,dn).applyMatrix4(We.h.object.matrixWorld))}let st=Fe.visible&&jr.length?jr:null,tt=(bt,Dt)=>bt.set(st[3*Dt],st[3*Dt+1],st[3*Dt+2]);if(st)for(let bt=0;bt<st.length/3;bt++){let Dt=tt(new ft,bt);Dt.distanceTo(Ge)<yt&&rt(Dt)}if(!dt&&st){let bt=yt,Dt=new ft,dn=new ft,xt=new ft,Ht=new ft;for(let Yt=0;Yt+1<st.length/3;Yt+=2){tt(Dt,Yt),tt(dn,Yt+1),Ht.subVectors(dn,Dt);let Dn=Math.max(0,Math.min(1,Ht.lengthSq()?xt.subVectors(Ge,Dt).dot(Ht)/Ht.lengthSq():0));xt.copy(Dt).addScaledVector(Ht,Dn);let oi=xt.distanceTo(Ge);oi<bt&&(bt=oi,dt=xt.clone())}}dt&&(Ge=dt.clone(),Te=!0)}return{p:Ge,part:We?We.it.p.n:"",onCut:Ve,snapped:Te}}function dl(x){for(;y.children.length;)y.remove(y.children[0]);for(let dt of H)dt.mat=dt.base,dt.mesh.material=dt.base;if(!x)return Ft(),null;let k=dt=>dt.h||JSON.stringify([dt.m,dt.x,dt.c]),A=dt=>{let yt={};return dt.map(rt=>{let st=rt.g+"/"+rt.n;return yt[st]=(yt[st]||0)+1,[st+"#"+yt[st],rt]})},V=A(T.parts),de=A(x.parts),Se=new Map(V.map(([dt,yt])=>[yt,dt])),We=new Map(de),Ge=new Map(V),Ve=0,Te=0;for(let dt of H){let yt=We.get(Se.get(dt.p));(!yt||k(yt)!==k(dt.p)||!dt.p.h&&x.meshes[yt.m]?.pos.length!==T.meshes[dt.p.m].pos.length)&&(dt.mat=Oe,dt.mesh.material=Oe,Ve++)}let Xe=om(x);for(let[dt,yt]of de){let rt=Ge.get(dt);if(rt&&k(rt)===k(yt)&&(yt.h||x.meshes[yt.m].pos.length===T.meshes[rt.m].pos.length))continue;Te++;let st=new yn,tt=new yn;yt.x&&(tt.matrixAutoUpdate=!1,tt.matrix.set(...yt.x));let bt=new jt(Xe[yt.m].geom,Ye);bt.renderOrder=3,tt.add(bt),st.add(tt),st.userData.n=yt.n,y.add(st)}return Ft(),{added:Ve,removed:Te}}let hl=(x,k)=>{let A=i.getBoundingClientRect(),V=Math.max(28,.08*Math.min(A.width,A.height));return x-A.left<V||A.right-x<V||k-A.top<V||A.bottom-k<V},eo=(x,k)=>{let A=i.getBoundingClientRect();return Math.atan2(k-A.top-A.height/2,x-A.left-A.width/2)},Bs=x=>Math.atan2(Math.sin(x),Math.cos(x)),zs=(x,k)=>{let A=Ko()?null:Pn(x,k);return A?A.h.point.clone():null},An=null,xs=null,fr=!1,zt=null,ys=null;function $d(x,k){let A=i.getBoundingClientRect(),V=Math.abs(k.x-x.x),de=Math.abs(k.y-x.y);if(V<6||de<6)return;let Se=(x.x+k.x)/2,We=(x.y+k.y)/2,Ge=zs(Se,We);Bt(A.left+A.width/2-Se,A.top+A.height/2-We,Ge),Vt(Math.max(V/A.width,de/A.height),A.left+A.width/2,A.top+A.height/2,Ge&&Ge.clone())}let vn=new Map,Vn=null,Hs=0,Vs=0,Jo=0,bs=0,Gs=null,to=0,Ko=()=>(T?._tris||0)>(e.hoverLimit??1e7);function Yd(x,k){Gs=[x,k],!(to||e.hover===!1)&&(to=requestAnimationFrame(()=>{to=0,!(!Gs||vn.size||Ko())&&ur(Zo(...Gs))}))}let is=e.rim!==!1;i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("pointerdown",x=>{x.preventDefault(),i.focus({preventScroll:!0});try{i.setPointerCapture(x.pointerId)}catch{}if(vn.set(x.pointerId,{x:x.clientX,y:x.clientY}),Hs=0,bs=x.button,vn.size===1&&fr&&x.button===0){Vn="box",zt={x:x.clientX,y:x.clientY},ys=Object.assign(document.createElement("div"),{className:"cv-zbox"}),n.append(ys);return}if(vn.size===1&&(Vn=x.button===1||x.shiftKey||x.button===2&&(x.ctrlKey||x.metaKey)?"pan":x.altKey||is&&hl(x.clientX,x.clientY)?"roll":"orbit"),vn.size===1)Vn!=="roll"&&(An=zs(x.clientX,x.clientY));else{Vn="pinch";let k=[...vn.values()];Vs=Math.hypot(k[0].x-k[1].x,k[0].y-k[1].y),Jo=Math.atan2(k[1].y-k[0].y,k[1].x-k[0].x)}n.classList.toggle("cv-rolling",Vn==="roll")}),i.addEventListener("mousedown",x=>{x.button===1&&x.preventDefault()});let ul=(x,k)=>{Kn={x,y:k}},Kn=null,ss=null,Qo=null,ea=0;window.addEventListener("keydown",pr),window.addEventListener("keyup",pr),window.addEventListener("blur",si);function pr(x){x.key==="Alt"&&(Kn&&x.preventDefault(),x.type==="keyup"&&si())}i.addEventListener("pointermove",x=>{ul(x.clientX,x.clientY),Nt.length&&!vn.size&&(x.altKey?ea||(ea=requestAnimationFrame(()=>{ea=0,Kn&&Nt.length&&!Pn(Kn.x,Kn.y,!0)&&si()})):si());let k=vn.get(x.pointerId);if(!k){vn.size||(is&&n.classList.toggle("cv-rim",hl(x.clientX,x.clientY)),x.pointerType==="mouse"&&Yd(x.clientX,x.clientY));return}let A=x.clientX-k.x,V=x.clientY-k.y,de=eo(k.x,k.y);if(k.x=x.clientX,k.y=x.clientY,Hs+=Math.abs(A)+Math.abs(V),Vn==="box"){let Se=n.getBoundingClientRect();Object.assign(ys.style,{left:Math.min(zt.x,k.x)-Se.left+"px",top:Math.min(zt.y,k.y)-Se.top+"px",width:Math.abs(k.x-zt.x)+"px",height:Math.abs(k.y-zt.y)+"px"})}else if(Vn==="orbit")gs(-A*.0075,-V*.0075,An);else if(Vn==="roll")Ti(Bs(eo(k.x,k.y)-de));else if(Vn==="pan")Bt(A,V,An);else if(Vn==="pinch"&&vn.size>=2){let Se=[...vn.values()],We=Math.hypot(Se[0].x-Se[1].x,Se[0].y-Se[1].y),Ge=Math.atan2(Se[1].y-Se[0].y,Se[1].x-Se[0].x);Ti(Bs(Ge-Jo)),Jo=Ge,Bt(A/2,V/2),Vs>0&&We>0&&Vt(Vs/We,(Se[0].x+Se[1].x)/2,(Se[0].y+Se[1].y)/2),Vs=We}}),i.addEventListener("pointerleave",()=>{vn.size||n.classList.remove("cv-rim"),Gs=null,Kn=null,si(),ur(null)});let ta=x=>{if(!vn.has(x.pointerId))return;if(Vn==="box"){let A=vn.get(x.pointerId);vn.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}ys?.remove(),ys=null,Vn=null,pl.zoomBox(!1),x.type==="pointerup"&&$d(zt,A);return}let k=vn.size===1&&Hs<6&&x.type==="pointerup";vn.delete(x.pointerId);try{i.releasePointerCapture(x.pointerId)}catch{}Vn=vn.size===1?"orbit":null,An=null,n.classList.remove("cv-rolling"),k&&bs===1?ss&&x.timeStamp-ss.t<450&&Math.hypot(x.clientX-ss.x,x.clientY-ss.y)<8?(ss=null,jn()):ss={x:x.clientX,y:x.clientY,t:x.timeStamp}:ss=null,k&&bs===2?Be("menu",{x:x.clientX,y:x.clientY}):k&&bs===0&&Be("tap",{x:x.clientX,y:x.clientY,shift:x.shiftKey,ctrl:x.ctrlKey||x.metaKey})};i.addEventListener("pointerup",ta),i.addEventListener("pointercancel",ta),i.addEventListener("lostpointercapture",ta),i.addEventListener("wheel",x=>{if(x.altKey&&!x.ctrlKey&&!x.metaKey){x.preventDefault();let A=x.deltaY||x.deltaX;if(!A)return;let V=Qo;if(!V||x.timeStamp-V.t>150||Math.sign(A)!==V.s)Qo={t:x.timeStamp,s:Math.sign(A),sum:0,last:x.timeStamp};else{if(V.t=x.timeStamp,V.sum+=Math.abs(A)*(x.deltaMode===1?16:1),V.sum<60||x.timeStamp-V.last<90)return;V.sum=0,V.last=x.timeStamp}gn(x.clientX,x.clientY,A>0);return}if(e.wheel==="ctrl"&&!x.ctrlKey&&!x.metaKey&&!document.fullscreenElement?.contains(n))return;x.preventDefault();let k=x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?120:1);(!xs||Math.hypot(x.clientX-xs.x,x.clientY-xs.y)>3||x.timeStamp-xs.t>400)&&(xs={x:x.clientX,y:x.clientY,p:zs(x.clientX,x.clientY)}),xs.t=x.timeStamp,Vt(Math.exp(Math.max(-150,Math.min(150,k))*(x.ctrlKey?.012:.0016)),x.clientX,x.clientY,xs.p)},{passive:!1}),i.addEventListener("dblclick",()=>{N.axis!=="off"&&(N.flip=!N.flip,Ft(),Hi())});for(let[x,k]of[[W,1.1],[X,1],[ye,1.8],[Ke,3],[Ze,2.5]])oe.set(x,k);let na=()=>{let x=n.clientWidth,k=n.clientHeight;if(!x||!k)return;t.setSize(x,k,!1);let A=t.getDrawingBufferSize(new pt);for(let V of Y)V.resolution.copy(A),V.linewidth=(oe.get(V)||1)*F();ke()},Cn=new ResizeObserver(na);Cn.observe(n),function x(){nt||(requestAnimationFrame(x),re&&(re=!1,t.render(s,a),Be("frame")))}(),na();let Ri=x=>+x.toFixed(4),rs=()=>{let x=new Map;for(let k of H)k.gh&&x.set(k.gh,[...x.get(k.gh)||[],k.k]);return x.size?[...x]:void 0};function ia(){return{q:J.q.toArray().map(Ri),t:J.target.toArray().map(Ri),d:Ri(J.dist),o:N.ortho?1:0,e:N.edges?1:0,te:N.tangent?1:0,ph:N.photo?1:0,r:T?.results?.length?N.result:void 0,x:Ri(N.explode),s:N.axis==="off"?null:{n:N.normal.toArray().map(Ri),at:Ri(N.at),f:N.flip?1:0,p:N.preset},hide:H.filter(x=>!x.on).map(x=>x.k),see:H.filter(x=>x.see).map(x=>x.k),gh:rs(),pose:M()?Object.fromEntries(C.filter(x=>x.joint).map(x=>[x.n,Ri(x.q)])):void 0}}function fl(x){if(x){if(x.s!==void 0&&(ii=null),x.q&&J.q.fromArray(x.q).normalize(),x.t&&J.target.fromArray(x.t),x.d&&(J.dist=x.d),x.o!==void 0&&(N.ortho=!!x.o),x.e!==void 0&&(N.edges=!!x.e),x.te!==void 0&&(N.tangent=!!x.te),x.x!==void 0&&(N.explode=x.x),x.hide){let k=new Set(x.hide);for(let A of H)A.on=!k.has(A.k)}if(x.see){let k=new Set(x.see);for(let A of H)A.see=k.has(A.k)}for(let k of H)k.gh=0;for(let[k,A]of x.gh||[])for(let V of A)H[V]&&(H[V].gh=k);for(let k of C)k.joint&&(k.q=x.pose?.[k.n]??k.joint.home??0);ue(),x.r!==void 0&&x.r!==N.result&&hr(x.r),x.s?(N.normal.fromArray(x.s.n),N.axis="n",N.at=x.s.at,N.flip=!!x.s.f,N.preset=x.s.p??-1):x.s===null&&(N.axis="off"),x.ph!==void 0&&!!x.ph!==N.photo&&Re(!!x.ph),Ft(),ke()}}let pl={THREE:xu,renderer:t,scene:s,canvas:i,host:n,get camera(){return a},get model(){return T},get items(){return H},state:N,cam:J,clip:p,cutLines:Fe,cutFaint:ve,get cutRange(){return pe},edgeMat:W,load(x,k={}){Vi(x,!!k.keepView)},view:Mn,fit:jn,snap:fi,turn:gs,roll:Ti,pan:Bt,zoom:Vt,faceCut:Hi,section:Fs,preset:Xd,place:ke,tint:Le,get beforeCut(){return ii},set beforeCut(x){ii=x},setExplode(x){N.explode=+x||0,Ft(),ke()},setEdges(x){N.edges=!!x,Ft()},setTangent(x){N.tangent=!!x,Ft()},setPhoto:Re,setOrtho(x){N.ortho=!!x,ke()},setCut(x){N.at=x,N.preset=-1,Ft()},flipCut(){N.flip=!N.flip,Ft()},show(x,k=!0){let A=new Set([].concat(x));for(let V of H)(A.has(V.p.n)||A.has(V.k))&&(V.on=k);Ft()},showAll(){for(let x of H)x.on=!0;Ft()},setSeeThrough(x,k){for(let A of[].concat(x))H[A]&&(H[A].see=!!k);Ft()},clearSeeThrough(){for(let x of H)x.see=!1;Ft()},get zoomBoxArmed(){return fr},emit:Be,get hovered(){return Ln},get bodies(){return C},get joints(){return C.filter(x=>x.joint).map(x=>({n:x.joint.n||x.n,body:x.n,q:x.q,lo:x.joint.lo??-180,hi:x.joint.hi??180,home:x.joint.home??0,type:x.joint.type||"turn"}))},match:Ie,pathOf:Bo,ghost:$e,unghost:ot,setPartColor:at,setBodyNudge:Rt,addLayer:$t,clearModuleLook:gt,plainly:hn,onFrame:En,setInset:Me,get inset(){return{...Q}},get layers(){return[...vt.keys()]},standard:S,lookFrom:fn,freeSize:Sn,spanNow:Qi,frameAt:ni,setPose:De,get moving(){return me},setJoint:K,resetPose(){for(let x of C)x.joint&&(x.q=x.joint.home??0);ue(),Ft(),ke(),Be("pose",null)},zoomBox(x=!0){fr=!!x,n.classList.toggle("cv-boxing",fr)},only(x){let k=new Set([].concat(x));for(let A of H)A.on=k.has(A.p.n)||k.has(A.k);Ft()},refresh:Ft,shown:on,get under(){return N.under},setUnder(x){return x&&H.every(k=>k.on)?!1:(!!x!==N.under&&(si(),N.under=!!x,Ft(),Be("side",N.under?"under":"up")),!0)},ghostStep(x){return Kn?gn(Kn.x,Kn.y,x):!1},clearGhosts:si,get ghosts(){return Nt.map(x=>x.k)},setResult:hr,setBend:Us,valueAt:Gd,limitOf:Yr,resultOn:vs,select:qd,hitAt:Pn,pointAt:cl,pickAt:Zo,toScreen:jo,perPixel:je,compare:dl,getState:ia,setState:fl,theme:ze,get picked(){return ge},get selection(){return Xt},setSelection:xi,toggle:ll,hover:ur,entity:Qr,marks:Ci,facesOf:Sd,clearSelection(){xi([])},on(x,k){return(He[x]||(He[x]=[])).push(k),()=>{He[x]=He[x].filter(A=>A!==k)}},redraw(){re=!0},renderNow(){t.render(s,a)},dispose(){nt=!0,window.removeEventListener("keydown",pr),window.removeEventListener("keyup",pr),window.removeEventListener("blur",si),Cn.disconnect(),t.dispose(),i.remove()}};return pl}var Yb=2*Math.PI;function Zb(n,e,t=0){if(n.q){let r=n.q.length,o=(e%1+1)%1*r,a=Math.floor(o)%r;return n.q[a]+(n.q[(a+1)%r]-n.q[a])*(o-Math.floor(o))}let i=Math.sin(Yb*(n.x||1)*e+(n.ph||0)*Math.PI/180),s=n.k?Math.tanh(n.k*i)/Math.tanh(n.k):i;return(n.c??t)+(n.a||0)*s}function jb(n,e,t={}){return Object.fromEntries(Object.entries(n.joints||{}).map(([i,s])=>[i,Zb(s,e,t[i])]))}var Mu=[.25,.5,1,2];function cm({v:n,view:e,host:t,el:i,btn:s,ibtn:r,press:o,compact:a}){let l=[],h=null,u=null,d=!1,p=0,m=1,c=0,y={},g=!1,f=s("","Play or pause. Paused, the pose stays: turn it, cut it, measure it",{class:"cv-playbtn","data-key":"Shift+Space","aria-pressed":"false",onclick:()=>oe()}),w=i("i",{"aria-hidden":"true"}),S=i("span");f.append(w,S);let _=i("select",{"aria-label":"Motion",hidden:!0,onchange:()=>{b(l[+_.value]),u!==null&&z(u)}}),B=i("input",{type:"range",min:0,max:1,step:.001,value:0,"aria-label":"Where in the cycle","data-tip":"Where in the cycle: drag to look at one moment",oninput:()=>{X(),z(+B.value)}}),D=s("1\xD7","Speed: click for the next one",{class:"cv-rate",onclick:()=>{m=Mu[(Mu.indexOf(m)+1)%Mu.length],E()}}),F=r("undo","Back to rest: every joint as in the file",{label:"Back to rest",onclick:()=>{X(),u=null,n.resetPose(),E()}}),U=i("div",{class:"cv-play",role:"group","aria-label":"Motion",hidden:!0},f,...a?[]:[_,B,D,F]);e.append(U);function E(){let Y=!!l.length;U.hidden=!Y,t.classList.toggle("cv-hasplay",Y),Y&&(o(f,d),f.classList.toggle("on",d),S.textContent=l.length>1&&!a?d?"Pause":"Play":h.n,f.setAttribute("aria-label",(d?"Pause: ":"Play: ")+h.n),h.note&&(f.dataset.tip=h.note),B.value=u??0,D.textContent=m+"\xD7",F.disabled=u===null)}function b(Y){h=Y,y=Object.fromEntries(n.joints.map(ce=>[ce.body,ce.home])),_.value=l.indexOf(Y),E()}function z(Y){u=(Y%1+1)%1,g=!0,n.setPose(jb(h,u,y)),g=!1,B.value=u,F.disabled=!1}function $(Y){if(!d)return;c=requestAnimationFrame($);let ce=Math.min(100,Y-p)/1e3;p=Y,z(u+ce*(h.hz||.5)*m)}function W(){!h||d||(d=!0,u??(u=0),p=performance.now(),c=requestAnimationFrame($),E())}function X(){d&&(d=!1,cancelAnimationFrame(c),n.refresh(),E())}function oe(){d?X():W()}return n.on("pose",()=>{g||(X(),u=null,E())}),{load(Y,ce){let ie=new Set(n.joints.map(Ye=>Ye.body)),Ce=h?.n,Ae=d,Oe=u;if(l=(ce||Y.motions||[]).filter(Ye=>{let ct=Object.keys(Ye.joints||{}).filter(se=>!ie.has(se));return ct.length&&console.warn(`cadview: motion "${Ye.n}" names joints this model does not have: ${ct.join(", ")}`),Object.keys(Ye.joints||{}).some(se=>ie.has(se))}),d=!1,cancelAnimationFrame(c),u=null,h=null,_.textContent="",_.hidden=l.length<2,l.forEach((Ye,ct)=>_.append(i("option",{value:ct,text:Ye.n}))),l.length){let Ye=l.find(ct=>ct.n===Ce);b(Ye||l[0]),Ye&&Oe!==null&&(z(Oe),Ae&&W())}E()},toggle:oe,start:W,stop:X,play(Y){X(),b(Y),W()},get playing(){return d},get motions(){return l},get at(){return u},seek(Y){X(),h&&(z(Y),E())}}}async function il(n,e={}){let t=n.THREE,{renderer:i,scene:s}=n,r=e.style||"light",o=i.getContext(),a=Math.min(8192,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=n.host.clientWidth||800,h=n.host.clientHeight||600,u=e.scale||2,d=Math.round((e.width||l)*u),p=Math.round((e.height||h)*u),m=Math.min(1,a/d,a/p,Math.sqrt(4e7/(d*p)));if(m<1){if(e.ortho)throw new Error(`${d} x ${p} px is more than this browser renders (${a} px a side)`);d=Math.floor(d*m),p=Math.floor(p*m),u*=m}let c=e.ink??Math.max(1,.9*u),y=Math.cos((e.crease??28)*Math.PI/180),g=e.background??"#ffffff",f=g==="transparent",w=n.camera,S={l:w.left,r:w.right,t:w.top,b:w.bottom,a:w.aspect};if(e.ortho){let le=t.Vector3,be=e.ortho,Le=new le(...be.center),qe=new le(...be.look).normalize(),Je=new le(...be.up).normalize(),Z=d/2/be.pxPerUnit,Re=p/2/be.pxPerUnit,Q=new t.Box3;for(let mt of n.items)mt.holder.visible&&Q.expandByObject(mt.holder);let Me=Q.isEmpty()?1e3:Q.getSize(new le).length()+Le.distanceTo(Q.getCenter(new le)),ke=2*Me+10;w=new t.OrthographicCamera(-Z,Z,Re,-Re,.1,2*ke+2*Me),w.position.copy(Le).addScaledVector(qe,-ke),w.up.copy(Je),w.lookAt(Le),w.updateProjectionMatrix(),w.updateMatrixWorld();let je=s.children.find(mt=>mt.isDirectionalLight);je&&(je.position.copy(w.position).addScaledVector(new le().setFromMatrixColumn(w.matrixWorld,0),-.4*ke).addScaledVector(new le().setFromMatrixColumn(w.matrixWorld,1),.6*ke),je.target.position.copy(Le),je.target.updateMatrixWorld())}else{if(w.isOrthographicCamera){let le=(w.top-w.bottom)/2;w.left=-le*d/p,w.right=le*d/p}else w.aspect=d/p;w.updateProjectionMatrix()}let _=n.items,B=[],D=[];w.view?.enabled&&w.clearViewOffset();let F=le=>{le&&le.visible&&(le.visible=!1,B.push(le))};for(let le of _){if(le.gh)for(let be of[le.line,le.gp])be?.visible&&(be.visible=!1,D.push(be));else F(le.line);F(le.soft)}for(let le of n.layers||[])le.visible&&(le.visible=!1,D.push(le));for(let le of n.marks||[])F(le);F(n.cutLines),F(n.cutFaint);let U=s.background,E=i.toneMapping,b=i.outputColorSpace,z=new t.WebGLRenderTarget(d,p,{stencilBuffer:!0,depthBuffer:!0}),$=(le,be,Le)=>{let qe=_.map(Q=>Q.mesh.material),Je=_.map(Q=>Q.cap.material),Z=_.map(Q=>Q.mesh.visible);_.forEach((Q,Me)=>{let ke=le(Q,Me);ke?Q.mesh.material=ke:Q.mesh.visible=!1,Q.cap.material=be(Q,Me)}),s.background=new t.Color(Le),i.toneMapping=t.NoToneMapping,i.setRenderTarget(z),i.clear(),i.render(s,w);let Re=new Uint8Array(d*p*4);return i.readRenderTargetPixels(z,0,0,d,p,Re),i.setRenderTarget(null),_.forEach((Q,Me)=>{Q.mesh.material=qe[Me],Q.cap.material=Je[Me],Q.mesh.visible=Z[Me]}),Re},W={clippingPlanes:[n.clip],side:t.DoubleSide},X=(le,be)=>{let Le=le.capMat.clone();return Le.color=new t.Color(be),Le.transparent=!1,Le.opacity=1,Le.toneMapped=!1,Le},oe=[],Y=le=>(oe.push(le),le),ce={},Ce=performance.now(),Ae=le=>{let be=performance.now();ce[le]=Math.round(be-Ce),Ce=be},Oe=$((le,be)=>le.p.a<1||le.gh||le.noLine?null:Y(new t.MeshBasicMaterial({color:be+1,toneMapped:!1,...W})),(le,be)=>Y(X(le,8388608|be+1)),0),Ye=n.clip.normal.clone().transformDirection(w.matrixWorldInverse),ct=new t.Color(Ye.x*.5+.5,Ye.y*.5+.5,Ye.z*.5+.5),se=$(le=>le.p.a<1||le.gh||le.noLine?null:Y(new t.MeshNormalMaterial(W)),le=>Y(X(le,ct)),0);z.dispose();let ae=null;try{let le=new t.WebGLRenderTarget(d,p,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),be=Re=>{let Q=Re.capMat,Me=new t.MeshDepthMaterial({side:t.DoubleSide});for(let ke of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])Me[ke]=Q[ke];return Y(Me)},Le=_.map(Re=>Re.mesh.material),qe=_.map(Re=>Re.cap.material),Je=_.map(Re=>Re.mesh.visible);_.forEach(Re=>{Re.p.a<1||Re.see||Re.gh||Re.noLine?Re.mesh.visible=!1:Re.mesh.material=Y(new t.MeshDepthMaterial(W)),Re.cap.material=be(Re)}),s.background=new t.Color(0),i.setRenderTarget(le),i.clear(),i.render(s,w);let Z=new Float32Array(d*p*4);i.readRenderTargetPixels(le,0,0,d,p,Z),i.setRenderTarget(null),_.forEach((Re,Q)=>{Re.mesh.material=Le[Q],Re.cap.material=qe[Q],Re.mesh.visible=Je[Q]}),le.dispose(),ae=Z}catch{ae=null}Ae("id, normal and depth passes");for(let le of D)le.visible=!0;let he=document.createElement("canvas");he.width=d,he.height=p;let ye=he.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(f?"#ffffff":g),n.tint?.(),i.toneMapping=E,r==="lines")ye.fillStyle=f?"#ffffff":g,ye.fillRect(0,0,d,p);else{let le=_.map(Je=>Je.mesh.material),be=_.map(Je=>Je.cap.material);r==="light"&&_.forEach(Je=>{if(Je.gh)return;let Z=new t.Color(Je.vc||Je.p.c).lerp(new t.Color(1,1,1),Je.vc?.15:.72);Je.mesh.material=Y(new t.MeshStandardMaterial({color:Z,roughness:.9,metalness:0,transparent:Je.p.a<1||!!Je.see,opacity:Je.see?.15:Je.p.a,depthWrite:Je.p.a>=1&&!Je.see,...W,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),Je.cap.material=Y(X(Je,"#ffffff"))});let Le=i.getPixelRatio(),qe=i.getSize(new t.Vector2);i.setPixelRatio(1),i.setSize(d,p,!1),i.render(s,w),ye.drawImage(i.domElement,0,0),i.setPixelRatio(Le),i.setSize(qe.x,qe.y,!1),_.forEach((Je,Z)=>{Je.mesh.material=le[Z],Je.cap.material=be[Z]})}for(let le of oe)le.dispose();s.background=U,n.tint?.(),i.toneMapping=E,i.outputColorSpace=b;for(let le of B)le.visible=!0;e.ortho||(Object.assign(w,{left:S.l,right:S.r,top:S.t,bottom:S.b}),S.a&&(w.aspect=S.a),w.updateProjectionMatrix()),n.place(),n.redraw(),Ae("shading");let Fe=ye.getImageData(0,0,d,p),ve=Fe.data,fe=d*p,we=new Int32Array(fe),xe=new Float32Array(fe),ut=new Float32Array(fe),G=new Float32Array(fe);for(let le=0;le<p;le++)for(let be=0;be<d;be++){let Le=((p-1-le)*d+be)*4,qe=le*d+be;we[qe]=Oe[Le]<<16|Oe[Le+1]<<8|Oe[Le+2],xe[qe]=se[Le]/127.5-1,ut[qe]=se[Le+1]/127.5-1,G[qe]=se[Le+2]/127.5-1}Jb(we,d,p);let Ke=new Uint8Array(fe),Ze=(le,be)=>we[le]!==we[be]||we[le]&&xe[le]*xe[be]+ut[le]*ut[be]+G[le]*G[be]<y,N=null,J=0;if(ae){N=new Float32Array(fe);let le=w.near,be=w.far,Le=w.isOrthographicCamera;for(let qe=0;qe<p;qe++)for(let Je=0;Je<d;Je++){let Z=1-ae[((p-1-qe)*d+Je)*4];N[qe*d+Je]=Le?le+Z*(be-le):le*be/(be-Z*(be-le))}J=(e.stepPx??1)*(Le?(w.top-w.bottom)/p:2*Math.tan(w.fov*Math.PI/360)/p)}let Ue=(le,be,Le,qe)=>{if(!N||!we[le]||!we[be]||!we[Le]||!we[qe])return;let Je=w.isOrthographicCamera?J:J*N[be],Z=N[be]-N[le],Re=N[Le]-N[be],Q=N[qe]-N[Le];Math.abs(Re)>Je&&Math.abs(Re-Z)>Je&&Math.abs(Re-Q)>Je&&(Ke[Re>0?be:Le]=1)};for(let le=0;le<p;le++)for(let be=0;be<d;be++){let Le=le*d+be;be+1<d&&Ze(Le,Le+1)&&(Ke[Le]=1),le+1<p&&Ze(Le,Le+d)&&(Ke[Le]=1),be>0&&be+2<d&&Ue(Le-1,Le,Le+1,Le+2),le>0&&le+2<p&&Ue(Le-d,Le,Le+d,Le+2*d)}let Pe=Qb(Ke,d,p,c),C=e.hatch??r!=="shaded",T=Math.max(5,7*u),H=Math.max(.6,.45*u),ge=Kb(e.inkColor||"#1a1a1a"),re=r==="shaded"?.6:1;for(let le=0;le<fe;le++){let be=le*4,Le=Pe[le]/255*re,qe=we[le];if(C&&qe&8388608){let Je=qe&65535,Z=le%d,Re=le/d|0,Q=(Je%2?Z+Re:Z-Re+1e6)+Je*2.3*u,Me=Math.abs((Q%T+T)%T-T/2);Le=Math.max(Le,Math.min(1,Math.max(0,H-(T/2-Me)+.5))*.55)}if(Le>0)for(let Je=0;Je<3;Je++)ve[be+Je]=ve[be+Je]*(1-Le)+ge[Je]*Le;f&&(ve[be+3]=qe||Pe[le]?255:0)}ye.putImageData(Fe,0,0),Ae("ink");let pe=w.isOrthographicCamera,nt=pe?p/(w.top-w.bottom):null;w.updateMatrixWorld();let He=le=>new t.Vector3().setFromMatrixColumn(w.matrixWorld,le).normalize(),Be=He(2).negate(),wt=w.position.clone(),ze=e.ortho?new t.Vector3(...e.ortho.center):n.cam?.target||wt;wt.addScaledVector(Be,ze.clone().sub(wt).dot(Be));let et={right:He(0).toArray(),up:He(1).toArray(),look:Be.toArray(),centre:wt.toArray()};(e.scaleBar??!0)&&pe&&e_(ye,d,p,nt,u,n.model?.units||"mm"),e.label&&(ye.font=`${Math.round(12*u)}px system-ui, sans-serif`,ye.fillStyle="#333",ye.fillText(e.label,14*u,22*u));let ht=await new Promise(le=>he.toBlob(le,"image/png"));return Ae("png"),{blob:ht,width:d,height:p,pxPerUnit:nt,frame:et,canvas:he,ids:e.ids?we:void 0,timing:ce}}function Jb(n,e,t){for(let i=0;i<2;i++){let s=[];for(let r=1;r<t-1;r++)for(let o=1;o<e-1;o++){let a=r*e+o,l=n[a],h=n[a-1],u=n[a+1],d=n[a-e],p=n[a+e];if(!((h===l)+(u===l)+(d===l)+(p===l)>1)){for(let m of[h,u,d,p])if(m!==l&&(h===m)+(u===m)+(d===m)+(p===m)>=3){s.push(a,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)n[s[r]]=s[r+1]}}function Kb(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function Qb(n,e,t,i){let s=Math.max(0,Math.ceil(i/2)-1),r=new Uint8Array(e*t);if(s===0)for(let a=0;a<n.length;a++)r[a]=n[a]?255:0;else{let a=new Uint8Array(e*t);for(let l=0;l<t;l++){let h=-1e9,u=l*e;for(let d=0;d<e;d++)n[u+d]?h=d:d-h<=s&&(a[u+d]=1);h=1e9;for(let d=e-1;d>=0;d--)n[u+d]?(h=d,a[u+d]=1):h-d<=s&&(a[u+d]=1)}for(let l=0;l<e;l++){let h=-1e9;for(let u=0;u<t;u++){let d=u*e+l;a[d]&&(h=u),u-h<=s&&(r[d]=255)}h=1e9;for(let u=t-1;u>=0;u--){let d=u*e+l;a[d]&&(h=u),h-u<=s&&(r[d]=255)}}}let o=new Uint8Array(e*t);for(let a=1;a<t-1;a++)for(let l=1;l<e-1;l++){let h=a*e+l;if(r[h]){o[h]=255;continue}let u=r[h-1]+r[h+1]+r[h-e]+r[h+e]+(r[h-e-1]+r[h-e+1]+r[h+e-1]+r[h+e+1])/2;o[h]=Math.min(255,u/4)}return o}function e_(n,e,t,i,s,r){let o=e*.18/i,a=10**Math.floor(Math.log10(o)),l=[1,2,5,10].map(m=>m*a).filter(m=>m<=o).pop()||a,h=l*i,u=16*s,d=t-16*s,p=Math.max(1,1.5*s);n.fillStyle="#1a1a1a",n.fillRect(u,d-p,h,p);for(let m of[0,.5,1])n.fillRect(u+m*h-(m===1?p:0),d-(m===.5?4:7)*s,p,(m===.5?4:7)*s);n.font=`${Math.round(11*s)}px system-ui, sans-serif`,n.textBaseline="bottom",n.fillText(`${+l.toPrecision(3)} ${r}`,u,d-9*s)}var sl=new TextDecoder;async function Su(n){let e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Ho(n,e){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n))return n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength);if(typeof Blob<"u"&&n instanceof Blob)return n.arrayBuffer();let t=await fetch(n,{cache:"no-cache"});if(!t.ok)throw new Error(`${n}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let i=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),o=0;for(;;){let{done:h,value:u}=await r.read();if(h)break;s.push(u),o+=u.length,e(o,i)}let a=new Uint8Array(o),l=0;for(let h of s)a.set(h,l),l+=h.length;return a.buffer}async function Td(n,e=""){let t=new Uint8Array(n);t[0]===31&&t[1]===139&&(n=await Su(n),t=new Uint8Array(n));let i=sl.decode(t.subarray(0,5));if(i.startsWith("CVZ1"))return{kind:"model",model:t_(n)};if(um(n)||/^solid/i.test(i)&&/\.stl$/i.test(e))return{kind:"model",model:hm(n,e)};let s=sl.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(sl.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:n_(r)}}if(/^solid/i.test(i))return{kind:"model",model:hm(n,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function t_(n){let e=new DataView(n),t=e.getUint32(4,!0),i=JSON.parse(sl.decode(new Uint8Array(n,8,t))),s=8+t+(4-t%4)%4,r=(l,h)=>l?new h(n,s+l[0],l[1]/h.BYTES_PER_ELEMENT):null,o=(l,h)=>{let u=new Float32Array(l.length),d=[0,1,2].map(p=>(h[p+3]-h[p])/65535);for(let p=0;p<l.length;p+=3)for(let m=0;m<3;m++)u[p+m]=h[m]+l[p+m]*d[m];return u},a=i.meshes.map(l=>{let h=r(l.i,l.w===2?Uint16Array:Uint32Array);return{pos:o(r(l.p,Uint16Array),l.bb),idx:h instanceof Uint32Array?h.slice():Uint32Array.from(h),edges:l.e?o(r(l.e,Uint16Array),l.bb):null,soft:l.s?o(r(l.s,Uint16Array),l.bb):null,faces:l.f?dm(l.f):null,edgeInfo:l.g?dm(l.g):null}});return(i.results||[]).forEach((l,h)=>{var u,d;for(let[p,[m,c,y,g]]of Object.entries(l.f||{}))((u=a[p]).res||(u.res=[]))[h]=Float32Array.from(r([m,c],Uint16Array),f=>y+f/65535*(g-y));for(let[p,[m,c,y]]of Object.entries(l.d||{}))((d=a[p]).mov||(d.mov=[]))[h]=Float32Array.from(r([m,c],Int16Array),g=>g/32767*y)}),Eu(i,a)}function dm(n){let e=0;return n.map(([t,i,s,...r])=>{let o={t0:e,n:t,type:i,size:s,v:r};return e+=t,o})}function n_(n){let e=s=>{let r=atob(s),o=new Uint8Array(r.length);for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return o.buffer},t=n.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),i=n.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return Eu({...n,parts:i},t)}function Eu(n,e){return{title:n.title||"",units:n.units||"mm",note:n.note||"",time:n.time||"",v:n.v,views:n.views||[],meta:n.meta||{},out:n.out,bodies:n.bodies||[],motions:n.motions||[],presets:n.presets||null,studies:n.studies||null,wiring:n.wiring||null,results:(n.results||[]).map(({f:t,d:i,...s})=>({...s,bends:!!i})),meshes:e,parts:n.parts.map((t,i)=>({n:t.n||`part ${i+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??i,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t,k:t.k||""}))}}function um(n){return n.byteLength<84?!1:84+new DataView(n).getUint32(80,!0)*50===n.byteLength}function hm(n,e){let t;if(um(n)){let a=new DataView(n),l=a.getUint32(80,!0);t=new Float32Array(l*9);for(let h=0;h<l;h++)for(let u=0;u<9;u++)t[h*9+u]=a.getFloat32(84+h*50+12+u*4,!0)}else{let a=[...sl.decode(n).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(l=>[+l[1],+l[2],+l[3]]);t=Float32Array.from(a)}let i=new Map,s=[],r=new Uint32Array(t.length/3);for(let a=0;a<t.length;a+=3){let l=t[a]+","+t[a+1]+","+t[a+2],h=i.get(l);h===void 0&&(h=s.length/3,i.set(l,h),s.push(t[a],t[a+1],t[a+2])),r[a/3]=h}let o=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return Eu({title:o,parts:[{n:o,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var i_="rgba(255,255,255,0.82)";function Tu(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,o]of n)e=Math.min(e,r),t=Math.min(t,o),i=Math.max(i,r),s=Math.max(s,o);return[Math.floor(e),Math.floor(t),Math.ceil(i)-Math.floor(e)+1,Math.ceil(s)-Math.floor(t)+1]}function fm(n,e,t){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i}function pm(n,e,t=0,i=0){n.beginPath(),e.forEach(([s,r],o)=>o?n.lineTo(s-t,r-i):n.moveTo(s-t,r-i)),n.closePath()}function Au(n,e,t){let[i,s,r,o]=Tu(e),a=document.createElement("canvas");a.width=Math.max(1,r),a.height=Math.max(1,o);let l=a.getContext("2d");pm(l,e,i,s),l.clip();for(let h of n)l.drawImage(h,-i,-s);if(t){let h=l.getImageData(0,0,a.width,a.height),u=h.data;for(let d=0;d<u.length;d+=4)u[d]>244&&u[d+1]>244&&u[d+2]>244&&(u[d+3]=0);l.putImageData(h,0,0)}return{c:a,bx:i,by:s}}function Ad(n,e,t){let{c:i,bx:s,by:r}=Au([n.canvas],e.poly,t);n.save(),pm(n,e.poly),t?(n.fillStyle=i_,n.fill()):(n.globalCompositeOperation="destination-out",n.fill()),n.restore(),n.drawImage(i,s+e.dx,r+e.dy)}async function gm(n){if(n){let e=s_(n);if(await e.ping())return e}return Cu()}function s_(n){n=n.replace(/\/$/,"");let e=async s=>{let r=await fetch(n+s,{cache:"no-store",targetAddressSpace:"loopback"});if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||`${r.status}`);return r},t=async(s,r,o)=>{let a=await fetch(n+s,{method:"POST",body:r,targetAddressSpace:"loopback",...o?{headers:{"Content-Type":"application/json"}}:{}}),l=await a.json().catch(()=>({}));if(!a.ok||l.ok===!1)throw new Error(l.error||`${a.status}`);return l},i=async s=>{let r=new Uint8Array(await s.arrayBuffer()),o="";for(let a=0;a<r.length;a+=32768)o+=String.fromCharCode.apply(null,r.subarray(a,a+32768));return btoa(o)};return{kind:"server",api:n,where:"the sketches folder on this computer",async ping(){try{return(await fetch(n+"/api/ping",{cache:"no-store",signal:AbortSignal.timeout(1500),targetAddressSpace:"loopback"})).ok}catch{return!1}},async importShot(s,r){let o=await t("/api/underlay",JSON.stringify({...s,image_png_b64:await i(r)}),!0);return{set:o.set||"shots",view:o.view}},async sheet(s,r){return{...await(await e(`/api/sheet?set=${encodeURIComponent(s)}&view=${encodeURIComponent(r)}`)).json(),store:"server"}},async underlay(s){return(await e(s.underlay)).blob()},async file(s,r,o){let a={png:".png",json:".pad.json",under:".underlay.png"}[o];try{return await(await e(`${s.stem}${r}${a}?t=${Date.now()}`)).blob()}catch{return null}},async save(s,r,o,a,l=""){await t(`/api/save/${s.set}/${s.view}/${r}.${o}${l}`,a)},async del(s,r){await t(`/api/delete/${s.set}/${s.view}/${r}`,null)},async gallery(){return(await(await e("/api/gallery")).json()).map(r=>({...r,img:async()=>(await e(r.img)).blob()}))},async agents(){return(await e("/api/agents")).json().catch(()=>[])},async send(s){return t("/api/send",JSON.stringify(s),!0)}}}var r_="cadview-sketches",mm=null;function o_(){return mm||(mm=new Promise((n,e)=>{let t=indexedDB.open(r_,1);t.onupgradeneeded=()=>{t.result.createObjectStore("pics",{keyPath:"id"}),t.result.createObjectStore("files")},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})),mm}async function ms(n,e,t){let i=await o_();return new Promise((s,r)=>{let o=i.transaction(n,e),a;Promise.resolve(t(...[].concat(n).map(l=>o.objectStore(l)))).then(l=>{a=l}),o.oncomplete=()=>s(a),o.onerror=()=>r(o.error),o.onabort=()=>r(o.error)})}var Vo=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function Cu(){let n=(t,i,s)=>`${t.view}/${i}.${s}`,e=async t=>{let i=await ms("files","readonly",s=>Vo(s.getAllKeys(IDBKeyRange.bound(t+"/",t+"/\uFFFF"))));return[...new Set(i.map(s=>+(/\/(\d+)\.png$/.exec(s)||[])[1]).filter(Boolean))].sort((s,r)=>s-r)};return{kind:"browser",where:"this browser only, until the sketches server can be reached",async ping(){return!0},async importShot(t,i){let s="b"+Date.now().toString(36),{image_png_b64:r,...o}=t;return await ms(["pics","files"],"readwrite",(a,l)=>{a.put({id:s,req:o,t:Date.now(),taken:new Date().toISOString().slice(0,19).replace("T"," ")}),l.put(i,s+"/picture")}),{set:"browser",view:s}},async sheet(t,i){let s=await ms("pics","readonly",o=>Vo(o.get(i)));if(!s)throw new Error("no picture "+i+" in this browser");let r=s.req;return{set:"browser",view:i,store:"browser",width_px:r.width_px,height_px:r.height_px,px_per_mm:r.px_per_mm||null,to_scale:!!r.to_scale,model:r.version_name||r.model||"",version:r.version,label:r.view||"",sheets:await e(i),views:[]}},async underlay(t){return ms("files","readonly",i=>Vo(i.get(t.view+"/picture")))},async file(t,i,s){let r=await ms("files","readonly",o=>Vo(o.get(n(t,i,s))));return r?r instanceof Blob?r:new Blob([r]):null},async save(t,i,s,r,o=""){let a=r instanceof Blob?r:new Blob([r],{type:"application/json"});await ms(["files","pics"],"readwrite",(l,h)=>{if(l.put(a,n(t,i,s)),s==="png"){let u=h.get(t.view);u.onsuccess=()=>{let d=u.result;d&&(d.ink||(d.ink={}),d.ink[i]=/ink=1/.test(o),d.edited||(d.edited={}),d.edited[i]=/edited=1/.test(o),d.t=Date.now(),h.put(d))}}})},async del(t,i){await ms("files","readwrite",s=>{for(let r of["png","json","under"])s.delete(n(t,i,r))})},async gallery(){let t=await ms("pics","readonly",s=>Vo(s.getAll())),i=[];for(let s of t)for(let r of await e(s.id)){if(!s.ink?.[r])continue;let o=s.req;i.push({set:"browser",view:s.id,n:r,t:s.t/1e3,local:!0,model:o.model||"",version:o.version,version_name:o.version_name||"",taken:s.taken,img:()=>a_(this,s.id,r)})}return i},async agents(){return[]},async send(){throw new Error("the sketches server is not running: the sketch is kept in this browser and goes to the server next time")},async syncTo(t){let i=await ms("pics","readonly",r=>Vo(r.getAll())),s=0;for(let r of i){let o=(await e(r.id)).filter(l=>r.ink?.[l]),a={view:r.id};if(o.length){let l=await this.underlay(a),h=await t.importShot({...r.req,taken:r.taken},l),u=await t.sheet(h.set,h.view);for(let d of o){let p=await this.file(a,d,"under");p&&await t.save(u,d,"under",p),await t.save(u,d,"png",await this.file(a,d,"png"),`?ink=1&edited=${r.edited?.[d]?1:0}`);let m=await this.file(a,d,"json");m&&await t.save(u,d,"json",m)}s++}await ms(["pics","files"],"readwrite",(l,h)=>{l.delete(r.id),h.delete(IDBKeyRange.bound(r.id+"/",r.id+"/\uFFFF"))})}return s}}}async function a_(n,e,t){let i={view:e},[s,r,o]=await Promise.all([n.underlay(i),n.file(i,t,"under"),n.file(i,t,"png")]),a=await createImageBitmap(r||s),l=new OffscreenCanvas(a.width,a.height),h=l.getContext("2d");return h.drawImage(a,0,0),o&&h.drawImage(await createImageBitmap(o),0,0),l.convertToBlob({type:"image/jpeg",quality:.8})}var Cd={red:"rgb(220,40,40)",blue:"rgb(40,80,220)",green:"rgb(40,160,60)",black:"rgb(20,20,20)"},vm=[.3,.6,1.2],xm=5,ym=.45,l_=1200,c_="http://www.w3.org/2000/svg",d_={draw:"Pen draws \xB7 right button + drag pans \xB7 middle button + drag zooms (up = in), middle click fits",lasso1:"Lasso, step 1 of 2: draw a loop round what you want to move",lasso2:"Lasso, step 2 of 2: put the pen down inside the loop and drag \xB7 tap outside to start over \xB7 a colour to draw again",lasso3:"Let go to drop it \xB7 it stays selected, so you can drag again \xB7 undo puts it back",looping:"Close the loop round it, then lift the pen"},bm={erase:'<path d="M4 16l8-8 6 6-5 5H8z M9 19h11"/>',lasso:'<path d="M12 4c5 0 8 2.5 8 5.5S16.5 15 12 15c-1.5 0-3-.3-4-.8" stroke-dasharray="2.5 2.5"/><path d="M8 14.2C5.5 13.3 4 11.6 4 9.5 4 6.5 7.5 4 12 4"/><path d="M7 14.5c-1 1.5-1 3.5 1 4.5"/>',undo:'<path d="M9 7L4 12l5 5 M4 12h11a5 5 0 010 10h-3"/>',redo:'<path d="M15 7l5 5-5 5 M20 12H9a5 5 0 000 10h3"/>',zout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6"/>',zin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20 M7.5 10.5h6 M10.5 7.5v6"/>',fit:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',fade:'<circle cx="12" cy="12" r="7"/><path d="M12 5v14"/>',bin:'<path d="M5 7h14 M10 7V5h4v2 M7 7l1 12h8l1-12 M10.5 10.5v5.5 M13.5 10.5v5.5"/>'},Ct=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s==="html"?i.innerHTML=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(Boolean)),i},$n=(n,e,t={})=>Ct("button",{type:"button","data-tip":e,"aria-label":n?null:e.split(/[.:(]/)[0],text:n,...t}),cr=(n,e,t={})=>$n("",e,{class:"cv-sk-ic",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${bm[n]}</svg>`,...t}),h_=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error("picture did not load")),i.src=n}),Ru=(n,e)=>[(n[0]+e[0])/2,(n[1]+e[1])/2,(n[2]+e[2])/2],Rd=n=>new Promise(e=>n.toBlob(e,"image/png"));function _m(n,e){let t=e.say||(()=>{}),i=null,s={ink:"red",size:1,erase:!1,select:!1},r=null,o=null,a={s:1,x:0,y:0},l=null,h=null,u=!1,d=!1,p=!1,m=[],c=M=>{let I=URL.createObjectURL(M);return m.push(I),I},y=async M=>M?h_(c(M)):null,g=Object.keys(Cd).map(M=>$n("",{red:"Red: structure, load path (R)",blue:"Blue: cables, clearance (U)",green:"Green: alternatives, notes (G)",black:"Black: general (K)"}[M],{class:"cv-sk-ink","data-ink":M,onclick:()=>jn(M)})),f=[0,1,2].map(M=>$n("",["Fine (1)","Medium (2)","Bold (3)"][M],{class:"cv-sk-size",html:`<i style="--d:${[4,8,13][M]}px"></i>`,onclick:()=>{s.size=M,Mn()}})),w={erase:cr("erase","Eraser (E). The pen's eraser end works too",{onclick:()=>{s.erase=!s.erase,Sn(!1)}}),lasso:$n("Lasso","Select: draw round an area, then drag from inside it to move picture and ink together (L)",{class:"cv-sk-lasso",html:`<svg viewBox="0 0 24 24" aria-hidden="true">${bm.lasso}</svg><span>Lasso</span>`,onclick:()=>Sn(!s.select)}),undo:cr("undo","Undo (Cmd+Z)",{onclick:()=>H()}),redo:cr("redo","Redo (Shift+Cmd+Z)",{onclick:()=>ge()}),zout:cr("zout","Zoom out (\u2212)",{onclick:()=>we(1/1.5)}),zpct:Ct("span",{class:"cv-sk-pct","data-tip":"100 % is one picture pixel per screen pixel"}),zin:cr("zin","Zoom in (+)",{onclick:()=>we(1.5)}),fit:cr("fit","Fit (0, or a middle click)",{onclick:()=>{ve(),he=!1}}),fade:cr("fade","Fade the picture under the ink (F)",{onclick:()=>{b.classList.toggle("cv-sk-faded"),w.fade.setAttribute("aria-pressed",String(b.classList.contains("cv-sk-faded")))}}),prev:$n("\u2039","The sheet before ([)",{class:"cv-sk-step",onclick:()=>ke(-1)}),which:Ct("span",{class:"cv-sk-which"}),next:$n("\u203A","The sheet after (])",{class:"cv-sk-step",onclick:()=>ke(1)}),add:$n("New sheet","A blank sheet on this picture; the one you are on is kept",{onclick:()=>je()}),del:cr("bin","Delete this sheet (asks first; it is filed away, never erased)",{onclick:()=>mt()}),list:$n("Sketches","Every sketch you have kept, newest first: open one to look at it or draw more",{"aria-expanded":"false",onclick:()=>Et()}),copy:$n("Copy","Copy this sheet, picture and ink together, to paste anywhere",{onclick:()=>Gt()}),down:$n("Download","Save this sheet, picture and ink together, as a PNG",{onclick:()=>gs()}),send:$n("Send to agent","Send this sheet, and a note if you like, to an agent",{"aria-expanded":"false",onclick:()=>en(ie,w.send)}),help:$n("?","Every pen gesture and tool",{"aria-expanded":"false",onclick:()=>en(Ce,w.help)}),done:$n("Done","Save and go back to the 3-D view (Esc)",{class:"cv-primary",onclick:()=>Vi()})},S=Ct("span",{class:"cv-sk-status",role:"status"}),_=Ct("span",{class:"cv-sk-where"}),B=Ct("span",{class:"cv-sk-local",hidden:!0,text:"In this browser","data-tip":"The sketches server on this computer could not be reached (not running, or Chrome kept this page from it). Your sketch is kept in this browser and moves to the sketches folder the next time sketch mode reaches the server. Start it with: python -m cadview pad"}),D=Ct("select",{class:"cv-sk-views",hidden:!0,"data-tip":"The other pictures of this set","aria-label":"Picture",onchange:()=>Bt(r.set,D.value)}),F=(...M)=>Ct("div",{class:"cv-sk-grp"},...M),U=Ct("div",{class:"cv-sk-bar"},F(...g),F(w.erase,w.lasso),F(...f),F(w.undo,w.redo),F(w.zout,w.zpct,w.zin,w.fit,w.fade),F(D,w.prev,w.which,w.next,w.add,w.del),Ct("div",{class:"cv-sk-gap"}),_,B,w.list,w.copy,w.down,w.send,w.help,S,w.done),E=Ct("img",{alt:"",draggable:"false"}),b=Ct("div",{class:"cv-sk-stage"},E),z=Ct("div",{class:"cv-sk-cursor"}),$=Ct("div",{class:"cv-sk-board"},b,z),W=Ct("div",{class:"cv-sk-hint"}),X=Ct("textarea",{rows:"3",placeholder:"A note, if you like (or just send: the sketch is the message)"}),oe=Ct("select",{"aria-label":"Who gets it"}),Y=Ct("span",{class:"cv-sk-msg"}),ce=$n("Send","Save the sheet and send it",{class:"cv-primary",onclick:()=>Zn()}),ie=Ct("div",{class:"cv-sk-panel",hidden:!0},Ct("b",{text:"Send to agent"}),Ct("label",{},Ct("span",{text:"To"}),oe),X,Ct("div",{class:"cv-sk-row"},Y,$n("Cancel","Close this",{onclick:()=>en(ie,w.send,!1)}),ce)),Ce=Ct("div",{class:"cv-sk-panel cv-sk-wide",hidden:!0,html:`<b>Sketch</b>
    <h4>Pen</h4><ul><li><b>Draw</b>: pen down. Pressure sets the width.</li><li><b>Pan</b>: hold the pen's lower button and drag.</li>
    <li><b>Zoom</b>: hold the upper button and drag up (in) or down (out). A click of it fits the picture.</li><li><b>Erase</b>: the eraser button, or the pen's eraser end.</li></ul>
    <h4>Move things: the lasso</h4><ol><li>Tap <b>Lasso</b>.</li><li>Draw a loop round what to move.</li><li>Put the pen down inside the loop and drag it.</li><li>It stays selected: drag again to adjust. Tap outside to let go; tap a colour to draw again.</li></ol>
    <p>Picture and ink move together; a faint ghost stays where it came from. Undo puts it back. The agent reads each move in mm.</p>
    <h4>Sheets</h4><p>Each picture keeps its own sheets: \u2039 \u203A steps through them, <b>New sheet</b> starts a blank one, the bin files one away (never erased). It saves by itself, and anything you draw on is kept for good. <b>Sketches</b> lists every one you have kept.</p>
    <h4>Keys (extras)</h4><p>R U G K inks \xB7 E eraser \xB7 L lasso \xB7 1 2 3 sizes \xB7 F fade \xB7 0 fit \xB7 + \u2212 zoom \xB7 [ ] sheets \xB7 Cmd+Z undo \xB7 Esc done</p>`}),Ae=Ct("div",{class:"cv-sk-list",hidden:!0,role:"listbox","aria-label":"Sketches"}),Oe=[...n.classList].filter(M=>M==="cv-dark"||M==="cv-light").join(" "),Ye=Ct("div",{class:`cv cv-sk ${Oe}`,role:"dialog","aria-modal":"true","aria-label":"Sketch"},U,$,W,ie,Ce,Ae),ct=()=>{let M=document.fullscreenElement||document.body;Ye.parentNode!==M&&M.append(Ye)};ct(),e.tips?.(Ye),document.addEventListener("fullscreenchange",ct);function se(){let M=U.getBoundingClientRect(),I=M.width&&document.elementFromPoint(M.left+Math.min(40,M.width/2),M.top+M.height/2);return I&&!Ye.contains(I)&&(console.error("cadview sketch: toolbar covered by",I),Ye.parentNode.append(Ye),Ye.style.zIndex="2147483647"),!I||Ye.contains(I)}let ae=()=>$.getBoundingClientRect(),he=!1;function ye(){b.style.transform=`translate(${a.x}px,${a.y}px) scale(${a.s})`,o&&(o.T={...a}),w.zpct.textContent=Math.round(a.s*100)+"%",fi()}let Fe=()=>{let M=ae();return Math.min((M.width-24)/r.width_px,(M.height-40)/r.height_px)};function ve(){if(!r)return;let M=ae(),I=Fe();a={s:I,x:(M.width-r.width_px*I)/2,y:(M.height-28-r.height_px*I)/2},ye()}function fe(M,I,K){he=!0;let me=Math.min(4,Math.max(Fe()*.5,a.s*K)),De=me/a.s;a={s:me,x:M-(M-a.x)*De,y:I-(I-a.y)*De},ye()}let we=M=>{let I=ae();fe(I.width/2,I.height/2,M)},xe=M=>{let I=ae();return[M.clientX-I.left,M.clientY-I.top]},ut=M=>{let[I,K]=xe(M);return[(I-a.x)/a.s,(K-a.y)/a.s]};function G(M,I){M.globalCompositeOperation=I.erase?"destination-out":"source-over",M.strokeStyle=M.fillStyle=Cd[I.ink]||Cd.black,M.lineCap=M.lineJoin="round"}function Ke(M,I,K){let me=K===1?I[0]:Ru(I[K-2],I[K-1]),De=I[K-1],Ie=Ru(I[K-1],I[K]);M.lineWidth=Math.max(.5,De[2]),M.beginPath(),M.moveTo(me[0],me[1]),M.quadraticCurveTo(De[0],De[1],Ie[0],Ie[1]),M.stroke()}function Ze(M,I){let K=I.length;if(K===1){M.beginPath(),M.arc(I[0][0],I[0][1],Math.max(.5,I[0][2]/2),0,7),M.fill();return}let me=Ru(I[K-2],I[K-1]),De=I[K-1];M.lineWidth=Math.max(.5,De[2]),M.beginPath(),M.moveTo(me[0],me[1]),M.lineTo(De[0],De[1]),M.stroke()}let N=(M,I,K)=>{M.save(),G(M,I),K(),M.restore()};function J(M,I){if(I.move)return Ad(M,I,!1);N(M,I,()=>{for(let K=1;K<I.pts.length;K++)Ke(M,I.pts,K);Ze(M,I.pts)})}function Ue(M){let I=M.ctx;I.clearRect(0,0,M.canvas.width,M.canvas.height),M.base&&I.drawImage(M.base,0,0),M.strokes.forEach(K=>J(I,K)),(M.uc||M.uEdited||M.strokes.some(K=>K.move))&&ze(M)}function Pe(M){let I=vm[s.size]*(r.px_per_mm||4)*(h&&h.erase?xm:1);return M.pointerType!=="pen"?I*.7:I*(.2+.8*Math.pow(M.pressure||0,.8))}function C(M){let[I,K]=ut(M),me=Pe(M),De=h.pts,Ie=h.sm;h.raw=[I,K,Ie?Ie[2]:me],Ie?(Ie[0]+=(I-Ie[0])*ym,Ie[1]+=(K-Ie[1])*ym,Ie[2]+=(me-Ie[2])*.5):h.sm=[I,K,me];let $e=h.sm.map(at=>Math.round(at*10)/10),ot=De[De.length-1];ot&&Math.hypot($e[0]-ot[0],$e[1]-ot[1])<.6||(De.push($e),De.length>1&&N(o.ctx,h,()=>Ke(o.ctx,De,De.length-1)))}function T(){if(!h)return;let M={ink:h.ink,erase:h.erase,pts:h.pts},I=h.raw;if(h=null,!M.pts.length)return;let K=M.pts[M.pts.length-1];I&&Math.hypot(I[0]-K[0],I[1]-K[1])>=.6&&(M.pts.push(I.map(me=>Math.round(me*10)/10)),N(o.ctx,M,()=>Ke(o.ctx,M.pts,M.pts.length-1))),N(o.ctx,M,()=>Ze(o.ctx,M.pts)),o.strokes.push(M),o.redo=[],be()}function H(){if(!o?.strokes.length)return;Be();let M=o.strokes.pop();o.uDirty||(o.uDirty=!!M.move),o.redo.push(M),Ue(o),be()}function ge(){if(!o?.redo.length)return;Be();let M=o.redo.pop();o.uDirty||(o.uDirty=!!M.move),o.strokes.push(M),Ue(o),be()}let re={poly:null,lasso:null,grab:null,float:null},pe=document.createElementNS(c_,"svg");pe.setAttribute("class","cv-sk-sel"),pe.innerHTML='<polygon class="hole"/><polygon class="ants"/><polyline class="lasso"/>';let nt=M=>M?M.map(I=>I.join(",")).join(" "):"";function He(){let[M,I,K]=pe.children;I.setAttribute("points",nt(re.poly)),K.setAttribute("points",nt(re.lasso)),M.setAttribute("points",nt(re.grab?.poly)),fn()}function Be(){re.poly=re.lasso=re.grab=null,re.float?.remove(),re.float=null,He()}async function wt(M){return M.uc||(M.uc=Ct("canvas",{class:"cv-sk-uc",width:r.width_px,height:r.height_px}),M.uBase||(M.uBase=E)),M.uc}async function ze(M){let I=M.strokes.filter(De=>De.move);if(!I.length&&!M.uEdited){M.uc&&(M.uc.remove(),M.uc=null),M===o&&Z();return}let K=await wt(M),me=K.getContext("2d");me.globalCompositeOperation="source-over",me.clearRect(0,0,K.width,K.height),me.drawImage(M.uBase,0,0),I.forEach(De=>Ad(me,De,!0)),M===o&&Z()}function et(M){let[I,K]=ut(M);if(re.poly&&fm(re.poly,I,K)){let me=Au([o.uc||E,o.canvas],re.poly,!0);re.float=me.c,re.float.className="cv-sk-float",Object.assign(re.float.style,{left:me.bx+"px",top:me.by+"px"}),re.grab={x:I,y:K,poly:re.poly,bx:me.bx,by:me.by,dx:0,dy:0},Z(),He();return}re.poly=null,re.lasso=[[Math.round(I),Math.round(K)]],He()}function ht(M){let[I,K]=ut(M);if(re.grab){let me=re.grab;me.dx=Math.round(I-me.x),me.dy=Math.round(K-me.y),Object.assign(re.float.style,{left:me.bx+me.dx+"px",top:me.by+me.dy+"px"})}else if(re.lasso){let me=re.lasso[re.lasso.length-1];Math.hypot(I-me[0],K-me[1])>2/a.s&&re.lasso.push([Math.round(I),Math.round(K)]),He()}}async function le(){if(re.grab){let M=re.grab;if(re.grab=null,re.float?.remove(),re.float=null,M.dx||M.dy){let I={move:!0,poly:M.poly,dx:M.dx,dy:M.dy};o.strokes.push(I),o.redo=[],o.uDirty=!0,Ad(o.ctx,I,!1),await ze(o),re.poly=M.poly.map(([K,me])=>[K+M.dx,me+M.dy]),be()}He()}else if(re.lasso){let M=re.lasso;re.lasso=null;let[,,I,K]=Tu(M);re.poly=M.length>3&&I*a.s>8&&K*a.s>8?M:null,He()}}function be(){o&&(o.dirty=!0,qe("unsaved"),clearTimeout(o.timer),o.timer=setTimeout(()=>Le(o),l_),Mn())}async function Le(M){if(clearTimeout(M.timer),!(!M.dirty||M.deleted)){M.dirty=!1,qe("saving");try{M.uDirty&&M.uc&&await i.save(r,M.n,"under",await Rd(M.uc)),M.uDirty=!1;let I=M.history.length+M.strokes.length>0||M.base?1:0;await i.save(r,M.n,"png",await Rd(M.canvas),`?ink=${I}&edited=${M.uc?1:0}`),await i.save(r,M.n,"json",new Blob([JSON.stringify({strokes:M.history.concat(M.strokes),resumed_from_png:!!M.base})],{type:"application/json"})),r.sheets.includes(M.n)||r.sheets.push(M.n),e.onSaved?.({set:r.set,view:r.view,n:M.n}),qe(M.dirty?"unsaved":i.kind==="browser"?"saved in this browser":"saved"),Me()}catch(I){M.dirty=!0,qe("not saved, retrying: "+I.message,!0),clearTimeout(M.timer),M.timer=setTimeout(()=>Le(M),4e3)}}}function qe(M,I){S.textContent=M,S.classList.toggle("cv-sk-err",!!I)}async function Je(M){let I=Ct("canvas",{class:"cv-sk-ink-c",width:r.width_px,height:r.height_px}),K={n:M,canvas:I,ctx:I.getContext("2d"),strokes:[],redo:[],history:[],base:null,dirty:!1,T:null};if(r.sheets.includes(M)){try{K.base=await y(await i.file(r,M,"png"))}catch{}try{K.history=JSON.parse(await(await i.file(r,M,"json"))?.text()||"{}").strokes||[]}catch{}if(K.history.some(me=>me.move)){K.uEdited=!0;try{K.uBase=await y(await i.file(r,M,"under"))||void 0}catch{}}}return Ue(K),K}function Z(){for(let M of[...b.children])M!==E&&M.remove();E.style.visibility=o.uc?"hidden":"visible",o.uc&&b.append(o.uc),pe.setAttribute("width",r.width_px),pe.setAttribute("height",r.height_px),pe.setAttribute("viewBox",`0 0 ${r.width_px} ${r.height_px}`),b.append(o.canvas,pe),re.float&&b.append(re.float)}function Re(M){o=M,Be(),Z(),M.T?(a={...M.T},ye()):ve(),Me(),Mn()}let Q=()=>[...new Set([...r.sheets,o.n])].sort((M,I)=>M-I);function Me(){if(!o)return;let M=Q(),I=M.indexOf(o.n);w.which.textContent=`sheet ${I+1}/${M.length}`,w.prev.disabled=I<=0,w.next.disabled=I>=M.length-1}async function ke(M){let I=Q(),K=I[I.indexOf(o.n)+M];if(K===void 0)return;await Le(o);let me=o.T,De=await Je(K);De.T=me,Re(De)}async function je(){o.dirty=!0,await Le(o);let M=await Je(Math.max(0,...r.sheets,o.n)+1);M.T=o.T,Re(M),M.dirty=!0,await Le(M)}async function mt(){let M=o;if(!confirm(`Delete sheet ${Q().indexOf(M.n)+1}?

It leaves the list but is kept in the deleted folder, so it can be brought back.`))return;clearTimeout(M.timer),M.dirty=!1,M.deleted=!0,Be();try{await i.del(r,M.n)}catch(me){qe("not deleted: "+me.message,!0);return}r.sheets=r.sheets.filter(me=>me!==M.n);let I=r.sheets.filter(me=>me<M.n).pop()??r.sheets[0]??1,K=await Je(I);K.T=M.T,Re(K),qe("deleted (kept in deleted/)")}async function Bt(M,I,K,me){o?.dirty&&await Le(o),qe("loading"),r=await i.sheet(M,I),E.src=c(K||await i.underlay(r)),await E.decode().catch(()=>{}),E.width=r.width_px,E.height=r.height_px,b.style.width=r.width_px+"px",b.style.height=r.height_px+"px",D.hidden=!(r.views?.length>1),D.textContent="";for(let De of r.views||[])D.append(Ct("option",{value:De,text:De,selected:De===r.view}));_.textContent=[r.model||(/^(shots|browser)$/.test(r.set)?"":r.set),r.to_scale?`${+r.px_per_mm.toFixed(2)} px/mm`:"not to scale"].filter(Boolean).join(" \xB7 "),_.dataset.tip=`${r.set} \xB7 ${r.view}`+(r.to_scale?" \xB7 to scale: the ink is read back in mm":" \xB7 orientation only: the ink is read back in pixels")+` \xB7 kept in ${i.where}`,B.hidden=i.kind!=="browser",o=null,he=!1,Re(await Je(me??Math.max(1,...r.sheets))),qe(i.kind==="browser"?"ready (this browser)":"ready"),requestAnimationFrame(se)}let Vt=!1;async function Et(M=Ae.hidden){if(Ae.hidden=!M,w.list.setAttribute("aria-expanded",String(M)),w.list.setAttribute("aria-pressed",String(M)),!!M){Ae.textContent="Loading\u2026";try{let I=await i.gallery(),K=(e.model||"").toLowerCase(),me=ot=>!K||[ot.model,ot.version_name].some(at=>at&&at.toLowerCase()===K),De=Vt?I:I.filter(me);Ae.textContent="";let Ie=Ct("div",{class:"cv-seg"},...[["This model",!1],["All models",!0]].map(([ot,at])=>$n(ot,at?"Every model's sketches":`Sketches of ${e.model||"this model"}`,{"aria-pressed":String(Vt===at),onclick:()=>{Vt=at,Et(!0)}})));Ae.append(Ct("div",{class:"cv-sk-lhead"},Ct("b",{text:"Sketches"}),K?Ie:null,Ct("span",{class:"cv-sk-lnote",text:`${De.length} kept${i.kind==="browser"?" in this browser":""}`}),$n("\u2715","Close the list (Esc)",{class:"cv-x",onclick:()=>Et(!1)}))),De.length||Ae.append(Ct("p",{text:Vt||!K?"Nothing kept yet: a sheet is kept once you draw on it.":`No sketches of ${e.model} yet. "All models" shows the rest.`}));let $e=new Map;for(let ot of De){let at=(Vt?(ot.model||ot.set)+" \xB7 ":"")+(ot.version?"v"+ot.version+(ot.version_name?" \xB7 "+ot.version_name:""):ot.version_name||"no version");$e.has(at)||$e.set(at,[]),$e.get(at).push(ot)}for(let[ot,at]of $e){let Rt=Ct("div",{class:"cv-sk-cards"});Ae.append(Ct("h4",{text:ot}),Rt);for(let vt of at.slice(0,60)){let Wt=Ct("img",{alt:""}),$t=new Date(vt.t*1e3);Rt.append(Ct("button",{type:"button",class:"cv-sk-card","data-tip":`${vt.view}, sheet ${vt.n} \xB7 ${$t.toLocaleString()}${vt.local?" \xB7 in this browser only":""}`,"aria-selected":String(!!r&&vt.set===r.set&&vt.view===r.view&&vt.n===o?.n),onclick:async()=>{Et(!1),await Bt(vt.set,vt.view,null,vt.n)}},Wt,Ct("span",{text:$t.toLocaleDateString(void 0,{month:"short",day:"numeric"})+" "+$t.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})+(vt.n>1?` \xB7 sheet ${vt.n}`:"")}))),vt.img().then(kt=>{Wt.src=c(kt)}).catch(()=>{})}}}catch(I){Ae.textContent="Could not list the sketches: "+I.message}}}function rn(){let M=Ct("canvas",{width:r.width_px,height:r.height_px}),I=M.getContext("2d");return I.drawImage(o.uc||E,0,0),I.drawImage(o.canvas,0,0),M}async function Gt(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":Rd(rn())})]),qe("copied: paste it anywhere")}catch(M){qe("not copied ("+M.message+"): use Download",!0)}}async function gs(){let M=Ct("a",{href:c(await Rd(rn())),download:`${(r.model||r.set).replace(/[^\w.-]+/g,"_")}_${r.view}_${o.n}.png`});document.body.append(M),M.click(),M.remove()}async function Ti(){let M=await i.agents().catch(()=>[]);oe.textContent="";for(let K of M)oe.append(Ct("option",{value:K.id,text:K.name}));let I=localStorage.getItem("cadview.agent");I&&M.some(K=>K.id===I)&&(oe.value=I),ce.disabled=!M.length,M.length||(Y.textContent=i.kind==="browser"?"Sending needs the sketches server on this computer (python -m cadview pad). The sketch is kept; it goes over next time.":"No agent takes sketches yet (agents.json).")}async function Zn(){let M=oe.value;localStorage.setItem("cadview.agent",M),ce.disabled=!0,Y.textContent="Saving the sheet\u2026";try{o.dirty=!0,await Le(o),await new Promise(K=>setTimeout(K,1800));let I=await i.send({agent:M,set:r.set,view:r.view,n:o.n,note:X.value});X.value="",Y.textContent=`Sent to ${I.to}.`,qe(`sent to ${I.to}`),setTimeout(()=>en(ie,w.send,!1),1500)}catch(I){Y.textContent="Not sent: "+I.message}ce.disabled=!1}function en(M,I,K=M.hidden){for(let[me,De]of[[ie,w.send],[Ce,w.help]])me.hidden=me!==M||!K,De.setAttribute("aria-expanded",String(!me.hidden));K&&M===ie&&(Y.textContent="",Ti(),X.focus())}function fn(){let M=s.select?re.grab?"lasso3":re.lasso?"looping":re.poly?"lasso2":"lasso1":"draw";W.textContent=d_[M],W.classList.toggle("cv-sk-hl",M!=="draw")}function Mn(){g.forEach(M=>M.setAttribute("aria-pressed",String(!s.erase&&!s.select&&M.dataset.ink===s.ink))),f.forEach((M,I)=>M.setAttribute("aria-pressed",String(I===s.size))),w.erase.setAttribute("aria-pressed",String(s.erase&&!s.select)),w.lasso.setAttribute("aria-pressed",String(s.select)),$.classList.toggle("cv-sk-selecting",s.select),o&&(w.undo.disabled=!o.strokes.length,w.redo.disabled=!o.redo.length),fn(),fi()}function fi(){if(!r)return;let M=Math.max(4,vm[s.size]*(r.px_per_mm||4)*(s.erase?xm:1)*a.s);z.style.width=z.style.height=M+"px",z.style.borderColor=s.erase?"rgba(0,0,0,.6)":Cd[s.ink]}let jn=M=>{s.ink=M,s.erase=s.select=!1,Be(),Mn()},Sn=M=>{s.select=M,M||Be(),Mn()};$.addEventListener("pointerdown",M=>{if(!(!o||l||h)){M.preventDefault();try{$.setPointerCapture(M.pointerId)}catch{}if(d||M.button===1||M.button===2||M.pointerType==="touch"){let[I,K]=xe(M);l={x:I,y:K,tx:a.x,ty:a.y,s:a.s,zoom:M.button===1&&!d,moved:0},$.classList.add(l.zoom?"cv-sk-zooming":"cv-sk-panning")}else s.select&&M.button===0?(u=!0,et(M)):(M.button===0||M.button===5)&&(h={ink:s.ink,erase:s.erase||M.button===5||(M.buttons&32)!==0,pts:[],sm:null},C(M))}}),$.addEventListener("pointermove",M=>{let[I,K]=xe(M);if(z.style.display="block",z.style.left=I+"px",z.style.top=K+"px",l){l.moved=Math.max(l.moved,Math.hypot(I-l.x,K-l.y)),l.zoom?(a={s:l.s,x:l.tx,y:l.ty},fe(l.x,l.y,Math.exp((l.y-K)/150))):(he=!0,a.x=l.tx+I-l.x,a.y=l.ty+K-l.y,ye());return}if(u)return ht(M);if(!h)return;let me=M.getCoalescedEvents?M.getCoalescedEvents():[];(me.length?me:[M]).forEach(C)});let Qi=()=>{l&&(l.zoom&&l.moved<4&&(ve(),he=!1),l=null,$.classList.remove("cv-sk-panning","cv-sk-zooming")),u&&(u=!1,le()),T()};$.addEventListener("pointerup",Qi),$.addEventListener("pointercancel",Qi),$.addEventListener("pointerleave",()=>{h||(z.style.display="none")}),$.addEventListener("contextmenu",M=>M.preventDefault()),$.addEventListener("wheel",M=>{M.preventDefault();let[I,K]=xe(M);fe(I,K,Math.exp(-M.deltaY*(M.ctrlKey?.01:.0015)))},{passive:!1});let ni=new ResizeObserver(()=>{Ye.style.setProperty("--cv-sk-bar",U.offsetHeight+"px"),o&&!he&&ve()});ni.observe($),ni.observe(U);let ii=M=>M.target.closest?.("input, textarea, select, [contenteditable]");function Jn(M){if(ii(M))return;M.stopPropagation();let I=M.metaKey||M.ctrlKey,K=M.key.toLowerCase();if(K===" "){d=!0,$.classList.add("cv-sk-pan"),M.preventDefault();return}if(I&&K==="z"){M.preventDefault(),M.shiftKey?ge():H();return}if(I&&K==="y"){M.preventDefault(),ge();return}if(I&&K==="s"){M.preventDefault(),o&&(o.dirty=!0,Le(o));return}if(I)return;let me={r:()=>jn("red"),u:()=>jn("blue"),g:()=>jn("green"),k:()=>jn("black"),e:()=>w.erase.click(),b:()=>{s.erase=!1,Sn(!1)},l:()=>Sn(!s.select),1:()=>{s.size=0,Mn()},2:()=>{s.size=1,Mn()},3:()=>{s.size=2,Mn()},0:ve,"=":()=>we(1.5),"+":()=>we(1.5),"-":()=>we(1/1.5),f:()=>w.fade.click(),"[":()=>ke(-1),"]":()=>ke(1),escape:()=>{Ae.hidden?!ie.hidden||!Ce.hidden?en(ie,w.send,!1):re.poly||re.lasso?Be():Vi():Et(!1)}};me[K]&&(M.preventDefault(),me[K]())}let Hi=M=>{!ii(M)&&M.key===" "&&(d=!1,$.classList.remove("cv-sk-pan"))},es=M=>{o?.dirty&&M.preventDefault()};window.addEventListener("keydown",Jn,!0),window.addEventListener("keyup",Hi,!0),window.addEventListener("beforeunload",es);async function Vi(){if(!p){if(o?.dirty&&(qe("saving"),await Le(o),o.dirty)){qe("not saved yet: the server did not answer. Done again closes anyway.",!0),o.dirty=!1;return}p=!0,ni.disconnect(),window.removeEventListener("keydown",Jn,!0),window.removeEventListener("keyup",Hi,!0),window.removeEventListener("beforeunload",es),document.removeEventListener("fullscreenchange",ct),Ye.remove(),setTimeout(()=>m.forEach(M=>URL.revokeObjectURL(M)),1e3),e.onClose?.(r&&o?{set:r.set,view:r.view,n:o.n}:null)}}Mn(),qe("loading");async function P(){i=await gm(e.api||""),i.kind==="server"&&te(i);let M=e.set,I=e.view;e.shot&&({set:M,view:I}=await i.importShot(e.shot.req,e.shot.blob)),await Bt(M,I,e.shot?.blob)}async function te(M){try{let I=await Cu().syncTo(M);I&&t(`${I} sketch${I>1?"es":""} kept in this browser went to the sketches folder`)}catch(I){console.warn("cadview sketch: browser sketches not moved yet",I)}}let ue=P().catch(M=>{qe("could not open the picture: "+M.message,!0),t?.("Sketch: "+M.message),console.error(M)});return{close:Vi,ready:ue,model:e.model,checkOnTop:se,get state(){return{meta:r,n:o?.n,T:{...a},dirty:!!o?.dirty,strokes:o?.strokes.length??0,store:i?.kind}},toImg:(M,I)=>{let K=ae();return[(M-K.left-a.x)/a.s,(I-K.top-a.y)/a.s]},save:()=>o&&(o.dirty=!0,Le(o))}}var u_=[["Front",[0,-1,0],[1,0,0],[0,0,1]],["Back",[0,1,0],[-1,0,0],[0,0,1]],["Right",[1,0,0],[0,1,0],[0,0,1]],["Left",[-1,0,0],[0,-1,0],[0,0,1]],["Top",[0,0,1],[1,0,0],[0,1,0]],["Bottom",[0,0,-1],[1,0,0],[0,-1,0]]],f_=64,p_=260;function wm(n,e,{onHome:t}={}){let i=n.THREE,s=(_,B,D)=>{let F=document.createElement(_);return B&&(F.className=B),D&&(F.textContent=D),F},r=s("div","cv-cube"),o=s("div","cv-cube-stage"),a=[];r.setAttribute("role","group"),r.setAttribute("aria-label","View cube");for(let[_,B,D,F]of u_){let U=s("div","cv-cube-face");U.append(s("span","cv-cube-label",_));for(let E=0;E<3;E++)for(let b=0;b<3;b++){let z=[0,1,2].map(W=>B[W]+(b-1)*D[W]+(1-E)*F[W]),$=s("i","cv-cube-cell"+(b===1&&E===1?" mid":b!==1&&E!==1?" corner":" edge"));$.dataset.dir=z.join(","),$.dataset.tip=b===1&&E===1?`${_} view`:b!==1&&E!==1?"Look from this corner":"Look from between these two faces",U.append($)}o.append(U),a.push({f:U,n:new i.Vector3(...B),u:new i.Vector3(...D),w:new i.Vector3(...F)})}let l=(_,B,D)=>{let F=s("button","cv-cube-btn "+_);return F.type="button",F.dataset.tip=B,F.setAttribute("aria-label",B.split(":")[0]),F.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${D}</svg>`,F},h=l("home","Home: isometric, everything in view (Shift+7, F)",'<path d="M2.5 8 8 3l5.5 5M4.5 6.5V13h7V6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),u=l("rl","Roll the view 90\xB0 to the left",'<path d="M12 5.5A5 5 0 1 0 13 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 2.2 12 5.6 8.7 5" fill="none" stroke="currentColor" stroke-width="1.5"/>'),d=l("rr","Roll the view 90\xB0 to the right",'<path d="M4 5.5A5 5 0 1 1 3 10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.4 2.2 4 5.6 7.3 5" fill="none" stroke="currentColor" stroke-width="1.5"/>');r.append(o,h,u,d),e.append(r);let p=new i.Quaternion,m=new i.Vector3,c=_=>(m.copy(_).applyQuaternion(p),[m.x,-m.y,m.z]);function y(){p.copy(n.cam.q).invert();let _=f_/2;for(let{f:B,n:D,u:F,w:U}of a){let E=c(F),b=c(U).map($=>-$),z=c(D);B.style.transform=`matrix3d(${E[0]},${E[1]},${E[2]},0,${b[0]},${b[1]},${b[2]},0,${z[0]},${z[1]},${z[2]},0,${z[0]*_},${z[1]*_},${z[2]*_},1)`,B.classList.toggle("back",z[2]<.02)}}let g=0;function f(_,B){let D=n.cam.q.clone(),F=n.cam.target.clone(),U=n.cam.dist;n.view(_);let E=n.cam.q.clone(),b=n.cam.target.clone(),z=n.cam.dist,$=performance.now(),W=++g;n.cam.q.copy(D),n.cam.target.copy(F),n.cam.dist=U,n.place(),function X(oe){if(W!==g)return;let Y=Math.min(1,(oe-$)/p_),ce=Y<.5?2*Y*Y:1-(-2*Y+2)**2/2;n.cam.q.slerpQuaternions(D,E,ce),n.cam.target.lerpVectors(F,b,ce),n.cam.dist=U+(z-U)*ce,n.place(),Y<1?requestAnimationFrame(X):B?.()}($)}let w=null;r.addEventListener("pointerdown",_=>{_.target.closest(".cv-cube-btn")||(_.preventDefault(),_.stopPropagation(),r.setPointerCapture(_.pointerId),w={x:_.clientX,y:_.clientY,moved:0,cell:_.target.closest(".cv-cube-cell")})}),r.addEventListener("pointermove",_=>{if(!w)return;let B=_.clientX-w.x,D=_.clientY-w.y;w.x=_.clientX,w.y=_.clientY,w.moved+=Math.abs(B)+Math.abs(D),w.moved>3&&(g++,n.turn(-B*.012,-D*.012))});let S=()=>{w&&w.moved<=3&&w.cell&&f(w.cell.dataset.dir.split(",").map(Number)),w=null};return r.addEventListener("pointerup",S),r.addEventListener("pointercancel",()=>{w=null}),r.addEventListener("pointerover",_=>{let B=_.target.closest(".cv-cube-cell");if(r.querySelectorAll(".hot").forEach(D=>D.classList.remove("hot")),B)for(let D of r.querySelectorAll(`[data-dir="${B.dataset.dir}"]`))D.classList.add("hot")}),r.addEventListener("pointerleave",()=>r.querySelectorAll(".hot").forEach(_=>_.classList.remove("hot"))),h.onclick=()=>t?t():f([1,-1,1]),u.onclick=()=>{g++,n.roll(Math.PI/2)},d.onclick=()=>{g++,n.roll(-Math.PI/2)},n.on("frame",y),y(),{el:r,go:f,draw:y}}var Go="cadview.views.",m_=/\b(cover|covers|shell|shells|skin|textile|fabric|sleeve|cloth|fairing|fairings)\b/i;function Mm(n){let e="",t=[],i=()=>{try{let u=JSON.parse(localStorage.getItem(Go+e)||"[]");return Array.isArray(u)?u.filter(d=>d&&d.n&&d.s):[]}catch{return[]}},s=()=>{try{return localStorage.setItem(Go+e,JSON.stringify(t)),!0}catch{return!1}};function r(){let u=n.getState(),d=g=>g.map(f=>zo(n.items[f])),{hide:p,see:m,gh:c,...y}=u;return{...y,hide:d(p),see:d(m),gh:c&&c.map(([g,f])=>[g,d(f)])}}function o(u){let d=new Map(n.items.map(m=>[zo(m),m.k])),p=m=>(m||[]).map(c=>d.get(c)).filter(c=>c!==void 0);n.setState({...u,x:u.x||0,s:u.s||null,hide:p(u.hide),see:p(u.see),gh:(u.gh||[]).map(([m,c])=>[m,p(c)])})}function a(){let u=[],d=n.items.filter(c=>m_.test((c.p.g||"").replace(/[_/]/g," ")+" "+c.p.n.replace(/_/g," "))),p={x:0,s:null,see:[],hide:[],pose:n.getState().pose},m=(c,y)=>()=>{n.setState({...p,...c}),n.view("iso"),y?.()};return d.length&&d.length<n.items.length&&u.push({n:"Covers off",go:m({hide:d.map(c=>c.k)})}),u.push({n:"Cut in half",go:m({},()=>{n.section({axis:"y"}),n.view("iso")})}),n.items.length>1&&u.push({n:"Pulled apart",go:m({},()=>{n.setExplode(.6),n.fit()})}),u}function l(u,d=132,p=88,m=!0){let c=n.getState(),y=n.beforeCut;try{return u(),h(d,p,m)}finally{n.setState(c),n.beforeCut=y,n.renderNow()}}function h(u=132,d=88,p=!1){n.renderNow();let m=n.canvas,c=document.createElement("canvas");c.width=u*2,c.height=d*2;let y=c.getContext("2d");y.fillStyle=getComputedStyle(n.host).backgroundColor,y.fillRect(0,0,c.width,c.height);let[g,f,w,S]=[0,0,m.width,m.height];if(p){let B=document.createElement("canvas"),D=B.width=160,F=B.height=Math.max(1,Math.round(160*m.height/m.width)),U=B.getContext("2d",{willReadFrequently:!0});U.drawImage(m,0,0,D,F);let E=U.getImageData(0,0,D,F).data,b=D,z=F,$=-1,W=-1;for(let X=0;X<F;X++)for(let oe=0;oe<D;oe++){let Y=4*(X*D+oe);Math.abs(E[Y]-E[0])+Math.abs(E[Y+1]-E[1])+Math.abs(E[Y+2]-E[2])+Math.abs(E[Y+3]-E[3])>24&&(b=Math.min(b,oe),$=Math.max($,oe),z=Math.min(z,X),W=Math.max(W,X))}if($>=b){let X=m.width/D;[g,f,w,S]=[(b-2)*X,(z-2)*X,($-b+5)*X,(W-z+5)*X]}}let _=p?Math.min(c.width/w,c.height/S):Math.max(c.width/w,c.height/S);return y.imageSmoothingQuality="high",y.drawImage(m,g,f,w,S,(c.width-w*_)/2,(c.height-S*_)/2,w*_,S*_),c.toDataURL("image/jpeg",.8)}return{open(u,d){if(u!==e){try{let p=localStorage.getItem(Go+d);p&&u!==d&&!localStorage.getItem(Go+u)&&(localStorage.setItem(Go+u,p),localStorage.removeItem(Go+d))}catch{}e=u,t=i()}},get list(){return t},suggested:a,picture:l,apply:o,now:r,put:o,add(u){let d={n:u,s:r(),img:h(),at:Date.now()};return t.push(d),s()?d:(t.pop(),null)},nextName(){let u=t.length+1;for(;t.some(d=>d.n==="View "+u);)u++;return"View "+u},remove(u){let d=t.indexOf(u);return d<0?()=>{}:(t.splice(d,1),s(),()=>{t.splice(d,0,u),s()})}}}var dr="cadview.notes.waiting",ku="cadview.notes.seen",g_="cadview.agent";var Vr=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},kd=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},Sm=(n,...e)=>n.append(...e.filter(t=>t||t===0));function Em({v:n,view:e,el:t,btn:i,api:s,say:r,model:o,what:a,now:l,apply:h,onChange:u}){let d=s.replace(/\/$/,""),p=n.THREE,m=t("div",{class:"cv-notes"}),c=t("div",{class:"cv-notecard",hidden:!0,role:"dialog","aria-label":"Note"});e.append(m,c);let y=[],g=[],f=!1,w=!1,S=null,_=null,B=!1,D=0,F=null,U=!1;async function E(N,J){let Ue=await fetch(d+N,{cache:"no-store",targetAddressSpace:"loopback",signal:AbortSignal.timeout(J&&N.endsWith("/send")?4e4:6e3),...J?{method:"POST",body:JSON.stringify(J),headers:{"Content-Type":"application/json"}}:{}}),Pe=await Ue.json().catch(()=>({}));if(!Ue.ok||Pe.ok===!1)throw new Error(Pe.error||`the sketches server answered ${Ue.status}`);return Pe}let b=()=>Vr(dr,[]).filter(N=>N.model===o().title),z=N=>(N.p.g||"")+"/"+(N.label||N.p.n),$=N=>n.items.find(J=>z(J)===(N.group||"")+"/"+N.part),W=N=>{let J=$(N);return J&&N.at?new p.Vector3(...N.at).applyMatrix4(J.holder.matrix):null},X=N=>Vr(ku,{})[N.id]||0,oe=N=>(N.replies||[]).filter(J=>J.by!=="owner").length,Y=N=>N.id&&oe(N)>X(N),ce=N=>N.status!=="done"||Y(N),ie=()=>y.filter(N=>B||ce(N)||N===S);async function Ce(){let N=o().title,J=++D;if(N)try{let Ue=Vr(dr,[]);if(Ue.length){await E("/api/notes?model="+encodeURIComponent(N));for(let T of Ue)await E("/api/notes",T),kd(dr,Vr(dr,[]).filter(H=>H.key!==T.key))}let Pe=await E("/api/notes?model="+encodeURIComponent(N));if(!Array.isArray(Pe))throw new Error("an older sketches server");if(g.length||(g=await E("/api/agents").catch(()=>[])),J!==D)return;f=!0;let C=JSON.stringify(y);y=Pe,S?.id&&(S=y.find(T=>T.id===S.id)||null),JSON.stringify(y)!==C&&(Oe(),S&&!c.contains(document.activeElement)?xe():!S&&!_&&(c.hidden=!0))}catch{if(J!==D)return;f=!1,y=b(),Oe()}}setInterval(()=>{!document.hidden&&!U&&n.model&&Ce()},15e3);let Ae=0;function Oe(){m.textContent="";for(let N of ie())N._pin=t("button",{type:"button",class:"cv-notepin"+(N.status==="done"&&!Y(N)?" done":"")+(Y(N)?" fresh":"")+(N===S?" on":""),"aria-label":`Note ${N.k??""}: ${N.text.slice(0,60)}`,text:N.k??"\u2022",onclick:()=>we(N)}),m.append(N._pin);_&&(_._pin=t("i",{class:"cv-notepin on",text:"+"}),m.append(_._pin)),Ye(),F&&Ke(),u?.()}function Ye(){for(let N of[...ie(),..._?[_]:[]]){let J=N._pin&&W(N);if(!N._pin||(N._pin.hidden=!J||!n.shown($(N)),N._pin.hidden))continue;let[Ue,Pe]=n.toScreen(J);N._pin.style.transform=`translate(${Ue}px, ${Pe}px) translate(-50%, -50%)`}se(),clearTimeout(Ae),Ae=setTimeout(ct,180)}function ct(){let N=n.canvas.getBoundingClientRect(),J=n.camera.position;for(let Ue of ie()){let Pe=Ue._pin&&!Ue._pin.hidden&&W(Ue);if(!Pe)continue;let[C,T]=n.toScreen(Pe),H=n.hitAt(C+N.left,T+N.top);Ue._pin.classList.toggle("back",!!H&&H.h.point.distanceTo(J)<Pe.distanceTo(J)-.02*n.cam.R)}}function se(){let N=_||S;if(c.hidden||!N)return;let J=e.clientWidth,Ue=e.clientHeight,Pe=c.offsetWidth,C=c.offsetHeight,T=W(N),[H,ge]=T?n.toScreen(T):[J-Pe-40,140],re=H+22+Pe<J-8?H+22:H-22-Pe;c.style.left=Math.max(8,Math.min(J-Pe-8,re))+"px",c.style.top=Math.max(8,Math.min(Ue-C-8,ge-24))+"px"}function ae(N=!0){w=N,e.classList.toggle("cv-noting",N),N&&r("Click the spot the note is about (Esc to stop)")}function he(N,J){let Ue=n.pointAt(N,J,!0),Pe=n.hitAt(N,J);if(!Ue||!Pe)return r("Click on a part: a note needs a spot (Esc to stop)");ae(!1);let C=Pe.it,T=C.holder.matrix.clone().invert(),H=Ue.onCut?null:Pe.h.face.normal.clone().transformDirection(C.mesh.matrixWorld).transformDirection(T),ge=o(),re=pe=>pe.toArray().map(nt=>+nt.toFixed(4));S=null,_={part:C.label||C.p.n,group:C.p.g||"",at:re(Ue.p.clone().applyMatrix4(T)),normal:H&&re(H),face:Ue.onCut?"on the cut face":a(N,J),units:n.model.units,model:ge.title,version:ge.version,version_name:ge.name,result:n.model.results?.[n.state.result]?.n,view:l()},Oe(),xe(),c.querySelector("textarea").focus()}function ye(N){n.renderNow();let J=n.canvas,Ue=Math.min(1,1400/J.width),Pe=document.createElement("canvas");Pe.width=J.width*Ue,Pe.height=J.height*Ue;let C=Pe.getContext("2d");C.fillStyle=getComputedStyle(e).backgroundColor,C.fillRect(0,0,Pe.width,Pe.height),C.drawImage(J,0,0,Pe.width,Pe.height);let T=W(N),H=T&&n.toScreen(T),ge=Pe.width/J.clientWidth;if(H)for(let[re,pe]of[["#ffffff",7],["#e5484d",3.5]])C.strokeStyle=re,C.lineWidth=pe*ge,C.beginPath(),C.arc(H[0]*ge,H[1]*ge,15*ge,0,7),C.stroke();return Pe.toDataURL("image/jpeg",.85).split(",")[1]}let Fe=()=>{let N=localStorage.getItem(g_);return g.find(J=>J.id===N)||g[0]};async function ve(N,J){let{_pin:Ue,...Pe}=_,C={...Pe,text:N,key:Date.now().toString(36)+Math.random().toString(36).slice(2,6),picture:ye(_)};try{if(!f)throw new Error("offline");let T=await E("/api/notes",C);_=null,c.hidden=!0,await Ce(),J?await fe([T.id]):r(`Note ${T.k} kept. Send it from the Notes menu`)}catch(T){if(f&&T.message!=="offline"&&!/fetch|timed? ?out|abort/i.test(T.message))return r("Not kept: "+T.message);let H={...C,time:new Date().toLocaleString()};if(!kd(dr,[...Vr(dr,[]),H])&&(delete H.picture,!kd(dr,[...Vr(dr,[]),H])))return r("Not kept: this browser has no room");_=null,c.hidden=!0,f=!1,y=b(),Oe(),r("The sketches server on your Mac cannot be reached. The note waits in this browser; send it once the server is back")}}async function fe(N){let J=Fe();if(!J)return r("Kept, not sent: no agent takes notes yet");U=!0,r(`Sending to ${J.name}\u2026`);try{let Ue=await E("/api/notes/send",{ids:N,agent:J.id});r(Ue.told===!1?`In ${J.name}'s mailbox, but its chat could not be told: ${Ue.why||"no reason given"}`:`Sent to ${Ue.to}`)}catch(Ue){r("Kept, not sent: "+Ue.message)}U=!1,await Ce()}function we(N,J){if(_=null,S===N&&!J)return S=null,c.hidden=!0,Oe();S=N,J&&N.view&&h(N.view),N.id&&kd(ku,{...Vr(ku,{}),[N.id]:oe(N)}),Oe(),xe()}function xe(){let N=_||S;if(c.hidden=!N,!N)return;c.textContent="";let J=i("\u2715","Close",{label:"Close",class:"cv-x",onclick:G}),Ue=Fe(),Pe=`${N.part}${N.face?", "+N.face:""}`;if(_){let C=t("textarea",{rows:"3","aria-label":"Note",placeholder:"What should change here?"}),T=H=>{let ge=C.value.trim();if(!ge)return C.focus();for(let re of c.querySelectorAll("button"))re.disabled=!0;ve(ge,H).finally(()=>{for(let re of c.querySelectorAll("button"))re.disabled=!1})};C.onkeydown=H=>{H.stopPropagation(),H.key==="Escape"?G():H.key==="Enter"&&(H.metaKey||H.ctrlKey)&&T(!0)},Sm(c,t("div",{class:"cv-khead"},t("b",{text:"New note"}),J),t("small",{text:Pe}),C,t("div",{class:"cv-row"},i(f&&Ue?`Send to ${Ue.name}`:"Keep",f&&Ue?"Keep it and send it now":"Keep it in this browser until the sketches server can be reached",{class:"cv-primary","data-key":"Ctrl+Enter",onclick:()=>T(!0)}),f&&Ue&&i("Send later","Keep it; the Notes menu sends several together",{onclick:()=>T(!1)})))}else{let C=(H,ge)=>E("/api/notes/change",{id:N.id,do:H,text:ge}).then(Ce).then(()=>{xe()}).catch(re=>r("Not changed: "+re.message)),T=t("input",{type:"text",class:"cv-find","aria-label":"Answer",placeholder:"Answer\u2026"});T.onkeydown=H=>{if(H.stopPropagation(),H.key==="Escape")G();else if(H.key==="Enter"&&T.value.trim()){let ge=T.value;T.value="",C("reply",ge).then(()=>fe([N.id]))}},Sm(c,t("div",{class:"cv-khead"},t("b",{text:N.k?`Note ${N.k}`:"Note, waiting in this browser"}),J),t("small",{text:`${Pe} \xB7 ${N.version!=null?"v"+N.version+" \xB7 ":""}${N.time||""}`}),t("p",{text:N.text}),...(N.replies||[]).map(H=>t("div",{class:"cv-reply"+(H.by==="owner"?" mine":"")},t("small",{text:`${H.by==="owner"?"You":H.by} \xB7 ${H.time}`}),t("p",{text:H.text}))),!$(N)&&t("small",{text:"This version has no such part."}),N.id&&t("small",{class:"cv-sent",text:ut(N)}),N.id&&N.sent&&N.status!=="done"&&T,N.id&&t("div",{class:"cv-row"},!N.sent&&Ue&&i(`Send to ${Ue.name}`,"Send it now",{class:"cv-primary",onclick:()=>fe([N.id]).then(xe)}),N.view&&i("Go to view","The view it was written in",{onclick:()=>{h(N.view),xe()}}),i(N.status==="done"?"Reopen":"Done",N.status==="done"?"Open it again":"Dealt with: the pin goes away",{onclick:()=>C(N.status==="done"?"reopen":"done").then(()=>{S?.status==="done"&&(S=null,c.hidden=!0,Oe())})}),i("Delete","Take it off the model",{onclick:()=>{let H=N.id;S=null,c.hidden=!0,C("delete").then(()=>r("Note deleted",["Undo",()=>E("/api/notes/change",{id:H,do:"restore"}).then(Ce)]))}})))}se()}let ut=N=>N.status==="done"?Y(N)?"Done, with an answer":"Done":N.id?oe(N)?`${oe(N)} answer${oe(N)>1?"s":""}`:N.sent?N.sent.told===!1?`In ${N.sent.to}'s mailbox`:`Sent to ${N.sent.to}, ${N.sent.time.slice(5)}`:"Not sent":"Waits in this browser";function G(){let N=w||_||S;return w&&ae(!1),_=S=null,c.hidden=!0,Oe(),!!N}function Ke(){F.textContent="";let N=y.filter(ce),J=B?y:N,Ue=N.filter(C=>C.id&&!C.sent),Pe=Fe();F.append(i("+ Write a note","Then click the spot it is about. Or right-click a part",{class:"cv-primary cv-noteadd",onclick:()=>{Ze?.(),ae(!0)}})),J.length||F.append(t("p",{class:"cv-none1",text:"No notes on this model yet. Click a spot, say what should change, and the agent gets it with a picture."})),F.append(t("div",{class:"cv-noterows"},...[...J].reverse().map(C=>t("button",{type:"button",class:"cv-noterow"+(Y(C)?" fresh":""),onclick:()=>{Ze?.(),we(C,!0)}},t("i",{text:C.k??"\u2022",class:C.status==="done"?"done":""}),t("span",{},t("b",{text:C.text}),t("small",{text:`${C.part}${C.version!=null?" \xB7 v"+C.version:""} \xB7 ${ut(C)}${$(C)?"":" \xB7 not in this version"}`})))))),Ue.length&&Pe&&F.append(i(`Send ${Ue.length} to ${Pe.name}`,"Every note not sent yet, together",{onclick:()=>fe(Ue.map(C=>C.id))})),y.some(C=>C.status==="done")&&F.append(t("label",{class:"cv-bend"},t("input",{type:"checkbox",checked:B,onchange:C=>{B=C.target.checked,Oe()}}),"Show the ones that are done")),f||F.append(t("small",{class:"cv-off",text:"The sketches server on your Mac cannot be reached from here: new notes wait in this browser."}))}let Ze=null;return{arm:ae,at:he,load:Ce,cancel:G,place:Ye,get arming(){return w},get busy(){return!!(_||S||w)},get list(){return y},get online(){return f},get count(){return y.filter(ce).length},get fresh(){return y.some(Y)},menu(N,J){F=N,Ze=J,Ke()},forget(){D++,y=[],S=_=null,w=!1,c.hidden=!0,Oe(),Ce()}}}var v_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.5c4 0 3.2-9 6.5-9s2.5 9 6.5 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="1.9" cy="12.5" r="1.5" fill="currentColor"/><circle cx="14.1" cy="12.5" r="1.5" fill="currentColor"/></svg>',x_=/\b(cable|wire|wiring|cord|harness)[ -]*(clamp|clip|grip|tie|saddle|anchor|holder|guide)s?\b|\bstrain[ -]*relief|\bgrommets?\b|\bcable glands?\b/i,y_=/\b(saddles?|clips?|clamps?|ties?|grips?|anchors?)\b/i,Tm=/\b(cables?|cabling|wires?|wiring|harness(es)?|looms?|connectors?|leads)\b/i,b_=/\b(plugs?|connectors?|sockets?|headers?|receptacles?|terminals?|mate)\b/i,Gr=[["wires","Wires","#e98a00","#ffab2e"],["plugs","Plugs","#c2378f","#f07cc4"],["clamps","Clamps","#1f6fd6","#5aa2ff"]],Pd=n=>(n||"").replace(/_/g," ");function Am(n,e){let t=e||{},i={wires:new Set,plugs:new Set,clamps:new Set},s=(l,h)=>n.items.filter(u=>l.test(Pd(h(u)))).map(u=>u.k),r=l=>l.p.g,o=l=>l.p.n,a=l=>{let h=s(l,r);return h.length?h:s(l,o)};if(i.clamps=new Set(t.clamps?n.match(t.clamps):a(x_)),!t.clamps)for(let l of a(Tm))y_.test(Pd(n.items[l].p.n))&&i.clamps.add(l);i.wires=new Set((t.wires?n.match(t.wires):a(Tm)).filter(l=>!i.clamps.has(l))),i.plugs=new Set(t.plugs?n.match(t.plugs):[...i.wires].filter(l=>b_.test(Pd(n.items[l].p.n))));for(let l of i.plugs)i.wires.delete(l);return i}var __=n=>{let e=Pd(n).replace(/^[^:]*:\s*/,"").replace(/[\s#<(]*\d+[>)]*$/,"").trim();return e?e[0].toUpperCase()+e.slice(1):n},Pu=n=>(n.p.g||"").split("/").filter(Boolean).slice(1).pop()||n.listedWith?.n||"",lt=null,km={id:"wiring",name:"Wiring",icon:v_,tip:"See through everything but the cables, and follow one wire at a time",needsStudy:!1,available({v:n,config:e}){return Am(n,e).wires.size>0},css:`.cvm-key { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; } .cv .cvm-key button { display: grid; gap: 4px; justify-items: start; padding: 8px 9px; text-align: left; }
    .cvm-key i { width: 100%; height: 5px; border-radius: 3px; background: var(--k); } .cvm-key small { color: var(--cv-muted); font-size: 11.5px; }
    .cv .cvm-key button[aria-pressed="true"] { background: var(--cv-soft); color: var(--cv-ink); border-color: var(--cv-muted); } .cv .cvm-key button[aria-pressed="false"] { opacity: .5; }`,open(n,e,t){let{v:i,el:s,btn:r,panel:o,config:a}=n,l=Am(i,a),h=[...l.wires,...l.plugs,...l.clamps],u=new Set(h),d=new Map;for(let[f]of Gr)for(let w of l[f])d.set(w,f);let p=[],m=new Set;for(let f of a?.runs||[]){let w=i.match(f.parts).filter(S=>u.has(S)&&!m.has(S));w.length&&(p.push({n:f.n,ks:w,say:f.say}),w.forEach(S=>m.add(S)))}let c=new Map;for(let f of[...l.wires])if(!m.has(f)){let w=__(i.items[f].p.n);c.set(w,[...c.get(w)||[],f])}a?.runs||p.push(...[...c].map(([f,w])=>({n:f,ks:w})).sort((f,w)=>w.ks.length-f.ks.length));let y=[...new Set(h.map(f=>Pu(i.items[f])).filter(Boolean))],g=i.bodies.map(f=>f.n);y.sort((f,w)=>g.indexOf(f)-g.indexOf(w)),lt={ctx:n,sets:l,all:h,kindOf:d,runs:p,places:y,on:new Set(t.show||Gr.map(f=>f[0])),run:p.find(f=>f.n===t.run)||null,place:y.includes(t.place)?t.place:"",faint:t.faint??.07,rim:{},hot:null},o.append(lt.say=s("p",{class:"cvm-say"}),s("div",{class:"cvm-key",role:"group","aria-label":"Show"},...Gr.filter(([f])=>l[f].size).map(([f,w])=>r("",`Show or hide the ${w.toLowerCase()}. Double-click: only these`,{label:w,"data-k":f,onclick:()=>{lt.on.has(f)?lt.on.delete(f):lt.on.add(f),lt.on.size||(lt.on=new Set(Gr.map(S=>S[0]))),Wr()},ondblclick:()=>{lt.on=new Set([f]),Wr()}})))),y.length>1&&o.append(s("h4",{text:"One place"}),lt.where=s("div",{class:"cvm-chips"},...["",...y].map(f=>r(f||"All",null,{"data-p":f,onclick:()=>Rm(f)})))),p.length&&o.append(s("h4",{text:"Follow one"}),lt.list=s("div",{class:"cvm-list"},...p.slice(0,9).map(f=>r(f.n,null,{onclick:()=>Cm(lt.run===f?null:f),onpointerenter:()=>Id(f),onpointerleave:()=>Id(null)})))),o.append(s("label",{class:"cv-sl cvm-faint","data-tip":"How much of everything else you see"},"The rest",s("input",{type:"range",min:0,max:.3,step:.01,value:lt.faint,"aria-label":"How much of everything else you see",oninput:f=>{lt.faint=+f.target.value,Wr()}})));for(let f of o.querySelectorAll(".cvm-key button")){let[w,S]=Gr.find(_=>_[0]===f.dataset.k);f.textContent="",f.append(s("i"),s("span",{text:S}),s("small",{text:l[w].size}))}n.onTheme(()=>Wr()),n.on("hover",f=>{f?u.has(f.k)&&Id(p.find(w=>w.ks.includes(f.k))||null):Id(null)}),t.place?Rm(t.place):Wr()},close(){lt=null},state(){if(!lt)return{};let n={};return lt.on.size<Gr.length&&(n.show=[...lt.on]),lt.run&&(n.run=lt.run.n),lt.place&&(n.place=lt.place),lt.faint!==.07&&(n.faint=lt.faint),n},tap(n){if(!lt)return!1;let e=n&&lt.runs.find(t=>t.ks.includes(n.k));return n&&!e?(Im(n.k),!0):(Cm(e&&e!==lt.run?e:null,n?.k),!0)},hint(n){if(!lt)return"";let e=lt.ctx.v.items[n.k],t=lt.runs.find(i=>i.ks.includes(n.k));return t?`${t.n} \xB7 click to follow it`:e.label||e.p.n}},Iu=n=>!lt.place||Pu(lt.ctx.v.items[n])===lt.place;function Wr(){let{ctx:n,sets:e}=lt,{v:t}=n,i=n.theme()==="dark",s=t.THREE,r=t.scene.background,o={},a=[];for(let[d,,p,m]of Gr){let c=i?m:p;n.panel.querySelector(`[data-k="${d}"]`)?.style.setProperty("--k",c),n.panel.querySelector(`[data-k="${d}"]`)?.setAttribute("aria-pressed",String(lt.on.has(d)));for(let y of e[d]){if(!lt.on.has(d)&&!lt.run?.ks.includes(y))continue;a.push(y);let g=lt.run&&!lt.run.ks.includes(y)||!Iu(y);o[y]=g?"#"+new s.Color(c).lerp(r,d==="clamps"&&lt.run&&Iu(y)?.55:.78).getHexString():c}}for(let d of lt.list?.children||[])d.setAttribute("aria-pressed",String(d.textContent===lt.run?.n));for(let d of lt.where?.children||[])d.setAttribute("aria-pressed",String(d.dataset.p===lt.place));lt.say.textContent=lt.run?lt.run.say||`${lt.run.n}: ${lt.run.ks.length} ${lt.run.ks.length===1?"piece":"pieces"}${lt.places.length>1?`, ${new Set(lt.run.ks.map(d=>Pu(t.items[d]))).size} places`:""}.`:"Click a wire to follow it through the whole model.";let l=new Set(a),h=lt.faint<=0,u=new Set(lt.all);n.quietly(()=>{for(let d of t.items)u.has(d.k)?d.on=l.has(d.k):h&&!lt.hid?(d.was=d.on,d.on=!1):!h&&lt.hid&&(d.on=d.was);lt.hid=h,t.setPartColor(o,{bare:[...e.wires]}),t.ghost(["*"],lt.faint||.01,a)}),Pm("body",[...e.wires].filter(d=>l.has(d)),1.4,d=>o[d]),Lm(lt.run),n.changed()}function Cm(n,e){lt.run=n,Wr(),Im(n?e??n.ks[Math.floor(n.ks.length/2)]:void 0,n?.n)}function Im(n,e){let{ctx:t}=lt,i=n!==void 0&&t.v.items[n];t.pins(i?[{k:n,t:e||i.label||i.p.n}]:[])}function Rm(n){lt.place=n,Wr();let e=n?lt.all.filter(Iu):null;lt.ctx.v.fit(e)}function Id(n){!lt||n===lt.hot||(lt.hot=n,Lm(n||lt.run))}function Pm(n,e,t,i){for(let d of lt.rim[n]||[])d();let{ctx:s}=lt,{v:r}=s,o=r.THREE,a={value:new o.Vector2},l=new Map,h=(t*r.renderer.getPixelRatio()*2).toFixed(2),u=d=>{if(l.has(d))return l.get(d);let p=new o.MeshBasicMaterial({color:d,side:o.BackSide,clippingPlanes:[r.clip]});return l.set(d,p),p.customProgramCacheKey=()=>"cvm-rim"+h,p.onBeforeCompile=m=>{m.uniforms.size=a,m.vertexShader=`uniform vec2 size;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    { vec2 d = ( projectionMatrix * vec4( normalize( normalMatrix * normal ), 0.0 ) ).xy * size; float l = length( d ); if ( l > 1e-6 ) gl_Position.xy += d / l * ${h} / size * gl_Position.w; }`)},p};lt.rim[n]=e.filter(d=>r.items[d].on).map(d=>{let p=new o.Mesh(r.items[d].g.geom,u(i(d)));return p.onBeforeRender=m=>m.getDrawingBufferSize(a.value),s.addLayer(p,{on:d})})}function Lm(n){Pm("run",n?.ks||[],3,()=>lt.ctx.theme()==="dark"?"#ffffff":"#2a1800")}var w_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3v10M2 6c5 0 8 1.5 11.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 4v4M11.8 6.4l1.7 1.8 1.7-1.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',Dm,rl=!0,Um={id:"structures",name:"Structures",icon:w_,tip:"Where the tip gives way under load, and why",open(n,e,t){Dm=n,rl=t.on!==!1;let{v:i,el:s,panel:r}=n,o=e.header,a=i.THREE,l=0,h=e.array(o.turn);r.append(s("p",{class:"cvm-say",text:o.say}),s("label",{class:"cvm-check"},s("input",{type:"checkbox",checked:rl,onchange:u=>{rl=u.target.checked,n.changed()}}),`Move (${o.amp} times larger than life)`)),n.onFrame(u=>{if(!rl)return!1;l+=u;let d=o.amp*(.5-.5*Math.cos(l*2)),p={};return o.bodies.forEach((m,c)=>{let[y,g,f,w,S,_,B]=h.subarray(7*c,7*c+7);p[m]=new a.Matrix4().makeTranslation(w,S,_).multiply(new a.Matrix4().makeRotationAxis(new a.Vector3(y,g,f),B*d*Math.PI/180)).multiply(new a.Matrix4().makeTranslation(-w,-S,-_))}),i.setBodyNudge(p),!0})},close(){Dm=null},state(){return{on:rl}}};var Ld=(n,e,t)=>{let i=n.torque?.[e];return i?Math.abs(i[0]+i[1]*t):null},M_=(n,e,t)=>"fixed"in n?n.fixed:n.k*e*e*(1+n.alpha*(t-20));function Nm(n,{pose:e,load:t=0,kase:i="likely",room:s=25,every:r=10,until:o=1800,watch:a=28800}){if(!n.heat)return null;let[l,h]=n.cases[i],[u,d]=n.store,[p,m]=n.limits,c=n.heat.idle||0,y=Ld(n,e,t)??0,g=Math.floor(o/r)+1,f={w:new Float32Array(g),h:new Float32Array(g),made:new Float32Array(g),out:new Float32Array(g)},w=s,S=s,_=null,B=null,D=null,F=0;for(let U=0;U<a;U++){let E=M_(n.heat,y,w),b=w>=p||S>=m;if(U%r===0&&F<g&&(f.w[F]=w,f.h[F]=S,f.made[F]=E+c,f.out[F]=l*(S-s),F++),b&&_===null&&(_=U/60,B=w>=p?"winding":"housing",D={made:E,housing:S,winding:w}),F>=g&&_!==null)break;let z=(w-S)/h,$=(E-z)/u,W=(z+c-l*(S-s))/d;if(F>=g&&$<1e-6&&W<1e-6)break;w=Math.min(w+$,900),S+=W,_===null&&(D={made:E,housing:S,winding:w})}return{min:_,by:B,end:D,torque:Ld(n,e,t),curve:f,every:r}}function Fm(n,{pose:e,kase:t="likely",room:i=25,top:s=20}){let r=0,o=s,a=l=>Nm(n,{pose:e,load:l,kase:t,room:i,until:0,every:60}).min===null;if(!a(0))return 0;for(let l=0;l<12;l++){let h=(r+o)/2;a(h)?r=h:o=h}return r}function Lu(n,e,t,i=1800){let s=n.room,r=n.joints.map(l=>{let h={j:l};if(l.heat)for(let u of["likely","best","worst"])h[u]=Nm(l,{pose:e,load:t,kase:u,room:s,until:i});return h}),o=r.filter(l=>l.likely&&l.likely.torque!==null),a=null;for(let l of o)l.likely.min!==null&&(!a||l.likely.min<a.likely.min)&&(a=l);if(!a)for(let l of o)(!a||Xr(l.j,l.likely.end,s)>Xr(a.j,a.likely.end,s))&&(a=l);return{rows:r,lead:a,pose:e,load:t}}var Xr=(n,e,t)=>Math.max((e.winding-t)/(n.limits[0]-t),(e.housing-t)/(n.limits[1]-t));function Om(n,e){let t=n.curve,i=Math.min(t.w.length-1,Math.max(0,e/n.every)),s=Math.floor(i),r=Math.min(t.w.length-1,s+1),o=i-s,a=l=>l[s]+(l[r]-l[s])*o;return{winding:a(t.w),housing:a(t.h),made:a(t.made),out:a(t.out)}}var Ei=n=>n===null?"for good":n<5?(Math.round(n*2)/2).toString():Math.round(n).toString();var S_=n=>n.map(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255)),Bm={temp:{light:["#2a78d6","#7a5fc4","#c94f8c","#e8552d","#b3200f"],dark:["#4a96f0","#a07fe6","#e8649f","#ff8a4a","#ffd27a"]},speed:{light:["#8fb7dd","#4a8fd4","#1a5fae","#0c366b"],dark:["#2f5f93","#4a8fd4","#8cc0f2","#e3f1ff"]},heat:{light:["#e9d8bd","#f2b25c","#e5692a","#b8161f"],dark:["#6e6250","#c98a3a","#f0702f","#ff4338"]}};function qr(n,e,t){let i=S_(Bm[n][e?"dark":"light"]),s=Math.min(.9999,Math.max(0,t||0))*(i.length-1),r=Math.floor(s),o=s-r;return[0,1,2].map(a=>i[r][a]+(i[r+1][a]-i[r][a])*o)}var Du=n=>"#"+n.map(e=>Math.round(e*255).toString(16).padStart(2,"0")).join(""),zm=(n,e)=>`linear-gradient(90deg, ${Bm[n][e?"dark":"light"].join(", ")})`,Dd=(n,[e,t])=>(n-e)/(t-e);function Hm(n,e,{colour:t,fan:i,back:s,dark:r}){let o=n.THREE,a=e.header.air,l=X=>e.array(X),[h,u,d]=a.xyz.map(l),p=l(a.t),m=l(a.off),c=l(a.fan),y=l(a.back),g=l(t==="speed"?a.speed:a.temp),f=t==="speed"?a.speeds:a.scale,w=[];for(let X=0;X<m.length-1;X++)(y[X]?s&&(i===null||c[X]===i):(!s||s==="both")&&(i===null||c[X]===i))&&w.push(X);let S=0;for(let X of w)S+=m[X+1]-m[X]-1;if(!S)return null;let _=new Float32Array(S*12),B=new Float32Array(S*12),D=new Float32Array(S*12),F=new Float32Array(S*16),U=new Uint32Array(S*6),E=0;for(let X of w){let oe=X*.61803%1;for(let Y=m[X];Y<m[X+1]-1;Y++,E++){let ce=qr(t,r,Dd(g[Y],f)),ie=qr(t,r,Dd(g[Y+1],f));for(let Ae=0;Ae<4;Ae++){let Oe=(E*4+Ae)*3,Ye=Ae>1;_.set([h[Y],u[Y],d[Y]],Oe),B.set([h[Y+1],u[Y+1],d[Y+1]],Oe),D.set(Ye?ie:ce,Oe),F.set([Ye?1:0,Ae%2?1:-1,Ye?p[Y+1]:p[Y],oe],(E*4+Ae)*4)}let Ce=E*4;U.set([Ce,Ce+1,Ce+2,Ce+2,Ce+1,Ce+3],E*6)}}let b=new o.BufferGeometry;for(let[X,oe,Y]of[["position",_,3],["pb",B,3],["col",D,3],["e",F,4]])b.setAttribute(X,new o.BufferAttribute(oe,Y));b.setIndex(new o.BufferAttribute(U,1));let z={clock:{value:0},size:{value:new o.Vector2(1,1)},wide:{value:3},cut:{value:new o.Vector4(0,0,0,1)},rest:{value:r?.24:.3}},$=new o.ShaderMaterial({uniforms:z,transparent:!0,depthWrite:!1,side:o.DoubleSide,vertexShader:`attribute vec3 pb, col; attribute vec4 e; uniform vec2 size; uniform float wide; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ), q = projectionMatrix * modelViewMatrix * vec4( pb, 1.0 );
        vec2 d = ( q.xy / q.w - p.xy / p.w ) * size; float l = length( d ); d = l > 1e-5 ? d / l : vec2( 1.0, 0.0 );
        vec4 o = mix( p, q, e.x ); o.xy += vec2( - d.y, d.x ) * e.y * wide / size * o.w; gl_Position = o; vC = col; vS = e.y; vT = e.z; vP = e.w; vW = mix( position, pb, e.x ); }`,fragmentShader:`uniform float clock, rest; uniform vec4 cut; varying vec3 vC, vW; varying float vS, vT, vP;
      void main() { if ( dot( cut.xyz, vW ) + cut.w < 0.0 ) discard; float g = fract( ( clock - vT ) / 0.45 + vP ), head = exp( - 7.0 * g );
        float w = 0.34 + 0.66 * head, edge = 1.0 - smoothstep( w - 0.3, w, abs( vS ) ), al = edge * ( rest + ( 1.0 - rest ) * head ); if ( al < 0.01 ) discard; gl_FragColor = vec4( vC, al ); }`}),W=new o.Mesh(b,$);return W.frustumCulled=!1,W.renderOrder=6,W.onBeforeRender=X=>{X.getDrawingBufferSize(z.size.value),z.wide.value=2.8*X.getPixelRatio(),z.cut.value.set(n.clip.normal.x,n.clip.normal.y,n.clip.normal.z,n.clip.constant)},{object:W,tick(X){z.clock.value+=X/(a.slow||8)},set clock(X){z.clock.value=X}}}function Vm(n,e,{colour:t,dark:i}){let s=n.THREE,r=e.header.cut,o=e.header.air||{},a=e.array(t==="speed"?r.speed:r.temp),l=e.array(r.air),[h,u]=a.shape,d=(t==="speed"?o.speeds:o.scale)||[25,45],p=new Uint8Array(u*h*4);for(let f=0;f<u*h;f++){let w=qr(t,i,Dd(a[f],d));p.set([w[0]*255,w[1]*255,w[2]*255,l[f]?235:0],f*4)}let m=new s.DataTexture(p,u,h);m.magFilter=m.minFilter=1006,m.needsUpdate=!0;let c=u*r.step,y=h*r.step,g=new s.Mesh(new s.PlaneGeometry(c,y),new s.MeshBasicMaterial({map:m,transparent:!0,side:s.DoubleSide,depthWrite:!1}));return g.position.set(r.x0+c/2-r.step/2,r.y0+y/2-r.step/2,r.z-.4),g.renderOrder=5,g}function Gm(n,e,{by:t,dark:i,joint:s}){let r=n.THREE,o=e.header.skin,a=new r.Group,l=t==="flux"?o.fluxes:o.temps;for(let h of o.pieces){let[u,d,p]=h.v.map(_=>e.array(_)),m=u.length,c=new Float32Array(m*3),y=new Float32Array(m*3),g=e.array(h[t==="flux"?"flux":"temp"]),f=!!s&&h.joint!==s;for(let _=0;_<m;_++){c.set([u[_],d[_],p[_]],_*3);let B=Dd(g[_],l);t==="flux"&&(B=Math.sqrt(Math.max(0,B))),y.set(qr("heat",i,B),_*3)}let w=new r.BufferGeometry;w.setAttribute("position",new r.BufferAttribute(c,3)),w.setAttribute("color",new r.BufferAttribute(y,3)),w.setIndex(new r.BufferAttribute(e.array(h.f),1)),w.computeVertexNormals();let S=new r.Mesh(w,n.standard({color:"#ffffff",vertexColors:!0,metalness:0,roughness:.85,flatShading:!1,transparent:f,opacity:f?.25:1}));S.renderOrder=3,a.add(S)}return a}function Ud(n,e,t){let i=n.cam,s={q:i.q.clone(),t:i.target.clone(),d:i.dist};if(e(),t)return()=>{};let r={q:i.q.clone(),t:i.target.clone(),d:i.dist},o=0,a=null,l=u=>{i.q.slerpQuaternions(s.q,r.q,u),i.target.lerpVectors(s.t,r.t,u),i.dist=s.d*Math.pow(r.d/s.d,u),n.place(),a=i.target.x+i.dist+i.q.x};l(0);let h=n.onFrame(u=>a!==i.target.x+i.dist+i.q.x?(h(),!0):(o=Math.min(1,o+u/.55),l(o*o*(3-2*o)),o===1&&h(),!0));return h}var E_='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.2 9.4V3.2a1.8 1.8 0 0 1 3.6 0v6.2a3.2 3.2 0 1 1-3.6 0z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><path d="M8 6v5" stroke="currentColor" stroke-width="1.4"/></svg>',T_=[["limit","What stops it"],["air","Airflow"],["cool","Cooling"]],ui=Math.round,Bd=(n,e,t)=>Math.min(t,Math.max(e,n)),Jt=(n,e={},...t)=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);for(let[s,r]of Object.entries(e))r!=null&&i.setAttribute(s,r);return i.append(...t.filter(s=>s!=null)),i},Nu='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8 13 8l-8.5 5.2z" fill="currentColor"/></svg>',Fu='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor"/></svg>',O=null,Xm={id:"thermals",name:"Thermals",icon:E_,tip:"What stops it from holding more, or longer",css:`.cvm-panel[data-id="thermals"] { width: 384px; } .cv-modsheet .cvm-panel[data-id="thermals"] { width: auto; max-height: 52%; }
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
  .cvt-line b { font-weight: 600; font-size: 12.5px; } .cvt-line svg { width: 100%; display: block; overflow: visible; } .cvt-line svg text { font: 600 11.5px var(--cv-f); fill: var(--cv-ink); } .cvt-line svg .dim { font-weight: 400; fill: var(--cv-muted); }`,open(n,e,t){let{el:i,btn:s,panel:r,v:o}=n,a=e.header,l=a.load;O={ctx:n,study:e,H:a,page:"limit",load:Bd(t.load??l.at,0,l.max),pose:a.poses.some(h=>h.id===t.pose)?t.pose:a.poses[0].id,t:t.t??null,colour:t.colour==="speed"?"speed":"temp",fan:t.fan??null,back:!!t.back,cut:!!t.cut,by:t.by==="temp"?"temp":"flux",follow:t.t===void 0,joint:null,playing:!1,run:!0,layer:[],still:matchMedia("(prefers-reduced-motion: reduce)").matches},O.pages=T_.filter(([h])=>h==="limit"||(h==="air"?a.air:a.skin||a.help)),O.pages.some(([h])=>h===t.page)&&(O.page=t.page),O.motors=[...new Set(a.joints.flatMap(h=>o.match(h.parts||[])))],O.pages.length>1&&r.append(O.nav=i("div",{class:"cvt-seg",role:"group","aria-label":"Page"},...O.pages.map(([h,u])=>s(u,null,{"data-k":h,onclick:()=>{O.page=h,al()}})))),r.append(O.box=i("div",{class:"cvt"})),(o.canvas.parentNode||o.host).append(O.cap=i("div",{class:"cvt-cap"})),n.onTheme(()=>{O&&al(!0)}),n.onFrame(O_),O.dark=()=>n.theme()==="dark",Fd(),al("open")},close(){O?.cap.remove(),O=null},state(){if(!O)return{};let n={page:O.page,load:O.load,pose:O.pose};return O.page==="limit"&&O.t!==null&&(n.t=ui(O.t)),O.page==="air"&&Object.assign(n,{colour:O.colour,back:O.back,cut:O.cut},O.fan!==null?{fan:O.fan}:{}),O.page==="cool"&&(n.by=O.by),n},tap(n){if(!O||!n)return!1;let e=O.H.joints.find(t=>O.ctx.v.match(t.parts||[]).includes(n.k));return e&&Ym(e),!!e},hint(n){let e=O&&O.H.joints.find(t=>O.ctx.v.match(t.parts||[]).includes(n.k));return e?`${e.n} motor \xB7 click to look closer`:""}},Wo=n=>Du(qr("heat",O.dark(),n)),A_=n=>Du(qr("temp",O.dark(),n)),Bn=(n,e=0)=>(+n.toFixed(e)).toString(),qm=n=>Bn(n,n<20?1:0),Bu=n=>n.replace(/(\d) (°C|W|m³\/h|min|%)/g,"$1\xA0$2"),$r=()=>O.H.poses.find(n=>n.id===O.pose),Nd=(n,e)=>{let t=(e.winding-O.H.room)/(n.limits[0]-O.H.room)>=(e.housing-O.H.room)/(n.limits[1]-O.H.room);return{wind:t,name:t?"copper":"housing",c:t?e.winding:e.housing,lim:n.limits[t?0:1]}};function C_(){var n,e;return(n=O.goods||(O.goods={}))[e=O.pose]||(n[e]=["worst","likely","best"].map(t=>Math.min(...O.H.joints.filter(i=>i.torque?.[O.pose]).map(i=>Fm(i,{pose:O.pose,kase:t,room:O.H.room})))))}function R_(n){let e=O.H.joints.filter(t=>t.torque?.[O.pose]&&t.rated).map(t=>({j:t,q:Ld(t,O.pose,n)})).sort((t,i)=>i.q/i.j.rated-t.q/t.j.rated)[0];return e?` That is ${qm(e.q)} N\xB7m at the ${e.j.n.toLowerCase()}; the maker rates it for ${e.j.rated} N\xB7m.`:""}var Xo=(n,e)=>n===null&&e===null?"":n!==null&&e!==null?Ei(n)===Ei(e)?"":`${Ei(n)} to ${Ei(e)}`:`at least ${Ei(n??e)}`;function Fd(){let n=Lu(O.H,O.pose,O.load,600),e=n.lead?.likely.min??null;O.end=Bd(e===null?60:Math.ceil(e*1.6/10)*10,20,240)*60,O.r=Lu(O.H,O.pose,O.load,O.end),O.stop=O.r.lead?.likely.min===null||!O.r.lead?1/0:O.r.lead.likely.min*60,(O.t===null||O.follow!==!1)&&(O.t=Math.min(O.stop,O.end))}var ol=(n,e="likely")=>{let t=n[e],i=t.min===null?1/0:t.min*60,s=Math.min(O.t,O.stop,i),r=Om(t,s);return i<=Math.min(O.t,O.stop)+1?{...r,winding:t.end.winding,housing:t.end.housing}:r},zu=()=>O.dark()?"#4a96f0":"#2a78d6",k_=()=>{for(let n of O.layer.splice(0))n()};function al(n=!1){let{ctx:e,H:t}=O,{v:i}=e;for(let s of O.nav?.children||[])s.setAttribute("aria-pressed",String(s.dataset.k===O.page));k_(),O.joint=null,O.playing=!1,O.box.textContent="",O.page!=="limit"&&(O.pose=(t.poses.find(s=>s.id===(t.air?.pose||t.poses[0].id))||t.poses[0]).id,Fd()),$m(),{limit:L_,air:z_,cool:H_}[O.page](),Hu(),(n!==!0||O.cutOn!==(O.page==="air"&&O.cut))&&I_(n),e.changed()}function $m(){let{v:n}=O.ctx,e=Object.fromEntries(n.joints.map(t=>[t.body,t.home]));Object.assign(e,$r().pose),O.ctx.quietly(()=>n.setPose(e))}function I_(n){let{v:e}=O.ctx,t=O.page==="air"&&O.cut,i=O.cutOn;O.cutOn=t,O.ctx.quietly(()=>{t?e.section({normal:[0,0,1],at:O.H.cut.z}):i&&e.section(null)}),!t&&(O.off?.(),n==="open"?e.fit():n||(O.off=Ud(e,()=>e.fit(),O.still)))}function Ym(n){let{v:e}=O.ctx,t=O.joint===n.id;O.joint=t?null:n.id;let i=e.match(n.parts||[]);O.off?.();let s=t?null:e.items.filter(r=>i.some(o=>e.items[o].p.g.split("/").pop()===r.p.g.split("/").pop())).map(r=>r.k).filter(r=>i.includes(r));O.off=Ud(e,()=>{e.fit(s),s&&(e.cam.dist*=2.1,e.place())},O.still),Hu()}function P_(){let{H:n}=O,{el:e}=O.ctx,t=O.page==="limit"?`from cold, ${$r().cap||$r().say||$r().n.toLowerCase()}, ${O.load?`${Bn(O.load,1)} ${n.load.unit}${n.load.with?` ${n.load.with}`:""}`:"no load"}, room ${n.room} \xB0C${$r().solved===!1?"; cooling solved straight out only":""}`:O.page==="air"?n.air.about:n.skin?.about;O.cap.textContent="",O.cap.append(e("b",{text:n.known==="measured"?"Measured":"Calculated, not measured"}),t?` \xB7 ${t}`:"")}function Hu(){let{ctx:n,H:e,r:t}=O,{v:i}=n,s={},r=[];for(let a of t.rows)for(let l of a.j.parts||[]){let h=a.likely?Xr(a.j,ol(a),e.room):null;s[l]=h===null||O.page==="air"?O.dark()?"#59625f":"#b9c0be":Wo(h),r.push(l)}let o=O.page==="cool"&&e.skin;n.quietly(()=>{i.setPartColor(o?null:s),i.ghost(["*"],O.page==="air"?.05:.07,o?[]:r)}),O.page==="limit"&&F_(),P_()}function L_(){let{el:n,btn:e}=O.ctx,{H:t}=O,i=t.load;O.rows=new Map;let s=n("input",{type:"range",min:0,max:i.max,step:i.step||.1,value:O.load,"aria-label":"Load held",oninput:o=>{O.load=+o.target.value,O.follow=!0,O.playing=!1,Fd(),Uu()}});O.box.append(O.say=n("p",{class:"cvm-say","aria-live":"polite"}),n("div",{class:"cvt-set"},n("span",{text:"Load","data-tip":i.with?`${i.with[0].toUpperCase()}${i.with.slice(1)}`:null}),s,O.loadOut=n("output")),O.goodOut=n("small",{style:"margin-top:-6px"}),t.poses.length>1?O.poses=n("div",{class:"cvt-seg",role:"group","aria-label":"Pose"},...t.poses.map(o=>e(o.n,o.solved?"The airflow was solved in this pose":"Same cooling assumed; only the load on the joints changes",{"data-k":o.id,onclick:()=>{O.pose=o.id,O.follow=!0,O.playing=!1,Fd(),$m(),Uu(),O.off?.(),O.off=Ud(O.ctx.v,()=>O.ctx.v.fit(),O.still)}}))):"",n("div",{class:"cvt-head"},n("span",{text:"How much of its limit is used"}),n("span",{class:"cvt-key",style:"gap:9px"},n("span",{},n("i",{style:`background:${zu()}`}),"heat to the air"),n("span",{},n("i",{style:`background:${Wo(.62)}`}),"stays in"))),n("div",{class:"cvt-rows"},...t.joints.map(o=>{let a=n("button",{type:"button",class:"cvt-row","data-tip":o.note||"Click to look closer; again to go back",onclick:()=>Ym(o)});return O.rows.set(o.id,a),a})),O.chart=Jt("svg",{class:"cvt-chart",viewBox:"0 0 352 128",role:"img"}),n("div",{class:"cvt-set"},O.play=e("","Watch it warm up from cold",{label:"Play from cold",onclick:()=>{O.playing?O.playing=!1:(O.playing=!0,O.t>=Math.min(O.stop,O.end)-1&&(O.t=0)),zd()}}),O.scrub=n("input",{type:"range",min:0,max:1e3,"aria-label":"Time since cold",oninput:o=>Wm(o.target.value/1e3*O.end)}),O.clock=n("output")),...[t.after,t.model].filter(Boolean).map(o=>n("small",{text:o})),Gu());let r=o=>{let a=O.chart.getBoundingClientRect(),l=(o.clientX-a.left)/a.width*352;Wm((l-30)/314*O.end)};O.chart.onpointerdown=o=>{O.chart.setPointerCapture(o.pointerId),r(o)},O.chart.onpointermove=o=>{o.buttons&&r(o)},Uu()}function Wm(n){O.t=Bd(n,0,Math.min(O.stop,O.end)),O.follow=O.t>=Math.min(O.stop,O.end),O.playing=!1,zd()}function D_(){let{H:n,r:e}=O,t=e.lead,i=O.load?`${Bn(O.load,1)} ${n.load.unit}`:"its own weight",s=$r().say||$r().n.toLowerCase();if(!t)return n.say;let[r,o]=[t.worst.min,t.best.min],a=t.j.n.toLowerCase(),l=Xo(r,o);return t.likely.min===null?`It holds ${i} ${s} for good on heat alone${r!==null?`, though in the worst case only ${Ei(r)} minutes`:""}. The ${a} motor comes nearest its limit.`:`The ${a} motor sets the limit: ${i} ${s} for ${t.likely.min>=50?`about an hour or more${r!==null&&r<50?`, or ${Ei(r)} minutes at worst`:""}`:`about ${Ei(t.likely.min)} minutes${l?` (${l})`:""}`}.`}function Uu(){let{H:n}=O;O.say.textContent=D_(),O.loadOut.textContent=`${Bn(O.load,1)} ${n.load.unit}`;let e=C_();O.goodOut.textContent=Number.isFinite(e[1])?`For good, on heat alone: about ${Bn(e[1],1)} ${n.load.unit} (${Bn(e[0],1)} to ${Bn(e[2],1)}).${R_(e[1])}`:"";for(let t of O.poses?.children||[])t.setAttribute("aria-pressed",String(t.dataset.k===O.pose));N_(),zd(),O.ctx.changed()}function U_(n){let e=n.likely;return e?e.torque===null?["load not worked out",1]:e.min===null?[n.worst.min===null?"for good (heat)":`${Ei(n.worst.min)} min or more`,0]:[e.min>=50?"an hour or more":`${Ei(e.min)} min (${Xo(n.worst.min,n.best.min)||Ei(e.min)})`,0]:["not simulated",1]}function zd(){let{H:n,r:e}=O,{el:t}=O.ctx,i=Math.max(60,...e.rows.filter(a=>a.likely).map(a=>a.likely.end.made+5)),s=O.dark();for(let a of e.rows){let l=a.j,h=O.rows.get(l.id),[u,d]=U_(a),p=a===e.lead;if(h.classList.toggle("lead",p),h.style.setProperty("--hot",Wo(1)),h.textContent="",h.append(t("div",{class:"top"},t("b",{text:l.n}),t("small",{text:a.likely&&a.likely.torque!==null?`${qm(a.likely.torque)} N\xB7m, ${ui(a.likely.torque/l.rated*100)} % of rated`:""}),t("span",{class:d?"dim":"",text:u}))),!a.likely){h.append(t("div",{class:"cvt-bars"},t("div",{class:"cvt-bar none"}),t("div",{class:"cvt-bar none"})));continue}let m=ol(a),c=Xr(l,m,n.room),y=Xr(l,ol(a,"best"),n.room),g=Xr(l,ol(a,"worst"),n.room),f=Nd(l,m),w=Math.min(m.out,m.made),S=_=>Bd(_*100,0,100).toFixed(1)+"%";h.append(t("div",{class:"cvt-bars"},t("div",{},t("div",{class:"cvt-bar"},t("i",{style:`width:${S(c)};background:${Wo(c)}`}),t("u",{style:`left:${S(Math.min(y,g))};width:${S(Math.abs(g-y))}`})),t("small",{text:`${ui(c*100)} %: ${f.name} ${ui(f.c)} of ${f.lim} \xB0C`})),t("div",{},t("div",{class:"cvt-bar"},t("i",{style:`width:${S(w/i)};background:${zu()}`}),t("i",{style:`left:calc(${S(w/i)} + 1.5px);width:${S(Math.max(0,m.made-w)/i)};background:${Wo(.62)}`})),t("small",{text:`makes ${ui(m.made)} W, air takes ${ui(w)}`}))))}let r=Math.min(O.t,O.stop),o=30+r/O.end*314;O.cursor?.setAttribute("transform",`translate(${o.toFixed(1)} 0)`),O.scrub.value=r/O.end*1e3,O.clock.textContent=r>=O.stop-1?`${Ei(O.stop/60)} min${Xo(e.lead.worst.min,e.lead.best.min)?` (${Xo(e.lead.worst.min,e.lead.best.min)})`:""}`:`${ui(r/60)} min`,O.play.innerHTML=O.playing?Fu:Nu,O.play.setAttribute("aria-label",O.playing?"Pause":"Play from cold"),Hu()}function N_(){let{H:n,r:e}=O,t=e.lead,i=352,s=f=>30+f/O.end*314,r=O.chart,o=Wo(.85);if(r.textContent="",O.cursor=null,!t)return;let a=t.likely.by?t.likely.by!=="housing":Nd(t.j,t.likely.end).wind,l=t.j.limits[a?0:1],h=l*1.12,u=f=>108-(f-n.room)/(h-n.room)*98,d=a?"w":"h",p=(f,w)=>{let S=[];return f.curve[w].forEach((_,B)=>{let D=B*f.every;(f.min===null||D<=f.min*60)&&S.push([s(D),u(_)])}),f.min!==null&&S.push([s(f.min*60),u(l)]),S.filter(_=>_[0]<=s(O.end)+.1)},m=f=>"M"+f.map(w=>w.map(S=>S.toFixed(1)).join()).join("L");r.setAttribute("aria-label",`${t.j.n} ${a?"copper":"housing"} temperature from cold`);for(let f of[n.room,Math.round((n.room+l)/2/10)*10])r.append(Jt("line",{x1:30,x2:344,y1:u(f),y2:u(f),stroke:"var(--cv-line)"}),Jt("text",{x:25,y:u(f)+4,"text-anchor":"end"},`${f}\xB0`));let c=[5,10,15,30,60].find(f=>O.end/60/f<=6.5)||60;for(let f=0;f<=O.end/60;f+=c)r.append(Jt("text",{x:s(f*60),y:123,"text-anchor":f?s(f*60)>325?"end":"middle":"start"},f?f+c>O.end/60?`${f} min`:`${f}`:"cold"));let y=p(t.worst,d),g=p(t.best,d);r.append(Jt("path",{d:m([...y,...t.worst.min!==null&&t.best.min===null?[[s(O.end),u(l)]]:[],...g.slice().reverse()])+"Z",fill:o,opacity:.16}));for(let f of e.rows)f!==t&&f.likely&&r.append(Jt("path",{d:m(p({...f.likely,min:O.stop<1/0?O.stop/60:null,curve:f.likely.curve},"w").slice(0,O.stop<1/0?-1:void 0)),fill:"none",stroke:"var(--cv-muted)","stroke-width":1,opacity:.5}));r.append(Jt("line",{x1:30,x2:344,y1:u(l),y2:u(l),stroke:"var(--cv-ink)","stroke-width":1.2,"stroke-dasharray":"4 3"}),Jt("text",{x:344,y:u(l)-4,"text-anchor":"end",class:"strong"},`${a?"copper":"housing"} limit ${l} \xB0C`),Jt("path",{d:m(p(t.likely,d)),fill:"none",stroke:o,"stroke-width":2.4,"stroke-linejoin":"round"})),r.append(O.cursor=Jt("g",{},Jt("line",{y1:u(h),y2:108,stroke:"var(--cv-ink)","stroke-width":1.2}),Jt("circle",{cy:108,r:4.5,fill:"var(--cv-ink)"})))}var Vu=()=>O.ctx.v.host.clientWidth>=700,Zm=n=>{let e=O.ctx.v.match(n.parts||[])[0];return e===void 0?{at:n.at,on:n.on}:{k:e}};function F_(){let{r:n,ctx:e}=O,t=O.t>=O.stop-1;e.pins(n.rows.filter(i=>i.likely&&(Vu()||i===n.lead)).map(i=>{let s=ol(i),r=i===n.lead;return{...Zm(i.j),t:Bu(`${r?i.j.n+": ":""}${Nd(i.j,s).name} ${ui(Nd(i.j,s).c)} \xB0C${r&&t?", has to stop":""}`)}}))}function O_(n){if(!O)return!1;let e=!1;return O.playing&&O.page==="limit"&&(O.t=Math.min(O.t+n*O.end/9,O.stop,O.end),O.t>=Math.min(O.stop,O.end)&&(O.playing=!1),zd(),e=!0),O.air&&O.run&&O.page==="air"&&!O.cut&&(O.air.tick(n),e=!0),e}var B_=n=>`${+n.slice(8,10)}\xA0${"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[n.slice(5,7)-1]}\xA0${n.slice(0,4)}`;function Gu(){let{H:n}=O,{el:e}=O.ctx,t=n.numbers,i=[];return t&&i.push(`Joint numbers: ${t.shape}, updated ${B_(t.updated)}, ${t.updated.slice(11,16)}.`),e("small",{text:i.join(" ")})}var Od=(n,[e,t],i,s)=>{let{el:r}=O.ctx;return r("div",{class:"cvt-scale","data-tip":s},r("i",{style:`background:${zm(n,O.dark())}`}),r("div",{},r("span",{text:`${e} ${i}`}),r("span",{text:`${t} ${i} and more`})))},Ou=(n,e,t,i)=>{let{el:s,btn:r}=O.ctx;return s("div",{class:"cvt-seg",role:"group","aria-label":n},...e.map(([a,l,h])=>r(l,h,{"aria-pressed":String(t()===a),onclick:()=>{i(a),al(!0)}})))};function z_(){let{el:n,btn:e,v:t,addLayer:i}=O.ctx,{H:s,study:r}=O,o=s.air,a=O.dark(),l=u=>6+(u-s.room)/27*176;O.air=null,O.cut&&s.cut?O.layer.push(i(Vm(t,r,{colour:O.colour,dark:a}))):(O.air=Hm(t,r,{colour:O.colour,fan:O.fan,back:O.back,dark:a}),O.air&&(O.layer.push(i(O.air.object)),O.run||(O.air.clock=.37)));let h=O.back?"intake":O.cut?"cut":"fans";O.box.append(n("p",{class:"cvm-say",text:o.say}),Ou("Show",[["fans","From the fans"],...r.array(o.back).some(u=>u)?[["intake","What it breathes","Traced back from the warmest fan's intake"]]:[],...s.cut?[["cut","Level cut","A flat slice through the middle, seen from above"]]:[]],()=>h,u=>{O.back=u==="intake",O.cut=u==="cut",O.fan=null}),Ou("Colour",[["temp","Temperature"],["speed","Speed"]],()=>O.colour,u=>{O.colour=u}),O.colour==="temp"?Od("temp",o.scale,"\xB0C"):Od("speed",o.speeds,"m/s"),n("h4",{text:"Air into each fan, and out again"}),n("div",{},...o.fans.map((u,d)=>{let p=l(u.c),m=l(u.out);return e("","Show only this fan's air",{class:"cvt-line",label:u.n,"aria-pressed":String(O.fan===d),onclick:()=>{O.fan=O.fan===d?null:d,O.cut=O.back=!1,al(!0)}})})),...(o.notes||[]).map(u=>n("small",{text:u})),n("small",{text:`Room ${s.room} \xB0C. In: simulated, averaged. Out: by hand, from the heat it picks up.`})),O.box.querySelectorAll(".cvt-line").forEach((u,d)=>{let p=o.fans[d],m=l(p.c),c=l(p.out),y=g=>A_((g-o.scale[0])/(o.scale[1]-o.scale[0]));u.append(n("span",{},n("b",{text:p.n}),n("br"),n("small",{text:`${Bn(p.m3h,1)} m\xB3/h, ${Bn(p.speed,1)} m/s`,"data-tip":p.note})),Jt("svg",{viewBox:"0 0 206 34"},Jt("line",{x1:l(s.room),x2:l(s.room),y1:12,y2:32,stroke:"var(--cv-muted)","stroke-dasharray":"2 2"}),Jt("line",{x1:m,x2:c,y1:24,y2:24,stroke:y((p.c+p.out)/2),"stroke-width":3,opacity:.55}),Jt("circle",{cx:m,cy:24,r:5,fill:y(p.c)}),Jt("circle",{cx:c,cy:24,r:5,fill:y(p.out)}),Jt("text",{x:m,y:13,"text-anchor":"middle"},`${Bn(p.c)}\xB0`),Jt("text",{x:c,y:13,"text-anchor":"middle"},`${p.out}\xB0`)))}),O.cut||(O.box.append(n("div",{class:"cvt-set"},e("","Stop or start the air",{label:O.run?"Pause the air":"Move the air",onclick:u=>{O.run=!O.run,u.currentTarget.innerHTML=O.run?Fu:Nu}}),n("small",{text:`The dashes move with the solved air, slowed ${o.slow} times.`}))),O.box.lastChild.firstChild.innerHTML=O.run?Fu:Nu),O.box.append(...[s.shape_note].filter(Boolean).map(u=>n("small",{text:u})),Gu()),O.ctx.pins([...O.cut?s.cut.labels||[]:[],...o.fans.filter((u,d)=>O.back?u.id===o.warmest:O.fan===null||O.fan===d).map(u=>({at:u.at,on:u.on,down:u.down,t:Bu(Vu()?`${u.n}: ${Bn(u.m3h)} m\xB3/h, ${Bn(u.c)} \xB0C in`:`${Bn(u.m3h)} m\xB3/h`)}))])}function H_(){let{el:n,v:e,addLayer:t}=O.ctx,{H:i,study:s}=O,r=i.skin,o=i.joints.filter(d=>d.heat&&d.cases),a=O.dark();r&&(O.layer.push(t(Gm(e,s,{by:O.by,dark:a}))),O.box.append(n("p",{class:"cvm-say",text:r.say}),Ou("Colour",[["flux","Heat into the air"],["temp","Surface temperature"]],()=>O.by,d=>{O.by=d}),O.by==="flux"?Od("heat",r.fluxes,"W/m\xB2",r.tip):Od("heat",r.temps,"\xB0C")),r.note&&O.box.append(n("small",{text:r.note})));let l=o.filter(d=>d.run_w&&d.compare!==!1&&!("fixed"in d.heat)),h=o.filter(d=>!l.includes(d)),u=Math.max(...l.map(d=>d.cases.best[0]));if(l.length&&O.box.append(n("h4",{text:"Watts the air takes per degree above the room"}),n("div",{},...l.map(d=>{let[p,m,c]=["worst","likely","best"].map(g=>d.cases[g][0]),y=84/u;return n("div",{class:"cvt-line"},n("span",{},n("b",{text:d.n}),n("br"),n("small",{text:`${ui(d.run_w)} W warms it ${ui(d.run_w/m)} \xB0C`})),Jt("svg",{viewBox:"0 0 206 20"},Jt("rect",{x:0,y:5,width:m*y,height:10,rx:2,fill:zu()}),Jt("line",{x1:p*y,x2:c*y,y1:10,y2:10,stroke:"var(--cv-ink)","stroke-width":1.5}),Jt("text",{x:c*y+7,y:14},`${Bn(m,1)} W/\xB0C`,Jt("tspan",{class:"dim"},Bn(p,1)===Bn(c,1)?"":` ${Bn(p,1)} to ${Bn(c,1)}`))))})),h.length?n("small",{text:`Not compared: ${h.map(d=>d.n.toLowerCase()).join("; ")}. Their heat in the run was assumed.`}):""),i.help){let d=i.help,p=i.joints.find(g=>g.id===d.joint),m=Math.max(...d.rows.flatMap(g=>[g.min,g.hi||0]).flat()),c=g=>2+g/m*92,y=g=>d.rows.filter(f=>f.kind===g).map(f=>{let w=Array.isArray(f.min),S=w?f.min[0]:Math.min(d.base,f.min),_=w?f.min[1]:Math.max(d.base,f.min);return n("div",{class:"cvt-line","data-tip":f.how},n("span",{text:f.n}),Jt("svg",{viewBox:"0 0 206 22"},Jt("line",{x1:c(d.base),x2:c(d.base),y1:0,y2:22,stroke:"var(--cv-muted)","stroke-dasharray":"2 2"}),Jt("rect",{x:c(S),y:6,width:Math.max(3,c(_)-c(S)),height:10,rx:2,fill:g!=="unknown"?"var(--cv-accent)":"var(--cv-muted)"}),f.lo?Jt("line",{x1:c(f.lo),x2:c(f.hi||m),y1:11,y2:11,stroke:"var(--cv-ink)","stroke-width":1.5,opacity:.7}):null,Jt("text",{x:Math.max(c(_),f.lo?c(f.hi||m):0)+6,y:15},w?`${ui(S)} to ${ui(_)} min`:`${f.t||ui(f.min)} min`,w?null:Jt("tspan",{class:"dim"},` (${Xo(f.lo,f.hi??null)})`))))});O.box.append(n("h4",{text:`What would help the ${p.n.toLowerCase()} hold ${d.load} ${i.load.unit} longer than ${ui(d.base)} minutes (${Xo(d.lo,d.hi)})`}),n("div",{},...y("change")),...d.rows.some(g=>g.kind==="ask")?[n("h4",{text:"Or ask less of it"}),n("div",{},...y("ask"))]:[],n("h4",{text:"What we don't know yet"}),n("div",{},...y("unknown")),n("small",{text:"Estimated by hand, one change at a time. Hover a line for how."}))}i.shape_note&&O.box.append(n("small",{text:i.shape_note})),O.box.append(Gu()),O.ctx.pins(r?o.map(d=>{let p=r.pieces.filter(y=>y.joint===d.id),m=p.find(y=>y.kind==="clamp"),c=p.reduce((y,g)=>y+g.w,0);return m&&c>=10&&(Vu()||d.id===i.help?.joint)?{...Zm(d),t:Bu(`${d.n}: about ${ui(m.w/c*10)*10} % through the clamp`)}:null}).filter(Boolean):[])}var Hd=[km,Um,Xm];var jm={f4:Float32Array,f8:Float64Array,i1:Int8Array,u1:Uint8Array,i2:Int16Array,u2:Uint16Array,i4:Int32Array,u4:Uint32Array};function V_(n,e="study"){let t=new Uint8Array(n),i=new TextDecoder;if(i.decode(t.subarray(0,4))!=="CVS1")throw new Error(`${e}: not a study file (.cvs)`);let s=new DataView(n).getUint32(4,!0),r=JSON.parse(i.decode(t.subarray(8,8+s))),o=8+s+(4-s%4)%4,a=new Map;return{header:r,array(l){if(!Array.isArray(l)||!jm[l[2]])throw new Error(`${e}: ${JSON.stringify(l)} is not a reference to an array`);let h=l.slice(0,3).join();if(a.has(h))return a.get(h);let[u,d,p,m,c]=l,y=jm[p],g=new y(n.slice(o+u,o+u+d));if(c){let f={u1:255,u2:65535}[p],w=(c[1]-c[0])/f;g=Float32Array.from(g,S=>c[0]+S*w)}return g.shape=m||[g.length],a.set(h,g),g}}}async function Jm(n,e){let t=await Ho(n,e),i=new Uint8Array(t,0,Math.min(2,t.byteLength));return i[0]===31&&i[1]===139&&(t=await Su(t)),V_(t,typeof n=="string"?n.split("/").pop():"study")}function qo(n,e,t){let i=t("div",{class:"cv-pins",hidden:!0}),s=[],r=0,o=u=>{let d=n.items[u.k],p=new n.THREE.Vector3;if(u.at)p.fromArray(u.at);else if(d)p.copy(d.center);else return null;let m=u.on&&n.bodies.find(c=>c.n===u.on);return d?p.applyMatrix4(d.holder.matrix):m&&p.applyMatrix4(m.M),p};function a(){if(i.hidden)return;let{l:u,r:d,t:p,b:m}=n.inset,c=e.clientWidth-d,y=e.clientHeight-m,g=[];s.forEach((f,w)=>{let S=i.children[w],_=o(f);if(!S)return;if(!_){S.hidden=!0;return}let[B,D]=n.toScreen(_),F=B<u||D<p||B>c||D>y;if(S.hidden=F,F)return;let U=S.lastChild,E=U.offsetWidth,b=U.offsetHeight,z=B>(c+u)/2?B+46+E<c-8:B-46-E<u+8,$=f.down?-1:1,W=Math.max(p+8,Math.min(y-b-8,D-$*46-b/2));for(;g.some(ce=>ce.right===z&&Math.abs(ce.y-W)<b+6);)W+=b+6;g.push({right:z,y:W});let X=Math.max(u+6,Math.min(z?B+46:B-46-E,c-E-6)),oe=z?X:X+E,Y=W+b/2;S.firstChild.style.cssText=`left:${B}px;top:${D}px;width:${Math.hypot(oe-B,Y-D)}px;transform:rotate(${Math.atan2(Y-D,oe-B)}rad)`,U.style.cssText=`left:${X}px;top:${W}px`})}function l(){clearTimeout(r),r=setTimeout(()=>{if(i.hidden)return;let u=n.canvas.getBoundingClientRect();s.forEach((d,p)=>{let m=o(d);if(!m)return;let c=n.toScreen(m),y=n.hitAt(c[0]+u.left,c[1]+u.top),g=n.camera.position;i.children[p]?.classList.toggle("back",!!y&&y.it.k!==d.k&&y.h.point.distanceTo(g)<m.distanceTo(g)-.03*n.cam.R)})},180)}let h=n.on("change",()=>{a(),l()});return{set(u){s=u||[],i.textContent="";for(let d of s)i.append(t("div",{class:"cv-pin"+(d.c?" "+d.c:"")},t("i"),t("span",{text:d.t})));i.hidden=!s.length,s.length?e.append(i):i.remove(),a(),l()},get list(){return s},place:a,box:i,remove(){h(),clearTimeout(r),i.remove()}}}var G_={measured:"Measured",simulated:"Simulated, not tested",estimated:"Estimated",guess:"A guess"};function Km({v:n,view:e,host:t,el:i,btn:s,source:r,sync:o,quietly:a,say:l,stopMotion:h,views:u,pad:d,leave:p,makeRoom:m,onChange:c}){let y=i("b"),g=i("div",{class:"cvm-body"}),f=i("div",{class:"cvm-foot"}),w=s("","Fold the panel away; the view stays",{class:"cv-x cvm-fold",label:"Fold the panel","aria-expanded":"true",onclick:()=>S(!_.classList.contains("cvm-folded"))}),S=ve=>{_.classList.toggle("cvm-folded",ve),w.setAttribute("aria-expanded",String(!ve)),W()},_=i("aside",{class:"cvm-panel",hidden:!0,"aria-label":"Module"},i("div",{class:"cvm-head"},y,w,s("\u2715","Close: everything back as it was before",{label:"Close the module",class:"cv-x","data-key":"Esc",onclick:()=>p()})),g,f);e.append(_);let B=new Map,D=qo(n,e,i),F={},U=null,E=null,b=0,z=new Set,$="";function W(){let ve=!_.hidden,fe=e.clientWidth<700;t.classList.toggle("cv-hasmod",ve),t.classList.toggle("cv-modsheet",ve&&fe);let we=ve&&!fe?_.offsetWidth+10:0,xe=ve&&fe?_.offsetHeight+8:0;t.style.setProperty("--cv-modw",we+"px"),t.style.setProperty("--cv-modh",xe+"px"),d({r:we,mod:xe})}let X=new ResizeObserver(()=>{W()});X.observe(e),X.observe(_);function oe(){let ve=n.cam,fe=[ve.target.clone(),ve.dist];n.fit(),fe[1]<.6*ve.dist&&(ve.target.copy(fe[0]),ve.dist=fe[1],n.place())}let Y=ve=>{let fe=F[ve]||r().files[ve];if(!fe)return Promise.reject(new Error("this model has no study for it"));if(!B.has(fe)){let we=Jm(fe);we.catch(()=>B.delete(fe)),B.set(fe,we)}return B.get(fe)};function ce(){let ve=r();return ve.doc?Hd.filter(fe=>fe.needsStudy===!1?!fe.available||fe.available({v:n,config:ve.config[fe.id]}):ve.files[fe.id]):[]}let ie=()=>getComputedStyle(t).colorScheme==="dark";function Ce(ve){let fe=we=>{let xe=()=>{z.delete(xe),we()};return z.add(xe),xe};return{v:n,el:i,btn:s,panel:g,config:r().config[ve.id]||null,study:Y,quietly:a,say:l,sync:o,theme:()=>ie()?"dark":"light",onTheme:we=>fe(n.on("theme",we)),on:(we,xe)=>fe(n.on(we,xe)),addLayer:(we,xe)=>fe(n.addLayer(we,xe)),onFrame:we=>fe(n.onFrame(we)),pins:we=>D.set(we),changedParts:we=>Ae(we.header),changed:()=>c()}}function Ae(ve){let fe=ve?.solved?.parts;if(!fe)return null;let we=new Map(n.items.map(xe=>[zo(xe).replace(/^\//,""),xe.p.h]));return[...we.values()].some(Boolean)?Object.keys(fe).filter(xe=>we.get(xe)!==fe[xe]):null}function Oe(ve){if(f.textContent="",!ve)return;let fe=ve.solved||{},we=Ae(ve),xe=we?.length,ut=N=>N.split("/").pop(),G=xe?`Solved on an earlier shape: ${xe===1?`${ut(we[0])} has`:`${xe} of its ${Object.keys(fe.parts).length} parts have`} changed since.`:"";G&&f.append(i("p",{class:"cvm-warn",text:G}));let Ke=[G_[ve.known]||ve.known,fe.date].filter(Boolean).join(" \xB7 "),Ze=[fe.shape&&`Shape: ${fe.shape}`,fe.run&&`Run: ${fe.run}`,xe>1&&`Changed: ${we.slice(0,6).map(ut).join(", ")}${xe>6?", \u2026":""}`,we===null&&"Whether its parts have changed since is not known: the study does not say which they were",...ve.caveats||[]].filter(Boolean);f.append(Ze.length?i("details",{},i("summary",{text:Ke||"About these numbers"}),i("ul",{},...Ze.map(N=>i("li",{text:N})))):i("small",{text:Ke}))}async function Ye(ve,fe=null,we=!1){ct=null,m(ve);let xe=Hd.find(Ke=>Ke.id===ve),ut=++b;if(!xe)return l(`This viewer has no module \u201C${ve}\u201D`),!1;if(!ce().includes(xe))return l(`This model has no ${xe.name.toLowerCase()} study`),!1;let G=E||u.now();if(U&&ae(!0),h(),n.under&&n.setUnder(!1),n.state.result>=0&&a(()=>n.setResult(-1)),n.clearSelection(),U=xe,E=G,$="",y.textContent=xe.name,g.textContent="",f.textContent="",_.hidden=!1,S(!1),_.dataset.id=xe.id,_.setAttribute("aria-label",xe.name),xe.css&&!document.getElementById("cvm-"+xe.id)){let Ke=document.createElement("style");Ke.id="cvm-"+xe.id,Ke.textContent=xe.css,document.head.append(Ke)}W(),we||oe(),c();try{let Ke=null;if(xe.needsStudy!==!1){if(g.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})),Ke=await Y(xe.id),ut!==b)return!1;g.textContent=""}if(Oe(Ke?.header),await xe.open(Ce(xe),Ke,fe||{}),ut!==b)return!1}catch(Ke){if(ut!==b)return!1;console.error(Ke),$=Ke.message,g.textContent="",g.append(i("p",{class:"cvm-warn",text:`${xe.name} could not be opened: ${Ke.message}`}))}return a(o),c(),!$}let ct=null;function se(){U&&(ct={id:U.id,name:U.name,st:Fe()},b++,ae(!0,!1),g.textContent="",g.append(i("p",{class:"cvm-wait",text:"Loading\u2026"})))}function ae(ve,fe=!0){let we=U;if(we){U=null;try{we.close?.()}catch(xe){console.error(xe)}for(let xe of[...z])try{xe()}catch(ut){console.error(ut)}if(n.clearModuleLook(),n.unghost(),D.set([]),ve&&E){let xe=n.getState();a(()=>u.put(fe?E:{...E,q:xe.q,t:xe.t,d:xe.d,o:xe.o})),o()}}}function he(ve=!0){b++,ct=null,U&&(ae(ve),E=null,_.hidden=!0,W(),c())}function ye(){if(!ct)return;let ve=ct;if(ct=null,ce().some(fe=>fe.id===ve.id))return Ye(ve.id,ve.st,!0);l(`${ve.name}: this version has no study for it`),E&&a(()=>u.put(E)),E=null,_.hidden=!0,o(),W(),c()}let Fe=()=>{try{return U?.state?.()||{}}catch{return{}}};return{available:ce,open:Ye,close:he,setSource(ve){F=ve},hold:se,resume:ye,fold:S,panel:_,get current(){return U?.id||null},get module(){return U},get failed(){return $},state:Fe,get before(){return E},set before(ve){E=ve},all:Hd}}function Qm({v:n,view:e,host:t,el:i,btn:s,ibtn:r,modules:o,motion:a,views:l,quietly:h,sync:u,say:d,pad:p,onChange:m}){let c=[],y=null,g=null,f=null,w=qo(n,e,i),S=i("small"),_=i("b"),B=i("span",{class:"cv-capsay"}),D=i("small",{class:"cv-capskip",hidden:!0}),F=r("left","The one before",{label:"Previous view",onclick:()=>ce(-1)}),U=r("right","The next one",{label:"Next view",onclick:()=>ce(1)}),E=i("div",{class:"cv-cap",role:"group","aria-label":"Preset view",hidden:!0},F,i("div",{class:"cv-captext","aria-live":"polite"},i("p",{},_,S),B,D),U,s("\u2715","Close: back to how it was",{label:"Close the preset view",class:"cv-x","data-key":"Esc",onclick:()=>Ce()}));e.append(E),new ResizeObserver(()=>{t.style.setProperty("--cv-caph",E.hidden?"0px":E.offsetHeight+8+"px"),y&&ie()}).observe(E);function z(se){let ae=[],he=Ze=>(se[Ze]||[]).filter(N=>{let J=n.match(N.replace(/^!/,"")).length;return J||ae.push(`${Ze}: \u201C${N}\u201D`),J}),ye=new Set(se.only?n.match(he("only")):n.items.map(Ze=>Ze.k)),Fe=new Set(se.ghost?n.match(he("ghost")):[]),ve=new Set(se.hide?n.match(he("hide")):[]);if(se.only)for(let Ze of ye)Fe.delete(Ze);let fe=n.items.filter(Ze=>ve.has(Ze.k)||(se.only?!ye.has(Ze.k)&&!Fe.has(Ze.k):Ze.p.o===0&&!Fe.has(Ze.k))).map(Ze=>Ze.k),we=new Set(fe),xe=Object.fromEntries(n.joints.map(Ze=>[Ze.body,Ze.home]));for(let[Ze,N]of Object.entries(se.pose||{})){let J=n.joints.find(Ue=>Ue.body===Ze||Ue.n===Ze);J?xe[J.body]=Math.max(J.lo,Math.min(J.hi,N)):ae.push(`pose: \u201C${Ze}\u201D`)}let ut=[...Fe].filter(Ze=>!we.has(Ze)),G=se.section,Ke=G&&Math.hypot(...G.normal);return{warn:ae,state:{hide:fe,see:[],gh:ut.length?[[se.ghostTo??.08,ut]]:[],x:se.explode||0,o:se.ortho?1:0,ph:0,r:n.model.results?.length?se.result??-1:void 0,pose:xe,s:G?{n:G.normal.map(Ze=>Ze/Ke),at:G.at||0,f:G.flip?1:0,p:-1}:null}}}function $(se){let{warn:ae,state:he}=z(se),ye=se.cam||{};n.setState(he),(se.color||!se.module)&&n.setPartColor(se.color||null);for(let Fe of Object.keys(se.color||{}))n.match(Fe).length||ae.push(`color: \u201C${Fe}\u201D`);if(n.lookFrom(ye.from||[1,-1,1],ye.up),ye.at)n.frameAt(ye.at,ye.span||2*n.cam.R);else{let Fe=(ye.fit||[]).filter(ve=>{let fe=n.match(ve).length;return fe||ae.push(`cam.fit: \u201C${ve}\u201D`),fe});n.fit(Fe.length?Fe:null),ye.zoom&&(n.cam.dist/=ye.zoom),ye.shift&&n.pan(-ye.shift[0]*n.freeSize()[0],ye.shift[1]*n.freeSize()[1])}return n.place(),ae}let W=[];function X(se){for(let he of W.splice(0))he();let ae=n.THREE;for(let he of se||[]){let ye=he.path.map(G=>new ae.Vector3(...G)),Fe=he.r||.006*n.cam.R,ve=new ae.CatmullRomCurve3(ye,!1,"centripetal"),fe=ye[ye.length-1],we=fe.clone().sub(ve.getPointAt(.97)).normalize(),xe=n.standard({color:he.c||"#1f6fd6",roughness:.7,metalness:0}),ut=new ae.Mesh(new ae.ConeGeometry(2.6*Fe,6.5*Fe,20),xe);ut.position.copy(fe),ut.quaternion.setFromUnitVectors(new ae.Vector3(0,1,0),we),W.push(n.addLayer(new ae.Group().add(new ae.Mesh(new ae.TubeGeometry(ve,40,Fe,10),xe),ut),he.on?{on:he.on}:{}))}}function oe(se){f?.();let ae={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let he=0,ye=()=>{ve(),f=null;for(let fe of["pointerdown","wheel"])n.canvas.removeEventListener(fe,ye,!0)},Fe=fe=>{n.cam.q.slerpQuaternions(se.q,ae.q,fe),n.cam.target.lerpVectors(se.t,ae.t,fe),n.cam.dist=Math.exp(Math.log(se.d)*(1-fe)+Math.log(ae.d)*fe),n.place()},ve=n.onFrame(fe=>{if(he=Math.min(1,he+fe/.55),he>=1)return n.cam.q.copy(ae.q),n.cam.target.copy(ae.t),n.cam.dist=ae.d,n.place(),ye();Fe(he*he*(3-2*he))});Fe(0),f=ye;for(let fe of["pointerdown","wheel"])n.canvas.addEventListener(fe,ye,!0)}async function Y(se,{quick:ae=!1}={}){let he=c.find(fe=>fe.id===se);if(!he)return d(`This model has no preset view \u201C${se}\u201D`),!1;a?.stop(),n.under&&n.setUnder(!1),n.clearSelection(),y||(g=o?.before||l.now());let ye={q:n.cam.q.clone(),t:n.cam.target.clone(),d:n.cam.dist};o?.current&&o.current!==he.module&&o.close(!1),y=he,E.hidden=!1,t.classList.add("cv-hascap"),_.textContent=he.n,B.textContent=he.say||"",S.textContent=`${c.indexOf(he)+1} of ${c.length}`,F.hidden=U.hidden=S.hidden=c.length<2,t.style.setProperty("--cv-caph",E.offsetHeight+8+"px"),ie();let Fe=h(()=>$(he));if(he.module){if(await o.open(he.module,he.moduleState),y!==he)return!1;t.classList.contains("cv-modsheet")&&o.fold(!0),Fe=h(()=>$(he)),o.before=g}w.set((he.pins||[]).map(fe=>{let we=fe.on?n.match(fe.on)[0]:void 0;return fe.on&&we===void 0&&Fe.push(`pins: \u201C${fe.on}\u201D`),{at:fe.at,k:we,t:fe.t,down:fe.down}}).filter(fe=>fe.at||fe.k!==void 0));let ve=[...new Set(Fe)];if(D.textContent=ve.length?`Skipped, not in this model: ${ve.slice(0,3).join(", ")}${ve.length>3?` and ${ve.length-3} more`:""}`:"",D.hidden=!ve.length,X(he.arrows),Fe.length&&console.warn(`cadview: preset "${he.id}" names what this model does not have: ${[...new Set(Fe)].join(", ")}`),ae||oe(ye),he.motion&&a){let fe=a.motions.find(we=>we.n===he.motion);fe&&a.play(fe)}return u(),m(),!0}let ce=se=>{y&&Y(c[(c.indexOf(y)+se+c.length)%c.length].id)},ie=()=>p({cap:E.hidden?0:E.offsetHeight+14});function Ce(se=!0){y&&(f?.(),a?.stop(),y=null,E.hidden=!0,t.classList.remove("cv-hascap"),t.style.setProperty("--cv-caph","0px"),w.set([]),X([]),o?.close(!1),n.setPartColor(null),ie(),se&&g&&h(()=>l.put(g)),g=null,u(),m())}function Ae(se){let ae=new Set(se),he=[],ye={kids:new Map,items:[],path:""};for(let fe of n.items){let we=ye;for(let xe of(fe.p.g||"").split("/").filter(Boolean))we.kids.has(xe)||we.kids.set(xe,{kids:new Map,items:[],path:(we.path?we.path+"/":"")+xe}),we=we.kids.get(xe);we.items.push(fe)}let Fe=fe=>fe.items.every(we=>ae.has(we.k))&&[...fe.kids.values()].every(Fe),ve=fe=>{if(fe.path&&Fe(fe)){he.push(fe.path+"/*");return}for(let xe of fe.kids.values())ve(xe);let we=new Map;for(let xe of fe.items)we.set(xe.p.n,[...we.get(xe.p.n)||[],xe]);for(let xe of we.values()){let ut=xe.filter(G=>ae.has(G.k));if(ut.length===xe.length)he.push(n.pathOf(xe[0]));else for(let G of ut)he.push((G.p.g?G.p.g+"/":"")+(G.label||G.p.n))}};return ye&&Fe(ye)?["*"]:(ve(ye),he)}function Oe(se={}){let ae=n.getState(),he=(Ke,Ze=2)=>+Ke.toFixed(Ze),ye=n.THREE,Fe=n.items.filter(Ke=>Ke.on),ve=Fe.filter(Ke=>Ke.gh||Ke.see),fe=Fe.filter(Ke=>!Ke.gh&&!Ke.see),we={id:"",n:"",group:"",say:"",...se};if(we.id||(we.id=(we.n||"view").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"view"),ve.length)we.only=Ae(fe.map(Ke=>Ke.k)),we.ghost=ve.length+fe.length===n.items.length?["*"]:Ae(ve.map(Ke=>Ke.k)),we.ghostTo=Math.max(...ve.map(Ke=>Ke.gh||.08));else if(Fe.length<n.items.length){let Ke=Ae(Fe.map(N=>N.k)),Ze=Ae(n.items.filter(N=>!N.on).map(N=>N.k));Ze.length<=Ke.length?we.hide=Ze:we.only=Ke}let xe=new ye.Vector3(0,0,1).applyQuaternion(n.cam.q),ut=new ye.Vector3(0,1,0).applyQuaternion(n.cam.q);we.cam={from:xe.toArray().map(Ke=>he(Ke,3)),up:ut.toArray().map(Ke=>he(Ke,3)),at:n.cam.target.toArray().map(Ke=>he(Ke,1)),span:he(n.spanNow(),1)},ae.o&&(we.ortho=!0),ae.s&&(we.section={normal:ae.s.n,at:he(ae.s.at),flip:!!ae.s.f}),ae.x&&(we.explode=ae.x);let G=n.joints.filter(Ke=>Math.abs(Ke.q-Ke.home)>.05);if(G.length&&(we.pose=Object.fromEntries(G.map(Ke=>[Ke.body,he(Ke.q,1)]))),o?.current){we.module=o.current;let Ke=o.state();Object.keys(Ke).length&&(we.moduleState=Ke)}return we}let Ye=null;return{set(se){c=(se||[]).filter(he=>he&&he.id&&he.n);let ae=Ye;Ye=null,ae&&c.some(he=>he.id===ae)&&Y(ae,{quick:!0})},hold:()=>{y&&(Ye=y.id,Ce())},get list(){return c},get active(){return y?.id||null},get module(){return y?.module||null},open:Y,close:Ce,step:ce,look:$,describe:Oe,patternsOf:Ae,pins:w}}var W_=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ee=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?i.textContent=r:s.startsWith("on")?i[s]=r:i.setAttribute(s,r===!0?"":r));return i.append(...t.filter(s=>s!=null&&s!==!1)),i},Tt=(n,e,t={})=>ee("button",{type:"button","data-tip":e||null,"aria-label":t.label||(n&&n.trim()?null:e?e.split(":")[0]:null),text:n,...t}),_n=(n,e)=>n&&n.setAttribute("aria-pressed",e?"true":"false"),wn={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',full:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2H14v4.5M14 2L9.5 6.5M6.5 14H2V9.5M2 14l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'};wn.sun='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="currentColor"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.4"/></svg>';wn.flip='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M5 5.5 8 2.5l3 3M5 10.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';wn.undo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4 2.5 7.5 6 11M2.5 7.5h7a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';wn.redo='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4l3.5 3.5L10 11M13.5 7.5h-7a4 4 0 0 0 0 8H8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';wn.moon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7z" fill="currentColor"/></svg>';wn.cube='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13.5 5v6L8 14.2 2.5 11V5zM2.5 5 8 8.1 13.5 5M8 8.1v6.1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';wn.look='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor" opacity=".55"/></svg>';wn.joint='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12.5 7 6.2M8.8 5.6l4 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="7.6" cy="4.4" r="1.9" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13" cy="9.4" r="1.2" fill="currentColor"/><path d="M1.8 13.6h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';wn.rule='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 11 11 1.8 14.2 5 5 14.2zM4.4 8.4l1.5 1.5M6.6 6.2l2 2M8.8 4l1.5 1.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';wn.pen='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5l.8-3.2L11 2.6l2.4 2.4-7.7 7.7zM9.5 4.1l2.4 2.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';wn.more='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>';wn.list='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h2M6 3.5h8M4 8h2M8 8h6M4 12.5h2M8 12.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';wn.note='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.4S3.2 9.9 3.2 6.3a4.8 4.8 0 0 1 9.6 0C12.8 9.9 8 14.4 8 14.4z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 5.3h4M6 7.4h2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';wn.explain='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.6 11.2C4 10.2 3.2 8.7 3.2 6.9a4.8 4.8 0 0 1 9.6 0c0 1.8-.8 3.3-2.4 4.3v1.3H5.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.3 14.6h3.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';wn.left='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';wn.right='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';var Yn=(n,e,t={})=>{let i=Tt("",e,{class:"cv-ib",...t});return i.innerHTML=wn[n],i},X_=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom",1],["Shift+7","isometric",1],["F","zoom to fit",1],["N","normal to the selected face; again to look from the other side",1],["Shift+Z / Z","zoom in / out",1],["W","zoom to a box you drag",1],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0",1],["Shift + arrows","turn 90\xB0",1],["Ctrl + arrows","turn 5\xB0",1],["Ctrl+Shift + arrows","pan",1],["Shift+V","views menu",1],["Shift+N","square up to the nearest straight-on view"],["O","parallel / perspective"],[", .","spin about the page axis"],["+ \u2212","zoom in / out"],["view cube","click a face, edge or corner to look from it; drag it to turn; the house goes home"],["double middle-click","zoom to fit"]]],["Select and measure",[["click","select a face, edge or corner; click again to take it out",1],["Space","deselect everything",1],["[","measure (point to point, snapped to corners and the section outline)",1],["S","the menu at the pointer (Onshape: shortcut toolbar)",1],["right-click","hide, isolate, section here, look at",1],["Esc","leave what you are doing",1]]],["Parts",[["Y","hide the selected parts; upside down, show them again",1],["\u21C5 (bottom right)","upside down: see the hidden parts instead"],["Alt + wheel up","ghost the part under the pointer, then the one behind it; wheel down brings them back; let go of Alt or point at empty space to end"],["Alt+G","one ghosting step"],["Shift+Y","show hidden parts",1],["Ctrl+Z / Ctrl+Y","undo / redo showing, hiding and see-through",1],["Shift+I","isolate: the rest goes see-through; again or Esc to leave",1],["Shift+T","see-through on / off for the selected parts",1]]],["Section",[["Shift+X","section menu",1],["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["PageUp / PageDown","older / newer version"],["Shift+Space","play or pause the motion (models that have one)"]]],["Other",[["Shift+S","sketch over this view (the sketchpad, kept with the model)",1],["R","snapshot to download or copy"],["Enter","sketch on the snapshot (Onshape: commit)",1],["?","this list",1]]]],q_=[["right-drag","turn",1],["middle-drag","pan",1],["wheel","zoom",1],["Shift+1 \u2026 7","front \u2026 bottom, isometric",1],["F","zoom to fit (or double middle-click)",1],["Alt + wheel","ghost what is under the pointer"],["N","normal to the selected face",1],["click / Space","select / deselect",1],["[","measure",1],["Y / Shift+Y","hide / show hidden",1],["Ctrl+Z","bring back what you hid",1],["Shift+I","isolate",1],["Shift+X","section",1],["Shift+S","sketch over the view",1],["?","this list",1]],$_="As in Onshape: right-drag turns about the point under the pointer, middle-drag or Ctrl + right-drag pans, the wheel zooms toward the point under the pointer, and a double middle-click zooms to fit. Left-drag also turns (trackpads, touch) and Shift-drag pans. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",Y_=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],eg={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},Z_=15e5;function tg(n,e={}){let t=e.ui||"full",i=t!=="none";n.classList.add("cv","cv-"+t,"cv-"+(e.mode==="internal"?"internal":"public"));let s=ee("div",{class:"cv-view"}),r=ee("div",{class:"cv-msg hb-loading",role:"status"},ee("span",{class:"cv-spin","aria-hidden":"true"}),ee("span",{text:"Loading\u2026"})),o=ee("div",{class:"cv-rimband","aria-hidden":"true"}),a=v=>{let R=document.createElementNS("http://www.w3.org/2000/svg","svg");return R.setAttribute("class",v),R.setAttribute("aria-hidden","true"),R},l=a("cv-triad");l.setAttribute("viewBox","-42 -42 84 84");let h=a("cv-mline"),u=ee("div",{class:"cv-mlabel",hidden:!0}),d=ee("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),p=ee("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{p.hidden=!0}}),m=ee("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,o,l,h,u,d,m,p);let c=Ed(s,{wheel:e.wheel,edges:e.edges,tangent:e.tangent,rim:t==="full",hover:i&&e.hover!==!1}),y=null,g="",f=null,w=null,S=null,_=!1,B=!1,D=0,F=e.title||"",U=[],E=new Map,b={},z,$,W,X,oe,Y,ce,ie,Ce,Ae,Oe,Ye,ct=null,se=null,ae=null,he=ee("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),ye=ee("div",{class:"cv-corner"});if(t==="full"){z=ee("h1",{text:F||" "}),$=ee("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),X=Tt("v1 \u25BE","Versions: pick one to load it; the view, the section and the hidden parts stay",{class:"cv-verbtn","data-key":"PageUp / PageDown","aria-expanded":"false",onclick:()=>yt()}),W=ee("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},X),ce=Tt("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),b.parts=Yn("list","Parts: show, hide and find them",{class:"cv-ib cv-partsbtn",label:"Parts","aria-pressed":"false","aria-expanded":"false"}),b.parts.append(ee("span",{text:"Parts"})),ie=ee("div",{class:"cv-stamp",role:"status",hidden:!0}),ct=ee("div",{class:"cv-res",hidden:!0});let v=ee("div",{class:"cv-head",role:"banner"},ae=ee("div",{class:"cv-chip"},b.parts,z,$,W,ce),ie,ct);s.append(v),se=v,Ae=ee("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),Oe=ee("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),Ye=ee("div",{class:"cv-nohit",hidden:!0,role:"status"}),b.showAll=Tt("Show all","Show every part",{"data-key":"Shift+Y"}),b.expand=Tt("Expand","Open every level of the tree (click again to close them)"),b.treeType=Tt("Type","Group the parts by type: actuators, tubes, structure, fasteners",{"aria-pressed":"true",onclick:()=>jo("type")}),b.treeKin=Tt("Kinematics","Group the parts by the rigid body they move with: base, upper shoulder, lower shoulder\u2026, one group each",{"aria-pressed":"false",onclick:()=>jo("kin")});let R=ee("div",{class:"cv-seg cv-treemode",role:"group","aria-label":"Group parts by",hidden:!0},b.treeType,b.treeKin);b.treeTitle=ee("b",{text:"Parts"}),b.undoVis=Yn("undo","Undo the last show, hide or see-through",{"data-key":"Ctrl+Z",onclick:()=>Hs(!1)}),b.redoVis=Yn("redo","Redo it",{"data-key":"Ctrl+Y",onclick:()=>Hs(!0)}),Ce=ee("aside",{class:"cv-side","aria-label":"Parts"},ee("div",{class:"cv-sidehead"},b.treeTitle,R,b.undoVis,b.redoVis,b.expand,b.showAll),Oe,Ye,Ae),b.modeBox=R,n.append(ee("main",{class:"cv-main"},Ce,s))}else n.append(s);if(i){s.append(he,ye);let v=()=>{if(s.classList.toggle("cv-tight",s.clientWidth<860),s.style.setProperty("--cv-corner",ye.offsetWidth+"px"),t==="full"){if(s.classList.toggle("cv-stack",s.clientWidth<he.offsetWidth+380),s.style.setProperty("--cv-strip",he.offsetWidth+"px"),ae){ae.classList.remove("cv-rows"),ae.classList.add("cv-natural");let L=ne=>ne?.offsetWidth?ne.offsetWidth+6:0,q=y?6+L(b.parts)+L(z)+L($)+(y.models.some(ne=>ne.versions?.length>1)?370:0):0;ae.classList.remove("cv-natural"),ae.classList.toggle("cv-rows",!$.hidden&&q>s.clientWidth-(s.classList.contains("cv-stack")?20:he.offsetWidth+32)),n.style.setProperty("--cv-under",ae.offsetHeight+18+"px")}n.style.setProperty("--cv-top",he.offsetTop+he.offsetHeight+8+"px"),se&&n.style.setProperty("--cv-head",se.offsetTop+se.offsetHeight+8+"px")}T()},R=new ResizeObserver(v);R.observe(s),R.observe(ye),R.observe(he),ae&&R.observe(ae),se&&R.observe(se)}let Fe=null;t==="full"&&(Fe=wm(c,s),b.flip=Yn("flip","Upside down: see the hidden parts instead. Select one and press Y to show it again.",{class:"cv-ib cv-flip","aria-pressed":"false",onclick:()=>xs()}),b.under=ee("div",{class:"cv-underbar",role:"status",hidden:!0}),s.append(b.flip,b.under));let ve=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),fe=0,we=null,xe=null;function ut(v,R,L,q,ne=n){if(!v)return;xe=ne._tip,xe.textContent="",xe.append(ee("span",{text:v})),R&&xe.append(ee("kbd",{text:R})),xe.hidden=!1;let _e=ne.getBoundingClientRect(),Ne=xe.offsetWidth,Ee=xe.offsetHeight;xe.style.left=Math.max(4,Math.min(L-_e.left+12,_e.width-Ne-4))+"px",xe.style.top=(q-_e.top+20+Ee>_e.height?q-_e.top-Ee-10:q-_e.top+20)+"px"}let G=()=>{clearTimeout(fe),xe&&(xe.hidden=!0),we=null};function Ke(v){v._tip=ee("div",{class:"cv-tip",role:"tooltip",hidden:!0}),v.append(v._tip),v.addEventListener("pointerover",R=>{let L=R.target.closest?.("[data-tip]");!L||L===we||!v.contains(L)||(G(),ve&&(we=L,fe=setTimeout(()=>{we===L&&ut(L.dataset.tip,L.dataset.key,R.clientX,R.clientY,v)},450)))}),v.addEventListener("pointerout",R=>{we&&!we.contains(R.relatedTarget)&&G()}),v.addEventListener("pointerdown",G,!0)}Ke(n),xe=n._tip;let Ze=null;c.canvas.addEventListener("pointermove",v=>{v.buttons||!ve||!i||v.pointerType!=="mouse"||(Ze=[v.clientX,v.clientY],clearTimeout(fe),we||(xe.hidden=!0),fe=setTimeout(()=>{let R=c.pickAt(...Ze);R&&!we&&ut(N(R),"",...Ze)},650))}),c.canvas.addEventListener("pointerleave",()=>{we||G()});function N(v){let R=Ie?.module?.hint?.(v);if(R)return R;let L=c.entity(v);if(!L)return"";let q=c.items[v.k],_e=L.kind==="face"&&(L.type==="c"||L.type==="s")||L.kind==="edge"&&L.type==="c"?` \u2300${Hn(2*L.r)}`:L.kind==="edge"?` ${Hn(L.length)} ${Pn()}`:"",Ne=c.selection.some(Ut=>Ut.k===v.k&&Ut.kind===v.kind&&Ut.i===v.i),Ee=Ze&&c.valueAt(...Ze),it=c.model.results?.[c.state.result];return Ee!=null&&it?`${Sn(Ee)} ${it.u} ${it.q}${it.limit!==void 0?`, ${Math.round(100*Ee/c.limitOf(q))} % of ${it.limits?"its limit":it.limitName||"the limit"}`:""} \xB7 ${q.label||q.p.n}`:`${q.label||q.p.n} \xB7 ${v.cut?"cut face":el(L)}${_e} \xB7 ${Ne?"click to deselect":"click to select"}`}let J=null,Ue=null,Pe=!1,C=()=>{J&&(J.pop.hidden=!0,_n(J.b,!1),J=null,he.classList.remove("cv-open")),Pe=!1};function T(){if(!J)return;let{pop:v,b:R}=J,L=v.style,q=8;he.classList.add("cv-open"),L.left=L.top=L.maxHeight="",L.maxWidth=s.clientWidth-2*q+"px";let ne=s.getBoundingClientRect(),_e=v.parentNode.getBoundingClientRect(),Ne=v.offsetHeight,Ee=ne.bottom-q-(R.getBoundingClientRect().bottom+5),it=Math.min(Ne,Math.max(Ee,Math.min(220,ne.height-2*q)));L.maxHeight=it+"px",L.left=Math.max(ne.left+q,Math.min(_e.left,ne.right-q-v.offsetWidth))-_e.left+"px",L.top=Math.min(R.getBoundingClientRect().bottom+5,ne.bottom-q-it)-_e.top+"px",H(v)}let H=v=>v.classList.toggle("cv-below",v.scrollHeight-v.clientHeight-v.scrollTop>6),ge=()=>{Ue?.remove(),Ue=null};function re(v,R,L,q,ne="",_e=null){let Ne=Yn(R,null,{class:"cv-ib cv-mb",label:v,"aria-haspopup":"true","aria-pressed":"false"}),Ee=ee("div",{class:"cv-pop "+ne,hidden:!0,role:ne?"dialog":"menu","aria-label":v}),it=ee("div",{class:"cv-menu"},Ne,Ee),Ut=()=>ee("div",{class:"cv-poph"},ee("b",{text:v}),L?ee("kbd",{text:L}):null);Ee.append(Ut()),q(Ee,Ut),Ee.append(ee("div",{class:"cv-foot","aria-hidden":"true",text:"Scroll for more \u2193"})),Ee.addEventListener("scroll",()=>H(Ee));let _t=0,ws=ml=>{J?.pop!==Ee&&(C(),G(),_e?.(),Ee.hidden=!1,_n(Ne,!0),J={pop:Ee,b:Ne},is(),T()),Pe=Pe||ml};return Ne.onclick=()=>{clearTimeout(_t),J?.pop===Ee&&Pe?C():ws(!0)},Ee.addEventListener("pointerdown",()=>{J?.pop===Ee&&(Pe=!0)}),it.addEventListener("pointerenter",ml=>{clearTimeout(_t),ml.pointerType==="mouse"&&!ml.buttons&&!Pe&&(_t=setTimeout(()=>{Pe||ws(!1)},J?60:140))}),it.addEventListener("pointerleave",()=>{clearTimeout(_t),_t=setTimeout(()=>{J?.pop===Ee&&!Pe&&C()},280)}),it}let pe=(v,R,L,q={})=>ee("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:L,...q},ee("span",{text:v}),R?ee("kbd",{text:R}):null),nt=(v,R,L)=>{let q=pe(v,R,L,{role:"menuitemcheckbox","aria-checked":"false"});return q.prepend(ee("i",{class:"ck","aria-hidden":"true"})),q},He=null,Be=null,wt="type",ze,et,ht,le,be,Le,qe,Je,Z,Re,Q,Me,ke,je,mt,Bt,Vt,Et,rn,Gt=Mm(c),gs=Gt.apply;Gt.apply=v=>{fn?.stop(),($e?.active||Ie?.current)&&($e.close(!1),Ie?.close(!1)),gs(v)};let Ti=null,Zn=null,en=t==="full"&&e.sketchpad?Em({v:c,view:s,el:ee,btn:Tt,api:e.sketchpad===!0?"":e.sketchpad,say:(...v)=>cn(...v),now:()=>Gt.now(),apply:v=>{c.under&&c.setUnder(!1),Gt.apply(v),An(),ni()},model:()=>({title:Lt(),version:w?.v??null,name:(f?.versions||[]).find(v=>v.v===w?.v)?.name||""}),what:(v,R)=>{let L=c.pickAt(v,R),q=L&&c.entity(L);return q?el(q).toLowerCase()+(q.kind==="face"&&(q.type==="c"||q.type==="s")||q.kind==="edge"&&q.type==="c"?` \u2300${Hn(2*q.r)}`:""):""},onChange:()=>{if(!Ti)return;let v=Ti.firstChild,R=v.querySelector("sup");R||v.append(R=ee("sup")),R.textContent=en.count||"",R.hidden=!en.count,R.classList.toggle("fresh",en.fresh)}}):null;t==="full"?(he.append(mt=re("View","cube","Shift+V",v=>{rn=ee("div",{class:"cv-saved"}),v.append(rn,ee("i",{text:"Look from"}),ee("div",{class:"cv-from"},...Y_.map(([R,L,q])=>Tt(R,null,{"data-tip":R+" view","data-key":q,onclick:()=>{C(),c.section(null),c.view(L)}})))),v.append(ee("hr"),pe("Fit everything","F",()=>{C(),c.fit()}),pe("Look at the selected face","N",()=>{C(),ri()}),pe("Zoom to a box","W",()=>{C(),c.zoomBox(!0)}),pe("Square up","Shift+N",()=>{C(),c.snap()}),ee("hr"),Re=nt("Parallel projection","O",()=>c.setOrtho(!c.state.ortho)))},"",()=>zn())),he.append(ke=re("Section","cut","Shift+X",v=>{ze=ee("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let R of["off","x","y","z"])ze.append(Tt(R==="off"?"Off":R.toUpperCase(),R==="off"?"No section":`Section across ${R.toUpperCase()}; press again to flip which side stays`,{"data-key":R==="off"?"Alt+0":"Alt+"+R.toUpperCase(),"data-ax":R,"aria-pressed":"false",onclick:()=>dn(R)}));et=ee("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[R,L]=c.cutRange;c.setCut(R+(L-R)*+et.value)},ondblclick:()=>c.setCut(0)}),ht=ee("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>c.setCut(+ht.value||0)}),Me=pe("Through the selected face","",()=>{C(),Zo()}),le=ee("div",{class:"cv-presets"}),v.append(ze,ee("label",{class:"cv-sl"},et,ht),ee("div",{class:"cv-row"},Tt("Flip","Keep the other side",{onclick:()=>{c.flipCut(),c.faceCut()}}),Tt("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>c.faceCut()})),Me,le)})),he.append(je=re("Display","look","",v=>{qe=nt("Edges","E",()=>c.setEdges(!c.state.edges)),Je=nt("Tangent edges","",()=>c.setTangent(!c.state.tangent)),Je.dataset.tip="Where faces meet smoothly, such as the ends of a fillet. Off by default, as in Onshape",Z=nt("Photo rendering","G",()=>c.setPhoto(!c.state.photo)),be=ee("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>c.setExplode(+be.value)}),Le=ee("output",{text:"0%"}),Q=nt("Show changes","C",()=>tt()),Q.hidden=!0,v.append(qe,Je,Z,Q,ee("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",be,Le))})),b.measure=Yn("rule","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{label:"Measure","data-key":"[","aria-pressed":"false",onclick:()=>Kr()}),b.shot=Yn("shot","Snapshot: a picture of this view to download or copy, light shading, inked outlines, to scale in parallel views",{label:"Snapshot","data-key":"R","aria-pressed":"false",onclick:()=>ns()}),b.pose=re("Pose","joint","",v=>{Be=v},"cv-posepop",()=>ur()),b.pose.hidden=!0,b.pose.firstChild.classList.add("cv-named"),b.pose.firstChild.append(ee("span",{text:"Pose"})),b.sketch=Yn("pen","Sketch over this view with a pen: lasso, sheets, kept for good with this model and version",{label:"Sketch","data-key":"Shift+S",hidden:!e.sketchpad,onclick:()=>Ns()}),b.explain=re("Explain","explain","",v=>{v.append(He=ee("div",{class:"cv-explain"}))},"cv-expop",()=>Wt()),b.explain.hidden=!0,b.explain.firstChild.classList.add("cv-named"),b.explain.firstChild.append(ee("span",{text:"Explain"})),he.append(...[b.pose,b.explain,ee("span",{class:"cv-sep"}),b.measure,b.sketch,en?Ti=re("Notes","note","",v=>{v.append(Zn=ee("div",{class:"cv-notelist"}))},"cv-notespop",()=>{en.menu(Zn,C),en.load()}):null,b.shot].filter(Boolean))):t==="min"&&(b.fit=Yn("fit","Back to the starting view",{onclick:()=>{c.section(null),A(e.view||"iso")}}),b.sec=Yn("cut","Section on / off",{"aria-pressed":"false",onclick:()=>c.state.axis==="off"?c.model?.views?.length?c.preset(0):c.section({axis:"x"}):(c.section(null),A(e.view||"iso"))}),b.shot=Yn("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>ns()}),he.append(b.fit,b.sec,b.shot));let fn=i?cm({v:c,view:s,host:n,el:ee,btn:Tt,ibtn:Yn,press:_n,compact:t==="min"}):null,Mn=()=>getComputedStyle(n).colorScheme==="dark";if(i){let v=()=>{ve=!ve,_n(b.tips,ve),is();try{localStorage.setItem("cadview.tips",ve?"1":"0")}catch{}G()},R=q=>{n.classList.toggle("cv-dark",q==="dark"),n.classList.toggle("cv-light",q==="light"),b.theme&&(b.theme.innerHTML=wn[Mn()?"sun":"moon"]),c.theme(),is()},L=()=>{let q=Mn()?"light":"dark";try{localStorage.setItem("cadview.theme",q)}catch{}R(q)};if(t==="full"?(Bt=re("More","more","",q=>{q.append(Vt=nt("Dark","",L),Et=nt("Hover tips","",v),ee("hr"),pe("Mouse and keyboard shortcuts","?",()=>{C(),an()}))}),ye.append(ee("span",{class:"cv-sep"}),Bt)):(b.tips=Yn("tip","Hover tips on / off",{"aria-pressed":String(ve),onclick:v}),b.keys=Yn("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>an()}),b.theme=Yn("moon","Light / dark",{onclick:L}),ye.append(b.theme,b.tips,b.keys)),t==="full"&&document.fullscreenEnabled){let q=()=>!!document.fullscreenElement?.contains(n);b.full=Yn("full","Full screen (Esc to leave)",{class:"cv-ib cv-fullbtn","aria-pressed":"false",onclick:()=>(q()?document.exitFullscreen():n.requestFullscreen()).catch(ne=>cn("Full screen was refused: "+ne.message))}),document.addEventListener("fullscreenchange",()=>_n(b.full,q())),b.full.append(ee("span",{text:"Full screen"})),ye.append(b.full)}t==="full"&&he.append(ye);try{let q=localStorage.getItem("cadview.theme");requestAnimationFrame(()=>R(q||""))}catch{requestAnimationFrame(()=>R(""))}}document.addEventListener("pointerdown",v=>{J&&!J.pop.parentNode.contains(v.target)&&C(),Ue&&!Ue.contains(v.target)&&ge()},!0);let fi=ee("div",{class:"cv-scale",hidden:!0}),jn=qo(c,s,ee);t==="full"&&s.append(fi);let Sn=v=>(Math.abs(v)>=100?Math.round(v):+v.toPrecision(3)).toString(),Qi={holds:"Holds",marginal:"Marginal",fails:"Fails","not judged":"Not judged"};function ni(){if(!ct)return;let v=c.model?.results||[],R=c.state.result,L=v[R],q=!!Ie?.current;if(ct.hidden=!v.length||q,fi.hidden=!L||q,jn.set([]),n.classList.toggle("cv-hasres",!!L&&!q),!v.length||q||(ct.textContent="",ct.append(ee("div",{class:"cv-cases",role:"group","aria-label":"Load case"},...v.map((_t,ws)=>Tt(_t.n,_t.load||null,{"aria-pressed":String(ws===R),"data-s":_t.status,onclick:()=>ii(ws)})),Tt("No colours","The parts in their own colours",{"aria-pressed":String(!L),onclick:()=>ii(-1)}))),!L))return;let ne=[L.tested?"Tested":"Simulated, not tested",L.shape,L.mesh,L.date].filter(Boolean).join(" \xB7 ");ct.append(ee("div",{class:"cv-verdict",role:"status"},ee("b",{class:"cv-stat","data-s":L.status,text:Qi[L.status]||L.status}),ee("p",{text:L.verdict}),ee("small",{text:ne}),L.bends&&ee("label",{class:"cv-bend"},ee("input",{type:"checkbox",checked:c.state.bend,onchange:_t=>{c.setBend(_t.target.checked),ni()}}),`Show the bending, ${Sn(L.amp||1)} times larger than it is`)));let _e=L.limit!==void 0,Ne=_t=>Math.max(0,Math.min(100,(_t-L.lo)/(L.hi-L.lo)*100)),Ee=(L.hi-L.lo)/5,it=[...new Set(Object.values(L.limits||{}))].filter(_t=>_t!==L.limit);fi.textContent="",fi.append(...[ee("b",{text:`${L.q}, ${L.u}`}),ee("div",{class:"cv-ramp"},ee("i",{style:`background: linear-gradient(90deg, ${nl.join(", ")})`}),_e&&ee("i",{class:"over",style:`background: ${wu}`})),ee("div",{class:"cv-ticks"},...[0,1,2,3,4].map(_t=>ee("span",{style:`left: ${Ne(L.lo+_t*Ee)}%`,text:Sn(L.lo+_t*Ee)})),ee("span",{style:"left: 100%",text:Sn(L.hi)})),_e&&ee("small",{text:`Red: past ${Sn(L.limit)}${L.limitName?`, ${L.limitName}`:""}${it.length?` (other metals at their own: ${it.map(Sn).join(", ")})`:""}.${L.reads?" "+L.reads:""}`}),!_e&&L.reads&&ee("small",{text:L.reads})].filter(Boolean));let Ut=c.items.find(_t=>c.resultOn(_t));jn.set((L.pins||[]).map(_t=>({..._t,k:Ut?.k})))}let ii=v=>{c.setResult(v),ni()};c.on("change",()=>en?.place());let Jn={r:0,mod:0,cap:0},Hi=v=>{Object.assign(Jn,v);let R=c.inset,L=Jn.mod+Jn.cap,q=Jn.r||L?he.offsetTop+he.offsetHeight+4:0;(R.r!==Jn.r||R.b!==L||R.t!==q)&&c.setInset({r:Jn.r,b:L,t:q})},es=null,Vi=null,P=new Map,te=null,ue=()=>y&&f?(f.versions||[]).find(v=>v.v===w?.v):null;function M(){let v=ue()||{},R=y&&f||{},L=y?.base||location.href,q=g||(y?Cn(v.file||R.file||"",L):location.href),ne={},_e={};for(let[Ee,it]of[[w?.studies,q],[R.studies,L],[v.studies,L],[e.studies,location.href]])for(let[Ut,_t]of Object.entries(Ee||{}))ne[Ut]=_t&&Cn(_t,it);for(let Ee of Ie?.all||[])_e[Ee.id]=v[Ee.id]??R[Ee.id]??es?.[Ee.id]??w?.[Ee.id];let Ne=v.presets??R.presets??e.presets??w?.presets;return{doc:w,files:ne,config:_e,version:w?.v??v.v,presets:typeof Ne=="string"?Cn(Ne,v.presets||R.presets?L:e.presets?location.href:q):Ne}}let I=v=>{let R=En(v);return zt.last=ys(),R},K={now:()=>Gt.now(),put:v=>Gt.put(v)},me=()=>{if(!b.explain&&t!=="min")return;let v=Ie?.current||$e?.active;b.explain?.firstChild.classList.toggle("on",!!v),ss(),nn({event:"explain",module:Ie?.current||null,preset:$e?.active||null})},De=()=>{$e?.active?$e.close():Ie?.close()},Ie=t==="full"?Km({v:c,view:s,host:n,el:ee,btn:Tt,source:M,sync:()=>{An(),ni()},quietly:I,views:K,say:(...v)=>cn(...v),stopMotion:()=>fn?.stop(),pad:Hi,leave:De,makeRoom:v=>{$e.active&&$e.module!==v&&$e.close()},onChange:me}):null,$e=i?Qm({v:c,view:s,host:n,el:ee,btn:Tt,ibtn:Yn,modules:Ie,motion:fn,views:K,quietly:I,sync:()=>{An(),ni()},say:(...v)=>cn(...v),pad:Hi,onChange:me}):null,ot=null;async function at(){if(!$e)return;let v=M().presets,R=typeof v=="string"?v:w;if(te=null,R!==Vi){Vi=R;let L=v||[];if(typeof v=="string"){try{let q=await fetch(v,{cache:"no-cache"});if(!q.ok)throw new Error(`${q.status} ${q.statusText}`);L=await q.json()}catch(q){console.warn(`cadview: presets ${v}: ${q.message}`),L=[]}if(R!==Vi)return}es=Array.isArray(L)?{presets:L}:L}if($e.set(es?.presets),Ie?.resume(),b.explain&&(b.explain.hidden=!$e.list.length&&!Ie.available().length&&e.mode!=="internal"),ot){let L=ot;ot=null,L.preset?await $e.open(L.preset,{quick:!0}):L.module&&await Ie?.open(L.module,L.state)}nn({event:"explain-ready",presets:$e.list.map(({id:L,n:q,group:ne,say:_e})=>({id:L,n:q,group:ne,say:_e})),modules:Ie?.available().map(L=>L.id)||[]})}let Rt=()=>{let v=new URLSearchParams(e.hash?location.hash.slice(1):""),R=v.get("preset")||e.preset,L=v.get("module")||e.module,q=null;try{q=v.get("ms")?JSON.parse(decodeURIComponent(escape(atob(v.get("ms"))))):null}catch{}return R?{preset:R}:L?{module:L,state:q}:null};ot=Rt(),e.hash&&window.addEventListener("hashchange",()=>{let v=Rt();v?.preset&&v.preset!==$e?.active?$e?.open(v.preset):v?.module&&v.module!==Ie?.current&&Ie?.open(v.module,v.state)});let vt=0;function Wt(){if(!He||!c.model)return;He.textContent="";let v=Ie.available(),R=++vt,L=getComputedStyle(s).backgroundColor;te!==c.model.title+L&&(te=c.model.title+L,P=new Map),v.length&&He.append(ee("div",{class:"cv-exmods"},...v.map(Ne=>{let Ee=Tt("",Ne.tip,{class:"cv-exmod",label:Ne.name,"aria-pressed":String(Ie.current===Ne.id),onclick:()=>{if(C(),Ie.current===Ne.id)return De();$e.close(),Ie.open(Ne.id)}});return Ee.innerHTML=Ne.icon,Ee.append(ee("span",{text:Ne.name})),Ee})));let q=new Map;for(let Ne of $e.list)q.set(Ne.group||"Views",[...q.get(Ne.group||"Views")||[],Ne]);let ne=[];for(let[Ne,Ee]of q)He.append(ee("i",{text:Ne}),ee("div",{class:"cv-svgrid"},...Ee.map(it=>{let Ut=ee("img",{alt:""}),_t=P.get(it.id);return _t?Ut.src=_t:ne.push([it,Ut]),ee("div",{class:"cv-sv"},ee("button",{type:"button",class:"cv-svb","aria-label":it.n,"aria-pressed":String($e.active===it.id),"data-preset":it.id,"data-tip":it.say,onclick:()=>{C(),$e.open(it.id)}},Ut,ee("span",{text:it.n})))})));e.mode==="internal"&&He.append(ee("div",{class:"cv-row cv-exrow"},Tt("+ Copy this view as a preset","The camera, section, pose and what is shown, as text to give to an agent or paste in the model's presets file",{class:"cv-svadd",onclick:()=>$t()}))),!v.length&&!$e.list.length&&He.prepend(ee("p",{class:"cv-hint",text:"This model has no ready-made views yet."}));let _e=()=>{if(R!==vt||!ne.length||He.parentNode.hidden)return;let[Ne,Ee]=ne.shift();c.under||En(()=>c.plainly(()=>{let it=c.inset;c.setInset();try{let Ut=Gt.picture(()=>$e.look(Ne),132,88,!1);P.set(Ne.id,Ut),Ee.src=Ut}finally{c.setInset(it)}})),requestAnimationFrame(_e)};requestAnimationFrame(_e)}function $t(){C();let v=(it,Ut,_t)=>ee("input",{type:"text",class:"cv-find",placeholder:Ut,"aria-label":it,maxlength:_t,oninput:Ne,onkeydown:ws=>ws.stopPropagation()}),R=v("Name","Name: How the wires are held",60),L=v("Topic","Topic: Wiring",30),q=v("What to look at","One sentence: what to look at",160),ne=ee("textarea",{readonly:!0,rows:9,"aria-label":"The preset",spellcheck:"false"}),_e=$e.describe();function Ne(){ne.value=JSON.stringify({...$e.describe({n:R.value.trim(),group:L.value.trim(),say:q.value.trim()}),cam:_e.cam},null,1)}let Ee=ee("div",{class:"cv-shot cv-author",role:"dialog","aria-label":"This view as a preset"},ee("div",{class:"cv-khead"},ee("b",{text:"This view as a preset"}),Tt("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Ee.remove()})),R,L,q,ne,ee("div",{class:"cv-row"},Tt("Copy","Copy the text",{class:"cv-primary",onclick:()=>{ne.select(),navigator.clipboard?.writeText(ne.value).then(()=>cn("Copied: paste it to the agent, or in the presets file"),()=>{document.execCommand?.("copy"),cn("Copied")})}})));s.querySelector(".cv-author")?.remove(),s.append(Ee),Ne(),R.focus()}let kt=new Map,gt=null,hn="",Lt=()=>y&&f?.of||F,In=()=>{let v=y&&f?y.base:g;return(v?new URL(v,location.href).pathname+"#":"")+(y&&f?f.of||f.id||f.title:F)};function zn(){if(!rn||!c.model)return;rn.textContent="",Gt.open(In(),y&&f?.of?In().replace(/#.*$/,"#")+f.id:F);let v=getComputedStyle(s).backgroundColor;(gt!==c.model||hn!==v)&&(gt=c.model,hn=v,kt=new Map);let R=Ee=>()=>{C(),$e?.close(!1),Ie?.close(!1),c.under&&c.setUnder(!1),Ee(),An()},L=(Ee,it,Ut,_t)=>ee("div",{class:"cv-sv"},ee("button",{type:"button",class:"cv-svb","aria-label":Ee,onclick:R(Ut)},it?ee("img",{src:it,alt:""}):ee("em",{text:"3-D"}),ee("span",{text:Ee})),_t&&Tt("\u2715","Remove this view",{label:"Remove "+Ee,class:"cv-svx",onclick:_t})),q=ee("div",{class:"cv-svgrid"});for(let Ee of Gt.suggested())!kt.has(Ee.n)&&!c.under&&En(()=>c.plainly(()=>kt.set(Ee.n,Gt.picture(Ee.go)))),q.append(L(Ee.n,kt.get(Ee.n),Ee.go));for(let Ee of Gt.list)q.append(L(Ee.n,Ee.img,()=>Gt.apply(Ee.s),()=>{let it=Gt.remove(Ee);zn(),T(),cn(`Removed \u201C${Ee.n}\u201D`,["Undo",()=>{it(),zn(),T()}])}));let ne=ee("input",{type:"text",class:"cv-find cv-svname","aria-label":"Name of the view",maxlength:40,hidden:!0,value:Gt.nextName()}),_e=Tt("+ Save this view","Keep the camera, section, hidden parts, explode and pose under a name, in this browser",{class:"cv-svadd",onclick:()=>{ne.hidden?(ne.hidden=!1,_e.textContent="Save",ne.focus(),ne.select(),T()):Ne()}}),Ne=()=>{let Ee=Gt.add(ne.value.trim()||Gt.nextName());zn(),T(),cn(Ee?`Saved \u201C${Ee.n}\u201D in this browser`:"This browser has no room or does not allow saving")};ne.onkeydown=Ee=>{Ee.stopPropagation(),Ee.key==="Enter"?Ne():Ee.key==="Escape"&&(zn(),T())},rn.append(q,ee("div",{class:"cv-row cv-svrow"},ne,_e))}function En(v){let R=zt.busy,L=Kn;zt.busy=Kn=!0;try{return v()}finally{zt.busy=R,Kn=L}}let on=ee("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},ee("div",{class:"cv-khead"},ee("b",{text:"Mouse and keys"}),Tt("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>an(!1)})),ee("div",{class:"cv-common"},Nt(q_)),ee("div",{class:"cv-allkeys"},ee("p",{text:$_}),...X_.map(([v,R])=>ee("section",{},ee("h3",{text:v}),Nt(R)))),ee("p",{class:"cv-kfoot"},"Same as Onshape, except ",ee("i",{class:"cv-own",text:"*"})," (this viewer only). ",ee("button",{type:"button",class:"cv-link",onclick:v=>{let R=on.classList.toggle("cv-all");v.target.textContent=R?"Fewer keys":"All keys"}},"All keys")));function Nt(v){return ee("div",{class:"cv-kgrid"},...v.filter(([R])=>e.sketchpad||!/^(Shift\+S|Enter)$/.test(R)).flatMap(([R,L,q])=>[ee("kbd",{text:R}),ee("span",{},L,q?null:ee("i",{class:"cv-own",text:"*","aria-label":"this viewer only"}))]))}s.append(on);function an(v=on.hidden){on.hidden=!v,_n(b.keys,v)}let ln=ee("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),pn=(v,R,L)=>ee("div",{class:"cv-seg",role:"radiogroup","aria-label":v},...R.map(([q,ne])=>Tt(ne,`${v}: ${ne}`,{"data-v":q,"aria-pressed":q===L?"true":"false",onclick:_e=>{for(let Ne of _e.target.parentNode.children)_n(Ne,Ne===_e.target)}}))),gn=pn("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),si=pn("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),Ai=pn("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),Yr=ee("input",{type:"checkbox",checked:!0}),vs=Tt("Download PNG","Save the picture"),hr=Tt("Copy","Copy the picture to the clipboard"),Us=ee("div",{class:"cv-note"}),Gd=Tt("Sketch on it","Draw on this picture (sketch mode); it is kept with this model and version, and a parallel view keeps its scale so the ink reads back in mm",{"data-key":"Enter",class:"cv-primary",hidden:!e.sketchpad,onclick:()=>Ns()});ln.append(ee("div",{class:"cv-khead"},ee("b",{text:"Snapshot"}),Tt("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>ns(!1)})),ee("div",{class:"cv-row"},ee("span",{text:"Style"}),gn),ee("div",{class:"cv-row"},ee("span",{text:"Size"}),si),ee("div",{class:"cv-row"},ee("span",{text:"Background"}),Ai),ee("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},Yr,ee("span",{text:"Parallel projection, with a scale bar"})),ee("div",{class:"cv-row"},vs,hr,Gd),Us),s.append(ln);let Ft=v=>[...v.children].find(R=>R.getAttribute("aria-pressed")==="true")?.dataset.v;async function Zr(){fn?.stop();let v=c.state.ortho;Yr.checked&&!v&&c.setOrtho(!0),Us.textContent="Rendering\u2026";try{let R=await il(c,{style:Ft(gn),scale:+Ft(si),background:Ft(Ai)});return Us.textContent=`${R.width} \xD7 ${R.height} px`+(R.pxPerUnit?` \xB7 ${R.pxPerUnit.toFixed(2)} px per ${Pn()}`:""),R}finally{!v&&Yr.checked&&c.setOrtho(!1)}}let jr=()=>`${(F||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;vs.onclick=async()=>{let v=await Zr(),R=ee("a",{href:URL.createObjectURL(v.blob),download:jr()});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),5e3)},hr.onclick=async()=>{try{let v=await Zr();await navigator.clipboard.write([new ClipboardItem({"image/png":v.blob})]),Us.textContent+=" \xB7 copied"}catch(v){Us.textContent="Copy is not allowed here: use Download. ("+v.message+")"}};async function Wd(){let v=await Zr(),R=v.frame,L=(_e,Ne)=>_e[0]*Ne[0]+_e[1]*Ne[1]+_e[2]*Ne[2],q=(f?.versions||[]).find(_e=>_e.v===w?.v)?.name||"";return{req:{source:"cadview",name:[F||"model",w?.v?"v"+w.v:""].filter(Boolean).join(" "),view:"cadview",width_px:v.width,height_px:v.height,to_scale:!!v.pxPerUnit,px_per_mm:v.pxPerUnit||null,right:R.right,up:R.up,look:R.look,center_uv_mm:[L(R.centre,R.right),L(R.centre,R.up)],plane_point_mm:R.centre,units:Pn(),model:Lt()||"",version:w?.v??null,version_name:q,hidden:c.items.filter(_e=>!c.shown(_e)).map(_e=>_e.p.n),section:c.state.axis&&c.state.axis!=="off"?c.state.axis:null},blob:v.blob}}let ts=null;async function Ns(v,R){if(fn?.stop(),ts||!e.sketchpad)return;let L=null;if(!v){if(!c.model)return;cn("Taking the picture for the sketch\u2026");try{L=await Wd()}catch(q){cn("Could not take the picture: "+q.message);return}ns(!1)}n.classList.add("cv-sketching"),C?.(),G(),ts=_m(n,{api:e.sketchpad===!0?"":e.sketchpad,shot:L,set:v,view:R,model:Lt(),say:cn,tips:Ke,onClose:()=>{ts=null,Pi.sketch=null,n.classList.remove("cv-sketching")}}),Pi.sketch=ts}function ns(v=ln.hidden){v&&fn?.stop(),ln.hidden=!v,_n(b.shot,v),Us.textContent=""}let Fs=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function Xd(){let v=c.cam.q.clone().invert(),R=[[1,0,0],[0,1,0],[0,0,1]].map((L,q)=>({v:new c.THREE.Vector3(...L).applyQuaternion(v),k:q})).sort((L,q)=>L.v.z-q.v.z);l.innerHTML=R.map(({v:L,k:q})=>`<line x1="0" y1="0" x2="${(26*L.x).toFixed(1)}" y2="${(-26*L.y).toFixed(1)}" stroke="${Fs[q][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*L.x).toFixed(1)}" y="${(-34*L.y+3.5).toFixed(1)}" fill="${Fs[q][1]}">${Fs[q][0]}</text>`).join("")}let Hn=v=>(Math.abs(v)<5e-7?0:v).toFixed(Math.abs(v)>=1e3?1:2),Pn=()=>c.model?.units||"mm",qd=(v,R)=>R==="\xB0"?"\xB0":R==="\xB2"?" "+Pn()+"\xB2":R==="\xB3"?" "+Pn()+"\xB3":R===""?/^(x|y|z|Δ)/.test(v)?" "+Pn():"":" "+Pn(),Xt=null,Ln=([v,R,L])=>ee("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(v)?" key":"")},ee("span",{text:v}),ee("b",{text:typeof R=="number"?Hn(R)+qd(v,L):R+(L===""?" "+Pn():"")}));function Ci(){let v=[],R=c.selection;if(Xt=null,B){if(v.push(ee("div",{class:"cv-mh"},ee("b",{text:"Point to point"}),Tt("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"[",onclick:()=>Kr(!1)}))),U.length||v.push(ee("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),U.forEach((L,q)=>v.push(ee("p",{class:"cv-ent"},ee("b",{text:`P${q+1} `}),`${Hn(L.p.x)}, ${Hn(L.p.y)}, ${Hn(L.p.z)}`,ee("span",{text:(L.onCut?" \xB7 on the cut":"")+(L.part?" \xB7 "+L.part:"")})))),U.length===2){let[L,q]=U.map(_e=>_e.p),ne=q.clone().sub(L);Xt=[L,q];for(let _e of[["Distance",ne.length()],["\u0394x",ne.x,""],["\u0394y",ne.y,""],["\u0394z",ne.z,""]])v.push(Ln(_e))}}else if(R.length){let L=R.map(ne=>c.entity(ne)),q=_u(L.filter(Boolean));if(Xt=q.line||null,v.push(ee("div",{class:"cv-mh"},ee("b",{text:R.length===1&&L[0]?el(L[0])+(R[0].kind==="part"?": "+(c.items[R[0].k].label||""):""):`${R.length} selected`}),Tt("Copy","Copy these values",{class:"cv-copy",onclick:$o}),Tt("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>c.clearSelection()}))),!(R.length===1&&R[0].kind==="part")){let ne=ee("ul",{class:"cv-sel"});R.forEach((_e,Ne)=>{let Ee=c.items[_e.k],it=L[Ne];!it||!Ee||ne.append(ee("li",{onpointerenter:()=>c.hover(_e),onpointerleave:()=>c.hover(null)},ee("span",{text:el(it)}),ee("span",{class:"pn",text:Ee.label||Ee.p.n}),Tt("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>c.toggle(_e)})))}),v.push(ne)}for(let ne of q.rows)v.push(Ln(ne));q.rows.length||v.push(ee("p",{class:"cv-hint",text:"Nothing to measure between these."})),R.length===1&&R[0].kind!=="part"&&v.push(ee("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}d.textContent="",d.append(...v),d.hidden=!v.length||t==="none",Jr()}function $o(){let v=[...d.querySelectorAll(".cv-mr")].map(R=>R.children[0].textContent+"	"+R.children[1].textContent).join(`
`);navigator.clipboard?.writeText(v).catch(()=>{})}function Jr(){let v=s.clientWidth,R=s.clientHeight,L="",q=B?U.map(ne=>ne.p):c.selection.filter(ne=>ne.kind==="point").map(ne=>new c.THREE.Vector3(...ne.p));if(Xt){let[ne,_e]=Xt.map(Ne=>c.toScreen(Ne));L+=`<line x1="${ne[0]}" y1="${ne[1]}" x2="${_e[0]}" y2="${_e[1]}"/>`,u.textContent=Hn(Xt[0].distanceTo(Xt[1]))+" "+Pn(),u.style.left=(ne[0]+_e[0])/2+"px",u.style.top=(ne[1]+_e[1])/2+"px"}u.hidden=!Xt;for(let ne of q){let[_e,Ne]=c.toScreen(ne);L+=`<circle cx="${_e}" cy="${Ne}" r="4.5"/>`}h.setAttribute("viewBox",`0 0 ${v||1} ${R||1}`),h.innerHTML=L}function Kr(v=!B){v&&fn?.stop(),B=v,_n(b.measure,B),s.classList.toggle("cv-measuring",B),U.length=0,B&&c.clearSelection(),Ci()}c.on("frame",()=>{Xd(),(Xt||U.length||c.selection.some(v=>v.kind==="point"))&&Jr()}),c.on("selection",()=>{Ci(),Vs(),is(),nn({event:"selection",selection:c.selection})}),c.on("tap",v=>{if(ge(),en?.arming)return en.at(v.x,v.y);if(B){let L=c.pointAt(v.x,v.y,v.shift);if(!L)return;U.length>=2&&(U.length=0),U.push(L),Ci();return}if(t==="none")return;let R=c.pickAt(v.x,v.y);if(!Ie?.module?.tap?.(R,v)){if(!R){c.clearSelection();return}c.toggle(R),Jo(c.items[R.k])}}),c.on("select",v=>{v&&(e.onSelect?.(v),nn({event:"select",part:v}))}),c.on("menu",v=>{if(ge(),t==="none")return;let R=c.pickAt(v.x,v.y),L=R&&c.items[R.k],q=R&&c.entity(R),ne=s.getBoundingClientRect(),_e=c.selection,Ne=new Set(_e.map(it=>it.k));L&&Ne.add(L.k);let Ee=[];if(L){let it=Ne.size>1?`${Ne.size} parts`:L.label||L.p.n;Ee.push(pe(`${c.under?"Show":"Hide"} ${it}${c.under?" again":""}`,"Y",()=>{for(let Ut of Ne)c.items[Ut].on=c.under;An(),ge()})),Ee.push(pe(`Isolate ${it}`,"Shift+I",()=>{ge(),c.setSeeThrough(c.items.filter(Ut=>c.shown(Ut)&&!Ne.has(Ut.k)).map(Ut=>Ut.k),!0)})),Ee.push(pe(`Make ${it} see-through`,"Shift+T",()=>{ge(),c.setSeeThrough([...Ne],!0)})),c.under||Ee.push(pe(`Show only ${it}`,"",()=>{for(let Ut of c.items)Ut.on=Ne.has(Ut.k);An(),ge(),c.fit()})),en&&Ee.push(pe("Write a note here","",()=>{ge(),en.at(v.x,v.y)})),Ee.push(pe("Select the whole part","",()=>{c.setSelection([{k:L.k,kind:"part"}]),ge()})),q&&q.kind==="face"&&q.type==="p"&&Ee.push(pe("Section through this face","",()=>{ge(),Os(q)})),q&&(q.n||q.d)&&Ee.push(pe("Look at this face","N",()=>{ge(),Yo(q)}))}c.items.some(it=>it.see)&&Ee.push(pe("Leave isolate / see-through","Esc",()=>{c.clearSeeThrough(),ge()})),Ee.push(pe("Show all parts","Shift+Y",()=>{bs(),ge()})),_e.length&&Ee.push(pe("Clear the selection","Space",()=>{c.clearSelection(),ge()})),c.state.axis!=="off"&&Ee.push(pe("No section","Alt+0",()=>{dn("off"),ge()})),Ue=ee("div",{class:"cv-pop cv-ctx",role:"menu"},...Ee),Ue.style.maxHeight=ne.height-10+"px",s.append(Ue),Ue.style.left=Math.max(4,Math.min(v.x-ne.left,ne.width-Ue.offsetWidth-6))+"px",Ue.style.top=Math.max(4,Math.min(v.y-ne.top,ne.height-Ue.offsetHeight-6))+"px"});function Yo(v,R=!1){let L=v.n||v.d||v.a&&v.b&&v.b.clone().sub(v.a).normalize();if(!L)return!1;let q=R?-1:1;return c.view([q*L.x,q*L.y,q*L.z],!0),!0}function ri(){let v=c.selection[c.selection.length-1]||c.hovered,R=v&&c.entity(v),L=v&&JSON.stringify(v),q=JSON.stringify(c.getState().q),ne=!!xt&&xt.key===L&&xt.q===q&&!xt.flip;if(!R||!Yo(R,ne))return xt=null,cn("Select or point at a flat face, a cylinder or a straight edge, then press N");xt={key:L,q:JSON.stringify(c.getState().q),flip:ne}}function Os(v){c.section({normal:v.n.toArray(),at:v.n.dot(v.o),flip:!0})}function Zo(){let v=c.selection.map(R=>c.entity(R)).find(R=>R&&R.kind==="face"&&R.type==="p");v?Os(v):cn("Select a flat face first")}let Qr=0;function cn(v,R){m.textContent=v,R&&m.append(Tt(R[0],null,{onclick:()=>{m.hidden=!0,R[1]()}})),m.hidden=!1,m.classList.add("brief"),clearTimeout(Qr),Qr=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},R?6e3:2600)}let Tn=[],xi=null;function ll(v){return wt!=="kin"||!c.bodies.length?(v.p.g||"").split("/").filter(Boolean):[(c.items[v.k].listedWith||c.bodies[0]).n]}function ur(){if(!Be)return;Be.textContent="";let v=ee("div",{class:"cv-mh"},ee("b",{text:"Pose"}),Tt("Home","Every joint back to the pose in the file",{onclick:()=>{c.resetPose(),ur()}}));Be.append(v);for(let R of c.joints){let L=R.type==="slide"?Pn():"\xB0",q=R.type==="slide"?.5:1,ne=ee("input",{type:"number",step:q,value:+R.q.toFixed(1),"aria-label":R.n+" "+L,class:"cv-num"}),_e=ee("input",{type:"range",min:R.lo,max:R.hi,step:q,value:R.q,"aria-label":R.n});_e.oninput=()=>{c.setJoint(R.body,+_e.value),ne.value=+(+_e.value).toFixed(1)},ne.onchange=()=>{c.setJoint(R.body,+ne.value),_e.value=ne.value},Be.append(ee("label",{class:"cv-sl cv-joint","data-tip":`${R.body}: ${R.lo} to ${R.hi}${L}`},ee("span",{text:R.n}),_e,ne,ee("span",{class:"cv-u",text:L})))}}function jo(v){wt=v,_n(b.treeType,v==="type"),_n(b.treeKin,v==="kin"),c.model&&cl(c.model)}function cl(v){if(b.modeBox){let q=!!c.bodies.length;b.modeBox.hidden=!q,b.treeTitle.hidden=q,!q&&wt==="kin"&&(wt="type",_n(b.treeType,!0),_n(b.treeKin,!1))}b.pose&&(b.pose.hidden=!c.joints.length);for(let q of c.items)q.row=null,q.visBtn=null;if(!Ae)return;if(xi={name:v.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},Tn=[xi],wt==="kin")for(let q of c.bodies){if(!c.items.some(_e=>(_e.listedWith||c.bodies[0])===q))continue;let ne={name:q.n,kids:new Map,leaves:[],open:!1,up:xi,depth:1};xi.kids.set(q.n,ne),Tn.push(ne)}for(let q of c.items){let ne=xi;for(let _e of ll(q)){if(!ne.kids.has(_e)){let Ne={name:_e,kids:new Map,leaves:[],open:!1,up:ne,depth:ne.depth+1};ne.kids.set(_e,Ne),Tn.push(Ne)}ne=ne.kids.get(_e)}ne.leaves.push(q),q.node=ne}let R=q=>q.all=q.leaves.concat(...[...q.kids.values()].map(R));if(R(xi),c.items.length<=60)for(let q of Tn)q.open=!0;Ae.textContent="";let L=ee("ul",{role:"group"});Ae.append(L),dl(xi,L),Oe.hidden=c.items.length<15,Oe.value="",Ye&&(Ye.hidden=!0),Ae.hidden=!1,b.expand.hidden=Tn.length<2,b.expand.textContent=Tn.slice(1).every(q=>q.open)?"Collapse":"Expand",Vs()}function dl(v,R){let L=Tt(v.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+v.name,"aria-expanded":String(v.open)}),q=Tt("","Show or hide "+v.name,{class:"vis"}),ne=ee("span",{class:"nm grp",text:v.name,"data-tip":"Click: select all of it. Double-click: open or close"}),_e=Tt("only","Show only "+v.name,{class:"only"}),Ne=ee("div",{class:"row",role:"treeitem"},L,q,ne,ee("span",{class:"ct",text:v.all.length}),_e),Ee=ee("ul",{role:"group",hidden:!v.open});R.append(ee("li",{},Ne,Ee)),Object.assign(v,{row:Ne,vis:q,tw:L,ul:Ee,drawn:!1}),v.fill=()=>{if(!v.drawn){v.drawn=!0;for(let it of v.kids.values())dl(it,Ee);for(let it of v.leaves)hl(it,Ee);zs(),Vs()}},v.open&&v.fill(),L.onclick=()=>Bs(v,!v.open),q.onclick=()=>{let it=!v.all.every(c.shown);for(let Ut of v.all)Ut.on=it!==c.under;An()},ne.onclick=()=>c.setSelection(v.all.filter(c.shown).map(it=>({k:it.k,kind:"part"}))),ne.ondblclick=()=>Bs(v,!v.open),_e.onclick=()=>{for(let it of c.items)it.on=!1;for(let it of v.all)it.on=!0;An(),c.fit()}}function hl(v,R){let L=Tt("","Show or hide this part",{class:"vis"}),q=ee("span",{class:"sw"});q.style.background=v.p.c;let ne=ee("span",{class:"nm",text:v.label}),_e=Tt("only","Show only this part",{class:"only"}),Ne=ee("div",{class:"row",role:"treeitem"},ee("span",{class:"tw leaf","aria-hidden":"true"}),L,q,ne,_e);R.append(ee("li",{},Ne)),v.row=Ne,v.visBtn=L,L.onclick=()=>{v.on=!v.on,An()},ne.onclick=Ee=>{let it={k:v.k,kind:"part"};Ee.shiftKey||Ee.metaKey||Ee.ctrlKey?c.toggle(it):c.setSelection([it])},_e.onclick=()=>{for(let Ee of c.items)Ee.on=!1;v.on=!0,An(),c.fit()},Ne.onpointerenter=()=>{c.shown(v)&&c.hover({k:v.k,kind:"part"})},Ne.onpointerleave=()=>c.hover(null),eo(L,c.shown(v))}let eo=(v,R,L)=>{v&&(v.innerHTML=R||L?wn.eye:wn.shut,v.classList.toggle("off",!R),v.classList.toggle("some",!!L&&!R),v.setAttribute("aria-pressed",String(!!R)))};function Bs(v,R){v.open=R,R&&v.fill(),v.ul.hidden=!R,v.tw.textContent=R?"\u25BE":"\u25B8",v.tw.setAttribute("aria-expanded",String(R))}function zs(){for(let v of c.items)eo(v.visBtn,c.shown(v));for(let v of Tn)if(v.vis){let R=v.all.filter(c.shown).length;eo(v.vis,R===v.all.length,R>0)}}function An(){c.refresh(),zs()}function xs(){c.setUnder(!c.under)||cn("Nothing is hidden, so there is nothing upside down")}function fr(){if(!b.flip)return;let v=c.under?c.items.filter(R=>!R.on).length:0;_n(b.flip,c.under),n.classList.toggle("cv-isunder",c.under),b.under.hidden=!c.under,b.under.textContent=`Upside down: ${v} hidden ${v===1?"part":"parts"}. Y shows the selected one again.`}c.on("side",v=>{m.hidden=!0,fr(),zs(),v==="empty"&&cn("Nothing is hidden any more: back the right way up")});let zt={undo:[],redo:[],last:"",busy:!1},ys=()=>{let v="";for(let R of c.items)v+=R.on?R.see?"S":"1":R.see?"s":"0";return v};function $d(){if(zt.busy||!c.items.length)return;let v=ys();v!==zt.last&&(zt.last.length===v.length&&(zt.undo.push(zt.last),zt.undo.length>200&&zt.undo.shift(),zt.redo=[]),zt.last=v,Vn())}function vn(){zt.undo=[],zt.redo=[],zt.last=ys(),Vn()}function Vn(){b.undoVis&&(b.undoVis.disabled=!zt.undo.length,b.redoVis.disabled=!zt.redo.length)}function Hs(v){let R=v?zt.redo:zt.undo,L=v?zt.undo:zt.redo;if(!R.length)return cn(v?"Nothing to redo":"Nothing to undo: hiding, showing and see-through can be undone");L.push(zt.last);let q=R.pop();zt.busy=!0,c.items.forEach((ne,_e)=>{ne.on=q[_e]==="1"||q[_e]==="S",ne.see=q[_e]==="S"||q[_e]==="s"}),c.refresh(),zs(),zt.busy=!1,zt.last=q,Vn()}function Vs(){let v=new Set(c.selection.map(R=>R.k));for(let R of c.items)R.row?.classList.toggle("sel",v.has(R.k))}function Jo(v){if(!v?.node||!Ae)return;let R=[];for(let L=v.node;L;L=L.up)R.unshift(L);for(let L of R)L.open||Bs(L,!0);v.row?.scrollIntoView({block:"nearest"})}let bs=()=>{c.showAll(),An()},Gs=()=>Tn.slice(1).filter(v=>!Oe.value.trim()||v.match),to=()=>Gs().length>0&&Gs().every(v=>v.open),Ko=()=>{b.expand.textContent=to()?"Collapse":"Expand"};function Yd(v){let R=v.trim().toLowerCase().split(/\s+/).filter(Boolean);v=R.join(" ");for(let q of Tn)q.match=!1;for(let q of c.items){let ne=(q.label+" "+ll(q).join(" ")).toLowerCase();if(q.hit=R.every(_e=>ne.includes(_e)),q.hit&&v){let _e=[];for(let Ne=q.node;Ne;Ne=Ne.up)_e.unshift(Ne);for(let Ne of _e)Ne.match=!0,Ne.open||Bs(Ne,!0)}}for(let q of c.items)q.row&&(q.row.parentNode.hidden=!q.hit);for(let q of Tn)q.row&&q!==xi&&(q.row.parentNode.hidden=!!v&&!q.match);let L=!!v&&!c.items.some(q=>q.hit);Ye.hidden=!L,Ae.hidden=L,Ye.textContent=`No part matches \u201C${v}\u201D`,Ko()}function is(){let v=c.state;_n(b.sec,v.axis!=="off");let R=(L,q)=>L&&L.setAttribute("aria-checked",String(!!q));if(R(Re,v.ortho),R(qe,v.edges),R(Je,v.tangent),Je&&(Je.disabled=!v.edges),R(Z,v.photo),R(Q,_),Vt&&(R(Vt,Mn()),R(Et,ve)),be&&(be.value=v.explode,Le.textContent=Math.round(v.explode*100)+"%"),ze)for(let L of ze.children){let q=L.dataset.ax,ne=q===v.axis||q==="off"&&v.axis==="off";_n(L,ne),q!=="off"&&(L.textContent=(ne&&v.flip?"\u2212":"")+q.toUpperCase())}if(le)for(let L of le.children)L.classList.toggle("on",+L.dataset.i===v.preset);if(et){let L=v.axis!=="off",[q,ne]=c.cutRange;et.disabled=ht.disabled=!L,L?(et.value=(v.at-q)/(ne-q),document.activeElement!==ht&&(ht.value=+v.at.toFixed(3))):ht.value=""}Me&&(Me.disabled=!c.selection.some(L=>L.kind==="face"&&c.entity(L)?.type==="p")),ke?.firstChild.classList.toggle("on",v.axis!=="off"),je?.firstChild.classList.toggle("on",v.photo||v.explode>0||_||!v.edges)}c.on("change",()=>{c.moving||(is(),ss(),$d(),fr())});let ul=0,Kn=!1;function ss(){!e.hash||Kn||!c.model||ot||(clearTimeout(ul),ul=setTimeout(()=>{let v=c.getState(),R=new URLSearchParams(location.hash.slice(1));R.set("view",btoa(JSON.stringify(v)).replace(/=+$/,""));for(let L of["preset","module","ms"])R.delete(L);if($e?.active)R.delete("view"),R.set("preset",$e.active);else if(Ie?.current){R.set("module",Ie.current);let L=Ie.state();Object.keys(L).length&&R.set("ms",btoa(unescape(encodeURIComponent(JSON.stringify(L)))))}try{history.replaceState(history.state,"","#"+R.toString())}catch{}},400))}function Qo(){try{let v=new URLSearchParams(location.hash.slice(1)).get("view");return v?JSON.parse(atob(v)):null}catch{return null}}let ea=()=>new URLSearchParams(location.hash.slice(1)).get("m"),pr=v=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=v,r.firstChild.hidden=!0},ta=(v="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=v},na=()=>{r.hidden=!0,r.classList.remove("hb-loading"),typeof rs<"u"&&(rs.hidden=!0)},Cn=(v,R)=>new URL(v,R||location.href).href,Ri=v=>(v/1048576).toFixed(v<10485760?1:0)+" MB",rs=ee("div",{class:"cv-loadbar",hidden:!0,role:"progressbar","aria-label":"Loading the next model"},ee("i"));s.append(rs);function ia(v="Loading\u2026",R=null){if(!c.model)return ta(v);rs.hidden=!1,rs.dataset.tip=v,rs.classList.toggle("cv-indet",R===null),rs.firstChild.style.width=R===null?"":Math.max(3,R*100).toFixed(1)+"%"}let fl=(v,R)=>{(v>2e6||c.model)&&ia(R?`Loading ${Ri(v)} of ${Ri(R)}\u2026`:`Loading ${Ri(v)}\u2026`,R?v/R:null)},pl=8e6;async function x(v){let R=E.get(v);R||(R={p:Ho(v,fl).then(ne=>Td(ne,v))},R.p.catch(()=>E.delete(v))),E.delete(v),E.set(v,R);let L=(await R.p).model;R.m=L,R.tris=L._tris||0;let q=0;for(let[ne,_e]of[...E.entries()].reverse())q+=_e.tris||0,q>pl&&_e.m&&_e.m!==L&&_e.m!==w&&E.delete(ne);return L}function k(v,R,L){$e?.hold(),Ie?.hold(),w=v;let q=!c.model;c.load(v,{keepView:R}),F=e.title||(y&&f?f.title:"")||v.title||F,z&&(z.textContent=F),t!=="full"&&F&&s.setAttribute("aria-label",F+" (3-D view)"),cl(v),V(v),vn(),ni(),en?.forget(),fn?.load(v,y&&f?f.motions||y.motions:null);let ne=v.results?.[0]?.look;if(q){let Ne=e.hash?Qo():null;Ne?(Kn=!0,c.setState(Ne),Kn=!1,An()):e.view?A(e.view):ne&&c.view(ne)}let _e=v._tris||0;ie&&(ie.textContent=[v.v?"v"+v.v:"",v.time,v.note,v.parts.length+(v.parts.length===1?" body":" bodies"),_e>=1e5?(_e/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 "),z.dataset.tip=ie.textContent,ie.hidden=!0),_e>Z_&&t==="full"?(m.textContent="",m.append(ee("b",{text:"Large model"}),`: ${(_e/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${_e>1e7?" Highlighting under the pointer is off at this size.":""} `,Tt("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief"),clearTimeout(Qr),Qr=setTimeout(()=>{m.hidden=!0},7e3)):m.classList.contains("brief")||(m.hidden=!0),_&&st(),is(),Ci(),na(),nn({event:"load",title:F,parts:v.parts.length,src:L}),at(),n.dispatchEvent(new CustomEvent("cadview:load",{bubbles:!0,detail:{id:f?.id||"",title:F,entry:y?f:null}}))}function A(v){/^section-?[xyz]$/.test(v)?c.section({axis:v.slice(-1)}):/^preset-?\d+$/.test(v)?c.preset(+v.replace(/\D/g,"")-1):c.view(v)}function V(v){le&&(le.textContent="",v.views?.length&&le.append(ee("i",{text:"From the file"})),(v.views||[]).forEach((R,L)=>le.append(pe(R.n||"Section "+(L+1),L<9?String(L+1):"",()=>{C(),c.preset(L)},{"data-i":L}))))}async function de(v){if(typeof v!="string"||!(e.maxMB>0))return;let R=0;try{R=+(await fetch(v,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!R||R<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(L=>r.lastChild.append(Tt(`Load the 3-D model (${Ri(R)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:L}))),r.classList.remove("cv-gate"))}async function Se(v,R=!1){let L=++D;try{if(await de(v),L!==D)return;ia();let q=typeof v=="string"?v:v&&v.name||"",ne=await Td(await Ho(v,fl),q);if(L!==D)return;ne.kind==="index"?(y={...ne.index,base:typeof v=="string"?Cn(v):location.href},Ge(),await Ve(ea()||e.model||y.models[0].id)):(y=null,f=null,g=typeof v=="string"?Cn(v):"",$&&($.hidden=!0,z.hidden=!1),W&&(W.hidden=!0,ce.hidden=!0),k(ne.model,R,q))}catch(q){L===D&&We("This model could not be loaded: "+q.message),console.error(q)}}function We(v){c.model?(rs.hidden=!0,cn(v)):pr(v)}function Ge(){if($){$.textContent="",$.hidden=y.models.length<2;for(let v of y.models)$.append(Tt(v.title||v.id,"Open "+(v.title||v.id),{"data-id":v.id,"aria-pressed":"false",onclick:()=>Ve(v.id)}))}}async function Ve(v,R){let L=y.models.find(Ee=>Ee.id===v)||y.models[0],q=!!f&&f.id===L.id,ne=L.versions||[{v:1,file:L.file}],_e=ne.find(Ee=>Ee.v===R)||ne[ne.length-1],Ne=++D;ia(`Loading v${_e.v}${_e.name?" \xB7 "+_e.name:""}\u2026`);try{let Ee=await x(Cn(_e.file,y.base));if(Ne!==D)return;let it=q?c.selection.map(_t=>({..._t,n:c.items[_t.k]?.p.n})):[];f=L,Ee.v=Ee.v??_e.v,Ee.note=Ee.note||_e.note||"",Ee.time=Ee.time||_e.time||"";let Ut=c.model&&!q?c.cam.R:0;if(k(Ee,!!w||!!e.hash&&!!Qo()),Ut&&(c.cam.R>2*Ut||c.cam.R<Ut/2)&&(c.section(null),c.view(Ee.results?.[0]?.look||"iso")),it.length&&c.setSelection(it.filter(_t=>c.items[_t.k]?.p.n===_t.n).map(({n:_t,...ws})=>ws)),X&&Te(ne,_e.v),$)for(let _t of $.children)_n(_t,_t.dataset.id===L.id);if($&&z){z.hidden=!$.hidden&&F===(L.title||L.id);for(let _t of $.children)_t.dataset.tip=_t.dataset.id===L.id?z.dataset.tip:"Open "+_t.textContent}if(e.hash&&y.models.length>1&&ea()!==L.id){let _t=new URLSearchParams(location.hash.slice(1));_t.set("m",L.id),_t.delete("view"),location.hash=_t.toString()}}catch(Ee){Ne===D&&We("This model could not be loaded: "+Ee.message)}}function Te(v,R){let L=v.find(ne=>ne.v===R),q=v.length>1&&R===v[v.length-1].v;X.textContent=`v${R}${L?.name?" \xB7 "+L.name:""}${q?" (newest)":""} \u25BE`,X.dataset.tip=(L?.note?L.note+" \xB7 ":"")+(L?.time?L.time+" \xB7 ":"")+"all versions, as pictures; pick one to load it",W.hidden=v.length<2,ce.hidden=v.length<2,Q&&(Q.hidden=v.length<2),Xe.hidden||dt()}let Xe=ee("div",{class:"cv-verfly",hidden:!0,role:"listbox","aria-label":"Versions"});async function dt(){if(f?.versions){if(f.id==="live"&&bt)try{let v=await fetch(Cn("versions",Cn(bt)),{cache:"no-store"});v.ok&&(f.versions=await v.json())}catch{}Xe.textContent="";for(let v of[...f.versions].reverse()){let R=ee("button",{type:"button",class:"cv-vcard",role:"option","aria-selected":String(v.v===w?.v),"data-tip":[v.note,v.time].filter(Boolean).join(" \xB7 "),onclick:()=>{yt(!1),v.v!==w?.v&&Ve(f.id,v.v)}},v.thumb?ee("img",{src:Cn(v.thumb,y.base),alt:"",loading:"lazy",decoding:"async"}):ee("i",{class:"cv-vnone",text:"v"+v.v}),ee("b",{text:`v${v.v}`}),ee("span",{text:v.name||""}));Xe.append(R)}}}function yt(v=Xe.hidden){Xe.hidden=!v,X?.setAttribute("aria-expanded",String(v)),_n(X,v),v&&dt().then(()=>Xe.querySelector('[aria-selected="true"]')?.scrollIntoView({inline:"center",block:"nearest"}))}let rt=v=>{if(!f?.versions)return;let R=f.versions,L=R.findIndex(q=>q.v===w.v)+v;L>=0&&L<R.length&&Ve(f.id,R[L].v)};async function st(){if(!_){c.compare(null);return}let v=S;if(f?.versions){let L=f.versions,q=L.findIndex(ne=>ne.v===w.v);v=q>0?await x(Cn(L[q-1].file,y.base)):null}let R=c.compare(v);ie&&R&&(ie.innerHTML=W_(ie.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${R.added} new or changed (green)</span>, <span class="del">${R.removed} as they were (red)</span>`),ie&&(ie.hidden=!R)}let tt=()=>{!ce||ce.hidden||(_=!_,_n(ce,_),st(),is())},bt=null;function Dt(v){bt=v;let R=new EventSource(v),L=0;return R.addEventListener("model",async q=>{let ne=JSON.parse(q.data);L++;let _e=null;try{let it=await fetch(Cn("versions",Cn(v)),{cache:"no-store"});it.ok&&(_e=await it.json())}catch{}if(Array.isArray(_e)&&_e.length&&t==="full")return E.delete(Cn(ne.file,Cn(v))),y={models:[{id:"live",title:e.title||"",versions:_e}],base:Cn(v)},p.hidden=!0,Ve("live",ne.v);let Ne=await x(Cn(ne.file));S=w,Ne.v=ne.v,Ne.time=ne.time,Ne.note=ne.note||Ne.note;let Ee=c.selection.map(it=>({...it,n:c.items[it.k]?.p.n}));k(Ne,!!c.model),c.setSelection(Ee.filter(it=>c.items[it.k]?.p.n===it.n).map(({n:it,...Ut})=>Ut)),ce&&L>1&&(ce.hidden=!1,Q&&(Q.hidden=!1)),p.hidden=!0}),R.addEventListener("log",q=>{let ne=JSON.parse(q.data);ne.level==="error"&&(p.textContent=ne.text,p.hidden=!1,na())}),R.onerror=()=>{ie&&!ie.textContent.includes("(server stopped?)")&&(ie.textContent+=" (server stopped?)",ie.hidden=!1)},R}if(t==="full"){ce.onclick=tt,s.append(Xe),Xe.addEventListener("wheel",L=>{Math.abs(L.deltaY)>Math.abs(L.deltaX)&&Xe.scrollWidth>Xe.clientWidth&&(Xe.scrollLeft+=L.deltaY,L.preventDefault())},{passive:!1}),document.addEventListener("pointerdown",L=>{!Xe.hidden&&!Xe.contains(L.target)&&!X.contains(L.target)&&yt(!1)},!0),b.showAll.onclick=bs,b.expand.onclick=()=>{let L=!to();for(let q of Gs())Bs(q,L);Ko()},Oe.oninput=()=>Yd(Oe.value);let v=(L,q)=>{if(Ce.classList.toggle("closed",!L),_n(b.parts,L),b.parts.setAttribute("aria-expanded",String(L)),q)try{localStorage.setItem("cadview.parts",L?"1":"0")}catch{}};b.parts.onclick=()=>v(Ce.classList.contains("closed"),!0);let R=!1;try{R=localStorage.getItem("cadview.parts")==="1"}catch{}v(R&&n.clientWidth>760)}function dn(v){if(v==="off")return c.section(null);v===c.state.axis?(c.flipCut(),c.faceCut()):c.section({axis:v})}let xt=null;function Ht(v){if(t==="none"||ts||/^(INPUT|TEXTAREA|SELECT)$/.test(v.target.tagName)||!n.contains(document.activeElement)&&document.activeElement!==document.body||v.key===" "&&v.target.tagName==="BUTTON")return;let R=v.key.length===1?v.key.toLowerCase():v.key,L=v.shiftKey,q=v.code,ne=v.ctrlKey||v.metaKey,_e={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v.key],Ne;if(ne){if(R==="z"||R==="y")return v.preventDefault(),Hs(R==="y"||L);if(!_e)return;if(L){let Ee=s.clientHeight*.1;Ne=()=>c.pan(-_e[0]*Ee,-_e[1]*Ee)}else{let Ee=5*Math.PI/180;Ne=()=>c.turn(_e[0]*Ee,_e[1]*Ee)}}else if(v.altKey)Ne={KeyX:()=>dn("x"),KeyY:()=>dn("y"),KeyZ:()=>dn("z"),KeyG:()=>c.ghostStep(),Digit0:()=>dn("off")}[q];else if(L&&eg[q])Ne=()=>{c.section(null),c.view(eg[q])};else if(_e){let Ee=(L?90:15)*Math.PI/180;Ne=()=>c.turn(_e[0]*Ee,_e[1]*Ee)}else L?Ne={" ":()=>fn?.toggle(),z:()=>c.zoom(.8),n:()=>c.snap(),y:bs,t:oi,i:ki,s:()=>Ns(),x:()=>_s(ke),v:()=>_s(mt),"?":()=>an(),"{":()=>rt(-1),"}":()=>rt(1)}[R]:/^[1-9]$/.test(R)&&c.model?.views?.[+R-1]?Ne=()=>c.preset(+R-1):Ne={f:()=>c.fit(),n:ri,z:()=>c.zoom(1.25),w:()=>{c.zoomBox(!0),cn("Drag a box to zoom to (Esc to cancel)")},y:Dn,s:()=>os(),"[":()=>t==="full"&&Kr()," ":()=>{c.clearSelection(),B&&(U.length=0,Ci())},o:()=>c.setOrtho(!c.state.ortho),e:()=>c.setEdges(!c.state.edges),g:()=>c.setPhoto(!c.state.photo),c:()=>tt(),r:()=>ns(),Enter:()=>{ln.hidden||Ns()},PageUp:()=>rt(-1),PageDown:()=>rt(1),Escape:()=>{Xe.hidden?c.zoomBoxArmed?c.zoomBox(!1):Ue?ge():J?C():en?.busy?en.cancel():on.hidden?ln.hidden?B&&U.length?(U.length=0,Ci()):B?Kr(!1):c.items.some(Ee=>Ee.see)?c.clearSeeThrough():c.selection.length?c.clearSelection():($e?.active||Ie?.current)&&De():ns(!1):an(!1):yt(!1)},",":()=>c.roll(15*Math.PI/180),".":()=>c.roll(-15*Math.PI/180),"+":()=>c.zoom(.85),"=":()=>c.zoom(.85),"-":()=>c.zoom(1/.85),"?":()=>an()}[R];Ne&&(v.preventDefault(),Ne())}let Yt=()=>new Set(c.selection.map(v=>v.k));function Dn(){let v=Yt();if(!v.size)return cn("Select a part, face or edge first, then press Y");for(let R of v)c.items[R].on=c.under;An()}function oi(){let v=Yt();if(!v.size)return cn("Select a part, face or edge first, then press Shift+T");let R=![...v].every(L=>c.items[L].see);c.setSeeThrough([...v],R),c.clearSelection()}function ki(){if(c.items.some(R=>R.see))return c.clearSeeThrough();let v=Yt();if(!v.size)return cn("Select a part, face or edge first, then press Shift+I");c.setSeeThrough(c.items.filter(R=>c.shown(R)&&!v.has(R.k)).map(R=>R.k),!0)}function _s(v){if(!v)return;let R=v.firstChild;R.getAttribute("aria-pressed")!=="true"&&R.click()}let Ii=null;s.addEventListener("pointermove",v=>{Ii={x:v.clientX,y:v.clientY}});function os(){let v=s.getBoundingClientRect();c.emit("menu",Ii||{x:v.left+v.width/2,y:v.top+v.height/2})}window.addEventListener("keydown",Ht);let as=()=>c.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",as),new MutationObserver(as).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",v=>{v.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",v=>{v.preventDefault(),s.classList.remove("cv-drop");let R=v.dataTransfer.files[0];R&&Se(R)});function nn(v){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(v))},"*")}catch{}}let ai=()=>_u(c.selection.map(v=>c.entity(v)).filter(Boolean));window.addEventListener("message",async v=>{if(v.source!==window.parent||!v.data||!v.data.cadview)return;let R=v.data.cadview,L=ne=>v.source.postMessage({cadview:{id:R.id,result:ne}},v.origin==="null"?"*":v.origin),q={view:ne=>A(ne),section:ne=>c.section(ne),explode:ne=>c.setExplode(ne),edges:ne=>c.setEdges(ne),tangent:ne=>c.setTangent(ne),photo:ne=>c.setPhoto(ne),ortho:ne=>c.setOrtho(ne),only:ne=>{c.only(ne),An()},showAll:bs,select:ne=>c.select(ne),getState:()=>c.getState(),setState:ne=>c.setState(ne),preset:ne=>ne?$e.open(ne):$e.close(),presets:()=>$e.list,module:ne=>ne?Ie?.open(ne.id||ne,ne.state):De(),modules:()=>Ie?.available().map(ne=>ne.id)||[],selection:()=>c.selection,measure:()=>ai().rows,snapshot:async ne=>{fn?.stop();let _e=await il(c,ne||{});return{width:_e.width,height:_e.height,pxPerUnit:_e.pxPerUnit,png:await _e.blob.arrayBuffer(),ids:_e.ids&&_e.ids.buffer}}};if(q[R.do])try{L(await q[R.do](R.arg))}catch(ne){L({error:ne.message})}}),c.theme();let Pi={viewer:c,modules:Ie,presets:$e,motion:fn,cube:Fe,undoVis:Hs,open:Se,live:Dt,snapshot:v=>il(c,v),show:Ve,toggleShot:ns,applyView:A,measure:ai,sketchMode:Ns,sketch:null};if(e.src?Se(e.src).then(()=>{e.live&&Dt(e.live)}):e.live?Dt(e.live):e.sketch||pr(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),e.sketch&&e.sketchpad){let[v,R]=e.sketch.split("/");v&&R&&Ns(v,R)}return Pi}var ig=(n,e)=>(Wu(),tg(n,e));function nE(n,e={}){return e.bare||console.warn('cadview: createViewer() is the engine alone: no parts list, sections, show/hide or measuring. For a page people use: <cad-view ui="full">, mountApp(), or `python -m cadview page`. Pass { bare: true } if the engine alone is what you want.'),Ed(n,e)}function Wu(){if(document.getElementById("cv-style"))return;let n=document.createElement("style");n.id="cv-style",n.textContent=Xu,document.head.append(n)}var sg="http://127.0.0.1:8779",Vd=n=>n!=null&&n!=="0"&&n!=="false";function rg(n){return{src:n("src"),ui:n("ui")||void 0,view:n("view")||void 0,title:n("title")||void 0,model:n("model")||void 0,live:n("live")||void 0,edges:n("edges")===null?void 0:Vd(n("edges")),tangent:Vd(n("tangent")),wheel:n("wheel")||void 0,maxMB:n("max-mb")===null?void 0:+n("max-mb"),hover:n("hover")===null?void 0:Vd(n("hover")),mode:n("mode")||void 0,sketchpad:/^(1|on|true)$/.test(n("sketchpad")||"")?sg:n("sketchpad")||void 0,preset:n("preset")||void 0,module:n("module")||void 0,presets:n("presets")||void 0,studies:n("studies")?Object.fromEntries(n("studies").split(",").map(e=>e.split(":",1).concat(e.slice(e.indexOf(":")+1)))):void 0,sketch:n("sketch")||void 0}}function og(n,e){let t=e&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname),i=n.sketchpad&&n.sketchpad!=="0",s=n.mode==="public"||n.sketchpad==="0"?"public":n.mode==="internal"||i||t?"internal":"public",r=s!=="internal"?void 0:i?n.sketchpad:n.sketch&&t?location.origin:sg;return{...n,mode:s,sketchpad:r}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Wu(),this.style.display||(this.style.display="flex"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let n=rg(e=>this.getAttribute(e));n.src&&(n.src=new URL(n.src,document.baseURI).href),this.app=ig(this,{...og(n,!1),ui:n.ui||"min",wheel:n.wheel||"ctrl",maxMB:n.maxMB??15})}});var ng=()=>{let n=document.getElementById("cadview");if(!n||n.app)return;Wu();let e=new URLSearchParams(location.search),t=rg(s=>e.get(s));!t.src&&n.dataset.src&&(t.src=n.dataset.src);let i=!0;try{i=window.top!==window}catch{}n.app=ig(n,{...og(t,!0),hash:!i||Vd(e.get("hash"))}),window.cadview=n.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ng):ng());export{Ho as bytesOf,nE as createViewer,ig as mountApp,Td as parse,il as snapshot};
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
